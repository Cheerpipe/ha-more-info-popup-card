import { describe, expect, it } from "vitest";
import { resolveConfig, type PopupCardConfig } from "../src/config";
import {
  bindEntity,
  cleanMatch,
  globToRegExp,
  matchFormData,
  matchingEntities,
  matchScore,
  namesEntity,
  resolveThisEntity,
  unbindThis,
} from "../src/match";
import type { HomeAssistant } from "../src/ha/types";

const config = (patch: Partial<PopupCardConfig> = {}) =>
  resolveConfig({
    type: "custom:more-info-popup-card",
    popup_id: "wled",
    replace_more_info: true,
    cards: [],
    ...patch,
  } as PopupCardConfig);

describe("globToRegExp", () => {
  it("supports * and ? and escapes the rest", () => {
    expect(globToRegExp("light.wled_*").test("light.wled_segment_1")).toBe(
      true,
    );
    expect(globToRegExp("light.wled_*").test("lightXwled_a")).toBe(false);
    expect(globToRegExp("light.a?").test("light.ab")).toBe(true);
    expect(globToRegExp("light.a?").test("light.abc")).toBe(false);
  });
});

describe("matchScore", () => {
  it("needs every filter to match", () => {
    const c = config({ match: { domain: "light", entity_glob: "*.wled*" } });
    expect(matchScore(c, "light.wled")).toBe(2);
    expect(matchScore(c, "switch.wled")).toBe(-1);
  });

  it("does not match an integration without the entity registry", () => {
    expect(
      matchScore(config({ match: { integration: "wled" } }), "light.a"),
    ).toBe(-1);
  });
});

describe("matchScore with labels, areas and exceptions", () => {
  const hass = {
    states: {
      "light.sofa": {},
      "light.desk": {},
      "light.oven": {},
      "switch.oven": {},
    },
    entities: {
      "light.sofa": { labels: ["ambient"], area_id: "living_room" },
      // Area and labels of its device.
      "light.desk": { labels: [], device_id: "desk" },
      // Its own area wins over the device's.
      "light.oven": { area_id: "kitchen", device_id: "desk" },
      "switch.oven": { area_id: "kitchen" },
    },
    devices: { desk: { area_id: "office", labels: ["ambient", "work"] } },
  } as unknown as HomeAssistant;
  const matches = (match: PopupCardConfig["match"]) =>
    matchingEntities(config({ match }), hass);

  it("matches labels of the entity and of its device", () => {
    expect(matches({ label: "ambient" })).toEqual([
      "light.sofa",
      "light.desk",
      "light.oven",
    ]);
    expect(matches({ label: ["work", "other"] })).toEqual([
      "light.desk",
      "light.oven",
    ]);
  });

  it("matches the area of the entity, then of its device", () => {
    expect(matches({ area: "office" })).toEqual(["light.desk"]);
    expect(matches({ area: ["kitchen", "office"], domain: "light" })).toEqual([
      "light.desk",
      "light.oven",
    ]);
  });

  it("leaves out the exceptions, by ID or pattern", () => {
    expect(matches({ domain: "light", exclude: "light.sofa" })).toEqual([
      "light.desk",
      "light.oven",
    ]);
    expect(matches({ area: "kitchen", exclude: ["switch.*"] })).toEqual([
      "light.oven",
    ]);
    expect(
      matches({ entities: ["light.sofa"], exclude: ["light.sofa"] }),
    ).toEqual([]);
    expect(matches({ exclude: ["light.sofa"] })).toEqual([]);
  });

  it("does not exclude the popup's own entity", () => {
    const own = config({
      entity: "light.sofa",
      match: { domain: "light", exclude: ["light.*"] },
    });
    expect(matchingEntities(own, hass)).toEqual(["light.sofa"]);
  });

  it("ranks a label above any other filters, and a list above it", () => {
    const score = (match: PopupCardConfig["match"]) =>
      matchScore(config({ match }), "light.sofa", hass);
    const filters = score({
      domain: "light",
      area: "living_room",
      entity_glob: "light.*",
    });
    expect(score({ label: "ambient" })).toBeGreaterThan(filters);
    expect(score({ entities: ["light.sofa"] })).toBeGreaterThan(
      score({ label: "ambient", domain: "light", area: "living_room" }),
    );
  });
});

describe("unbindThis", () => {
  it("restores what bindThis replaced", () => {
    const cards = [
      { type: "tile", entity: "this", name: "light.a" },
      { type: "entities", entities: ["this", "light.b"] },
    ];
    const bound = resolveThisEntity(cards, "light.a");
    expect(unbindThis(bound, "light.a")).toEqual(cards);
  });
});

