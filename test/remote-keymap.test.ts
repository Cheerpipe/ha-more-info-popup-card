import { describe, expect, it } from "vitest";
import {
  hasClickpad,
  MediaFeature,
  resolveKeymap,
  type KeymapContext,
} from "../src/controls/remote-keymap";
import type { HomeAssistant } from "../src/ha/types";

interface Entity {
  platform?: string;
  device_id?: string;
  state?: string;
  features?: number;
  attributes?: Record<string, unknown>;
}

const hass = (entities: Record<string, Entity>): HomeAssistant =>
  ({
    entities: Object.fromEntries(
      Object.entries(entities).map(([id, e]) => [
        id,
        { entity_id: id, platform: e.platform, device_id: e.device_id },
      ]),
    ),
    states: Object.fromEntries(
      Object.entries(entities).map(([id, e]) => [
        id,
        {
          entity_id: id,
          state: e.state ?? "on",
          attributes: {
            ...(e.features !== undefined
              ? { supported_features: e.features }
              : {}),
            ...e.attributes,
          },
        },
      ]),
    ),
    localize: (key: string) => key,
  }) as unknown as HomeAssistant;

const send = (remote: string, command: unknown, extra = {}) => ({
  domain: "remote",
  service: "send_command",
  data: { command, ...extra },
  target: { entity_id: remote },
});

const media = (entity: string, service: string, data = {}) => ({
  domain: "media_player",
  service,
  data,
  target: { entity_id: entity },
});

const PLAY_PAUSE = MediaFeature.PLAY | MediaFeature.PAUSE;

const ctx = (
  remote: string | undefined,
  mediaPlayer: string | undefined,
  options: KeymapContext["options"] = {},
  extra: Partial<KeymapContext> = {},
): KeymapContext => ({
  remote,
  device: mediaPlayer,
  mediaPlayer,
  options,
  ...extra,
});

describe("Apple TV keymap", () => {
  const home = hass({
    "remote.atv": { platform: "apple_tv" },
    "media_player.atv": {
      platform: "apple_tv",
      features: MediaFeature.TURN_ON | MediaFeature.TURN_OFF | PLAY_PAUSE,
    },
  });
  const keymap = resolveKeymap(home, ctx("remote.atv", "media_player.atv"));

  it("sends the same commands as before", () => {
    expect(keymap.profile?.id).toBe("apple_tv");
    expect(keymap.keys.up).toEqual({
      call: send("remote.atv", "up"),
      hold: "hold_secs",
    });
    expect(keymap.keys.back?.call).toEqual(send("remote.atv", "menu"));
    expect(keymap.keys.play_pause).toEqual({
      call: send("remote.atv", "play_pause"),
      hold: undefined,
    });
    expect(keymap.keys.volume_up?.call).toEqual(
      send("remote.atv", "volume_up"),
    );
    expect(keymap.homeIcon).toBe("tv");
  });

  it("holds only the keys pyatv can hold", () => {
    expect(keymap.keys.select?.hold).toBe("hold_secs");
    expect(keymap.keys.home?.hold).toBe("hold_secs");
    expect(keymap.keys.play_pause?.hold).toBeUndefined();
    expect(keymap.keys.volume_up?.hold).toBeUndefined();
  });

  it("powers through the media player", () => {
    expect(keymap.keys.power_on?.call).toEqual(
      media("media_player.atv", "turn_on"),
    );
    expect(keymap.keys.power_off?.call).toEqual(
      media("media_player.atv", "turn_off"),
    );
  });

  it("falls back to the remote's power commands", () => {
    const noPower = hass({
      "remote.atv": { platform: "apple_tv" },
      "media_player.atv": { platform: "apple_tv", state: "unavailable" },
    });
    const map = resolveKeymap(noPower, ctx("remote.atv", "media_player.atv"));
    expect(map.keys.power_on?.call).toEqual(send("remote.atv", "turn_on"));
  });
});

