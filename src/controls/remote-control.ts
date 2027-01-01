/**
 * `remote` control of the state card: the Siri Remote drawn with the shapes
 * of the native controls. A round clickpad (the ring clicks the arrows, the
 * center takes drags, taps and long presses) over the buttons of the
 * remote: back, home, play / pause, volume and mute. With a media player, a
 * strip above shows what is playing and the power button. What each key
 * sends comes from the keymap (`remote-keymap.ts`): keys with nothing to
 * send are left out.
 */
import { css, html, LitElement, nothing, svg } from "lit";
import { property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { styleMap } from "lit/directives/style-map.js";
import { adjustForTheme, artColor, rgbCss, type Rgb } from "../ha/art-color";
import { computeCssColor } from "../ha/color";
import { computeStateName } from "../ha/entity";
import { fireEvent } from "../ha/fire-event";
import type { HassEntity, HomeAssistant } from "../ha/types";
import { localize } from "../localize/localize";
import {
  ClickpadTracker,
  CommandQueue,
  PAD_DEFAULTS,
  type Direction,
  type PadEvent,
  type RemoteCommand,
  type VolumeDirection,
  type VolumeEvent,
  VolumeTracker,
} from "./remote-gestures";
import { formatMediaTime, mediaPosition } from "./media-time";
import {
  callEntity,
  hasClickpad,
  integrationName,
  isSendCommand,
  MediaFeature,
  resolveKeymap,
  type Keymap,
} from "./remote-keymap";
import {
  DEFAULT_POWER_COLOR,
  type RemoteKey,
  type RemoteOptions,
} from "./remote-profiles";

export const REMOTE_CONTROL_TAG = "more-info-popup-remote-control";

/** Arrow keys on the seek slider jump this much (s). */
const SEEK_KEY_STEP = 10;

/**
 * `seek_color` of the seek slider: `theme` (the primary color, like the
 * native slider), `art` (the dominant color of the cover) or any color.
 */
export type SeekColor = "theme" | "art" | (string & {});

const MEDIA_OFF_STATES = ["off", "standby", "unavailable", "unknown"];

/** Pause between the presses of one call with `num_repeats` (s). */
const REPEAT_DELAY_SECS = 0.05;

type Haptic = "light" | "medium" | "selection" | "failure";

/** `navigator.vibrate` patterns where the companion app can't vibrate. */
const VIBRATION: Record<Haptic, number | number[]> = {
  selection: 6,
  light: 10,
  medium: 20,
  failure: [20, 40, 20],
};

/** Stroke icons drawn after the ones printed on the Siri Remote. */
const ICONS = {
  back: svg`<path d="M17 6 9 14l8 8" />`,
  tv: svg`<rect x="5" y="6" width="18" height="12.5" rx="1.5" /><path d="M11 22h6" />`,
  play_pause: svg`<path d="M6 9.5v9l7-4.5z" /><path d="M17 9.5v9M21 9.5v9" />`,
  plus: svg`<path d="M14 8v12M8 14h12" />`,
  minus: svg`<path d="M8 14h12" />`,
  mute: svg`<path d="M8 11h3.5L16 7v14l-4.5-4H8z" /><path d="M6 7l16 15" />`,
  power: svg`<path d="M14 5v8" /><path d="M9 8.2a8 8 0 1 0 10 0" />`,
  home: svg`<path d="M5.5 12.5 14 5.5l8.5 7" /><path d="M8 10.5V22h12V10.5" />`,
} as const;

const icon = (name: keyof typeof ICONS) =>
  html`<svg class="icon" viewBox="0 0 28 28" aria-hidden="true">
    ${ICONS[name]}
  </svg>`;

const KEY_DIRECTIONS: Record<string, Direction> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
};

