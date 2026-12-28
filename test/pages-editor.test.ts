import { nothing } from "lit";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { PopupCardConfig } from "../src/config";
import { MoreInfoPopupCardEditor } from "../src/editor/popup-card-editor";
import { buildPageSchema, buildSchema } from "../src/editor/schema";
import type { HomeAssistant } from "../src/ha/types";
import { en } from "../src/localize/languages/en";
import { es } from "../src/localize/languages/es";
import { activePage } from "../src/template-sample";

const hass = {
  language: "en",
  localize: (key: string) => key.split(".").pop(),
  user: { is_admin: true },
  config: { version: "2026.12.3", components: ["history", "logbook"] },
  states: {
    "climate.boiler": {
      entity_id: "climate.boiler",
      state: "heat",
      attributes: { friendly_name: "Boiler" },
    },
  },
  entities: {},
  devices: {},
  areas: {},
} as unknown as HomeAssistant;

const popup = (patch: Partial<PopupCardConfig> = {}): PopupCardConfig =>
  ({
    type: "custom:more-info-popup-card",
    popup_id: "boiler",
    entity: "climate.boiler",
    cards: [],
    ...patch,
  }) as PopupCardConfig;

/** The editor as Home Assistant uses it: it gets back what it sends. */
const open = (config: PopupCardConfig) => {
  const editor = new MoreInfoPopupCardEditor();
  editor.hass = hass;
  editor.setConfig(config);
  const changed = vi.fn<(config: PopupCardConfig) => void>();
  editor.addEventListener("config-changed", (ev) => {
    const next = (ev as CustomEvent<{ config: PopupCardConfig }>).detail.config;
    changed(next);
    editor.setConfig(next);
  });
  return { editor: editor as unknown as Record<string, any>, changed };
};

const order = (...values: string[]) =>
  new CustomEvent("value-changed", { detail: { value: { order: values } } });

