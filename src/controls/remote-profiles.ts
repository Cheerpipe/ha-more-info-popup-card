/**
 * What the remote control sends to each kind of device (its key preset), and
 * how it finds the remote entity of a media player (and the other way round)
 * through the device they share in the registry.
 *
 * Presets are keyed by integration domain (the entity registry `platform`).
 * Each command was checked against the integration in Home Assistant
 * 2026.12 (`homeassistant/components/<domain>/remote.py`) and its library.
 */
import { computeDomain } from "../ha/entity";
import type { HomeAssistant } from "../ha/types";

/** Keys of the remote, named after what they do. */
export type RemoteKey =
  | "up"
  | "down"
  | "left"
  | "right"
  | "select"
  | "back"
  | "home"
  | "play_pause"
  | "volume_up"
  | "volume_down"
  | "mute"
  /** Power toggle (IR remotes): used when `power_on` / `power_off` aren't. */
  | "power"
  | "power_on"
  | "power_off";

export const REMOTE_KEYS: readonly RemoteKey[] = [
  "up",
  "down",
  "left",
  "right",
  "select",
  "back",
  "home",
  "play_pause",
  "volume_up",
  "volume_down",
  "mute",
  "power",
  "power_on",
  "power_off",
];

/**
 * A key of a preset: a `remote.send_command` command, or an action (whose
 * target follows the rule of `remote-keymap.ts`).
 */
export type PresetKey =
  string | { perform_action: string; data?: Record<string, unknown> };

export interface RemoteProfile {
  /** Integration domain. */
  id: string;
  /**
   * Entity the keys go to: the integration's `remote.*` entity, or its media
   * player for integrations without one (the keys are then actions).
   */
  via: "remote" | "media_player";
  keys: Partial<Record<RemoteKey, PresetKey>>;
  /** Keys that take a long press (`hold_secs`). */
  holdable: readonly RemoteKey[];
  /** Icon of the home key: the TV glyph of the Siri Remote, or a house. */
  homeIcon: "tv" | "home";
}

const ARROWS: readonly RemoteKey[] = ["up", "down", "left", "right"];

/**
 * `apple_tv`: pyatv `RemoteControl` methods, plus `turn_on` / `turn_off`
 * (its power interface). Arrows, select, menu and home take
 * `InputAction.Hold` when `hold_secs >= 1` (holding TV opens Control
 * Center, holding select the context menu); other commands can't be held.
 */
const APPLE_TV: RemoteProfile = {
  id: "apple_tv",
  via: "remote",
  keys: {
    up: "up",
    down: "down",
    left: "left",
    right: "right",
    select: "select",
    back: "menu",
    home: "home",
    play_pause: "play_pause",
    volume_up: "volume_up",
    volume_down: "volume_down",
    power_on: "turn_on",
    power_off: "turn_off",
  },
  holdable: [...ARROWS, "select", "back", "home"],
  homeIcon: "tv",
};

/**
 * `samsungtv`: Samsung key codes over the websocket. No long press. No
 * play / pause toggle (`KEY_PLAY` only resumes) and `KEY_POWERON` can't wake
 * a TV whose socket is closed, so play / pause and power go through the
 * media player (its `media_play_pause`, the "turn on" trigger, the Frame TV
 * aware `turn_off`).
 */
const SAMSUNG_TV: RemoteProfile = {
  id: "samsungtv",
  via: "remote",
  keys: {
    up: "KEY_UP",
    down: "KEY_DOWN",
    left: "KEY_LEFT",
    right: "KEY_RIGHT",
    select: "KEY_ENTER",
    back: "KEY_RETURN",
    home: "KEY_HOME",
    volume_up: "KEY_VOLUP",
    volume_down: "KEY_VOLDOWN",
    mute: "KEY_MUTE",
  },
  holdable: [],
  homeIcon: "home",
};

/**
 * `androidtv_remote` (Android TV Remote protocol v2: NVIDIA Shield, Google
 * TV Streamer, Chromecast with Google TV): `RemoteKeyCode` names. Any key
 * takes a long press (START_LONG, `hold_secs`, END_LONG).
 */
