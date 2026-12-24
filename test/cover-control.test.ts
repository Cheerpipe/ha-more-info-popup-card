import { describe, expect, it, vi } from "vitest";
import {
  CoverControl,
  coverHasBothModes,
  coverService,
  coverSetsValue,
  coverValue,
  defaultCoverMode,
} from "../src/controls/cover-control";
import type { HassEntity, HomeAssistant } from "../src/ha/types";

const cover = (
  state: string,
  supported_features: number,
  attributes: Record<string, unknown> = {},
  entity_id = "cover.a",
) =>
  ({
    entity_id,
    state,
    attributes: { supported_features, ...attributes },
  }) as unknown as HassEntity;

const POSITION = 15;
const TILT = 240;
const OPEN_CLOSE = 3;

const hass = {
  localize: (key: string, values?: Record<string, unknown>) =>
    [key.split(".").pop(), ...Object.values(values ?? {})].join(" "),
  formatEntityState: (stateObj: HassEntity) => stateObj.state,
  formatEntityAttributeValue: (_s: HassEntity, _a: string, value: unknown) =>
    `${value}%`,
} as unknown as HomeAssistant;

describe("cover modes", () => {
  it("only starts on the tilt when the cover has nothing else", () => {
    expect(defaultCoverMode(cover("open", TILT))).toBe("tilt");
    expect(defaultCoverMode(cover("open", TILT + POSITION))).toBe("position");
    expect(defaultCoverMode(cover("open", 0))).toBe("position");
    expect(coverHasBothModes(cover("open", TILT + POSITION))).toBe(true);
    expect(coverHasBothModes(cover("open", POSITION))).toBe(false);
  });

  it("can set a value only with its feature", () => {
    expect(coverSetsValue(cover("open", POSITION), "position")).toBe(true);
    expect(coverSetsValue(cover("open", POSITION), "tilt")).toBe(false);
    expect(coverSetsValue(cover("open", OPEN_CLOSE), "position")).toBe(false);
  });
});

describe("coverService", () => {
  it.each([
    [
      { mode: "position", action: "open" },
      ["open_cover", { entity_id: "cover.a" }],
    ],
    [
      { mode: "tilt", action: "stop" },
      ["stop_cover_tilt", { entity_id: "cover.a" }],
    ],
    [
      { mode: "position", action: "set", value: 0 },
      ["set_cover_position", { entity_id: "cover.a", position: 0 }],
    ],
    [
      { mode: "tilt", action: "set", value: 30 },
      ["set_cover_tilt_position", { entity_id: "cover.a", tilt_position: 30 }],
    ],
  ] as const)("%o", (command, expected) => {
    expect(coverService(cover("open", 255), command)).toEqual(expected);
  });
});

describe("coverValue", () => {
  it("takes the state when the cover has no position", () => {
    expect(coverValue(cover("closed", OPEN_CLOSE), "position")).toBe(0);
    expect(coverValue(cover("open", OPEN_CLOSE), "position")).toBe(100);
    expect(
      coverValue(cover("unknown", OPEN_CLOSE), "position"),
    ).toBeUndefined();
    // It has a position and doesn't say which.
    expect(coverValue(cover("open", POSITION), "position")).toBeUndefined();
    // The state is about the cover, not about its slats.
    expect(coverValue(cover("open", 3 + 48), "tilt")).toBeUndefined();
    expect(coverValue(cover("open", 48), "tilt")).toBe(100);
  });
});

describe("CoverControl (what the header says)", () => {
  const half = cover("open", POSITION, { current_position: 50 });
  const control = (stateObj = half) => {
    const changed = vi.fn();
    const result = new CoverControl(changed);
    result.update(stateObj);
    return { control: result, changed };
  };

  it("shows the state and the position", () => {
    expect(control().control.header(hass, half)).toEqual({
      stateOverride: "open · 50%",
      stateAccent: false,
    });
    const closed = cover("closed", POSITION, { current_position: 0 });
    expect(control(closed).control.header(hass, closed).stateOverride).toBe(
      "closed",
    );
  });

  it("follows the drag", () => {
    const { control: c, changed } = control();
    c.setDrag({ value: 72.4 });
    expect(changed).toHaveBeenCalledTimes(1);
    expect(c.header(hass, half)).toEqual({
      stateOverride: "72%",
      changedTextOverride: "currently 50%",
      stateAccent: true,
    });
    c.setDrag({ value: 80, swipe: { action: "close", passedHalfway: false } });
    expect(c.header(hass, half).stateOverride).toBe("open · 50%");
    c.setDrag({ value: 40, swipe: { action: "close", passedHalfway: true } });
    expect(c.header(hass, half).stateOverride).toBe("closes_on_release");
  });

  it("says what was asked for until the cover gets there", () => {
    const { control: c } = control();
    c.sent({ mode: "position", action: "set", value: 80 }, half);
    expect(c.header(hass, half).changedTextOverride).toBe("requested 80%");
    c.update(cover("opening", POSITION, { current_position: 60 }));
    expect(c.request).toEqual({ mode: "position", value: 80 });
    c.update(cover("open", POSITION, { current_position: 80 }));
    expect(c.request).toBeUndefined();
  });

  it("forgets it when the cover stops elsewhere, on stop or on an error", () => {
    const { control: c } = control();
    c.sent({ mode: "position", action: "open" }, half);
    c.update(cover("opening", POSITION, { current_position: 60 }));
    c.update(cover("open", POSITION, { current_position: 70 }));
    expect(c.request).toBeUndefined();

    c.sent({ mode: "position", action: "close" }, half);
    expect(c.request).toEqual({ mode: "position", value: 0 });
    c.sent({ mode: "position", action: "stop" }, half);
    expect(c.request).toBeUndefined();

    c.sent({ mode: "position", action: "close" }, half);
    c.clear();
    expect(c.request).toBeUndefined();
  });

  it("asks for nothing when it is already there", () => {
    const { control: c } = control();
    c.sent({ mode: "position", action: "set", value: 50 }, half);
    expect(c.request).toBeUndefined();
  });

  it("starts over with another cover, and keeps a forced mode", () => {
    const { control: c } = control();
    c.sent({ mode: "position", action: "open" }, half);
    const other = cover("open", 255, {}, "cover.b");
    c.setMode("tilt");
    c.update(other);
    expect(c.request).toBeUndefined();
    expect(c.mode).toBe("position");
    c.update(other, "tilt");
    expect(c.mode).toBe("tilt");
  });

  it("knows where the slats are closed", () => {
    const slats = cover("open", TILT, {
      current_tilt_position: 50,
      open_tilt_position: 50,
      closed_tilt_positions: [100, 0],
    });
    const { control: c } = control(slats);
    c.sent({ mode: "tilt", action: "open" }, slats);
    expect(c.request).toBeUndefined();
    c.sent({ mode: "tilt", action: "close" }, slats);
    expect(c.request).toEqual({ mode: "tilt", value: 100 });
  });
});