describe("pages in the editor", () => {
  const usage = { name: "Usage", cards: [{ type: "tile" }] };

  beforeEach(() => vi.useFakeTimers());

  it.each([
    popup(),
    popup({ show_header_actions: false }),
    popup({ pages: ["settings", usage] }),
  ])("changes nothing when the list says the same", (config) => {
    const { editor, changed } = open(config);
    editor._pagesChanged(
      order(
        ...(config.show_header_actions === false
          ? []
          : config.pages
            ? ["settings", "1"]
            : ["history", "settings"]),
      ),
    );
    editor._menuChanged(
      new CustomEvent("value-changed", {
        detail: { value: { show_menu: config.show_header_actions !== false } },
      }),
    );
    // The older option is only written again if something is changed.
    for (const [next] of changed.mock.calls) {
      expect(next).toEqual(popup({ pages: [], show_menu: false }));
    }
    if (config.show_header_actions !== false) {
      expect(changed).not.toHaveBeenCalled();
    }
  });

  it("adds a page before the native ones and opens it", () => {
    const { editor, changed } = open(popup());
    editor._addPage();
    expect(changed).toHaveBeenLastCalledWith(
      popup({ pages: [{ cards: [] }, "history", "settings"] }),
    );
    expect(editor._page).toBe(0);
    expect(activePage()).toBe(0);
    editor._closePage();
    expect(editor._page).toBeUndefined();
    expect(activePage()).toBeUndefined();
  });

  it("orders and hides them", () => {
    const { editor, changed } = open(
      popup({ pages: [usage, "history", "settings"] }),
    );
    editor._pagesChanged(order("settings", "0"));
    expect(changed).toHaveBeenLastCalledWith(
      popup({ pages: ["settings", usage] }),
    );
  });

  it("keeps the native ones of a popup without entity", () => {
    const other = { name: "Other", cards: [] };
    const config = popup({ pages: [usage, other, "history", "settings"] });
    delete config.entity;
    const { editor, changed } = open(config);
    editor._pagesChanged(order("1", "0"));
    expect(changed.mock.lastCall![0].pages).toEqual([
      other,
      usage,
      "history",
      "settings",
    ]);
  });

  it("deletes a page, and brings it back with its place", () => {
    const config = popup({ pages: ["history", usage, "settings"] });
    const { editor, changed } = open(config);
    editor._deletePage(1);
    expect(changed).toHaveBeenLastCalledWith(popup());
    expect(editor._notice).toMatchObject({ undo: true, pages: true });
    editor._undoLast();
    expect(changed).toHaveBeenLastCalledWith(config);
  });

  it("brings back the older option with it", () => {
    const config = popup({ show_header_actions: false, pages: [usage] });
    const { editor, changed } = open(config);
    editor._deletePage(0);
    expect(changed).toHaveBeenLastCalledWith(
      popup({ pages: [], show_menu: false }),
    );
    editor._undoLast();
    expect(changed).toHaveBeenLastCalledWith(config);
  });

  it("changes the cards of the page only, also when undone", () => {
    const main = [{ type: "markdown" }];
    const config = popup({ cards: main, pages: [usage, "history"] });
    const { editor, changed } = open(config);
    editor._openPage(0);
    editor._setCards({ main: [] });
    expect(changed).toHaveBeenLastCalledWith(
      popup({ cards: main, pages: [{ ...usage, cards: [] }, "history"] }),
    );
    editor._undoLast();
    expect(changed).toHaveBeenLastCalledWith(config);
  });

  it("writes only what was changed in a page", () => {
    const { editor, changed } = open(popup({ pages: [usage] }));
    editor._openPage(0);
    editor._pageChanged(
      new CustomEvent("value-changed", {
        detail: {
          value: {
            ...usage,
            layout: "single",
            column_span: 1,
            card_borders: false,
            icon: "",
            id: "My Page",
            header: { vertical_align: "top" },
          },
        },
      }),
    );
    expect(changed.mock.lastCall![0].pages).toEqual([
      {
        ...usage,
        id: expect.stringMatching(/^[a-z0-9_-]+$/),
        card_borders: false,
      },
    ]);
  });

  it("writes the button of a page only when it is hidden", () => {
    const { editor, changed } = open(popup({ pages: [usage] }));
    const change = (value: Record<string, unknown>) =>
      editor._pageChanged(
        new CustomEvent("value-changed", { detail: { value } }),
      );
    editor._openPage(0);
    change({ ...usage, show_button: true });
    expect(changed).not.toHaveBeenCalled();
    change({ ...usage, show_button: false });
    expect(changed.mock.lastCall![0].pages).toEqual([
      { ...usage, show_button: false },
    ]);
    change({ ...usage, show_button: true });
    expect(changed.mock.lastCall![0].pages).toEqual([usage]);
  });

  it("says in the list which pages have no button", () => {
    const { editor } = open(
      popup({ pages: [{ ...usage, show_button: false }, usage] }),
    );
    const marked = editor
      ._pageItems()
      .slice(0, 2)
      .map(({ description }: { description: string }) =>
        description.endsWith(" · No button"),
      );
    expect(marked).toEqual([true, false]);
  });

  it("fills an empty page with the history, in place of the native one", () => {
    const config = popup({ pages: ["history", { cards: [] }, "settings"] });
    const { editor, changed } = open(config);
    editor._openPage(1);
    editor._startFromHistory(editor._historyStart.cards);
    const { pages } = changed.mock.lastCall![0];
    expect(pages).toHaveLength(2);
    expect(pages![0]).toMatchObject({ name: "history" });
    expect((pages![0] as typeof usage).cards).toHaveLength(2);
    expect(pages![1]).toBe("settings");
    expect(editor._page).toBe(0);
    editor._undoLast();
    expect(changed).toHaveBeenLastCalledWith(config);
    expect(editor._page).toBe(1);
  });

  it("goes back to the popup if the page is no longer there", () => {
    const { editor } = open(popup({ pages: [usage] }));
    editor._openPage(0);
    editor.setConfig(popup());
    expect(editor._page).toBeUndefined();
  });
});

