/**
 * Keymap of the remote control: what each key calls, from the `remote_keys`
 * of the card, the preset of the integration and the media player of the
 * device (play / pause, volume, mute and power where it supports them).
 * Pure: the remote control resolves it again before each call, so it always
 * follows the current state (features, power, mute).
 */
import type { HassEntity, HomeAssistant } from "../ha/types";
import {
  platformOf,
  REMOTE_KEYS,
  REMOTE_PROFILES,
  type PresetKey,
  type RemoteKey,
  type RemoteOptions,
  type RemoteProfile,
} from "./remote-profiles";

/** `MediaPlayerEntityFeature` (`homeassistant/components/media_player/const.py`). */
export const MediaFeature = {
  PAUSE: 1,
  SEEK: 2,
  VOLUME_SET: 4,
  VOLUME_MUTE: 8,
  TURN_ON: 128,
  TURN_OFF: 256,
  VOLUME_STEP: 1024,
  PLAY: 16384,
} as const;

/** One key in `remote_keys`, as written in YAML. */
export type RemoteKeyValue = string | string[] | false | RemoteKeyAction;

export interface RemoteKeyAction {
  /** `remote.send_command` command(s)… */
  command?: string | string[];
  /** …with this `device` (Harmony, Broadlink); default `remote_device`. */
  device?: string;
  /** …or any action (`domain.service`). */
  perform_action?: string;
  /** Older name of `perform_action`. */
  service?: string;
  /** `perform-action`: the shape HA's action selector saves. */
  action?: string;
  target?: Record<string, unknown>;
  data?: Record<string, unknown>;
  /**
   * Long press. Unset: the preset decides. `true`: the key with `hold_secs`.
   * `false`: a normal press. Anything else: what a long press sends instead.
   */
  hold?: boolean | string | string[] | Omit<RemoteKeyAction, "hold">;
}

/** One service call of a key. */
export interface KeyCall {
  domain: string;
  service: string;
  data: Record<string, unknown>;
  target?: { entity_id?: string | string[]; [key: string]: unknown };
}

export interface ResolvedKey {
  call: KeyCall;
  /** Long press: the same call with `hold_secs`, or another call. */
  hold?: "hold_secs" | KeyCall;
}

export interface Keymap {
  /** Preset in use. */
  profile?: RemoteProfile;
  /** Integration (or `remote_profile`) with no preset, for the notice. */
  unsupported?: string;
  keys: Partial<Record<RemoteKey, ResolvedKey>>;
  homeIcon: "tv" | "home";
  /** Media player whose mute the mute key toggles (it shows the state). */
  muteEntity?: string;
  /** Integration whose remote needs `remote_device` and has none. */
  missingDevice?: string;
  /** Names in `remote_keys` that aren't keys. */
  unknownKeys: string[];
}

export interface KeymapContext {
  /** `remote.*` entity of `remote.send_command`. */
  remote?: string;
  /** Media player of the device: presets without a remote drive it. */
  device?: string;
  /** Media player shown with the remote: play / pause, power, volume. */
  mediaPlayer?: string;
  /** Media player that takes the volume and mute instead. */
  audioEntity?: string;
  options: Omit<RemoteOptions, "remote">;
}

/** Integrations whose `send_command` needs a `device`. */
export const DEVICE_PLATFORMS = ["harmony", "broadlink"];

export const supports = (
  stateObj: HassEntity | undefined,
  feature: number,
): boolean =>
  ((Number(stateObj?.attributes.supported_features) || 0) & feature) ===
  feature;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isCommand = (value: unknown): value is string | string[] =>
  (typeof value === "string" && value.length > 0) ||
  (Array.isArray(value) &&
    value.length > 0 &&
    value.every((item) => typeof item === "string"));

const mediaCall = (entityId: string, service: string): KeyCall => ({
  domain: "media_player",
  service,
  data: {},
  target: { entity_id: entityId },
});

export const isSendCommand = (call: KeyCall): boolean =>
  call.domain === "remote" && call.service === "send_command";

/** Entity a call goes to, if one: its availability enables the key. */
export const callEntity = (call: KeyCall): string | undefined => {
  const target = call.target?.entity_id ?? call.data.entity_id;
  return typeof target === "string" ? target : undefined;
};

class Resolver {
  private readonly _remotePlatform: string | undefined;
  private readonly _devicePlatform: string | undefined;

  public constructor(
    private readonly _hass: HomeAssistant,
    private readonly _ctx: KeymapContext,
    readonly profile: RemoteProfile | undefined,
  ) {
    this._remotePlatform = platformOf(_hass, _ctx.remote);
    this._devicePlatform = platformOf(_hass, _ctx.device);
  }

