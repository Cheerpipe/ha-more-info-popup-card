import { render } from "lit";
import { describe, expect, it } from "vitest";
import {
  activeLayout,
  dialogWidth,
  resolveConfig,
  validateConfig,
  type PopupCardConfig,
} from "../src/config";
import { buildSchema, computeHelper } from "../src/editor/schema";
import { setSectionLayout } from "../src/grid-align";
import type { HomeAssistant } from "../src/ha/types";
import { panelInset, renderBody } from "../src/zones";

const tile = { type: "tile", entity: "light.a" };
const state = { type: "custom:more-info-state-card", entity: "light.a" };

const popup = (cards: Record<string, unknown>[], extra = {}) =>
  ({
    type: "custom:more-info-popup-card",
    popup_id: "history",
    layout: "panel",
    cards,
    ...extra,
  }) as PopupCardConfig;

describe("activeLayout", () => {
  it("is a panel up to one card, and one zone with more", () => {
    expect(activeLayout(popup([]))).toBe("panel");
    expect(activeLayout(popup([tile]))).toBe("panel");
    expect(activeLayout(popup([tile, tile]))).toBe("single");
  });

  it("counts a stack as one card and a hidden card as any other", () => {
    const stack = { type: "vertical-stack", cards: [tile, tile] };
    expect(activeLayout(popup([stack]))).toBe("panel");
    const hidden = { ...tile, visibility: [{ condition: "user", users: [] }] };
    expect(activeLayout(popup([tile, hidden]))).toBe("single");
  });

  it("leaves the other layouts as they are", () => {
    expect(activeLayout({ cards: [tile] })).toBe("single");
    expect(activeLayout(popup([tile, tile], { layout: "zones" }))).toBe(
      "zones",
    );
  });
});

describe("panel config", () => {
  it("is valid with any number of cards", () => {
    expect(() => validateConfig(popup([tile]))).not.toThrow();
    expect(() => validateConfig(popup([tile, tile]))).not.toThrow();
  });

  it("does not widen the popup with column_span, unless it is one zone", () => {
    const width = (cards: Record<string, unknown>[]) =>
      dialogWidth(resolveConfig(popup(cards, { column_span: 2 })));
    expect(width([tile])).toBe("medium");
    expect(width([tile, tile])).toBe("large");
  });
});

describe("panelInset", () => {
  it("keeps the margin of the cards without a box, also in a stack", () => {
    expect(panelInset([state])).toBe(true);
    expect(panelInset([{ type: "vertical-stack", cards: [tile, state] }])).toBe(
      true,
    );
    expect(
      panelInset([{ type: "custom:more-info-wled-state-card", entity: "x" }]),
    ).toBe(true);
  });

  it("goes edge to edge with the others", () => {
    expect(panelInset([tile])).toBe(false);
    expect(panelInset([{ ...state, appearance: "card" }])).toBe(false);
  });
});

describe("renderBody", () => {
  const classes = (config: PopupCardConfig) => {
    const root = document.createElement("div");
    render(renderBody(config, new Map()), root);
    return [...root.querySelector(".body")!.classList].sort();
  };

  it("draws a panel only with one card", () => {
    expect(classes(popup([tile], { vertical_align: "center" }))).toEqual([
      "body",
      "panel",
    ]);
    expect(classes(popup([state]))).toEqual(["body", "inset", "panel"]);
    expect(classes(popup([tile, tile]))).toEqual(["align-top", "body"]);
  });

  it("does not change one zone", () => {
    expect(classes(popup([tile], { layout: "single" }))).toEqual([
      "align-top",
      "body",
    ]);
  });
});

describe("setSectionLayout", () => {
  it("marks the grid, and unmarks it when the layout changes", () => {
    const section = document.createElement("div");
    const grid = document.createElement("hui-grid-section");
    grid.attachShadow({ mode: "open" });
    section.append(grid);
    setSectionLayout(section, "center", true);
    expect(grid.hasAttribute("popup-panel")).toBe(true);
    expect(grid.hasAttribute("popup-align")).toBe(false);
    setSectionLayout(section, "center");
    expect(grid.hasAttribute("popup-panel")).toBe(false);
    expect(grid.getAttribute("popup-align")).toBe("center");
  });
});

describe("editor", () => {
  const hass = {
    language: "en",
    states: {},
    entities: {},
    localize: () => "",
  } as unknown as HomeAssistant;

  interface Field {
    name: string;
    schema?: Field[];
    selector?: {
      select?: { options: { value: string; disabled?: boolean }[] };
    };
  }
  const fields = (config: PopupCardConfig) => {
    const flat = (items: Field[]): Field[] =>
      items.flatMap((item) => [item, ...flat(item.schema ?? [])]);
    return flat(buildSchema(hass, config) as unknown as Field[]);
  };
  const names = (config: PopupCardConfig) =>
    fields(config).map(({ name }) => name);
  const panelDisabled = (config: PopupCardConfig) =>
    fields(config)
      .find(({ name }) => name === "layout")!
      .selector!.select!.options.find(({ value }) => value === "panel")!
      .disabled;
  const helper = (config: PopupCardConfig) =>
    computeHelper(hass, config)({ name: "layout" });

  const GRID_FIELDS = [
    "column_span",
    "vertical_align",
    "horizontal_align",
    "card_borders",
  ];

  it("offers the panel with one card at most, in any zone", () => {
    const single = { layout: "single" };
    expect(panelDisabled(popup([], single))).toBe(false);
    expect(panelDisabled(popup([tile], single))).toBe(false);
    expect(panelDisabled(popup([tile, tile], single))).toBe(true);
    expect(
      panelDisabled(
        popup([tile], { layout: "zones", header: { cards: [tile] } }),
      ),
    ).toBe(true);
  });

  it("keeps the option enabled once chosen (ha-form would not mark it)", () => {
    expect(panelDisabled(popup([tile, tile]))).toBe(false);
  });

  it("hides the options without effect only while it is a panel", () => {
    const panel = names(popup([tile]));
    const fallback = names(popup([tile, tile]));
    for (const name of GRID_FIELDS) {
      expect(panel).not.toContain(name);
      expect(fallback).toContain(name);
    }
  });

  it("explains the limit when there are more cards", () => {
    expect(helper(popup([tile]))).toMatch(/edge to edge/);
    expect(helper(popup([tile, tile]))).toBe(
      "Panel is for a single card and this popup has 2.",
    );
    expect(helper(popup([tile, tile, tile], { layout: "single" }))).toMatch(
      /^With three zones .* this popup has 3\.$/,
    );
    expect(helper(popup([tile], { layout: "single" }))).not.toMatch(/Panel/);
  });
});