describe("Samsung TV keymap", () => {
  const tv = (features: number) =>
    hass({
      "remote.samsung": { platform: "samsungtv" },
      "media_player.samsung": {
        platform: "samsungtv",
        features,
        attributes: { is_volume_muted: false },
      },
    });

  it("sends Samsung key codes without long presses", () => {
    const map = resolveKeymap(
      tv(PLAY_PAUSE | MediaFeature.TURN_OFF | MediaFeature.VOLUME_STEP),
      ctx("remote.samsung", "media_player.samsung"),
    );
    expect(map.keys.select).toEqual({
      call: send("remote.samsung", "KEY_ENTER"),
      hold: undefined,
    });
    expect(map.keys.back?.call).toEqual(send("remote.samsung", "KEY_RETURN"));
    expect(map.keys.volume_up?.call).toEqual(
      send("remote.samsung", "KEY_VOLUP"),
    );
    expect(map.homeIcon).toBe("home");
  });

  it("toggles play / pause through the media player", () => {
    const map = resolveKeymap(
      tv(PLAY_PAUSE),
      ctx("remote.samsung", "media_player.samsung"),
    );
    expect(map.keys.play_pause?.call).toEqual(
      media("media_player.samsung", "media_play_pause"),
    );
    // Only play, or nothing: no key (KEY_PLAY never pauses).
    const playOnly = resolveKeymap(
      tv(MediaFeature.PLAY),
      ctx("remote.samsung", "media_player.samsung"),
    );
    expect(playOnly.keys.play_pause).toBeUndefined();
  });

  it("turns on only with the turn on trigger (TURN_ON)", () => {
    const noTrigger = resolveKeymap(
      tv(MediaFeature.TURN_OFF),
      ctx("remote.samsung", "media_player.samsung"),
    );
    expect(noTrigger.keys.power_on).toBeUndefined();
    expect(noTrigger.keys.power_off?.call).toEqual(
      media("media_player.samsung", "turn_off"),
    );
    const trigger = resolveKeymap(
      tv(MediaFeature.TURN_ON | MediaFeature.TURN_OFF),
      ctx("remote.samsung", "media_player.samsung"),
    );
    expect(trigger.keys.power_on?.call).toEqual(
      media("media_player.samsung", "turn_on"),
    );
  });

  it("mutes through the media player, which shows the state", () => {
    const map = resolveKeymap(
      tv(MediaFeature.VOLUME_MUTE),
      ctx("remote.samsung", "media_player.samsung"),
    );
    expect(map.keys.mute?.call).toEqual(
      media("media_player.samsung", "volume_mute", { is_volume_muted: true }),
    );
    expect(map.muteEntity).toBe("media_player.samsung");
    const keyOnly = resolveKeymap(
      tv(0),
      ctx("remote.samsung", "media_player.samsung"),
    );
    expect(keyOnly.keys.mute?.call).toEqual(send("remote.samsung", "KEY_MUTE"));
    expect(keyOnly.muteEntity).toBeUndefined();
  });
});

describe("other presets", () => {
  it("Android TV Remote: key codes, holds and power toggle", () => {
    const h = hass({ "remote.shield": { platform: "androidtv_remote" } });
    const map = resolveKeymap(h, ctx("remote.shield", undefined));
    expect(map.keys.select).toEqual({
      call: send("remote.shield", "DPAD_CENTER"),
      hold: "hold_secs",
    });
    expect(map.keys.play_pause?.call).toEqual(
      send("remote.shield", "MEDIA_PLAY_PAUSE"),
    );
    expect(map.keys.power?.call).toEqual(send("remote.shield", "POWER"));
    expect(map.keys.power_on?.call).toEqual(send("remote.shield", "POWER"));
  });

  it("ADB (Fire TV): KEYS names and the play / pause key event", () => {
    const h = hass({ "remote.fire": { platform: "androidtv" } });
    const map = resolveKeymap(h, ctx("remote.fire", undefined));
    expect(map.keys.select?.call).toEqual(send("remote.fire", "CENTER"));
    expect(map.keys.play_pause?.call).toEqual(
      send("remote.fire", "input keyevent 85"),
    );
    expect(map.keys.select?.hold).toBeUndefined();
  });

  it("Roku: ECP keys", () => {
    const h = hass({ "remote.roku": { platform: "roku" } });
    const map = resolveKeymap(h, ctx("remote.roku", undefined));
    expect(map.keys.play_pause?.call).toEqual(send("remote.roku", "play"));
    expect(map.keys.power_off?.call).toEqual(send("remote.roku", "poweroff"));
  });

  it("LG webOS: buttons of the media player, its own volume", () => {
    const h = hass({
      "media_player.lg": {
        platform: "webostv",
        features: MediaFeature.VOLUME_STEP | PLAY_PAUSE,
      },
    });
    const map = resolveKeymap(h, ctx(undefined, "media_player.lg"));
    expect(map.profile?.id).toBe("webostv");
    expect(map.keys.select?.call).toEqual({
      domain: "webostv",
      service: "button",
      data: { button: "ENTER" },
      target: { entity_id: "media_player.lg" },
    });
    expect(map.keys.volume_up?.call).toEqual(
      media("media_player.lg", "volume_up"),
    );
    expect(map.keys.play_pause?.call).toEqual(
      media("media_player.lg", "media_play_pause"),
    );
  });
});

