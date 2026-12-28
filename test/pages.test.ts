import { describe, expect, it } from "vitest";
import {
  resolveConfig,
  validateConfig,
  validateStructure,
  type PopupCardConfig,
  type PopupPage,
} from "../src/config";
import type { HomeAssistant } from "../src/ha/types";
import { bindEntity } from "../src/match";
import {
  historyCards,
  missingParts,
  nativeOffer,
  type NativeTarget,
} from "../src/native-parts";
import {
  bodyAt,
  effectivePages,
  everyCard,
  findPage,
  headerSlots,
  newPageIndex,
  pageName,
  showsMenu,
  splitButtons,
  withBodyAt,
  withPages,
} from "../src/pages";
import { computeHeaderInfo, headerButtons } from "../src/popup-header";
import { editingCandidates, usesThis } from "../src/template-sample";

const popup = (patch: Partial<PopupCardConfig> = {}): PopupCardConfig =>
  ({
    type: "custom:more-info-popup-card",
    popup_id: "boiler",
    cards: [],
    ...patch,
  }) as PopupCardConfig;

const page = { name: "Usage", icon: "mdi:flash", cards: [] };

const hass = (admin = true) =>
  ({
    language: "en",
    localize: (key: string) => key.split(".").pop(),
    user: { is_admin: admin },
    config: { version: "2026.12.3", components: ["history", "logbook"] },
    states: {
      "climate.boiler": {
        entity_id: "climate.boiler",
        state: "heat",
        attributes: { friendly_name: "Boiler" },
      },
      "camera.door": {
        entity_id: "camera.door",
        state: "idle",
        attributes: {},
      },
      "light.a": { entity_id: "light.a", state: "on", attributes: {} },
      "light.b": { entity_id: "light.b", state: "on", attributes: {} },
    },
    entities: {},
    devices: {},
    areas: {},
  }) as unknown as HomeAssistant;

const values = (
  config: Partial<PopupCardConfig>,
  entity: string | undefined = "climate.boiler",
  admin = true,
) => headerButtons(hass(admin), config, entity).map(({ value }) => value);

describe("popups made before there were pages", () => {
  it("have the native buttons, in the native order", () => {
    expect(values({})).toEqual(["history", "settings"]);
    expect(values({}, "climate.boiler", false)).toEqual(["history"]);
    expect(values({}, "camera.door")).toEqual(["settings"]);
    expect(showsMenu({})).toBe(true);
  });

  it("have none without an entity", () => {
    expect(headerButtons(hass(), {}, undefined)).toEqual([]);
  });

  it.each([null, 0, ""])(
    "hides them with an empty show_header_actions (%j), as before",
    (value) => {
      const config = { show_header_actions: value } as never;
      expect(effectivePages(config)).toEqual([]);
      expect(showsMenu(config)).toBe(false);
    },
  );

  it("keep `show_header_actions: false`", () => {
    const config = { show_header_actions: false };
    expect(values(config)).toEqual([]);
    expect(showsMenu(config)).toBe(false);
  });

  it("never have a native button moved to the menu", () => {
    const buttons = headerButtons(hass(), {}, "climate.boiler");
    expect(splitButtons(buttons, true, 2)).toEqual({
      shown: buttons,
      rest: [],
    });
  });

  it("are resolved and bound without a list of pages", () => {
    const resolved = resolveConfig(popup({ entity: "climate.boiler" }));
    expect("pages" in resolved).toBe(false);
    expect("pages" in bindEntity(resolved, "light.a")).toBe(false);
  });
});

