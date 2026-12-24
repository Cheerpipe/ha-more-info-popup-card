import { afterEach, describe, expect, it, vi } from "vitest";
import { resolveConfig, type PopupCardConfig } from "../src/config";
import type { HomeAssistant } from "../src/ha/types";
import {
  asTemplateCard,
  editingSample,
  entitySelector,
  onSampleChange,
  previewEntity,
  sampleCandidates,
  setActiveSample,
  withSample,
} from "../src/template-sample";

const hass = {
  states: {
    "light.off": { entity_id: "light.off", state: "unavailable" },
    "light.a": {
      entity_id: "light.a",
      state: "on",
      attributes: { friendly_name: "Lamp A" },
    },
    "light.b": { entity_id: "light.b", state: "off", attributes: {} },
    "switch.c": { entity_id: "switch.c", state: "on", attributes: {} },
  },
  entities: {},
} as unknown as HomeAssistant;

const config = (patch: Partial<PopupCardConfig> = {}) =>
  resolveConfig({
    type: "custom:more-info-popup-card",
    popup_id: "lights",
    replace_more_info: true,
    cards: [],
    ...patch,
  } as PopupCardConfig);

afterEach(() => setActiveSample(undefined));

describe("sample entity", () => {
  it("offers the matches, the available ones first", () => {
    expect(
      sampleCandidates(config({ match: { domain: "light" } }), hass),
    ).toEqual(["light.a", "light.b", "light.off"]);
  });

  it("starts with the popup's own entity", () => {
    const own = config({ entity: "light.b", match: { domain: "light" } });
    expect(sampleCandidates(own, hass)[0]).toBe("light.b");
    expect(previewEntity(own, hass)).toBe("light.b");
  });

  it("keeps the chosen one while it matches", () => {
    const lights = config({ match: { domain: "light" } });
    expect(editingSample(lights, hass, "light.b")).toBe("light.b");
    expect(editingSample(lights, hass, "switch.c")).toBe("light.a");
    expect(previewEntity(lights, hass, "light.b")).toBe("light.b");
  });

  it("is never an entity the cards name, so `this` can be told apart", () => {
    const named = config({
      match: { domain: "light" },
      cards: [
        { type: "tile", entity: "this" },
        { type: "tile", entity: "light.a" },
      ],
    });
    expect(editingSample(named, hass)).toBe("light.b");
    expect(editingSample(named, hass, "light.a")).toBe("light.b");
  });

  it("is not needed without `match` or `this`", () => {
    expect(editingSample(config({ entity: "light.a" }), hass)).toBeUndefined();
    expect(
      editingSample(
        config({
          entity: "light.a",
          cards: [{ type: "tile", entity: "this" }],
        }),
        hass,
      ),
    ).toBe("light.a");
  });
});

describe("asTemplateCard", () => {
  it("points new cards at the opened entity", () => {
    expect(
      asTemplateCard({ type: "tile", entity: "sun.sun" }, "light.a"),
    ).toEqual({ type: "tile", entity: "this" });
    expect(
      asTemplateCard({ type: "light", entity: "light.x" }, "light.a").entity,
    ).toBe("this");
  });

  it("leaves cards for other domains, or without entity", () => {
    const thermostat = { type: "thermostat", entity: "climate.x" };
    expect(asTemplateCard(thermostat, "light.a")).toBe(thermostat);
    const heading = { type: "heading", heading: "Hi" };
    expect(asTemplateCard(heading, "light.a")).toBe(heading);
  });
});

describe("active sample", () => {
  it("tells the listeners once per change", () => {
    const listener = vi.fn();
    const stop = onSampleChange(listener);
    setActiveSample("light.a");
    setActiveSample("light.a");
    expect(listener).toHaveBeenCalledOnce();
    stop();
    setActiveSample("light.b");
    expect(listener).toHaveBeenCalledOnce();
  });

  it("lets a function see the real entity and saves `this`", () => {
    setActiveSample("light.a");
    const seen = vi.fn((value: { entity: string; name?: string }) => ({
      ...value,
      name: "x",
    }));
    expect(withSample({ entity: "this" }, seen)).toEqual({
      entity: "this",
      name: "x",
    });
    expect(seen).toHaveBeenCalledWith({ entity: "light.a" });
    // A literal entity is not turned into `this`.
    expect(withSample({ entity: "light.a" }, seen).entity).toBe("light.a");
  });

  it("adds the opened entity to the entity selector", () => {
    expect(entitySelector(hass)).toEqual({ entity: {} });
    setActiveSample("light.a");
    const { extra_options } = entitySelector(hass).entity as {
      extra_options: { id: string; entity_id: string; secondary: string }[];
    };
    expect(extra_options[0]).toMatchObject({
      id: "this",
      entity_id: "light.a",
    });
    expect(extra_options[0]!.secondary).toContain("Lamp A");
  });
});
