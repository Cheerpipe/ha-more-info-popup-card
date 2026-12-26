import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  resolveConfig,
  validateConfig,
  type PopupCardConfig,
  type PopupPageConfig,
} from "../src/config";
import { MoreInfoPopupCardEditor } from "../src/editor/popup-card-editor";
import { viewTheme } from "../src/ha/dashboards";
import { DIALOG_ELEMENTS, VIEW_ELEMENTS } from "../src/ha/internals";
import type { HomeAssistant } from "../src/ha/types";
import { MoreInfoPopupCard } from "../src/more-info-popup-card";
import {
  MoreInfoPopupDialog,
  type PopupDialogParams,
} from "../src/popup-dialog";
import { getRegistry, type PopupHost } from "../src/registry";
import { setActivePage } from "../src/template-sample";

for (const tag of new Set([
  "ha-more-info-dialog",
  "hui-section",
  "hui-tile-card",
  ...DIALOG_ELEMENTS,
  ...Object.values(VIEW_ELEMENTS),
])) {
  if (!customElements.get(tag)) {
    customElements.define(tag, class extends HTMLElement {});
  }
}

type Internals = Record<string, any>;
type Styled = Element & { _uix?: FakeUix[] };

/** What UIX 10 does with what it is given (`apply_uix.ts`, `uix.ts`). */
class FakeUix extends HTMLElement {
  type = "";
  config: Internals = {};
  variables: Internals = {};
  /** The style and the variables its templates were last drawn with. */
  drawn?: { style: unknown; variables: Internals };
  refresh = vi.fn();

  static calls = 0;

  static async applyToElement(
    element: Styled,
    type: string,
    config: Internals,
    variables: Internals,
    shadow: boolean,
    cls: string,
  ) {
    FakeUix.calls += 1;
    expect(shadow).toBe(false);
    // Without any of these it is taken for an older version of the API.
    expect(config.style).toBeDefined();
    await Promise.resolve();
    element._uix ??= [];
    const node =
      element._uix.find((uix) => uix.type === type) ??
      (document.createElement("uix-node") as FakeUix);
    node.type = type;
    if (!element._uix.includes(node)) element._uix.push(node);
    setTimeout(() => {
      if (!element.contains(node)) {
        if (config.prepend) element.prepend(node);
        else element.append(node);
      }
      node.config = config;
      node.variables = variables;
      if (JSON.stringify(node.drawn?.style) !== JSON.stringify(config.style)) {
        node.drawn = { style: config.style, variables };
      }
    }, 1);
    element.classList.add(...[config.class ?? []].flat(), cls);
    return node;
  }
}

const state = (entity_id: string) => ({
  entity_id,
  state: "on",
  attributes: { friendly_name: entity_id.split(".")[1] },
});

const hass = {
  language: "en",
  localize: (key: string) => key.split(".").pop(),
  callWS: () => Promise.resolve({ unique_id: "1" }),
  user: { is_admin: true },
  auth: {},
  config: { version: "2026.12.3", components: ["history", "logbook"] },
  translationMetadata: { translations: {} },
  states: {
    "light.lamp": state("light.lamp"),
    "fan.attic": state("fan.attic"),
  },
  entities: {},
  devices: {},
  areas: {},
  floors: {},
} as unknown as HomeAssistant;

const tile = { type: "tile", entity: "light.lamp" };

const RED = ":host { color: red; }";
const BLUE = ":host { color: blue; }";

const raw = (patch: Partial<PopupCardConfig> = {}) =>
  ({
    type: "custom:more-info-popup-card",
    popup_id: "lamp",
    entity: "light.lamp",
    cards: [tile],
    ...patch,
  }) as PopupCardConfig;

const popup = (patch: Partial<PopupCardConfig> = {}) =>
  resolveConfig(validateConfig(raw(patch)));

const air: PopupPageConfig = {
  id: "air",
  name: "Air",
  cards: [tile],
  uix: { style: RED, class: "windy" },
};
const plain: PopupPageConfig = { cards: [tile] };

const settle = async () => {
  for (let i = 0; i < 6; i += 1) await vi.advanceTimersByTimeAsync(1);
};

let dialog: HTMLElement & Internals;