const ANDROID_TV_REMOTE: RemoteProfile = {
  id: "androidtv_remote",
  via: "remote",
  keys: {
    up: "DPAD_UP",
    down: "DPAD_DOWN",
    left: "DPAD_LEFT",
    right: "DPAD_RIGHT",
    select: "DPAD_CENTER",
    back: "BACK",
    home: "HOME",
    play_pause: "MEDIA_PLAY_PAUSE",
    volume_up: "VOLUME_UP",
    volume_down: "VOLUME_DOWN",
    mute: "VOLUME_MUTE",
    power: "POWER",
  },
  holdable: ["select", "back", "home"],
  homeIcon: "home",
};

/**
 * `androidtv` (Android Debug Bridge: Fire TV, Android TV over ADB): names
 * of python-androidtv `KEYS`, anything else runs as a shell command. No long
 * press. `KEYS` has no play / pause, so it is its key event (85).
 */
const ANDROID_TV_ADB: RemoteProfile = {
  id: "androidtv",
  via: "remote",
  keys: {
    up: "UP",
    down: "DOWN",
    left: "LEFT",
    right: "RIGHT",
    select: "CENTER",
    back: "BACK",
    home: "HOME",
    play_pause: "input keyevent 85",
    volume_up: "VOLUME_UP",
    volume_down: "VOLUME_DOWN",
    mute: "MUTE",
    power_on: "WAKEUP",
    power_off: "SLEEP",
  },
  holdable: [],
  homeIcon: "home",
};

/** `roku`: ECP keys. `play` toggles; no long press. */
const ROKU: RemoteProfile = {
  id: "roku",
  via: "remote",
  keys: {
    up: "up",
    down: "down",
    left: "left",
    right: "right",
    select: "select",
    back: "back",
    home: "home",
    play_pause: "play",
    volume_up: "volume_up",
    volume_down: "volume_down",
    mute: "volume_mute",
    power_on: "poweron",
    power_off: "poweroff",
  },
  holdable: [],
  homeIcon: "home",
};

const webosButton = (button: string): PresetKey => ({
  perform_action: "webostv.button",
  data: { button },
});

/**
 * `webostv` has no remote entity: `webostv.button` on its media player.
 * Play / pause, volume and power come from the media player itself.
 */
const LG_WEBOS: RemoteProfile = {
  id: "webostv",
  via: "media_player",
  keys: {
    up: webosButton("UP"),
    down: webosButton("DOWN"),
    left: webosButton("LEFT"),
    right: webosButton("RIGHT"),
    select: webosButton("ENTER"),
    back: webosButton("BACK"),
    home: webosButton("HOME"),
    mute: webosButton("MUTE"),
  },
  holdable: [],
  homeIcon: "home",
};

export const REMOTE_PROFILES: Partial<Record<string, RemoteProfile>> =
  Object.fromEntries(
    [
      APPLE_TV,
      SAMSUNG_TV,
      ANDROID_TV_REMOTE,
      ANDROID_TV_ADB,
      ROKU,
      LG_WEBOS,
    ].map((profile) => [profile.id, profile]),
  );

/** Ids of the presets, in the order the editor lists them. */
export const REMOTE_PROFILE_IDS = Object.keys(REMOTE_PROFILES);

export const platformOf = (
  hass: HomeAssistant,
  entityId: string | undefined,
): string | undefined =>
  entityId ? (hass.entities?.[entityId]?.platform ?? undefined) : undefined;

/** Preset of the integration of `entityId`, if it has one. */
const profileOf = (
  hass: HomeAssistant,
  entityId: string,
): RemoteProfile | undefined =>
  REMOTE_PROFILES[platformOf(hass, entityId) ?? ""];

/** Entity of `domain` on the same device as `entityId`. */
const sibling = (
  hass: HomeAssistant,
  entityId: string,
  domain: string,
): string | undefined => {
  const entry = hass.entities?.[entityId];
  if (!entry?.device_id) return undefined;
  return Object.values(hass.entities).find(
    (other) =>
      other.device_id === entry.device_id &&
      other.platform === entry.platform &&
      computeDomain(other.entity_id) === domain &&
      hass.states[other.entity_id] !== undefined,
  )?.entity_id;
};