describe("pages with conditions in the editor", () => {
  const usage = { name: "Usage", cards: [{ type: "tile" }] };
  const visibility = [{ condition: "state", entity: "sun.sun", state: "on" }];
  const history = { page: "history" as const, visibility };

  const set = (conditions: unknown) =>
    new CustomEvent("value-changed", {
      detail: { value: { visibility: conditions } },
    });

  beforeEach(() => vi.useFakeTimers());

  it("adds and removes the ones of an own page", () => {
    const { editor, changed } = open(popup({ pages: [usage, "history"] }));
    editor._openPage(0);
    editor._visibilityChanged(set(visibility));
    expect(changed.mock.lastCall![0].pages).toEqual([
      { ...usage, visibility },
      "history",
    ]);
    editor._visibilityChanged(set([]));
    expect(changed.mock.lastCall![0].pages).toEqual([usage, "history"]);
  });

  it("writes a native page as an object only while it has some", () => {
    const { editor, changed } = open(popup());
    // The default pages are not in the config.
    editor._openPage(1);
    editor._visibilityChanged(set(visibility));
    expect(changed).toHaveBeenLastCalledWith(
      popup({ pages: ["history", { page: "settings", visibility }] }),
    );
    expect(editor._page).toBe(1);
    editor._visibilityChanged(set([]));
    expect(changed).toHaveBeenLastCalledWith(popup());
    // The list is the default one again, and the page is still open.
    expect(editor._page).toBe(1);
  });

  it("keeps them when the pages are ordered or hidden", () => {
    const { editor, changed } = open(
      popup({ pages: [usage, history, "settings"] }),
    );
    editor._pagesChanged(order("history", "0", "settings"));
    expect(changed.mock.lastCall![0].pages).toEqual([
      history,
      usage,
      "settings",
    ]);
    editor._pagesChanged(order("1", "settings"));
    expect(changed.mock.lastCall![0].pages).toEqual([usage, "settings"]);
    editor._pagesChanged(order("0", "history", "settings"));
    expect(changed.mock.lastCall![0].pages).toEqual([
      usage,
      history,
      "settings",
    ]);
  });

  it("says in the list which pages have them", () => {
    const { editor } = open(
      popup({ pages: [{ ...usage, visibility }, usage, history, "settings"] }),
    );
    const marked = editor
      ._pageItems()
      .map(({ description }: { description: string }) =>
        description.endsWith(" · tab_visibility"),
      );
    expect(marked).toEqual([true, false, true, false]);
  });

  it("passes the ones of the history to the page that replaces it", () => {
    const { editor, changed } = open(
      popup({ pages: [{ cards: [] }, history] }),
    );
    editor._openPage(0);
    editor._startFromHistory(editor._historyStart.cards);
    const { pages } = changed.mock.lastCall![0];
    expect(pages).toHaveLength(1);
    expect(pages![0]).toMatchObject({ name: "history", visibility });
  });

  it("writes the opened entity in a popup for several", () => {
    const config = popup({
      replace_more_info: true,
      match: { entities: ["climate.boiler", "climate.other"] },
    });
    delete config.entity;
    const { editor, changed } = open(config);
    editor._openPage(0);
    editor._sample = "climate.boiler";
    const own = (entity: string) => [
      { condition: "state", entity, state: "on" },
    ];
    editor._visibilityChanged(set(own("climate.boiler")));
    expect(changed.mock.lastCall![0].pages).toEqual([
      { page: "history", visibility: own("this") },
      "settings",
    ]);
  });

  it("has a pencil for the native pages in the list, if there is an editor", () => {
    const { editor } = open(popup({ pages: ["history"] }));
    const pencil = (value: string) => editor._renderPageActions({ value });
    expect(pencil("history")).toBe(nothing);
    customElements.define(
      "hui-card-visibility-editor",
      class extends HTMLElement {},
    );
    expect(pencil("history")).not.toBe(nothing);
    // Hidden with the eye: there is nowhere to write.
    expect(pencil("settings")).toBe(nothing);
  });

  it("changes between the tabs of an own page only", async () => {
    vi.useRealTimers();
    const { editor } = open(popup({ pages: [usage, "history"] }));
    document.body.append(editor as unknown as HTMLElement);
    editor._ready = true;
    const root = () => editor.renderRoot as ShadowRoot;
    const drawn = async () => {
      await editor.updateComplete;
      return ["ha-tab-group", "ha-form", "hui-card-visibility-editor"].map(
        (tag) => Boolean(root().querySelector(tag)),
      );
    };
    editor._openPage(0);
    expect(await drawn()).toEqual([true, true, false]);
    root()
      .querySelector("ha-tab-group")!
      .dispatchEvent(
        new CustomEvent("wa-tab-show", { detail: { name: "visibility" } }),
      );
    expect(await drawn()).toEqual([true, false, true]);
    editor._openPage(1);
    expect(await drawn()).toEqual([false, false, true]);
    // The next one starts at its first tab.
    editor._openPage(0);
    expect(await drawn()).toEqual([true, true, false]);
    (editor as unknown as HTMLElement).remove();
  });

  it("says why the test opens the main page", () => {
    const { editor } = open(popup({ pages: [{ ...usage, visibility }] }));
    editor._openPage(0);
    const shown = vi.fn<(ev: Event) => void>();
    const told = vi.fn<(ev: Event) => void>();
    editor.addEventListener("show-dialog", shown);
    editor.addEventListener("hass-notification", told);
    editor._testPopup();
    const { dialogParams } = (shown.mock.calls[0]![0] as CustomEvent).detail;
    expect(dialogParams.page).toBe(0);
    dialogParams.onPageHidden();
    expect((told.mock.calls[0]![0] as CustomEvent).detail.message).toBe(
      "Usage: supporting",
    );
  });

  it("closes the page when another one takes its place", () => {
    const { editor } = open(popup({ pages: [history, "settings"] }));
    editor._openPage(0);
    editor.setConfig(popup({ pages: ["history", "settings"] }));
    expect(editor._page).toBe(0);
    editor.setConfig(popup({ pages: ["settings", history] }));
    expect(editor._page).toBeUndefined();
  });
});