describe("remote_keys", () => {
  const h = hass({
    "remote.samsung": { platform: "samsungtv" },
    "media_player.samsung": { platform: "samsungtv" },
  });
  const map = (keys: Record<string, unknown>, extra = {}) =>
    resolveKeymap(
      h,
      ctx("remote.samsung", "media_player.samsung", {
        remote_keys: keys,
        ...extra,
      }),
    );

  it("overrides a key with a command, a list or false", () => {
    const m = map({ select: "KEY_OK", home: ["KEY_HOME", "KEY_HOME"] });
    expect(m.keys.select?.call).toEqual(send("remote.samsung", "KEY_OK"));
    expect(m.keys.home?.call).toEqual(
      send("remote.samsung", ["KEY_HOME", "KEY_HOME"]),
    );
    expect(m.keys.up?.call).toEqual(send("remote.samsung", "KEY_UP"));
    expect(map({ home: false }).keys.home).toBeUndefined();
  });

  it("long press: a command of its own, true or false", () => {
    const m = map({
      home: { command: "KEY_HOME", hold: "KEY_SOURCE" },
      back: { command: "KEY_RETURN", hold: true },
    });
    expect(m.keys.home?.hold).toEqual(send("remote.samsung", "KEY_SOURCE"));
    expect(m.keys.back?.hold).toBe("hold_secs");
    const apple = hass({ "remote.atv": { platform: "apple_tv" } });
    const noHold = resolveKeymap(
      apple,
      ctx("remote.atv", undefined, {
        remote_keys: { select: { command: "select", hold: false } },
      }),
    );
    expect(noHold.keys.select?.hold).toBeUndefined();
  });

  it("targets actions: own integration and media_player to the media player", () => {
    const m = map({
      up: { perform_action: "samsungtv.something" },
      down: { perform_action: "media_player.media_next_track" },
      left: { perform_action: "remote.turn_on" },
      right: { perform_action: "script.right" },
      select: {
        action: "perform-action",
        perform_action: "button.press",
        target: { entity_id: "button.enter" },
      },
    });
    expect(m.keys.up?.call.target).toEqual({
      entity_id: "media_player.samsung",
    });
    expect(m.keys.down?.call.target).toEqual({
      entity_id: "media_player.samsung",
    });
    expect(m.keys.left?.call.target).toEqual({ entity_id: "remote.samsung" });
    expect(m.keys.right?.call).toEqual({
      domain: "script",
      service: "right",
      data: {},
    });
    expect(m.keys.select?.call.target).toEqual({ entity_id: "button.enter" });
  });

  it("adds the device to every command, a key's own first", () => {
    const harmony = hass({ "remote.hub": { platform: "harmony" } });
    const m = resolveKeymap(
      harmony,
      ctx("remote.hub", undefined, {
        remote_device: "Apple TV",
        remote_keys: {
          up: "DirectionUp",
          volume_up: { command: "VolumeUp", device: "AVR" },
        },
      }),
    );
    expect(m.keys.up?.call).toEqual(
      send("remote.hub", "DirectionUp", { device: "Apple TV" }),
    );
    expect(m.keys.volume_up?.call).toEqual(
      send("remote.hub", "VolumeUp", { device: "AVR" }),
    );
    expect(m.missingDevice).toBeUndefined();
  });

  it("warns about Harmony without a device", () => {
    const harmony = hass({ "remote.hub": { platform: "harmony" } });
    const m = resolveKeymap(
      harmony,
      ctx("remote.hub", undefined, { remote_keys: { up: "DirectionUp" } }),
    );
    expect(m.missingDevice).toBe("harmony");
    expect(m.unsupported).toBe("harmony");
  });

  it("Broadlink: b64 codes need no device", () => {
    const ir = hass({ "remote.ir": { platform: "broadlink" } });
    const codes = resolveKeymap(
      ir,
      ctx("remote.ir", undefined, { remote_keys: { up: "b64:AAAA" } }),
    );
    expect(codes.missingDevice).toBeUndefined();
    const learned = resolveKeymap(
      ir,
      ctx("remote.ir", undefined, { remote_keys: { up: "up" } }),
    );
    expect(learned.missingDevice).toBe("broadlink");
  });

  it("power toggle for IR remotes", () => {
    const ir = hass({ "remote.ir": { platform: "broadlink" } });
    const m = resolveKeymap(
      ir,
      ctx("remote.ir", undefined, {
        remote_device: "tv",
        remote_keys: { power: "power" },
      }),
    );
    expect(m.keys.power?.call).toEqual(
      send("remote.ir", "power", { device: "tv" }),
    );
    expect(m.keys.power_on?.call).toEqual(m.keys.power?.call);
  });

  it("lists names that aren't keys", () => {
    expect(map({ menu: "KEY_MENU" }).unknownKeys).toEqual(["menu"]);
  });
});