describe("validation of pages", () => {
  it("accepts own and native pages", () => {
    const config = popup({
      pages: [
        { ...page, id: "usage", layout: "zones", header: { cards: [] } },
        { ...page, id: "air", show_button: false },
        "settings",
        "history",
      ],
      show_menu: false,
    });
    expect(validateConfig(config)).toBe(config);
  });

  it.each([
    [{ pages: {} }, /"pages" must be a list/],
    [{ pages: ["related"] }, /pages\[0\]" must be one of: history, settings/],
    [{ pages: [null] }, /"pages\[0\]" must be/],
    [{ pages: [page, { width: "large" }] }, /Unknown "pages\[1\].width"/],
    [{ pages: [{ pages: [] }] }, /Unknown "pages\[0\].pages"/],
    [{ pages: [{ layout: "rows" }] }, /pages\[0\].layout/],
    [{ pages: [{ cards: {} }] }, /pages\[0\].cards/],
    [{ pages: [{ footer: { size: 2 } }] }, /Unknown "pages\[0\].footer.size"/],
    [{ pages: [{ column_span: 9 }] }, /pages\[0\].column_span/],
    [{ pages: [{ visibility: {} }] }, /pages\[0\].visibility/],
    [{ pages: [{ show_button: "no" }] }, /pages\[0\].show_button/],
    [
      { pages: [{ page: "history", show_button: false }] },
      /Unknown "pages\[0\].show_button"/,
    ],
    [{ show_menu: "no" }, /show_menu/],
  ])("rejects %j in the editor too", (patch, message) => {
    expect(() => validateStructure({ ...popup(), ...patch })).toThrow(message);
  });

  it.each([
    [{ pages: ["history", "history"] }, /history more than once/],
    [{ pages: [{ id: "a" }, { id: "a" }] }, /a more than once/],
    [{ pages: [{ id: "Usage" }] }, /lowercase/],
    [{ pages: [{ id: "settings" }] }, /can't be settings/],
    [{ pages: [{ header: { min_height: "tall" } }] }, /CSS length/],
  ])("rejects %j, but lets it be typed", (patch, message) => {
    const config = { ...popup(), ...patch };
    expect(() => validateConfig(config)).toThrow(message);
    expect(() => validateStructure(config)).not.toThrow();
  });
});

describe("list of pages", () => {
  it("decides what is shown and in which order", () => {
    expect(values({ pages: ["settings", page, "history"] })).toEqual([
      "settings",
      "page:1",
      "history",
    ]);
    expect(values({ pages: [page, "settings"] })).toEqual([
      "page:0",
      "settings",
    ]);
    expect(values({ pages: [] })).toEqual([]);
  });

  it("shows the own pages without an entity or to other users", () => {
    const pages: PopupPage[] = [page, "history", "settings"];
    expect(
      headerButtons(hass(), { pages }, undefined).map(({ value }) => value),
    ).toEqual(["page:0"]);
    expect(values({ pages }, "climate.boiler", false)).toEqual([
      "page:0",
      "history",
    ]);
  });

  it("shows them also with the older option off", () => {
    expect(values({ show_header_actions: false, pages: [page] })).toEqual([
      "page:0",
    ]);
  });

  it("leaves out the ones whose conditions are not met", () => {
    const buttons = headerButtons(
      hass(),
      { pages: [page, page, "history"] },
      "climate.boiler",
      { isHidden: (index) => index === 0 },
    );
    expect(buttons.map(({ value }) => value)).toEqual(["page:1", "history"]);
  });

  it("leaves out the ones without a button, which keep their place", () => {
    const pages: PopupPage[] = [
      { ...page, id: "air", show_button: false },
      { ...page, show_button: true },
      "history",
    ];
    expect(values({ pages })).toEqual(["page:1", "history"]);
    expect(findPage({ pages }, "air")).toBe(0);
    // They take no room from the other buttons.
    const buttons = headerButtons(hass(), { pages }, "climate.boiler");
    expect(splitButtons(buttons, false, 2).rest).toEqual([]);
  });

  it("numbers the pages without a name and gives them an icon", () => {
    const pages: PopupPage[] = ["history", {}, { name: "Usage" }, {}];
    expect(pageName(hass(), { pages }, 1)).toBe("Page 2");
    expect(pageName(hass(), { pages }, 2)).toBe("Usage");
    expect(pageName(hass(), { pages }, 3)).toBe("Page 4");
    expect(headerButtons(hass(), { pages }, undefined)[0]!.icon).toMatch(
      /^mdi:/,
    );
  });

  it("finds a page by its id", () => {
    const pages: PopupPage[] = ["history", { ...page, id: "usage" }];
    expect(findPage({ pages }, "usage")).toBe(1);
    expect(findPage({ pages }, "settings")).toBe("settings");
    expect(findPage({ pages }, "other")).toBeUndefined();
  });
});

describe("buttons that fit", () => {
  const buttons = headerButtons(
    hass(),
    { pages: [page, page, "history", "settings"] },
    "climate.boiler",
  );

  it("fits four on a phone and all of them in a dialog", () => {
    expect(headerSlots(390)).toBe(4);
    expect(headerSlots(375)).toBe(4);
    expect(headerSlots(320)).toBe(3);
    expect(headerSlots(580)).toBe(8);
    expect(headerSlots(0)).toBe(Infinity);
  });

  it("moves the last ones of the list to the menu", () => {
    const { shown, rest } = splitButtons(buttons, true, 4);
    expect(shown.map(({ value }) => value)).toEqual([
      "page:0",
      "page:1",
      "history",
    ]);
    expect(rest.map(({ value }) => value)).toEqual(["settings"]);
    expect(splitButtons(buttons, true, 5).rest).toEqual([]);
  });

  it("leaves room for the menu it adds", () => {
    expect(splitButtons(buttons, false, 4).rest).toEqual([]);
    expect(splitButtons(buttons, false, 3).shown).toHaveLength(2);
  });
});

describe("changes made in the editor", () => {
  it("writes nothing for what is already the default", () => {
    const config = popup();
    expect(withPages(config, { pages: ["history", "settings"] })).toEqual(
      config,
    );
    expect(withPages(popup({ show_menu: false }), { menu: true })).toEqual(
      config,
    );
  });

  it("keeps the native pages after a new one", () => {
    const pages = effectivePages(popup());
    const index = newPageIndex(pages);
    expect(index).toBe(0);
    expect(
      withPages(popup(), { pages: pages.toSpliced(index, 0, page) }).pages,
    ).toEqual([page, "history", "settings"]);
    expect(newPageIndex(["history", page, "settings"])).toBe(2);
  });

  it("replaces the older option without showing what it hid", () => {
    const next = withPages(popup({ show_header_actions: false }), {
      pages: [page],
    });
    expect(next).toEqual(popup({ pages: [page], show_menu: false }));
  });

  it("changes only the content being edited", () => {
    const config = popup({ entity: "light.a", pages: ["history", page] });
    const edited = { ...page, cards: [{ type: "tile" }] };
    expect(bodyAt(config, 1)).toBe(page);
    expect(bodyAt(config, undefined)).toBe(config);
    expect(withBodyAt(config, 1, edited)).toEqual({
      ...config,
      pages: ["history", edited],
    });
    expect(withBodyAt(config, undefined, popup())).toEqual(popup());
  });
});

describe("a popup for many entities", () => {
  const config = resolveConfig(
    popup({
      match: { domain: "light" },
      replace_more_info: true,
      pages: [
        {
          ...page,
          cards: [{ type: "tile", entity: "this" }],
          visibility: [{ condition: "state", entity: "this", state: "on" }],
        },
        "settings",
      ],
    }),
  );

  it("binds the cards and the conditions of its pages", () => {
    expect(bindEntity(config, "light.a").pages).toEqual([
      {
        ...page,
        cards: [{ type: "tile", entity: "light.a" }],
        visibility: [{ condition: "state", entity: "light.a", state: "on" }],
      },
      "settings",
    ]);
  });

  it("looks at its pages to choose the example", () => {
    expect(usesThis(config)).toBe(true);
    const named = {
      ...config,
      pages: [{ cards: [{ type: "tile", entity: "light.a" }] }],
    };
    expect(editingCandidates(named, hass())).toEqual(["light.b"]);
  });
});

describe("title of a page", () => {
  it("has the popup above, like the native views", () => {
    const config = resolveConfig(popup({ name: "Boiler room" }));
    const info = computeHeaderInfo(hass(), config, {
      view: "page",
      children: [],
      page: { name: "Usage" } as never,
    });
    expect(info).toMatchObject({
      title: "Usage",
      breadcrumb: ["Boiler room"],
      breadcrumbClickable: false,
    });
  });
});

describe("native controls on another page", () => {
  const target: NativeTarget = {
    entity: "climate.boiler",
    entities: ["climate.boiler"],
  };
  const state = {
    type: "custom:more-info-state-card",
    entity: "climate.boiler",
  };

  it("are not missing", () => {
    const main = { cards: [{ type: "markdown" }] };
    expect(missingParts(main, hass(), target)).toContainEqual({
      kind: "state",
    });
    expect(missingParts(main, hass(), target, [state])).not.toContainEqual({
      kind: "state",
    });
    expect(
      nativeOffer({ cards: [] }, hass(), target, new Set(), [state]),
    ).toBeUndefined();
  });

  it("count as cards of the popup", () => {
    expect(
      everyCard(popup({ cards: [state], pages: [{ cards: [state, state] }] })),
    ).toHaveLength(3);
  });

  it("start a page from the history the entity has", () => {
    expect(historyCards(hass(), target).map(({ control }) => control)).toEqual([
      "history",
      "logbook",
    ]);
    expect(
      historyCards(hass(), {
        entity: "camera.door",
        entities: ["camera.door"],
      }),
    ).toEqual([]);
  });
});