/** Remote of a media player whose integration has a preset. */
export const companionRemote = (
  hass: HomeAssistant,
  mediaPlayerId: string,
): string | undefined => {
  if (profileOf(hass, mediaPlayerId)?.via !== "remote") return undefined;
  return sibling(hass, mediaPlayerId, "remote");
};

/** Media player of an integration whose preset drives the media player. */
const drivenMediaPlayer = (
  hass: HomeAssistant,
  mediaPlayerId: string,
): boolean =>
  hass.states[mediaPlayerId] !== undefined &&
  profileOf(hass, mediaPlayerId)?.via === "media_player";

/**
 * Entities the `remote` option can point to, for the editor: every remote,
 * and the media players of supported integrations (that have a remote, or
 * whose preset drives the media player itself).
 */
export const remoteChoices = (hass: HomeAssistant): string[] =>
  Object.keys(hass.states)
    .filter((entityId) => {
      const domain = computeDomain(entityId);
      if (domain === "remote") return true;
      return (
        domain === "media_player" &&
        (Boolean(companionRemote(hass, entityId)) ||
          drivenMediaPlayer(hass, entityId))
      );
    })
    .sort();

/** `power_color` when unset: the color of the seek slider and the mute key. */
export const DEFAULT_POWER_COLOR = "primary";

/** Media player of the device of a remote (now playing, power, mute). */
export const companionMediaPlayer = (
  hass: HomeAssistant,
  remoteId: string,
): string | undefined => sibling(hass, remoteId, "media_player");

/**
 * Remote shown with a media player for its `remote` option: `auto` (the
 * default) finds the remote of supported integrations, `none` hides it, a
 * `remote.*` entity uses that remote, and another media player uses the
 * remote of its device. The last one is for media players with no device of
 * their own that front a box (`universal`, groups, templates).
 */
export const resolveRemote = (
  hass: HomeAssistant | undefined,
  mediaPlayerId: string,
  option: string | undefined,
): string | undefined => {
  if (!hass || option === "none") return undefined;
  if (option && option !== "auto") {
    return computeDomain(option) === "media_player"
      ? sibling(hass, option, "remote")
      : option;
  }
  return companionRemote(hass, mediaPlayerId);
};

/** Options of the state card the remote reads. */
export interface RemoteOptions {
  remote?: string;
  remote_profile?: string;
  remote_device?: string;
  remote_keys?: Partial<Record<string, unknown>>;
}

/** What a media player's remote drives. */
export interface RemoteTarget {
  /** `remote.*` entity of `remote.send_command`, if there is one. */
  remote?: string;
  /**
   * Media player of the device: the one presets without a remote entity
   * drive, and that takes the actions of its own integration.
   */
  device?: string;
}

/**
 * The remote of a media player, or undefined when it has none: the remote
 * entity of `resolveRemote`; else, for presets without a remote entity
 * (webOS) or keys set in YAML, the media player of the `remote` option or
 * the card's own.
 */
export const remoteTarget = (
  hass: HomeAssistant | undefined,
  mediaPlayerId: string,
  options: RemoteOptions,
): RemoteTarget | undefined => {
  if (!hass || options.remote === "none") return undefined;
  const option = options.remote;
  const optionPlayer =
    option && option !== "auto" && computeDomain(option) === "media_player"
      ? option
      : undefined;
  const device =
    optionPlayer ?? (option && option !== "auto" ? undefined : mediaPlayerId);
  const remote = resolveRemote(hass, mediaPlayerId, option);
  if (remote) return { remote, device: device ?? mediaPlayerId };
  if (!device || !hass.states[device]) return undefined;
  const forced = options.remote_profile;
  const preset =
    forced && forced !== "auto" && forced !== "none"
      ? REMOTE_PROFILES[forced]
      : forced === "none"
        ? undefined
        : profileOf(hass, device);
  const hasKeys = Object.keys(options.remote_keys ?? {}).length > 0;
  return preset?.via === "media_player" || hasKeys ? { device } : undefined;
};
