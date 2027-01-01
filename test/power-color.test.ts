import { afterEach, describe, expect, it } from "vitest";
import { stateCardForm } from "../src/controls/forms";
import { MoreInfoRemoteControl } from "../src/controls/remote-control";
import { MediaFeature } from "../src/controls/remote-keymap";
import type { HomeAssistant } from "../src/ha/types";

const hass = (media: string, remote = "on") =>
  ({
    language: "en",
    localize: (key: string) => key,
    formatEntityState: ({ state }: { state: string }) => state,
    config: { version: "2026.12.4", components: [] },
    states: {
      "media_player.atv": {
        entity_id: "media_player.atv",
        state: media,
        attributes: {
          supported_features: MediaFeature.TURN_ON | MediaFeature.TURN_OFF,
        },
      },
      "remote.atv": { entity_id: "remote.atv", state: remote, attributes: {} },
    },
    entities: {
      "media_player.atv": {
        entity_id: "media_player.atv",
        platform: "apple_tv",
        device_id: "d",
      },
      "remote.atv": {
        entity_id: "remote.atv",
        platform: "apple_tv",
        device_id: "d",
      },
    },
    devices: {},
    areas: {},
  }) as unknown as HomeAssistant;

const powerButton = async (
  h: HomeAssistant,
  props: Partial<MoreInfoRemoteControl> = {},
) => {
  const control = new MoreInfoRemoteControl();
  Object.assign(control, {
    hass: h,
    remote: "remote.atv",
    device: "media_player.atv",
    mediaPlayer: "media_player.atv",
    options: { remote_profile: "apple_tv" },
    ...props,
  });
  document.body.append(control);
  await control.updateComplete;
  return control.renderRoot.querySelector<HTMLButtonElement>(
    ".key.small, .key.power",
  )!;
};

const color = (button: HTMLElement) =>
  button.style.getPropertyValue("--power-color");

afterEach(() => document.body.replaceChildren());

describe("power button of the remote", () => {
  it.each(["on", "idle", "playing", "paused"])("is lit: %s", async (state) => {
    const button = await powerButton(hass(state));
    expect(button.classList.contains("power-on")).toBe(true);
  });

  it.each(["off", "standby", "unavailable", "unknown"])(
    "stays grey: %s",
    async (state) => {
      const button = await powerButton(hass(state));
      expect(button.classList.contains("power-on")).toBe(false);
    },
  );

  it.each([
    [undefined, "var(--primary-color)"],
    ["", "var(--primary-color)"],
    ["accent", "var(--accent-color)"],
    ["#ff0000", "#ff0000"],
  ])("power_color %s → %s", async (powerColor, css) => {
    expect(color(await powerButton(hass("playing"), { powerColor }))).toBe(css);
  });

  it("without a media player follows a remote with on and off keys", async () => {
    const alone = { mediaPlayer: undefined, device: undefined };
    const lit = async (remote: string) =>
      (await powerButton(hass("playing", remote), alone)).classList.contains(
        "power-on",
      );
    expect(await lit("on")).toBe(true);
    document.body.replaceChildren();
    expect(await lit("off")).toBe(false);
    document.body.replaceChildren();
    expect(await lit("unavailable")).toBe(false);
  });

  it("stays grey with a single power toggle (IR): its state is not known", async () => {
    const button = await powerButton(hass("playing"), {
      mediaPlayer: undefined,
      device: undefined,
      options: { remote_profile: "none", remote_keys: { power: "POWER" } },
    });
    expect(button.classList.contains("power-on")).toBe(false);
  });
});

describe("power_color in the editor", () => {
  const field = (config: object) =>
    (
      stateCardForm().schema(hass("playing"), config) as {
        name: string;
        schema?: { name: string; selector?: unknown }[];
      }[]
    )
      .flatMap((item) => item.schema ?? [item])
      .find(({ name }) => name === "power_color");

  it("uses the native color picker with the default marked", () => {
    expect(field({ entity: "media_player.atv" })).toMatchObject({
      selector: { ui_color: { default_color: "primary" } },
    });
  });

  it("is hidden without a remote", () => {
    expect(
      field({ entity: "media_player.atv", remote: "none" }),
    ).toBeUndefined();
  });
});