describe("undo with a card open", () => {
  const cards = ["a", "b", "c"].map((content) => ({
    type: "markdown",
    content,
  }));

  beforeEach(() => vi.useFakeTimers());

  const editing = (editor: Record<string, any>) =>
    editor._sub && editor._cards(editor._sub.zone)[editor._sub.index]?.content;

  it("keeps the same card open when another one comes back", () => {
    const { editor } = open(popup({ cards }));
    editor._removeCard("main", 0, "editor.card_deleted");
    editor._openEditor("main", 0);
    expect(editing(editor)).toBe("b");
    editor._undoLast();
    expect(editing(editor)).toBe("b");
    expect(editor._sub.index).toBe(1);
  });

  it("follows it when its place changes back", () => {
    const { editor } = open(popup({ cards }));
    editor._setCards({ main: [cards[1], cards[0], cards[2]] });
    editor._openEditor("main", 0);
    editor._undoLast();
    expect(editing(editor)).toBe("b");
  });

  it("stays in it when what is undone is its own change", () => {
    const { editor, changed } = open(popup({ cards }));
    editor._openEditor("main", 1);
    editor._cardChanged(
      new CustomEvent("config-changed", {
        detail: { config: { type: "markdown", content: "changed" } },
      }),
    );
    expect(editing(editor)).toBe("changed");
    editor._undoLast();
    expect(changed).toHaveBeenLastCalledWith(popup({ cards }));
    expect(editing(editor)).toBe("b");
  });

  it("closes the card that is no longer there", () => {
    const { editor } = open(popup({ cards }));
    editor._setCards({ main: [...cards, { type: "tile" }] });
    editor._openEditor("main", 3);
    editor._undoLast();
    expect(editor._sub).toBeUndefined();
  });

  it("closes it when undoing changes the page", () => {
    const { editor } = open(popup({ pages: ["history", { cards: [] }] }));
    editor._openPage(1);
    editor._startFromHistory(editor._historyStart.cards);
    expect(editor._page).toBe(0);
    editor._openEditor("main", 0);
    editor._undoLast();
    expect(editor._page).toBe(1);
    expect(editor._sub).toBeUndefined();
  });
});

describe("form of a page", () => {
  const names = (schema: any[]): string[] =>
    schema.flatMap((item) => (item.schema ? names(item.schema) : [item.name]));

  it("has the options of the content, not the ones of the dialog", () => {
    const page = names(buildPageSchema(hass, { cards: [] }));
    expect(page).toEqual([
      "name",
      "icon",
      "column_span",
      "layout",
      "vertical_align",
      "horizontal_align",
      "card_borders",
    ]);
  });

  it("leaves the pages and the menu to their own section", () => {
    const main = names(buildSchema(hass, popup() as never, {} as never));
    expect(main).toEqual(expect.arrayContaining(["layout", "card_borders"]));
    expect(main).not.toContain("show_header_actions");
  });

  it("has its texts in both languages", () => {
    const keys = Object.keys(en).filter((key) =>
      /page|show_menu|show_button/.test(key),
    );
    expect(keys.length).toBeGreaterThan(15);
    for (const key of keys) expect(es).toHaveProperty([key]);
  });
});