  private get _media(): string | undefined {
    return this._ctx.mediaPlayer ?? this._ctx.device;
  }

  public state(entityId: string | undefined): HassEntity | undefined {
    return entityId ? this._hass.states[entityId] : undefined;
  }

  private _sendCommand(
    command: string | string[],
    device = this._ctx.options.remote_device,
  ): KeyCall | undefined {
    if (!this._ctx.remote) return undefined;
    return {
      domain: "remote",
      service: "send_command",
      data: { command, ...(device ? { device } : {}) },
      target: { entity_id: this._ctx.remote },
    };
  }

  /**
   * An action. Without a target: `remote.*` actions go to the remote,
   * `media_player.*` and those of the device's own integration (`webostv`,
   * `androidtv`, `kodi`…) to its media player; others (scripts, buttons)
   * set their own.
   */
  private _action(
    action: string,
    data: Record<string, unknown> = {},
    target?: Record<string, unknown>,
  ): KeyCall | undefined {
    const [domain, service] = action.split(".", 2);
    if (!domain || !service) return undefined;
    let own: KeyCall["target"] = target;
    if (!own && data.entity_id === undefined) {
      const device = this._ctx.device ?? this._media;
      if (domain === "remote" && this._ctx.remote) {
        own = { entity_id: this._ctx.remote };
      } else if (
        device &&
        (domain === "media_player" ||
          domain === this._devicePlatform ||
          domain === this._remotePlatform)
      ) {
        own = { entity_id: device };
      }
    }
    return {
      domain,
      service,
      data: { ...data },
      ...(own ? { target: own } : {}),
    };
  }

  private _preset(key: PresetKey): KeyCall | undefined {
    return typeof key === "string"
      ? this._sendCommand(key)
      : this._action(key.perform_action, key.data);
  }

  /** A `remote_keys` value (not `false`) as a call. */
  public user(value: unknown): KeyCall | undefined {
    if (isCommand(value)) return this._sendCommand(value);
    if (!isObject(value)) return undefined;
    if (isCommand(value.command)) {
      return this._sendCommand(
        value.command,
        typeof value.device === "string"
          ? value.device
          : this._ctx.options.remote_device,
      );
    }
    const action = value.perform_action ?? value.service;
    if (typeof action !== "string") return undefined;
    return this._action(
      action,
      isObject(value.data) ? value.data : undefined,
      isObject(value.target) ? value.target : undefined,
    );
  }

  private _holdOf(
    key: RemoteKey,
    call: KeyCall,
    value: unknown,
  ): ResolvedKey["hold"] {
    const hold = isObject(value) ? value.hold : undefined;
    if (hold === false) return undefined;
    if (hold === true) return isSendCommand(call) ? "hold_secs" : undefined;
    if (hold !== undefined) return this.user(hold);
    return isSendCommand(call) && this.profile?.holdable.includes(key)
      ? "hold_secs"
      : undefined;
  }

  /** `remote_keys` (`false` hides the key), else the preset. */
  public own(key: RemoteKey): ResolvedKey | false | undefined {
    const value = this._ctx.options.remote_keys?.[key];
    if (value === false) return false;
    if (value !== undefined && value !== null) {
      const call = this.user(value);
      return call ? { call, hold: this._holdOf(key, call, value) } : undefined;
    }
    return this.preset(key);
  }

  public preset(key: RemoteKey): ResolvedKey | undefined {
    const presetKey = this.profile?.keys[key];
    const call = presetKey === undefined ? undefined : this._preset(presetKey);
    return call
      ? { call, hold: this._holdOf(key, call, undefined) }
      : undefined;
  }

  /** The key of `remote_keys` only (`false`: hidden). */
  public override(key: RemoteKey): ResolvedKey | false | undefined {
    const value = this._ctx.options.remote_keys?.[key];
    if (value === false) return false;
    if (value === undefined || value === null) return undefined;
    const call = this.user(value);
    return call ? { call, hold: this._holdOf(key, call, value) } : undefined;
  }

  /** A service of the media player shown with the remote, if it has it. */
  public media(service: string, feature: number, entityId = this._media) {
    return entityId && supports(this.state(entityId), feature)
      ? { call: mediaCall(entityId, service) }
      : undefined;
  }
}

