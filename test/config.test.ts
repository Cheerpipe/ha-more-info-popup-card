import { describe, expect, it } from "vitest";
import {
  dialogWidth,
  resolveConfig,
  sizeStyles,
  slugify,
  validateConfig,
  validateStructure,
  type PopupCardConfig,
} from "../src/config";

const base = {
  type: "custom:more-info-popup-card",
  popup_id: "living_room",
  cards: [],
} as PopupCardConfig;

describe("validateConfig", () => {
  it("accepts a minimal config", () => {
    expect(validateConfig(base)).toBe(base);
  });

  it.each([
    [{ popup_id: undefined }, /required/],
    [{ popup_id: "Salón" }, /lowercase/],
    [{ entity: "light" }, /entity ID/],
    [{ mode: "drawer" }, /mode/],
    [{ width: "huge" }, /width/],
    [{ custom_width: "wide" }, /CSS length/],
    [{ column_span: 0 }, /column_span/],
    [{ auto_close: -1 }, /auto_close/],
    [{ vertical_align: "middle" }, /vertical_align/],
    [{ horizontal_align: "start" }, /horizontal_align/],
    [{ card_borders: "no" }, /card_borders/],
    [{ layout: "rows" }, /layout/],
    [{ header: [] }, /"header" must be an object/],
    [{ footer: { size: 2 } }, /Unknown "footer.size"/],
    [{ header: { cards: {} } }, /header.cards/],
    [{ header: { vertical_align: "middle" } }, /header.vertical_align/],
    [{ footer: { min_height: "tall" } }, /footer.min_height/],
    [{ cards: {} }, /list/],
    [{ match: [] }, /"match" must be an object/],
    [{ match: {} }, /"match" needs one of/],
    [{ match: { platform: "wled" } }, /Unknown "match.platform"/],
    [{ match: { domain: "Light" } }, /match.domain/],
    [{ match: { integration: 3 } }, /match.integration/],
    [{ match: { entities: "light.a" } }, /match.entities/],
    [{ match: { entities: ["light"] } }, /match.entities/],
    [{ match: { label: 3 } }, /match.label/],
    [{ match: { area: [1] } }, /match.area/],
    [{ match: { exclude: {} } }, /match.exclude/],
    [{ scope: "library" }, /scope/],
    [{ nested_more_info: "popup" }, /nested_more_info/],
  ])("rejects %o", (patch, error) => {
    expect(() => validateConfig({ ...base, ...patch })).toThrow(error);
  });

  it("accepts match criteria", () => {
    expect(() =>
      validateConfig({
        ...base,
        replace_more_info: true,
        match: {
          integration: "wled",
          domain: "light",
          entities: ["light.a"],
          entity_glob: "light.wled_*",
          label: "ambient",
          area: ["living_room", "kitchen"],
          exclude: ["light.wled_master", "light.*_test"],
        },
      }),
    ).not.toThrow();
  });

  it("accepts the scopes", () => {
    for (const scope of ["view", "dashboard"] as const) {
      expect(() => validateConfig({ ...base, scope })).not.toThrow();
    }
    expect(resolveConfig(base).scope).toBe("view");
  });

  it("accepts CSS lengths", () => {
    expect(() =>
      validateConfig({
        ...base,
        custom_width: "720px",
        min_height: "40dvh",
        max_height: "90%",
      }),
    ).not.toThrow();
  });
});

describe("validateStructure", () => {
  // Every state a text field goes through while it is edited.
  it.each([
    [{ popup_id: undefined }],
    [{ popup_id: null }],
    [{ popup_id: "" }],
    [{ custom_width: "7" }],
    [{ custom_width: "720p" }],
    [{ min_height: "4" }],
    [{ max_height: "80v" }],
    [{ header: { min_height: "1" } }],
    [{ footer: { min_height: "1" } }],
    [{ auto_close: -1 }],
    [{ match: { domain: "Light" } }],
  ])("accepts %o, which the card rejects", (patch) => {
    const config = { ...base, ...patch };
    expect(validateStructure(config)).toBe(config);
    expect(() => validateConfig(config)).toThrow();
  });

  it.each([
    [{ popup_id: {} }, /popup_id/],
    [{ cards: {} }, /list/],
    [{ header: [] }, /"header" must be an object/],
    [{ header: { cards: {} } }, /header.cards/],
    [{ footer: { min_height: {} } }, /footer.min_height/],
    [{ custom_width: [] }, /custom_width/],
    [{ match: [] }, /"match" must be an object/],
    [{ match: { entities: "light.a" } }, /match.entities/],
    [{ mode: "drawer" }, /mode/],
    [{ auto_close: "10" }, /auto_close/],
  ])("rejects %o, which the form cannot show", (patch, error) => {
    expect(() => validateStructure({ ...base, ...patch })).toThrow(error);
  });
});

describe("resolveConfig", () => {
  it("applies defaults without overriding user values", () => {
    const resolved = resolveConfig({ ...base, mode: "bottom_sheet" });
    expect(resolved.mode).toBe("bottom_sheet");
    expect(resolveConfig({ ...base, mode: "top_sheet" }).mode).toBe(
      "top_sheet",
    );
    expect(resolved.width).toBe("medium");
    expect(resolved.dismissable).toBe(true);
    expect(resolved.nested_more_info).toBe("inline");
  });
});

describe("sizing", () => {
  it("uses a large dialog for wide grids", () => {
    expect(dialogWidth(resolveConfig({ ...base, column_span: 2 }))).toBe(
      "large",
    );
    expect(dialogWidth(resolveConfig({ ...base, width: "small" }))).toBe(
      "small",
    );
  });

  it("maps custom sizes to native CSS variables", () => {
    const styles = sizeStyles(
      resolveConfig({
        ...base,
        width: "custom",
        custom_width: "720px",
        height: "custom",
        max_height: "80vh",
      }),
    );
    expect(styles).toEqual({
      "--ha-dialog-width-md": "720px",
      "--ha-bottom-sheet-max-width": "720px",
      "--ha-dialog-max-height": "80vh",
      "--ha-bottom-sheet-max-height": "80vh",
    });
  });
});

describe("sizeStyles presets", () => {
  it("gives the sheet the dialog width", () => {
    const auto = resolveConfig({ ...base, height: "auto" });
    expect(sizeStyles(auto)).toEqual({
      "--ha-bottom-sheet-max-width": "var(--ha-dialog-width-md, 580px)",
    });
    expect(sizeStyles({ ...auto, width: "full" })).toEqual({});
  });

  it("uses the native full-height sheet by default and fits with auto", () => {
    const native = sizeStyles(resolveConfig(base));
    expect(native).toMatchObject({
      "--ha-bottom-sheet-height": expect.stringContaining("100dvh"),
    });
    expect(native).not.toHaveProperty("--ha-dialog-min-height");
    expect(
      sizeStyles(resolveConfig({ ...base, height: "auto" })),
    ).not.toHaveProperty("--ha-bottom-sheet-height");
  });
});

describe("slugify", () => {
  it("creates valid popup ids", () => {
    expect(slugify("Salón principal")).toBe("salon_principal");
    expect(slugify("  --Luz #1  ")).toBe("luz_1");
  });
});