describe("namesEntity", () => {
  it("only looks where a card names entities", () => {
    expect(namesEntity([{ type: "tile", entity: "light.a" }], "light.a")).toBe(
      true,
    );
    expect(namesEntity({ entities: ["light.a"] }, "light.a")).toBe(true);
    expect(namesEntity({ name: "light.a" }, "light.a")).toBe(false);
  });
});

describe("matchFormData", () => {
  it("shows single values as lists", () => {
    expect(matchFormData({ domain: "light", label: "a" })).toEqual({
      domain: "light",
      label: ["a"],
    });
  });
});

describe("exclude patterns in the form", () => {
  it("have their own field and go back to exclude", () => {
    const match = { domain: "light", exclude: ["light.a", "light.x_*"] };
    const data = matchFormData(match);
    expect(data.exclude).toEqual(["light.a"]);
    expect(data.exclude_glob).toBe("light.x_*");
    expect(cleanMatch(data)).toEqual(match);
    expect(
      cleanMatch({ ...data, exclude_glob: "light.x_*, light.y?," }),
    ).toEqual({
      domain: "light",
      exclude: ["light.a", "light.x_*", "light.y?"],
    });
    expect(cleanMatch({ ...data, exclude: [], exclude_glob: "" })).toEqual({
      domain: "light",
    });
  });

  it("keep the text being typed, pattern or not", () => {
    expect(
      matchFormData({ exclude: ["light.a", "light.x"] }, "light.x"),
    ).toEqual({
      exclude: ["light.a"],
      exclude_glob: "light.x",
    });
    expect(matchFormData({ exclude: ["light.x_*"] }, "light.x_*, ")).toEqual({
      exclude: [],
      exclude_glob: "light.x_*, ",
    });
    expect(matchFormData({ exclude: ["light.a"] }, "")).toEqual({
      exclude: ["light.a"],
      exclude_glob: "",
    });
  });

  it("forget the typed text when the config says something else", () => {
    for (const typed of ["light.x_*", ""]) {
      expect(matchFormData({ exclude: ["light.y_*"] }, typed)).toEqual({
        exclude: [],
        exclude_glob: "light.y_*",
      });
    }
    expect(matchFormData({ domain: "light" }, "light.x_*")).toEqual({
      domain: "light",
    });
  });

  it("are not shown when there are none", () => {
    expect(matchFormData({ exclude: "light.a" })).toEqual({
      exclude: ["light.a"],
    });
  });
});

describe("resolveThisEntity", () => {
  it("replaces entity: this at any depth", () => {
    const cards = [
      { type: "custom:more-info-wled-state-card", entity: "this" },
      {
        type: "vertical-stack",
        cards: [{ type: "tile", entity: "this", name: "this" }],
      },
      { type: "entities", entities: ["this", { entity: "this" }, "light.x"] },
      {
        type: "button",
        tap_action: {
          action: "perform-action",
          target: { entity_id: ["this", "light.x"] },
        },
      },
    ];
    expect(resolveThisEntity(cards, "light.wled")).toEqual([
      { type: "custom:more-info-wled-state-card", entity: "light.wled" },
      {
        type: "vertical-stack",
        cards: [{ type: "tile", entity: "light.wled", name: "this" }],
      },
      {
        type: "entities",
        entities: ["light.wled", { entity: "light.wled" }, "light.x"],
      },
      {
        type: "button",
        tap_action: {
          action: "perform-action",
          target: { entity_id: ["light.wled", "light.x"] },
        },
      },
    ]);
  });

  it("leaves the cards untouched without an entity", () => {
    const cards = [{ type: "tile", entity: "this" }];
    expect(resolveThisEntity(cards, undefined)).toBe(cards);
  });
});

describe("bindEntity", () => {
  const cards = [{ type: "tile", entity: "this" }];

  it("makes the opened entity the popup's entity", () => {
    const bound = bindEntity(config({ cards }), "light.wled_segment_1");
    expect(bound.entity).toBe("light.wled_segment_1");
    expect(bound.cards).toEqual([
      { type: "tile", entity: "light.wled_segment_1" },
    ]);
  });

  it("falls back to the configured entity", () => {
    const bound = bindEntity(
      config({ cards, entity: "light.wled" }),
      undefined,
    );
    expect(bound.entity).toBe("light.wled");
    expect(bound.cards).toEqual([{ type: "tile", entity: "light.wled" }]);
  });
});

describe("cleanMatch", () => {
  it("drops empty criteria", () => {
    expect(cleanMatch({ integration: "", entities: [] })).toBeUndefined();
    expect(cleanMatch({ domain: "light", entities: [] })).toEqual({
      domain: "light",
    });
  });
});