const show = async (params: Partial<PopupDialogParams> = {}) => {
  dialog.showDialog({ config: popup(), ...params });
  await settle();
};
const root = () => dialog.renderRoot as ShadowRoot;
const surface = () =>
  root().querySelector("ha-adaptive-dialog, ha-dialog, ha-bottom-sheet")!;
const wrapper = () => root().querySelector(".content-wrapper")!;
const content = () => root().querySelector(".content")!;
const nodes = (parent: Element) =>
  [...parent.children].filter((el) => el instanceof FakeUix);
const types = (parent: Element) => nodes(parent).map(({ type }) => type);
const node = (parent: Element, type: string) =>
  nodes(parent).find((uix) => uix.type === type)!;
const open = async (index: number) => {
  dialog._openPage(index);
  await settle();
};
const back = async () => {
  dialog._goBack();
  await settle();
};
const pageIds = (selector: string) =>
  [...root().querySelectorAll(selector)].map((el) =>
    el.getAttribute("data-page"),
  );

beforeEach(() => {
  vi.useFakeTimers();
  dialog = new MoreInfoPopupDialog() as unknown as typeof dialog;
  dialog.hass = hass;
  document.body.append(dialog);
});

afterEach(() => {
  dialog.remove();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

// First: an element can't be taken out of the registry.
describe("without UIX", () => {
  it("adds nothing to a popup, until it loads", async () => {
    const warn = vi.spyOn(console, "warn");
    await show({ config: popup({ uix: { style: RED }, pages: [air] }) });
    await open(0);
    expect(root().querySelector("uix-node")).toBeNull();
    expect(surface().className).toBe("");
    expect(content().className).toBe("content ha-scrollbar");
    expect(warn).not.toHaveBeenCalled();

    // The popup of a link is open before UIX has loaded.
    customElements.define("uix-node", FakeUix);
    await settle();
    expect(types(surface())).toEqual(["more-info", "more-info-popup"]);
    expect(types(content())).toEqual(["more-info-popup-page"]);
  });
});

describe("the popup", () => {
  it.each([
    ["auto", ["more-info", "more-info-popup"]],
    ["dialog", ["more-info", "more-info-popup"]],
    // UIX puts the `dialog` one itself, but not in a sheet.
    ["bottom_sheet", ["dialog", "more-info", "more-info-popup"]],
    ["top_sheet", ["dialog", "more-info", "more-info-popup"]],
  ] as const)(
    "has its styles over the ones of the theme (%s)",
    async (mode, expected) => {
      await show({ config: popup({ mode, uix: { style: RED } }) });
      expect(types(surface())).toEqual(expected);
      expect(node(surface(), "more-info-popup").config.style).toContain(RED);
      expect(node(surface(), "more-info").config.style).not.toContain(RED);
      expect(surface().classList).toContain("type-more-info-popup");
      expect(surface().classList.contains("type-more-info-popup-dialog")).toBe(
        mode.endsWith("sheet"),
      );
    },
  );

  it("gives the popup to the templates", async () => {
    const config = popup({ mode: "bottom_sheet" });
    await show({ config });
    const params = { popup_id: "lamp" };
    expect(node(surface(), "more-info-popup").variables).toEqual({
      config,
      params,
    });
    // As in the native more-info.
    expect(node(surface(), "more-info").variables).toEqual({
      config: { ...config, entityId: "light.lamp" },
      params,
    });
    expect(node(surface(), "dialog").variables.params.config).toBe(config);
    // A template of the theme can't fail in the popup of a room.
    await show({ config: popup({ popup_id: "room", entity: undefined }) });
    expect(node(surface(), "more-info").variables.config.entityId).toBe("");
  });

  it.each([
    [{ card_mod: { style: RED } }],
    // As they were before they had options.
    [{ uix: RED }],
    [{ card_mod: { ".": RED } }],
  ])("takes %j", async (patch) => {
    await show({ config: popup(patch) });
    const { style } = node(surface(), "more-info-popup").config;
    expect(typeof style === "string" ? style : style["."]).toContain(RED);
  });

  it.each([5, [], {}, null, { style: null }, { style: { a: { b: 1 } } }])(
    "opens with %j",
    async (uix) => {
      await show({ config: popup({ uix, pages: [{ ...air, uix }] }) });
      await open(0);
      expect(types(content())).toEqual(["more-info-popup-page"]);
    },
  );

  it("passes on the other options", async () => {
    const macros = { a: { template: "b" } };
    await show({ config: popup({ uix: { theme: "Dark", macros } }) });
    expect(node(surface(), "more-info-popup").config).toMatchObject({
      theme: "Dark",
      macros,
    });
    // The two keys of the theme, from the same theme.
    expect(node(surface(), "more-info").config.theme).toBe("Dark");
  });

  it("is styled once, not with each state", async () => {
    await show({ config: popup({ pages: [air] }) });
    await open(0);
    const calls = FakeUix.calls;
    const style = node(surface(), "more-info-popup");
    style.refresh.mockClear();
    dialog.hass = { ...hass };
    await settle();
    expect(FakeUix.calls).toBe(calls);
    expect(style.refresh).not.toHaveBeenCalled();
  });

  it("looks for the paths again when it shows something else", async () => {
    await show({ config: popup({ pages: [air] }) });
    const style = node(surface(), "more-info-popup");
    style.refresh.mockClear();
    await open(0);
    expect(style.refresh).toHaveBeenCalled();
  });

  it("draws the templates again for a popup in its place", async () => {
    const uix = { style: "{{ config.entity }}", class: ["mine", "too"] };
    await show({ config: popup({ uix }) });
    const element = surface();
    expect([...element.classList]).toEqual(
      expect.arrayContaining(["mine", "too"]),
    );
    await show({
      config: popup({
        popup_id: "attic",
        entity: "fan.attic",
        uix: { ...uix, class: "other" },
      }),
    });
    expect(surface()).toBe(element);
    const style = node(element, "more-info-popup");
    expect(style.drawn!.variables.config.entity).toBe("fan.attic");
    expect(element.classList.contains("mine")).toBe(false);
    expect(element.classList.contains("too")).toBe(false);
    expect(element.classList.contains("other")).toBe(true);
    expect(types(element)).toEqual(["more-info", "more-info-popup"]);
  });

  it("draws them again inside its paths too", async () => {
    const style = { ".title": { ".main": "{{ config.entity }}" } };
    await show({ config: popup({ uix: { style } }) });
    const drawn = () => node(surface(), "more-info-popup").config.style;
    const before = drawn();
    expect(before[".title"][".main"]).toContain("{{ config.entity }}");
    await show({
      config: popup({
        popup_id: "attic",
        entity: "fan.attic",
        uix: { style },
      }),
    });
    expect(drawn()[".title"][".main"]).not.toBe(before[".title"][".main"]);
  });

  it("leaves alone what was applied late to a popup already closed", async () => {
    let done = (_node: unknown) => {};
    const late = { refresh: vi.fn() };
    vi.spyOn(FakeUix, "applyToElement").mockImplementationOnce(
      () => new Promise<any>((resolve) => (done = resolve)),
    );
    await show();
    await show({ config: popup({ popup_id: "attic", entity: "fan.attic" }) });
    done(late);
    await settle();
    // UIX would subscribe to its templates again.
    dialog.requestUpdate();
    await settle();
    expect(late.refresh).not.toHaveBeenCalled();
  });

  it("says it if UIX can't", async () => {
    const warn = vi.spyOn(console, "warn").mockReturnValue();
    vi.spyOn(FakeUix, "applyToElement").mockRejectedValue(new Error("no"));
    await show();
    expect(root().querySelector(".title .main")).not.toBeNull();
    expect(warn).toHaveBeenCalled();
  });
});

describe("the pages", () => {
  const config = () =>
    popup({
      uix: { style: BLUE },
      pages: [air, plain, "history", "settings"],
    });

  it("have their own styles, only while they are on screen", async () => {
    await show({ config: config() });
    expect(nodes(content())).toEqual([]);
    await open(0);
    expect(types(content())).toEqual(["more-info-popup-page"]);
    const style = nodes(content())[0]!;
    expect(style.config.style).toContain(RED);
    // The body is measured as the first element.
    expect(content().firstElementChild!.classList).toContain("body");
    expect([...content().classList]).toEqual(
      expect.arrayContaining(["type-more-info-popup-page", "windy"]),
    );
    expect(types(surface())).toEqual(["more-info", "more-info-popup"]);
    await back();
    expect(style.isConnected).toBe(false);
    expect(nodes(content())).toEqual([]);
    expect(content().className).toBe("content ha-scrollbar");
  });

  it("give their name and the popup to the templates", async () => {
    const shown = config();
    await show({ config: shown });
    await open(0);
    expect(nodes(content())[0]!.variables).toEqual({
      config: shown,
      params: { popup_id: "lamp" },
      page: air,
    });
    await back();
    await open(1);
    // Without a name it is numbered, as in its button.
    expect(nodes(content())[0]!.variables.page.name).toBe("Page 3");
    // Also with no styles of its own: the theme may have some.
    expect(nodes(content())[0]!.config.style).not.toContain(RED);
  });

  it("do not leave their styles in another page", async () => {
    await show({ config: config(), page: 0 });
    dialog._showPage("lamp", "history");
    await settle();
    expect(nodes(content())).toEqual([]);
    // The same page of another popup, in its place.
    await show({ config: config(), page: 0 });
    const before = content();
    await show({
      config: popup({ popup_id: "other", pages: [{ ...air, uix: undefined }] }),
      page: 0,
    });
    expect(content()).not.toBe(before);
    expect(nodes(content())[0]!.config.style).not.toContain(RED);
    expect(content().classList.contains("windy")).toBe(false);
  });

  it("can be told apart by a selector", async () => {
    await show({ config: config() });
    expect(dialog.hasAttribute("data-page")).toBe(false);
    expect(pageIds("ha-icon-button[data-page]")).toEqual([
      "air",
      "",
      "history",
      "settings",
    ]);
    await open(0);
    expect(dialog.getAttribute("data-page")).toBe("air");
    await back();
    expect(dialog.hasAttribute("data-page")).toBe(false);
    await open(1);
    expect(dialog.getAttribute("data-page")).toBe("");
    await back();
    dialog._setView("history");
    await settle();
    expect(dialog.getAttribute("data-page")).toBe("history");
    // Not a page.
    dialog._setView("related");
    await settle();
    expect(dialog.hasAttribute("data-page")).toBe(false);
  });

  it("have the same mark in the menu", async () => {
    await show({ config: config() });
    dialog._slots = 2;
    await settle();
    expect(pageIds("ha-icon-button[data-page]")).toEqual(["air"]);
    expect(pageIds("ha-dropdown-item[data-page]")).toEqual([
      "",
      "history",
      "settings",
    ]);
  });
});

describe("a popup opened inside", () => {
  const inner = popup({
    popup_id: "attic",
    entity: "fan.attic",
    replace_more_info: true,
    uix: { style: RED, class: "inner" },
    pages: [air],
  });

  const openInside = async () => {
    vi.spyOn(getRegistry(), "findByEntity").mockReturnValue({
      popupConfig: inner,
    } as unknown as PopupHost);
    content().dispatchEvent(
      new CustomEvent("hass-more-info", { detail: { entityId: "fan.attic" } }),
    );
    await settle();
  };

  it("adds its styles to the ones of the popup, while it is there", async () => {
    await show({ config: popup({ uix: { style: BLUE } }) });
    expect(nodes(wrapper())).toEqual([]);
    await openInside();
    const style = node(wrapper(), "more-info-popup-nested");
    expect(style.config.style).toContain(RED);
    expect(style.variables.config.entity).toBe("fan.attic");
    expect(wrapper().classList).toContain("inner");
    expect(node(surface(), "more-info-popup").config.style).toContain(BLUE);

    await open(0);
    expect(style.isConnected).toBe(true);
    const page = nodes(content())[0]!;
    expect(page.variables.config.entity).toBe("fan.attic");
    // The page after its popup, so it wins.
    expect(
      style.compareDocumentPosition(page) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    await back();
    await back();
    expect(style.config.style).toBe("");
    expect(wrapper().classList.contains("inner")).toBe(false);
  });
});

describe("the theme of the view", () => {
  const panel = (theme?: string) => {
    const host = (tag: string, ...children: Element[]) => {
      const el = document.createElement(tag);
      el.attachShadow({ mode: "open" }).append(...children);
      return el;
    };
    const view = Object.assign(document.createElement("hui-view-container"), {
      theme,
    });
    const resolver = document.createElement("partial-panel-resolver");
    resolver.append(host("ha-panel-lovelace", host("hui-root", view)));
    return host("home-assistant", host("home-assistant-main", resolver));
  };

  afterEach(() => document.querySelector("home-assistant")?.remove());

  it.each([
    ["Dark", "Dark"],
    ["default", undefined],
    [undefined, undefined],
  ])("is read from the dashboard: %s", (theme, expected) => {
    expect(viewTheme(panel(theme) as never)).toBe(expected);
  });

  it("is given to the popup, unless it has its own", async () => {
    expect(viewTheme(undefined)).toBeUndefined();
    document.body.append(panel("Dark"));
    await show();
    expect(node(surface(), "more-info-popup").config.theme).toBe("Dark");
    expect(node(surface(), "more-info").config.theme).toBe("Dark");
    await show({ config: popup({ popup_id: "b", uix: { theme: "Light" } }) });
    expect(node(surface(), "more-info-popup").config.theme).toBe("Light");
  });
});

describe("the preview of the editor", () => {
  const draw = async (config: PopupCardConfig) => {
    const card = new MoreInfoPopupCard();
    card.setConfig(config);
    card.preview = true;
    card.hass = hass;
    document.body.append(card);
    await settle();
    return card;
  };
  const preview = (card: MoreInfoPopupCard) =>
    card.renderRoot.querySelector(".surface")!;

  afterEach(() => {
    setActivePage(undefined);
    document
      .querySelectorAll("more-info-popup-card")
      .forEach((c) => c.remove());
  });

  it("has the styles of the page being edited", async () => {
    const card = await draw(raw({ pages: [air, plain] }));
    expect(nodes(preview(card))).toEqual([]);
    expect(card.hasAttribute("data-page")).toBe(false);

    setActivePage(0);
    await settle();
    expect(types(preview(card))).toEqual(["more-info-popup-page"]);
    expect(nodes(preview(card))[0]!.config.style).toContain(RED);
    expect(nodes(preview(card))[0]!.variables.page.name).toBe("Air");
    expect(card.getAttribute("data-page")).toBe("air");

    // Edited: another config each time, and nothing with each state.
    card.setConfig(raw({ pages: [{ ...air, uix: { style: BLUE } }, plain] }));
    await settle();
    expect(nodes(preview(card))[0]!.config.style).toContain(BLUE);
    expect(preview(card).classList.contains("windy")).toBe(false);
    const { calls } = FakeUix;
    card.hass = { ...hass };
    await settle();
    expect(FakeUix.calls).toBe(calls);

    setActivePage(undefined);
    await settle();
    expect(nodes(preview(card))).toEqual([]);
    expect(card.hasAttribute("data-page")).toBe(false);
  });
});

describe("the editor", () => {
  /** UIX takes `uix` out of what the editor of a card gets. */
  const edit = async (config: PopupCardConfig) => {
    const editor = new MoreInfoPopupCardEditor();
    const host = Object.assign(document.createElement("div"), {
      value: config,
    });
    host.attachShadow({ mode: "open" }).append(editor);
    const given = { ...config };
    delete given.uix;
    delete given.card_mod;
    editor.setConfig(given);
    editor.hass = hass;
    return editor as unknown as Internals;
  };

  it.each(["uix", "card_mod"])(
    "tests and copies the popup with its %s",
    async (key) => {
      const config = raw({ [key]: { style: RED }, pages: [air] });
      const editor = await edit(config);
      const shown = vi.fn();
      editor.addEventListener("show-dialog", (ev: CustomEvent) =>
        shown(ev.detail.dialogParams.config),
      );
      editor._testPopup();
      expect(shown.mock.calls[0]![0]).toMatchObject({
        [key]: { style: RED },
        pages: [air],
      });

      const saved: Internals[] = [];
      editor.hass = {
        ...hass,
        panels: { "more-info-popups": { component_name: "lovelace" } },
        callWS: async (message: Internals) => {
          if (message.type.endsWith("save")) saved.push(message.config);
          return { views: [] };
        },
      };
      await editor._addToLibrary();
      expect(saved).toHaveLength(1);
      expect(saved[0]!.views[0].sections[0].cards[0]).toMatchObject({
        [key]: { style: RED },
      });
    },
  );
});