describe("presets and fallbacks", () => {
  it("has no keys for integrations without a preset", () => {
    const h = hass({ "remote.x": { platform: "unknown_tv" } });
    const m = resolveKeymap(h, ctx("remote.x", undefined));
    expect(m.unsupported).toBe("unknown_tv");
    expect(hasClickpad(m)).toBe(false);
    expect(m.keys.select).toBeUndefined();
  });

  it("remote_profile picks a preset, none keeps only remote_keys", () => {
    const h = hass({ "remote.x": { platform: "unknown_tv" } });
    const apple = resolveKeymap(
      h,
      ctx("remote.x", undefined, { remote_profile: "apple_tv" }),
    );
    expect(apple.keys.back?.call).toEqual(send("remote.x", "menu"));
    const atv = hass({ "remote.atv": { platform: "apple_tv" } });
    const none = resolveKeymap(
      atv,
      ctx("remote.atv", undefined, {
        remote_profile: "none",
        remote_keys: { up: "up" },
      }),
    );
    expect(none.profile).toBeUndefined();
    expect(none.unsupported).toBeUndefined();
    expect(none.keys.down).toBeUndefined();
    expect(hasClickpad(none)).toBe(true);
    const typo = resolveKeymap(
      atv,
      ctx("remote.atv", undefined, { remote_profile: "appletv" }),
    );
    expect(typo.unsupported).toBe("appletv");
  });

  it("sends the volume to the audio entity first", () => {
    const h = hass({
      "remote.atv": { platform: "apple_tv" },
      "media_player.avr": { features: MediaFeature.VOLUME_MUTE },
    });
    const m = resolveKeymap(
      h,
      ctx("remote.atv", undefined, {}, { audioEntity: "media_player.avr" }),
    );
    expect(m.keys.volume_down?.call).toEqual(
      media("media_player.avr", "volume_down"),
    );
    expect(m.muteEntity).toBe("media_player.avr");
  });

  it("a remote of another integration keeps its own preset", () => {
    // The LG preset drives its media player, never a remote entity.
    const h = hass({
      "remote.hub": { platform: "webostv" },
    });
    const m = resolveKeymap(h, ctx("remote.hub", undefined));
    expect(m.profile).toBeUndefined();
    expect(m.unsupported).toBe("webostv");
  });
});