/** Keeps the moves and the release of a press that leaves the element. */
const capturePointer = (ev: PointerEvent) => {
  try {
    (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
  } catch {
    // The pointer is already gone (released, or a synthetic event).
  }
};

interface ButtonSpec {
  key: RemoteKey;
}

/** Stretch of the volume pill while the volume moves, and per step. */
const PILL_STRETCH = 1.06;
const PILL_BUMP = 1.1;

export class MoreInfoRemoteControl extends LitElement {
  @property({ attribute: false }) accessor hass: HomeAssistant | undefined;

  /** `remote.*` entity the commands go to. */
  @property({ attribute: false }) accessor remote: string | undefined;

  /**
   * Media player of the device: presets without a remote entity (webOS)
   * and actions of its own integration go to it.
   */
  @property({ attribute: false }) accessor device: string | undefined;

  /** `remote_profile`, `remote_device` and `remote_keys` of the card. */
  @property({ attribute: false }) accessor options: Omit<
    RemoteOptions,
    "remote"
  > = {};

  /** Media player of the same device: now playing, power and mute. */
  @property({ attribute: false }) accessor mediaPlayer: string | undefined;

  /**
   * Media player that takes the volume and mute (an AVR or sound system
   * driven apart from the TV box); unset, the remote and `mediaPlayer` do.
   */
  @property({ attribute: false }) accessor audioEntity: string | undefined;

  /** Strip with what is playing and the power button. */
  @property({ attribute: false }) accessor showNowPlaying = true;

  @property({ attribute: false }) accessor haptics = true;

  @property({ attribute: false }) accessor seekColor: SeekColor = "theme";

  /** Power button while the device is on (`ui_color` or CSS). */
  @property({ attribute: false }) accessor powerColor: string | undefined;

  /** Seek slider being dragged: the position under the finger (s). */
  @state() accessor _seekDrag: number | undefined;

  /** Dominant color of the cover, for `seek_color: art`. */
  @state() accessor _artRgb: Rgb | undefined;

  private _artUrl?: string;

  /** Redraws the seek position every second while playing. */
  private _ticker?: ReturnType<typeof setInterval>;

  /** Ring direction lit by the last press. */
  @state() accessor _flash: Direction | undefined;

  /** Finger on the center: position of the touch dot. */
  @state() accessor _touch: { x: number; y: number } | undefined;

  @state() accessor _tapped = false;

  private _flashTimer?: ReturnType<typeof setTimeout>;
  private _tapTimer?: ReturnType<typeof setTimeout>;

  private readonly _queue = new CommandQueue(
    (command) => this._send(command),
    () => this._haptic("failure"),
  );

  /**
   * Volume steps that don't go to the remote (an AVR, the media player),
   * one call at a time like the remote, without waiting behind its keys.
   */
  private readonly _audioQueue = new CommandQueue(
    (command) => this._send(command),
    () => this._haptic("failure"),
  );

  private readonly _tracker = new ClickpadTracker((event) =>
    this._padEvent(event),
  );

  private readonly _volume = new VolumeTracker((event) =>
    this._volumeEvent(event),
  );

  /** Which way a swipe or a held key moves the volume (pill stretched). */
  @state() accessor _volumeMoving: VolumeDirection | null = null;

  override connectedCallback(): void {
    super.connectedCallback();
    // Back from another view of the popup: the seek position moves again.
    this.requestUpdate();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._stopTicker();
    this._tracker.cancel();
    this._volume.cancel();
    this._queue.clear();
    this._audioQueue.clear();
    this._releaseButton();
    clearTimeout(this._flashTimer);
    clearTimeout(this._tapTimer);
    this._flash = undefined;
    this._tapped = false;
    this._touch = undefined;
    this._volumePressed = undefined;
    this._seekDrag = undefined;
  }

  protected override willUpdate(): void {
    const media = this._mediaObj;
    const url =
      this.seekColor === "art" && media && !this._off(media)
        ? (media.attributes.entity_picture as string | undefined)
        : undefined;
    if (url !== this._artUrl) {
      this._artUrl = url;
      this._artRgb = undefined;
      if (url) {
        artColor(url).then((rgb) => {
          if (this._artUrl === url) this._artRgb = rgb;
        });
      }
    }
  }

  protected override updated(): void {
    const media = this._mediaObj;
    const ticking =
      this.isConnected &&
      media?.state === "playing" &&
      this._seekable(media) &&
      this._seekDrag === undefined;
    if (ticking && !this._ticker) {
      this._ticker = setInterval(() => this.requestUpdate(), 1000);
    } else if (!ticking) {
      this._stopTicker();
    }
  }

  private _stopTicker() {
    clearInterval(this._ticker);
    this._ticker = undefined;
  }

  private _off(media: HassEntity): boolean {
    return MEDIA_OFF_STATES.includes(media.state);
  }

  private _seekable(media: HassEntity): boolean {
    return (
      ((media.attributes.supported_features ?? 0) & MediaFeature.SEEK) !== 0 &&
      Number(media.attributes.media_duration) > 0 &&
      !this._off(media)
    );
  }

  private get _remoteObj(): HassEntity | undefined {
    return this.remote ? this.hass?.states[this.remote] : undefined;
  }

  private get _mediaObj(): HassEntity | undefined {
    return this.mediaPlayer ? this.hass?.states[this.mediaPlayer] : undefined;
  }

  /**
   * What each key sends, for the current state (features, power, mute):
   * resolved again on each render and before each call.
   */
  private get _keymap(): Keymap {
    return resolveKeymap(this.hass!, {
      remote: this.remote,
      device: this.device ?? this.mediaPlayer,
      mediaPlayer: this.mediaPlayer,
      audioEntity: this.audioEntity,
      options: this.options ?? {},
    });
  }

  /** Entity that is gone or unavailable. */
  private _unavailable(entityId: string): boolean {
    const state = this.hass?.states[entityId]?.state;
    return !state || state === "unavailable";
  }

  /** A key has nothing to send, or its entity is unavailable. */
  private _keyDisabled(key: RemoteKey, keymap = this._keymap): boolean {
    const resolved = keymap.keys[key];
    if (!resolved) return true;
    const entity = callEntity(resolved.call);
    return entity !== undefined && this._unavailable(entity);
  }

  private _padDisabled(keymap: Keymap): boolean {
    return (["up", "down", "left", "right", "select"] as const).every((key) =>
      this._keyDisabled(key, keymap),
    );
  }

  private _volumeDisabled(keymap = this._keymap): boolean {
    return (
      this._keyDisabled("volume_up", keymap) &&
      this._keyDisabled("volume_down", keymap)
    );
  }

  private _dropTransient() {
    this._queue.dropTransient();
    this._audioQueue.dropTransient();
  }

  private _haptic(type: Haptic) {
    if (!this.haptics) return;
    fireEvent(window, "haptic", type);
    // The companion apps turn the event into native haptics; browsers only
    // have the vibration API (Android).
    // Chrome refuses (and logs) vibrations before the first real tap.
    const activated =
      (navigator as { userActivation?: { hasBeenActive: boolean } })
        .userActivation?.hasBeenActive ?? true;
    if (!this.hass?.auth?.external && activated) {
      try {
        navigator.vibrate?.(VIBRATION[type]);
      } catch {
        // Not allowed here (no user activation, iframe policy).
      }
    }
  }

  /** Sends a key: `remote.send_command` takes the repeats in one call. */
  private async _send({ command, repeats, hold }: RemoteCommand) {
    const key = this._keymap.keys[command as RemoteKey];
    if (!key) return;
    const alternate = hold && key.hold && key.hold !== "hold_secs";
    const call = alternate ? (key.hold as typeof key.call) : key.call;
    const hass = this.hass!;
    if (isSendCommand(call)) {
      await hass.callService(
        call.domain,
        call.service,
        {
          ...call.data,
          num_repeats: repeats,
          // The service waits `delay_secs` (0.4 s by default) after each press.
          delay_secs: repeats > 1 ? REPEAT_DELAY_SECS : 0,
          ...(hold && key.hold === "hold_secs" ? { hold_secs: 1 } : {}),
        },
        call.target,
      );
      return;
    }
    for (let i = 0; i < repeats; i += 1) {
      await hass.callService(call.domain, call.service, call.data, call.target);
    }
  }

  private _press(
    key: RemoteKey,
    options: { repeats?: number; hold?: boolean; transient?: boolean } = {},
  ) {
    const keymap = this._keymap;
    const resolved = keymap.keys[key];
    if (!resolved || this._keyDisabled(key, keymap)) return;
    const volume = key === "volume_up" || key === "volume_down";
    const queue =
      volume && !isSendCommand(resolved.call) ? this._audioQueue : this._queue;
    queue.push(key, {
      ...options,
      hold: Boolean(options.hold && resolved.hold),
    });
  }

  // Clickpad

  private _padEvent(event: PadEvent) {
    switch (event.type) {
      case "step":
        this._press(event.direction, { transient: event.source === "repeat" });
        this._haptic(event.source === "ring" ? "light" : "selection");
        if (event.source !== "drag") this._flashRing(event.direction);
        return;
      case "flick":
        this._press(event.direction, { repeats: event.count });
        this._haptic("selection");
        return;
      case "tap":
        this._press("select");
        this._haptic("light");
        this._tap();
        return;
      case "hold":
        this._press("select", { hold: true });
        this._haptic("medium");
        this._tap();
        return;
    }
  }

  private _flashRing(direction: Direction) {
    clearTimeout(this._flashTimer);
    this._flash = direction;
    this._flashTimer = setTimeout(() => {
      this._flash = undefined;
    }, 180);
  }

  private _tap() {
    clearTimeout(this._tapTimer);
    this._tapped = true;
    this._tapTimer = setTimeout(() => {
      this._tapped = false;
    }, 160);
  }

  private _padPoint(ev: PointerEvent) {
    const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
    return {
      x: ev.clientX - rect.left - rect.width / 2,
      y: ev.clientY - rect.top - rect.height / 2,
      radius: rect.width / 2,
    };
  }

  private _padDown(ev: PointerEvent) {
    if (
      this._padDisabled(this._keymap) ||
      (ev.pointerType === "mouse" && ev.button !== 0)
    ) {
      return;
    }
    ev.preventDefault();
    capturePointer(ev);
    const { x, y, radius } = this._padPoint(ev);
    this._tracker.down(x, y, radius, ev.timeStamp);
    if (Math.hypot(x, y) <= radius * PAD_DEFAULTS.ringRatio) {
      this._touch = { x, y };
    }
  }

  private _padMove(ev: PointerEvent) {
    if (!this._tracker.active) return;
    const { x, y } = this._padPoint(ev);
    this._tracker.move(x, y, ev.timeStamp);
    if (this._touch) this._touch = { x, y };
  }

  private _padUp(ev: PointerEvent) {
    if (!this._tracker.active) return;
    this._tracker.up(ev.timeStamp);
    this._dropTransient();
    this._touch = undefined;
  }

  private _padCancel() {
    this._tracker.cancel();
    this._dropTransient();
    this._touch = undefined;
  }

  private _padKey(ev: KeyboardEvent) {
    const direction = KEY_DIRECTIONS[ev.key];
    if (direction) {
      ev.preventDefault();
      this._press(direction);
      this._flashRing(direction);
      return;
    }
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      this._press("select");
      this._tap();
    }
  }

  // Buttons

  private _button?: {
    spec: ButtonSpec;
    timer?: ReturnType<typeof setTimeout>;
    fired: boolean;
  };

  private _buttonDown(ev: PointerEvent, spec: ButtonSpec) {
    const keymap = this._keymap;
    if (
      this._keyDisabled(spec.key, keymap) ||
      (ev.pointerType === "mouse" && ev.button !== 0)
    ) {
      return;
    }
    capturePointer(ev);
    this._releaseButton();
    const button: NonNullable<typeof this._button> = { spec, fired: false };
    this._button = button;
    if (!keymap.keys[spec.key]?.hold) return;
    button.timer = setTimeout(() => {
      button.fired = true;
      this._press(spec.key, { hold: true });
      this._haptic("medium");
    }, PAD_DEFAULTS.holdMs);
  }

  private _buttonUp() {
    const button = this._button;
    if (!button) return;
    this._releaseButton();
    if (!button.fired) {
      this._press(button.spec.key);
      this._haptic("light");
    }
  }

  private _releaseButton() {
    if (this._button) clearTimeout(this._button.timer);
    this._button = undefined;
    this._dropTransient();
  }

  /** Enter / Space on a focused button (pointer presses are handled above). */
  private _buttonClick(ev: MouseEvent, key: RemoteKey) {
    if (ev.detail !== 0) return;
    this._press(key);
  }

  private _remoteButton(
    keymap: Keymap,
    spec: ButtonSpec,
    iconName: keyof typeof ICONS,
    label: string,
    extraClass = "",
  ) {
    // A key with nothing to send keeps its place, so the others don't move.
    const hidden = !keymap.keys[spec.key];
    return html`
      <button
        class=${classMap({ key: true, [extraClass]: Boolean(extraClass), hidden })}
        aria-label=${label}
        aria-hidden=${hidden ? "true" : nothing}
        title=${label}
        .disabled=${this._keyDisabled(spec.key, keymap)}
        @pointerdown=${(ev: PointerEvent) => this._buttonDown(ev, spec)}
        @pointerup=${this._buttonUp}
        @pointercancel=${this._releaseButton}
        @lostpointercapture=${this._releaseButton}
        @click=${(ev: MouseEvent) => this._buttonClick(ev, spec.key)}
        @contextmenu=${(ev: Event) => ev.preventDefault()}
      >
        ${icon(iconName)}
      </button>
    `;
  }

  // Volume pill: tap + / −, hold to repeat, or swipe up / down anywhere.

  private _volumeEvent(event: VolumeEvent) {
    if (event.type === "moving") {
      this._volumeMoving = event.direction;
      return;
    }
    this._press(`volume_${event.direction}`, {
      transient: event.source === "repeat",
    });
    this._haptic(event.source === "tap" ? "light" : "selection");
    this._pulseVolume(event.direction);
  }

  /** The key's icon pops, and a moving pill stretches a bit more, per step. */
  private _pulseVolume(direction: VolumeDirection) {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const pill = this.renderRoot.querySelector<HTMLElement>(".volume");
    pill
      ?.querySelector(`.key.${direction} .icon`)
      ?.animate?.([{ scale: "1" }, { scale: "1.28" }, { scale: "1" }], {
        duration: 170,
        easing: "ease-out",
      });
    if (this._volumeMoving) {
      pill?.animate?.(
        [
          { scale: `1 ${PILL_STRETCH}` },
          { scale: `1 ${PILL_BUMP}` },
          { scale: `1 ${PILL_STRETCH}` },
        ],
        { duration: 160, easing: "ease-out" },
      );
    }
  }

  private _volumeDown(ev: PointerEvent) {
    if (
      this._volumeDisabled() ||
      (ev.pointerType === "mouse" && ev.button !== 0)
    ) {
      return;
    }
    capturePointer(ev);
    const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
    const half = ev.clientY - rect.top < rect.height / 2 ? "up" : "down";
    this._volume.down(half, ev.clientY);
    this._volumePressed = half;
  }

  private _volumeMove(ev: PointerEvent) {
    if (!this._volume.active) return;
    this._volume.move(ev.clientY);
    if (this._volumeMoving) this._volumePressed = undefined;
  }

  private _volumeUp() {
    if (!this._volume.active) return;
    this._volume.up();
    this._dropTransient();
    this._volumePressed = undefined;
  }

  private _volumeCancel() {
    this._volume.cancel();
    this._dropTransient();
    this._volumePressed = undefined;
  }

  /** Key under the finger before a swipe starts (pressed look). */
  @state() accessor _volumePressed: VolumeDirection | undefined;

  private _volumePill(keymap: Keymap) {
    const hass = this.hass!;
    const moving = this._volumeMoving;
    // Volume keys that go nowhere: no pill (the media player has none).
    const hidden = !keymap.keys.volume_up && !keymap.keys.volume_down;
    const key = (direction: VolumeDirection) => {
      const label = hass.localize(`ui.card.media_player.volume_${direction}`);
      return html`
        <button
          class=${classMap({
            key: true,
            [direction]: true,
            pressed: this._volumePressed === direction,
            dim: moving !== null && moving !== direction,
          })}
          aria-label=${label}
          title=${label}
          .disabled=${this._keyDisabled(`volume_${direction}`, keymap)}
          @click=${(ev: MouseEvent) =>
            this._buttonClick(ev, `volume_${direction}`)}
        >
          ${icon(direction === "up" ? "plus" : "minus")}
        </button>
      `;
    };
    return html`
      <div
        class=${classMap({
          volume: true,
          hidden,
          [`moving-${moving}`]: moving !== null,
        })}
        aria-hidden=${hidden ? "true" : nothing}
        @pointerdown=${this._volumeDown}
        @pointermove=${this._volumeMove}
        @pointerup=${this._volumeUp}
        @pointercancel=${this._volumeCancel}
        @lostpointercapture=${this._volumeUp}
        @contextmenu=${(ev: Event) => ev.preventDefault()}
      >
        ${key("up")} ${key("down")}
      </div>
    `;
  }

  // Media player

  /** Mute and power: sent at once, not behind the keys still queued. */
  private _now(key: RemoteKey) {
    const keymap = this._keymap;
    if (this._keyDisabled(key, keymap)) return;
    this._haptic("light");
    this._send({
      command: key,
      repeats: 1,
      hold: false,
      transient: false,
    }).catch(() => this._haptic("failure"));
  }

  /**
   * Key of the power button: on or off by the media player's state; with no
   * media player, the toggle, else on or off by the remote's state.
   */
  private _powerKey(keymap: Keymap): RemoteKey | undefined {
    const media = this._mediaObj;
    if (media) return this._off(media) ? "power_on" : "power_off";
    const { keys } = keymap;
    if (keys.power) return "power";
    if (keys.power_on && keys.power_off) {
      return this._remoteObj?.state === "off" ? "power_on" : "power_off";
    }
    if (keys.power_on) return "power_on";
    return keys.power_off ? "power_off" : undefined;
  }

  /**
   * The device is known to be on. Without a media player only a remote that
   * tells on from off counts: the state of an IR remote with a power toggle
   * isn't the one of the device.
   */
  private _isOn(key: RemoteKey | undefined): boolean {
    const media = this._mediaObj;
    if (media) return !this._off(media);
    return key === "power_off" && this._remoteObj?.state === "on";
  }

  private _powerButton(keymap: Keymap, extraClass: string) {
    const key = this._powerKey(keymap);
    const hass = this.hass!;
    // Nothing turns it on or off: no button (the strip keeps its layout).
    if (!keymap.keys.power_on && !keymap.keys.power_off && !keymap.keys.power) {
      return nothing;
    }
    const label = hass.localize("ui.card.media_player.power");
    return html`<button
      class=${classMap({ key: true, [extraClass]: true, "power-on": this._isOn(key) })}
      style=${styleMap({
        "--power-color": computeCssColor(
          this.powerColor || DEFAULT_POWER_COLOR,
        ),
      })}
      aria-label=${label}
      title=${label}
      .disabled=${!key || this._keyDisabled(key, keymap)}
      @click=${() => key && this._now(key)}
    >
      ${icon("power")}
    </button>`;
  }

  private _nowPlaying(keymap: Keymap) {
    const media = this._mediaObj;
    if (!this.showNowPlaying || !media) return nothing;
    const hass = this.hass!;
    const attrs = media.attributes;
    const off = MEDIA_OFF_STATES.includes(media.state);
    const title = off
      ? computeStateName(media)
      : (attrs.media_title ??
        hass.localize("ui.card.media_player.nothing_playing"));
    const secondary = off
      ? hass.formatEntityState(media)
      : (attrs.media_artist ??
        attrs.media_series_name ??
        attrs.app_name ??
        hass.formatEntityState(media));
    const picture = !off && (attrs.entity_picture as string | undefined);
    return html`
      <div class="now-playing">
        <div class="row">
          <div class="art">
            ${
              picture
                ? html`<img src=${picture} alt="" />`
                : html`<ha-state-icon
                    .hass=${hass}
                    .stateObj=${media}
                  ></ha-state-icon>`
            }
          </div>
          <div class="info">
            <div class="title" dir="auto">${title}</div>
            <div class="secondary" dir="auto">${secondary}</div>
          </div>
          ${this._powerButton(keymap, "small")}
        </div>
        ${this._seek(media)}
      </div>
    `;
  }

  // Seek slider

  private get _seekColorCss(): string {
    const color = this.seekColor || "theme";
    if (color === "theme") return "var(--primary-color)";
    if (color === "art") {
      return this._artRgb
        ? rgbCss(
            adjustForTheme(this._artRgb, Boolean(this.hass?.themes?.darkMode)),
          )
        : "var(--primary-color)";
    }
    return computeCssColor(color);
  }

  private _seekAt(ev: PointerEvent, duration: number): number {
    const track = (ev.currentTarget as HTMLElement).getBoundingClientRect();
    const ratio = (ev.clientX - track.left) / track.width;
    return Math.min(1, Math.max(0, ratio)) * duration;
  }

  private _seekTo(media: HassEntity, position: number) {
    this._haptic("light");
    this.hass!.callService("media_player", "media_seek", {
      entity_id: media.entity_id,
      seek_position: Math.round(position),
    }).catch(() => this._haptic("failure"));
  }

  private _seek(media: HassEntity) {
    if (!this._seekable(media)) return nothing;
    const duration = Number(media.attributes.media_duration);
    const position =
      this._seekDrag ??
      Math.min(
        duration,
        mediaPosition(media.attributes, media.state === "playing", Date.now()),
      );
    const long = duration >= 3600;
    const percent = (position / duration) * 100;
    const label = this.hass!.localize("ui.card.media_player.track_position");
    const down = (ev: PointerEvent) => {
      if (ev.pointerType === "mouse" && ev.button !== 0) return;
      capturePointer(ev);
      this._seekDrag = this._seekAt(ev, duration);
    };
    const move = (ev: PointerEvent) => {
      if (this._seekDrag === undefined) return;
      this._seekDrag = this._seekAt(ev, duration);
    };
    const up = () => {
      if (this._seekDrag === undefined) return;
      const target = this._seekDrag;
      this._seekDrag = undefined;
      this._seekTo(media, target);
    };
    const cancel = () => {
      this._seekDrag = undefined;
    };
    const key = (ev: KeyboardEvent) => {
      const step =
        ev.key === "ArrowRight" || ev.key === "ArrowUp"
          ? SEEK_KEY_STEP
          : ev.key === "ArrowLeft" || ev.key === "ArrowDown"
            ? -SEEK_KEY_STEP
            : undefined;
      if (step === undefined) return;
      ev.preventDefault();
      ev.stopPropagation();
      this._seekTo(media, Math.min(duration, Math.max(0, position + step)));
    };
    return html`
      <div
        class=${classMap({ seek: true, dragging: this._seekDrag !== undefined })}
        style=${styleMap({ "--seek-color": this._seekColorCss })}
      >
        <div
          class="seek-track"
          role="slider"
          tabindex="0"
          aria-label=${label}
          aria-valuemin="0"
          aria-valuemax=${Math.round(duration)}
          aria-valuenow=${Math.round(position)}
          aria-valuetext=${formatMediaTime(position, long)}
          @pointerdown=${down}
          @pointermove=${move}
          @pointerup=${up}
          @pointercancel=${cancel}
          @lostpointercapture=${up}
          @keydown=${key}
        >
          <div class="seek-bar"></div>
          <div
            class="seek-fill"
            style=${styleMap({ width: `${percent}%` })}
          ></div>
          <div class="seek-thumb" style=${styleMap({ left: `${percent}%` })}>
            <span class="seek-bubble">${formatMediaTime(position, long)}</span>
          </div>
        </div>
        <div class="seek-times">
          <span>${formatMediaTime(position, long)}</span>
          <span>${formatMediaTime(duration, long)}</span>
        </div>
      </div>
    `;
  }

  private _titles = false;

  /** Notices above the keys: nothing for the clickpad, a missing device. */
  private _notices(keymap: Keymap) {
    const hass = this.hass!;
    const notices = [];
    if ((keymap.unsupported || keymap.missingDevice) && !this._titles) {
      // Integration names (`component.<domain>.title`) load on demand.
      this._titles = true;
      hass.loadBackendTranslation?.("title")?.then(() => this.requestUpdate());
    }
    if (!hasClickpad(keymap)) {
      notices.push(
        html`<ha-alert alert-type="info">
          ${
            keymap.unsupported
              ? localize(hass, "remote.no_preset", {
                  integration: integrationName(hass, keymap.unsupported),
                })
              : localize(hass, "remote.no_keys")
          }
        </ha-alert>`,
      );
    }
    if (keymap.missingDevice) {
      notices.push(
        html`<ha-alert alert-type="warning">
          ${localize(hass, "remote.missing_device", {
            integration: integrationName(hass, keymap.missingDevice),
          })}
        </ha-alert>`,
      );
    }
    return notices;
  }

  private _clickpad(keymap: Keymap) {
    if (!hasClickpad(keymap)) return nothing;
    const disabled = this._padDisabled(keymap);
    return html`
      <div
        class=${classMap({
          pad: true,
          disabled,
          [`flash-${this._flash}`]: Boolean(this._flash),
          tapped: this._tapped,
        })}
        role="button"
        tabindex=${disabled ? -1 : 0}
        aria-label=${localize(this.hass, "remote.clickpad")}
        aria-disabled=${disabled}
        @pointerdown=${this._padDown}
        @pointermove=${this._padMove}
        @pointerup=${this._padUp}
        @pointercancel=${this._padCancel}
        @lostpointercapture=${this._padCancel}
        @keydown=${this._padKey}
        @contextmenu=${(ev: Event) => ev.preventDefault()}
      >
        <div class="glow"></div>
        ${(["up", "down", "left", "right"] as const).map(
          (direction) =>
            html`<span
              class=${classMap({
                tick: true,
                [direction]: true,
                hidden: !keymap.keys[direction],
              })}
            ></span>`,
        )}
        <div class="center"></div>
        ${
          this._touch
            ? html`<div
                class="touch"
                style=${styleMap({
                  transform: `translate(${this._touch.x}px, ${this._touch.y}px)`,
                })}
              ></div>`
            : nothing
        }
      </div>
    `;
  }

  private _warned?: string;

  protected override render() {
    if (!this.hass || (!this.remote && !this.device)) return nothing;
    const hass = this.hass;
    const t = (key: Parameters<typeof localize>[1]) => localize(hass, key);
    const keymap = this._keymap;
    const unknown = keymap.unknownKeys.join(", ");
    if (unknown && unknown !== this._warned) {
      this._warned = unknown;
      console.warn(`Remote: unknown keys in remote_keys: ${unknown}`);
    }
    const muteEntity = keymap.muteEntity
      ? hass.states[keymap.muteEntity]
      : undefined;
    const muted = Boolean(muteEntity?.attributes.is_volume_muted);
    const muteLabel = hass.localize("ui.card.media_player.volume_mute");
    const tvHome = keymap.homeIcon === "tv";
    const standalonePower = !(this.showNowPlaying && this._mediaObj);
    const { keys } = keymap;
    // No key to show: no empty grid under the notice.
    const anyKey =
      keys.back ||
      keys.home ||
      keys.play_pause ||
      keys.volume_up ||
      keys.volume_down ||
      keys.mute ||
      (standalonePower && (keys.power || keys.power_on || keys.power_off));
    return html`
      ${this._nowPlaying(keymap)} ${this._notices(keymap)}
      ${this._clickpad(keymap)}
      <div
        class=${classMap({ keys: true, "no-top": !keys.back && !keys.home })}
        ?hidden=${!anyKey}
      >
        ${this._remoteButton(keymap, { key: "back" }, "back", hass.localize("ui.common.back"), "back")}
        ${this._remoteButton(
          keymap,
          { key: "home" },
          tvHome ? "tv" : "home",
          t(tvHome ? "remote.home" : "remote.home_screen"),
          "home",
        )}
        ${this._remoteButton(
          keymap,
          { key: "play_pause" },
          "play_pause",
          hass.localize("ui.card.media_player.media_play_pause"),
          "play",
        )}
        ${this._volumePill(keymap)}
        <button
          class=${classMap({
            key: true,
            mute: true,
            hidden: !keymap.keys.mute,
            on: muted,
          })}
          aria-label=${muteLabel}
          aria-pressed=${muteEntity ? muted : nothing}
          aria-hidden=${keymap.keys.mute ? nothing : "true"}
          title=${muteLabel}
          .disabled=${this._keyDisabled("mute", keymap)}
          @click=${() => this._now("mute")}
        >
          ${icon("mute")}
        </button>
        ${standalonePower ? this._powerButton(keymap, "power") : nothing}
      </div>
    `;
  }

  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      align-self: stretch;
      gap: var(--remote-gap);
      --remote-gap: var(--ha-space-6, 24px);
      --remote-key-size: 64px;
      --remote-pad-size: 260px;
      --remote-surface: var(--disabled-color);
      --remote-surface-opacity: 0.2;
      -webkit-tap-highlight-color: transparent;
    }
    /*
     * Phones: the whole remote fits in the bottom sheet without scrolling
     * (the clickpad and keys follow the screen height).
     */
    @media (max-height: 900px) {
      :host {
        --remote-gap: var(--ha-space-4, 16px);
        --remote-key-size: clamp(48px, 6.8vh, 64px);
        --remote-pad-size: clamp(180px, 27vh, 260px);
      }
    }
    .icon {
      width: 28px;
      height: 28px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    /* Now playing */
    .now-playing {
      align-self: stretch;
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-1, 4px);
      padding: var(--ha-space-2, 8px);
      border-radius: var(--ha-border-radius-xl, 18px);
      position: relative;
      isolation: isolate;
    }
    .now-playing::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: var(--remote-surface);
      opacity: calc(var(--remote-surface-opacity) * 0.6);
    }
    .now-playing .row {
      display: flex;
      align-items: center;
      gap: var(--ha-space-3, 12px);
    }
    .art {
      flex: none;
      width: 44px;
      height: 44px;
      border-radius: var(--ha-border-radius-md, 8px);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
    }
    .art img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    /*
     * Each text follows its own direction ("Apple TV+" in Hebrew) but stays
     * on the side of the cover.
     */
    .info {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    .title,
    .secondary {
      max-width: 100%;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .title {
      font-weight: var(--ha-font-weight-medium, 500);
    }
    .secondary {
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s, 12px);
    }

    /* Seek slider: thin track and round thumb like the native media player. */
    .seek {
      direction: ltr;
      padding: 0 var(--ha-space-1, 4px);
    }
    .seek-track {
      position: relative;
      height: 24px;
      cursor: pointer;
      outline: none;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
    }
    .seek-bar,
    .seek-fill {
      position: absolute;
      left: 0;
      top: 10px;
      height: 4px;
      border-radius: 2px;
    }
    .seek-bar {
      right: 0;
      background: var(--seek-color);
      opacity: 0.24;
    }
    .seek-fill {
      background: var(--seek-color);
    }
    .seek-thumb {
      position: absolute;
      top: 4px;
      width: 16px;
      height: 16px;
      margin-left: -8px;
      border-radius: 50%;
      background: var(--seek-color);
      transition: scale 120ms ease-out;
    }
    .seek-track:focus-visible .seek-thumb {
      box-shadow:
        0 0 0 3px var(--card-background-color, #fff),
        0 0 0 5px var(--seek-color);
    }
    .seek.dragging .seek-thumb {
      scale: 1.25;
    }
    .seek-bubble {
      position: absolute;
      bottom: 22px;
      left: 50%;
      translate: -50% 0;
      padding: 2px 8px;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--seek-color);
      color: var(--text-primary-color, #fff);
      font-size: var(--ha-font-size-s, 12px);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      transition: opacity 120ms ease-out;
    }
    .seek.dragging .seek-bubble {
      opacity: 1;
    }
    .seek-times {
      display: flex;
      justify-content: space-between;
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-xs, 11px);
      font-variant-numeric: tabular-nums;
    }

    /* Clickpad */
    .pad {
      position: relative;
      box-sizing: border-box;
      width: min(100%, var(--remote-pad-size));
      aspect-ratio: 1;
      border-radius: 50%;
      cursor: pointer;
      outline: none;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      isolation: isolate;
      overflow: hidden;
    }
    .pad::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -2;
      border-radius: inherit;
      background: var(--remote-surface);
      opacity: var(--remote-surface-opacity);
      transition: opacity 180ms ease-in-out;
    }
    .pad:not(.disabled):hover::before {
      opacity: calc(var(--remote-surface-opacity) * 1.5);
    }
    .pad:focus-visible {
      box-shadow: 0 0 0 2px var(--primary-color);
    }
    .pad.disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .center {
      position: absolute;
      inset: 23%;
      border-radius: 50%;
      background: var(--card-background-color, var(--ha-color-surface-default));
      box-shadow: inset 0 0 0 1px var(--divider-color);
      transition:
        scale 120ms ease-out,
        background-color 120ms ease-out;
    }
    .pad.tapped .center {
      scale: 0.97;
    }
    .tick {
      position: absolute;
      width: 6px;
      height: 6px;
      margin: -3px;
      border-radius: 50%;
      background: var(--secondary-text-color);
      opacity: 0.6;
      transition:
        opacity 120ms ease-out,
        scale 120ms ease-out;
    }
    .tick.up {
      left: 50%;
      top: 11.5%;
    }
    .tick.down {
      left: 50%;
      top: 88.5%;
    }
    .tick.left {
      top: 50%;
      left: 11.5%;
    }
    .tick.right {
      top: 50%;
      left: 88.5%;
    }
    .pad.flash-up .tick.up,
    .pad.flash-down .tick.down,
    .pad.flash-left .tick.left,
    .pad.flash-right .tick.right {
      opacity: 1;
      scale: 1.6;
    }
    /* Ring pressed: light toward the pressed side. */
    .glow {
      position: absolute;
      z-index: -1;
      width: 46%;
      height: 46%;
      left: 27%;
      top: 27%;
      border-radius: 50%;
      background: var(--primary-color);
      opacity: 0;
      filter: blur(18px);
      transition: opacity 180ms ease-out;
      pointer-events: none;
    }
    .pad.flash-up .glow {
      opacity: 0.35;
      transform: translateY(-62%);
    }
    .pad.flash-down .glow {
      opacity: 0.35;
      transform: translateY(62%);
    }
    .pad.flash-left .glow {
      opacity: 0.35;
      transform: translateX(-62%);
    }
    .pad.flash-right .glow {
      opacity: 0.35;
      transform: translateX(62%);
    }
    /* Finger on the center. */
    .touch {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 44px;
      height: 44px;
      margin: -22px;
      border-radius: 50%;
      background: var(--primary-color);
      opacity: 0.25;
      pointer-events: none;
    }

    /* Buttons, laid out like the Siri Remote, also in RTL languages. */
    .keys[hidden] {
      display: none;
    }
    /* No back or home: no empty row above the others. */
    .keys.no-top {
      grid-template-rows: 0 repeat(2, var(--remote-key-size));
      margin-top: calc(-1 * var(--ha-space-4, 16px));
    }
    .keys {
      direction: ltr;
      display: grid;
      grid-template-columns: var(--remote-key-size) var(--remote-key-size);
      grid-template-rows: repeat(3, var(--remote-key-size));
      grid-auto-rows: var(--remote-key-size);
      gap: var(--ha-space-4, 16px) var(--ha-space-10, 40px);
      justify-content: center;
      color: var(--primary-text-color);
    }
    .key {
      position: relative;
      isolation: isolate;
      width: var(--remote-key-size);
      height: var(--remote-key-size);
      padding: 0;
      border: none;
      border-radius: 50%;
      background: none;
      color: inherit;
      font: inherit;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      outline: none;
      touch-action: manipulation;
      user-select: none;
      -webkit-user-select: none;
      transition: scale 120ms ease-out;
    }
    .key::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: var(--remote-surface);
      opacity: var(--remote-surface-opacity);
      transition: opacity 120ms ease-out;
    }
    .key:not(:disabled):hover::before {
      opacity: calc(var(--remote-surface-opacity) * 1.5);
    }
    .key:not(:disabled):active::before {
      opacity: calc(var(--remote-surface-opacity) * 2.5);
    }
    .key:not(:disabled):active {
      scale: 0.94;
    }
    .key:focus-visible {
      box-shadow: 0 0 0 2px var(--primary-color);
    }
    .key:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .key.hidden,
    .volume.hidden,
    .tick.hidden {
      visibility: hidden;
    }
    ha-alert {
      align-self: stretch;
    }
    .key.on {
      color: var(--primary-color);
    }
    /* Power while the device is on: filled, like an active native button. */
    .key.power-on {
      color: var(--text-primary-color, #fff);
    }
    /*
     * The color is free, so the icon is white only where it gets a contrast
     * of 3:1 (luminance up to 0.3) and black on anything lighter.
     */
    @supports (color: color(from red xyz-d65 x y z)) {
      .key.power-on {
        --on-power: clamp(0, (0.3 - y) * 1000, 1);
        color: color(
          from var(--power-color) xyz-d65 calc(0.9505 * var(--on-power))
            var(--on-power) calc(1.089 * var(--on-power)) / 1
        );
      }
    }
    .key.power-on::before {
      background: var(--power-color);
      opacity: 1;
    }
    .key.power-on:not(:disabled):hover::before {
      opacity: 0.9;
    }
    .key.power-on:not(:disabled):active::before {
      opacity: 0.8;
    }
    .key.small {
      flex: none;
      width: 40px;
      height: 40px;
    }
    .key.small .icon {
      width: 22px;
      height: 22px;
    }
    .back {
      grid-area: 1 / 1;
    }
    .home {
      grid-area: 1 / 2;
    }
    .play {
      grid-area: 2 / 1;
    }
    .mute {
      grid-area: 3 / 1;
    }
    /* Power with no media player (IR remotes): its own row, centered. */
    .key.power {
      grid-area: 4 / 1 / 5 / 3;
      justify-self: center;
    }
    /*
     * One pill for both volume keys, each half rounded on its own side. A
     * swipe stretches it toward where the volume goes (elastic).
     */
    .volume {
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      transition: scale 220ms cubic-bezier(0.2, 0.9, 0.3, 1.3);
      grid-area: 2 / 2 / 4 / 3;
      display: flex;
      flex-direction: column;
    }
    .volume .key {
      flex: 1;
      height: auto;
    }
    /* Halves of one pill: shrinking one would open a gap. */
    .volume .key:not(:disabled):active {
      scale: none;
    }
    /* Pressed look follows the gesture: gone as soon as a swipe starts. */
    .volume .key:not(:disabled):active::before {
      opacity: var(--remote-surface-opacity);
    }
    .volume .key.pressed::before {
      opacity: calc(var(--remote-surface-opacity) * 2.5);
    }
    .volume .icon {
      transition: opacity 150ms ease-out;
    }
    .volume .key.dim .icon {
      opacity: 0.35;
    }
    .volume.moving-up {
      transform-origin: bottom;
      scale: 1 1.06;
    }
    .volume.moving-down {
      transform-origin: top;
      scale: 1 1.06;
    }
    @media (prefers-reduced-motion: reduce) {
      .volume,
      .volume.moving-up,
      .volume.moving-down {
        scale: none;
        transition: none;
      }
    }
    .volume .key:first-child {
      border-radius: calc(var(--remote-key-size) / 2)
        calc(var(--remote-key-size) / 2) 0 0;
    }
    .volume .key:last-child {
      border-radius: 0 0 calc(var(--remote-key-size) / 2)
        calc(var(--remote-key-size) / 2);
    }
  `;
}

if (!customElements.get(REMOTE_CONTROL_TAG)) {
  customElements.define(REMOTE_CONTROL_TAG, MoreInfoRemoteControl);
}
