import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MoreInfoControlsCard } from "../src/controls/controls-card";
import { MoreInfoRemoteControl } from "../src/controls/remote-control";
import { controlsCardLoads } from "../src/controls/loader";
import { MediaFeature } from "../src/controls/remote-keymap";
import type { HomeAssistant } from "../src/ha/types";

type Internals = Record<string, any>;

// What the chips are drawn with: the card waits for it.
for (const tag of new Set(
  controlsCardLoads({
    controls: [{ entity: "number.volume" }],
  } as never).flatMap(([, tags]) => tags),
)) {
  customElements.define(tag, class extends HTMLElement {});
}

const callService = vi.fn<(...args: unknown[]) => Promise<void>>();

const hass = {
  language: "en",
  localize: (key: string) => key.split(".").pop(),
  callService,
  formatEntityState: ({ state }: { state: string }) => state,
  config: { version: "2026.12.3", components: [] },
  states: {
    "number.volume": {
      entity_id: "number.volume",
      state: "40",
      attributes: { min: 0, max: 42, step: 1 },
    },
    "media_player.tv": {
      entity_id: "media_player.tv",
      state: "playing",
      attributes: {
        supported_features: MediaFeature.SEEK,
        media_duration: 100,
        media_position: 10,
        media_position_updated_at: new Date(0).toISOString(),
      },
    },
  },
  entities: {},
  devices: {},
  areas: {},
} as unknown as HomeAssistant;

beforeEach(() => {
  vi.useFakeTimers({ now: 0 });
  callService.mockReset().mockResolvedValue(undefined);
});

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

describe("number chip", () => {
  const open = async () => {
    const card = new MoreInfoControlsCard();
    card.setConfig({
      type: "custom:more-info-controls-card",
      controls: [{ entity: "number.volume" }],
    });
    card.hass = hass;
    document.body.append(card);
    await vi.advanceTimersByTimeAsync(0);
    const [, plus] = card.renderRoot.querySelectorAll<HTMLElement>(
      ".number ha-icon-button",
    );
    const press = async () => {
      plus!.click();
      await vi.advanceTimersByTimeAsync(0);
    };
    return { card, press };
  };

  it("sends several presses as one value", async () => {
    const { press } = await open();
    await press();
    await press();
    // Already at the maximum.
    await press();
    expect(callService).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(2_000);
    expect(callService.mock.calls).toEqual([
      ["number", "set_value", { entity_id: "number.volume", value: 42 }],
    ]);
  });

  it("does not lose the last one when the popup closes", async () => {
    const { card, press } = await open();
    await press();
    card.remove();
    expect(callService.mock.calls).toEqual([
      ["number", "set_value", { entity_id: "number.volume", value: 41 }],
    ]);
    await vi.advanceTimersByTimeAsync(2_000);
    expect(callService).toHaveBeenCalledTimes(1);
    // Nor shows it instead of the state the next time.
    expect(card._pending).toEqual({});
  });
});

describe("remote", () => {
  const open = async () => {
    const remote = new MoreInfoRemoteControl();
    remote.hass = hass;
    remote.mediaPlayer = "media_player.tv";
    document.body.append(remote);
    await vi.advanceTimersByTimeAsync(0);
    return remote as MoreInfoRemoteControl & Internals;
  };

  const redraws = async (remote: MoreInfoRemoteControl) => {
    const spy = vi.spyOn(remote, "requestUpdate");
    await vi.advanceTimersByTimeAsync(3_000);
    const { length } = spy.mock.calls;
    spy.mockRestore();
    return length;
  };

  it("moves the position again after another view of the popup", async () => {
    const remote = await open();
    expect(await redraws(remote)).toBe(3);
    remote.remove();
    expect(await redraws(remote)).toBe(0);
    document.body.append(remote);
    await vi.advanceTimersByTimeAsync(0);
    expect(await redraws(remote)).toBe(3);
  });

  it("does not come back with something pressed", async () => {
    const remote = (await open()) as Internals;
    Object.assign(remote, {
      _flash: "up",
      _tapped: true,
      _seekDrag: 50,
      _volumePressed: "up",
    });
    (remote as MoreInfoRemoteControl).remove();
    expect(remote).toMatchObject({
      _flash: undefined,
      _tapped: false,
      _seekDrag: undefined,
      _volumePressed: undefined,
    });
  });
});