/** Preset of the keymap, or the integration (or id) that has none. */
export const presetFor = (
  hass: HomeAssistant,
  ctx: KeymapContext,
): { profile?: RemoteProfile; unsupported?: string } => {
  const forced = ctx.options.remote_profile;
  if (forced === "none") return {};
  if (forced && forced !== "auto") {
    const profile = REMOTE_PROFILES[forced];
    return profile ? { profile } : { unsupported: forced };
  }
  const platform =
    platformOf(hass, ctx.remote) ??
    (ctx.remote ? undefined : platformOf(hass, ctx.device));
  if (!platform) return {};
  const profile = REMOTE_PROFILES[platform];
  // A preset that drives the media player is only for its own media player.
  if (profile && (profile.via === "remote") === Boolean(ctx.remote)) {
    return { profile };
  }
  return { unsupported: platform };
};

/** First key that resolves (`false` ends the search: hidden). */
const first = (
  ...steps: (() => ResolvedKey | false | undefined)[]
): ResolvedKey | undefined => {
  for (const step of steps) {
    const key = step();
    if (key === false) return undefined;
    if (key) return key;
  }
  return undefined;
};

export const resolveKeymap = (
  hass: HomeAssistant,
  ctx: KeymapContext,
): Keymap => {
  const { profile, unsupported } = presetFor(hass, ctx);
  const r = new Resolver(hass, ctx, profile);
  const keys: Keymap["keys"] = {};
  const audio = ctx.audioEntity;
  const sound = audio ?? ctx.mediaPlayer ?? ctx.device;
  const stateful =
    sound && supports(r.state(sound), MediaFeature.VOLUME_MUTE)
      ? sound
      : undefined;
  const userKeys = ctx.options.remote_keys ?? {};

  for (const key of [
    "up",
    "down",
    "left",
    "right",
    "select",
    "back",
    "home",
  ] as const) {
    keys[key] = first(() => r.own(key));
  }
  keys.play_pause = first(
    () => r.own("play_pause"),
    () => r.media("media_play_pause", MediaFeature.PLAY | MediaFeature.PAUSE),
  );
  for (const key of ["volume_up", "volume_down"] as const) {
    keys[key] = first(
      () => r.override(key),
      () => (audio ? { call: mediaCall(audio, key) } : undefined),
      () => r.preset(key),
      () =>
        r.media(key, MediaFeature.VOLUME_STEP) ??
        r.media(key, MediaFeature.VOLUME_SET),
    );
  }
  const muteOverride = r.override("mute");
  keys.mute = first(
    () => muteOverride,
    () =>
      stateful
        ? {
            call: {
              ...mediaCall(stateful, "volume_mute"),
              data: {
                is_volume_muted: !r.state(stateful)?.attributes.is_volume_muted,
              },
            },
          }
        : undefined,
    () => r.preset("mute"),
  );
  const toggle = first(() => r.own("power"));
  keys.power = toggle;
  keys.power_on = first(
    () => r.override("power_on"),
    () => r.override("power"),
    () => r.media("turn_on", MediaFeature.TURN_ON),
    () => r.preset("power_on"),
    () => r.preset("power"),
  );
  keys.power_off = first(
    () => r.override("power_off"),
    () => r.override("power"),
    () => r.media("turn_off", MediaFeature.TURN_OFF),
    () => r.preset("power_off"),
    () => r.preset("power"),
  );

  const remotePlatform = platformOf(hass, ctx.remote);
  const devices = [
    ctx.options.remote_device,
    ...Object.values(userKeys).map((value) =>
      isObject(value) ? value.device : undefined,
    ),
  ];
  const commands = Object.values(keys).flatMap((key) =>
    key && isSendCommand(key.call) ? [key.call.data.command].flat() : [],
  );
  const missingDevice =
    remotePlatform &&
    DEVICE_PLATFORMS.includes(remotePlatform) &&
    !devices.some(Boolean) &&
    // Broadlink sends `b64:` codes without a device.
    (remotePlatform === "harmony" ||
      commands.some((command) => !String(command).startsWith("b64:")))
      ? remotePlatform
      : undefined;

  return {
    profile,
    unsupported,
    keys,
    homeIcon: profile?.homeIcon ?? "home",
    muteEntity: muteOverride === undefined ? stateful : undefined,
    missingDevice,
    unknownKeys: Object.keys(userKeys).filter(
      (name) => !REMOTE_KEYS.includes(name as RemoteKey),
    ),
  };
};

/** Whether the clickpad has something to send. */
export const hasClickpad = (keymap: Keymap): boolean =>
  (["up", "down", "left", "right", "select"] as const).some(
    (key) => keymap.keys[key],
  );

/**
 * Integration name for the notices: HA's title (backend `title`
 * translations), else the domain in words.
 */
export const integrationName = (
  hass: HomeAssistant,
  domain: string,
): string => {
  const key = `component.${domain}.title`;
  const title = hass.localize(key);
  if (title && title !== key) return title;
  const words = domain.replace(/_/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
};
