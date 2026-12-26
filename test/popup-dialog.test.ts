import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resolveConfig, type PopupCardConfig } from "../src/config";
import type { HomeAssistant } from "../src/ha/types";
import { VIEW_ELEMENTS } from "../src/ha/internals";
import {
  MoreInfoPopupDialog,
  type PopupDialogParams,
} from "../src/popup-dialog";
import { getRegistry, type PopupHost } from "../src/registry";
import { getActivePopup } from "../src/state";

// The dialog uses what Home Assistant has defined.
for (const tag of [
  "hui-section",
  "hui-tile-card",
  ...Object.values(VIEW_ELEMENTS),
]) {
  customElements.define(tag, class extends HTMLElement {});
}

const entity = (entity_id: string, friendly_name: string) => ({
  entity_id,
  state: "on",
  attributes: { friendly_name },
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
    "light.lamp": entity("light.lamp", "Lamp"),
    "fan.attic": entity("fan.attic", "Attic fan"),
  },
  entities: { "light.lamp": { entity_id: "light.lamp" } },
  devices: {},
  areas: {},
  floors: {},
} as unknown as HomeAssistant;

const tile = (entityId = "light.lamp") => ({ type: "tile", entity: entityId });

const popup = (patch: Partial<PopupCardConfig> = {}) =>
  resolveConfig({
    type: "custom:more-info-popup-card",
    popup_id: "lamp",
    entity: "light.lamp",
    cards: [tile()],
    ...patch,
  } as PopupCardConfig);

const pages = [
  { id: "air", name: "Air", icon: "mdi:fan", cards: [tile("fan.attic")] },
  { id: "more", name: "More", cards: [tile(), tile("fan.attic")] },
  "history",
  "settings",
] satisfies PopupCardConfig["pages"];

type Internals = Record<string, any>;

/** Everything waiting: renders, preloads and what follows them. */
const settle = async () => {
  for (let i = 0; i < 5; i += 1) await vi.advanceTimersByTimeAsync(0);
};

let dialog: HTMLElement & Internals;

const show = async (params: Partial<PopupDialogParams> = {}) => {
  dialog.showDialog({ config: popup(), ...params });
  await settle();
};

const root = () => dialog.renderRoot as ShadowRoot;
const native = () =>
  root().querySelector("ha-adaptive-dialog, ha-dialog, ha-bottom-sheet") as
    (HTMLElement & Internals) | null;
const content = () => root().querySelector<HTMLElement>(".content")!;
const title = () => root().querySelector(".title .main")?.textContent;
const buttons = () =>
  [...root().querySelectorAll<HTMLElement & Internals>("ha-icon-button")]
    .filter((button) => button.slot === "headerActionItems")
    .map((button) => button.label);
const press = async (label: string) => {
  [...root().querySelectorAll<HTMLElement & Internals>("ha-icon-button")]
    .find((button) => button.label === label)!
    .click();
  await settle();
};
const menu = () =>
  [...root().querySelectorAll("ha-dropdown-item")].map((item) =>
    item.getAttribute("value"),
  );
const back = async () => {
  root().querySelector<HTMLElement>("ha-icon-button-prev")!.click();
  await settle();
};
const views = () => dialog._stack.map((frame: Internals) => frame.view);
const emit = async (target: Element, type: string, detail?: unknown) => {
  const event = new CustomEvent(type, {
    detail,
    bubbles: true,
    composed: true,
    cancelable: true,
  });
  target.dispatchEvent(event);
  await settle();
  return event;
};
/** The native dialog has finished closing. */
const closed = () => emit(native()!, "closed");
/** What the settings forms of Home Assistant do with the context. */
const editSettings = () => {
  let context: Internals = {};
  content().firstElementChild!.dispatchEvent(
    Object.assign(
      new Event("context-request", { bubbles: true, composed: true }),
      {
        context: "dirtyState",
        subscribe: true,
        callback: (value: Internals) => {
          context = value;
        },
      },
    ),
  );
  return {
    push: async (state: unknown) => {
      context.setState(state, "entity-registry");
      await settle();
    },
    /** What enables the Update button. */
    canSave: () => context.isDirty,
  };
};

beforeEach(() => {
  vi.useFakeTimers();
  dialog = new MoreInfoPopupDialog() as unknown as typeof dialog;
  dialog.hass = hass;
  document.body.append(dialog);
});

afterEach(() => {
  dialog.remove();
  vi.useRealTimers();
});

describe("header of the popup", () => {
  it.each([
    ["auto", "HA-ADAPTIVE-DIALOG"],
    ["dialog", "HA-DIALOG"],
    ["bottom_sheet", "HA-BOTTOM-SHEET"],
    ["top_sheet", "HA-BOTTOM-SHEET"],
  ] as const)("names the dialog (%s) after its title", async (mode, tag) => {
    await show({ config: popup({ mode, name: "My lamp", pages }) });
    expect(native()!.tagName).toBe(tag);
    expect(native()!.accessibleLabel).toBe("My lamp");
    dialog._openPage(0);
    await settle();
    expect(native()!.accessibleLabel).toBe("Air");
    dialog._setView("related");
    await settle();
    expect(native()!.accessibleLabel).toBe("related");
  });

  it("has no empty name when there is no title", async () => {
    await show({ config: popup({ entity: undefined, name: undefined }) });
    expect(native()!.accessibleLabel).toBeUndefined();
  });

  it.each([
    [undefined, ["history", "settings", "menu"]],
    [true, ["history", "settings", "menu"]],
    [false, []],
    // An empty `show_header_actions:` in YAML has always hidden them.
    [null, []],
  ])(
    "shows the native buttons with show_header_actions: %s",
    async (show_header_actions, expected) => {
      const config = popup({ show_header_actions } as Partial<PopupCardConfig>);
      if (show_header_actions === undefined) {
        delete (config as Partial<PopupCardConfig>).show_header_actions;
      }
      await show({ config });
      const shown = buttons();
      if (root().querySelector("ha-dropdown")) shown.push("menu");
      expect(shown).toEqual(expected);
    },
  );

  it("puts own and native pages in the order of the list", async () => {
    await show({
      config: popup({ pages: ["settings", pages[0], "history"] as never }),
    });
    expect(buttons()).toEqual(["settings", "Air", "history"]);
    expect(menu()).toEqual(
      expect.arrayContaining(["info", "related", "details"]),
    );
  });

  it("offers the history to everybody and the settings to administrators", async () => {
    dialog.hass = { ...hass, user: { is_admin: false } } as HomeAssistant;
    await show({ config: popup({ pages }) });
    expect(buttons()).toEqual(["Air", "More", "history"]);
    expect(menu()).not.toContain("related");
  });

  it("only has the own pages without an entity", async () => {
    await show({ config: popup({ entity: undefined, name: "Room", pages }) });
    expect(buttons()).toEqual(["Air", "More"]);
    expect(root().querySelector("ha-dropdown")).toBeNull();
  });
});

describe("pages of the popup", () => {
  it("opens each page with its button and goes back to the main one", async () => {
    await show({ config: popup({ pages }) });
    await press("Air");
    expect(title()).toBe("Air");
    expect(views()).toEqual(["root", "page"]);
    expect(buttons()).toEqual([]);
    await back();
    expect(title()).toBe("Lamp");
    await press("history");
    expect(views()).toEqual(["root", "history"]);
    await back();
    expect(views()).toEqual(["root"]);
  });

  it("opens on the page that was asked for, over the main one", async () => {
    await show({ config: popup({ pages }), page: 1 });
    expect(title()).toBe("More");
    await back();
    expect(title()).toBe("Lamp");
    expect(root().querySelector("ha-icon-button-prev")).toBeNull();
  });

  it("goes from a page to another without showing the main one", async () => {
    await show({ config: popup({ pages }), page: 0 });
    const seen: unknown[] = [];
    const updated = dialog.updated.bind(dialog);
    dialog.updated = (changed: Map<PropertyKey, unknown>) => {
      seen.push(title());
      updated(changed);
    };
    const before = content();
    expect(getActivePopup()!.showPage!("lamp", "more")).toBe(true);
    await settle();
    expect(new Set(seen)).toEqual(new Set(["More"]));
    // Another element: it starts at the top, and its size is observed.
    expect(content()).not.toBe(before);
    expect(dialog._observedContent).toBe(content());
    expect(views()).toEqual(["root", "page"]);
  });

  it("stays where it is if the page is already on screen", async () => {
    await show({ config: popup({ pages }), page: 0 });
    const before = dialog._stack;
    expect(getActivePopup()!.showPage!("lamp", "air")).toBe(true);
    await settle();
    expect(dialog._stack).toBe(before);
    await back();
    await press("history");
    const history = dialog._stack;
    expect(getActivePopup()!.showPage!("lamp", "history")).toBe(true);
    await settle();
    expect(dialog._stack).toBe(history);
  });

  it("goes to the main one with a page that does not exist", async () => {
    await show({ config: popup({ pages }), page: 0 });
    expect(getActivePopup()!.showPage!("lamp", "nope")).toBe(true);
    await settle();
    expect(views()).toEqual(["root"]);
  });

  it("leaves the pages of another popup alone", async () => {
    await show({ config: popup({ pages }) });
    expect(getActivePopup()!.showPage!("other", "air")).toBe(false);
    expect(getActivePopup()!.showPage!("lamp", "air", "fan.attic")).toBe(false);
  });

  it("keeps the content of a page while the popup is open", async () => {
    await show({ config: popup({ pages }) });
    await press("Air");
    const section = content().querySelector("hui-section");
    await back();
    await press("Air");
    expect(content().querySelector("hui-section")).toBe(section);
  });

  it("gives hass to the page on screen and the main one", async () => {
    await show({ config: popup({ pages }), page: 0 });
    const next = { ...hass } as HomeAssistant;
    dialog.hass = next;
    await settle();
    for (const { popup: body, page } of dialog._stack) {
      const [section] = (page ?? body).sections.values();
      expect(section.hass).toBe(next);
    }
  });

  it("does not open a page after the popup was closed", async () => {
    await show({ config: popup({ pages }) });
    dialog._openPage(0);
    dialog.closeDialog();
    await settle();
    expect(views()).toEqual(["root"]);
  });
});

describe("content of the main page and of the others", () => {
  const body = () => root().querySelector<HTMLElement>(".body")!;
  const zones = () =>
    [...body().querySelectorAll(".zone")].map(
      (zone) => /zone-(\w+)/.exec(zone.className)![1],
    );
  const LAYOUTS = [
    [{}, ["align-top"], []],
    [{ vertical_align: "center" }, ["align-center"], []],
    [{ layout: "panel" }, ["panel"], []],
    [{ layout: "panel", cards: [tile(), tile()] }, ["align-top"], []],
    [
      {
        layout: "zones",
        header: { cards: [tile()], min_height: "80px" },
        footer: {},
      },
      ["zones"],
      ["header", "main"],
    ],
    [{ card_borders: false }, ["align-top", "borderless"], []],
  ] as [Partial<PopupCardConfig>, string[], string[]][];

  for (const [options, classes, shown] of LAYOUTS) {
    it(`draws ${JSON.stringify(options)} the same in both`, async () => {
      const page = { name: "Page", cards: [tile()], ...options };
      const check = () => {
        expect([...body().classList]).toEqual(
          expect.arrayContaining(["body", ...classes]),
        );
        expect(body().classList).toHaveLength(classes.length + 1);
        expect(zones()).toEqual(shown);
      };
      await show({ config: popup(options) });
      check();
      dialog.closeDialog();
      await closed();
      await show({ config: popup({ pages: [page] as never }), page: 0 });
      check();
      // And the main page of that popup is not affected by its page.
      await back();
      expect([...body().classList]).toEqual(["body", "align-top"]);
    });
  }

  it("has the size of the popup in all its pages", async () => {
    const config = popup({
      width: "custom",
      custom_width: "700px",
      height: "custom",
      max_height: "60vh",
      pages: [{ name: "Wide", column_span: 2, cards: [tile()] }],
    });
    await show({ config });
    const size = () => [native()!.width, native()!.getAttribute("style")];
    const before = size();
    expect(before[1]).toContain("700px");
    expect(before[1]).toContain("60vh");
    await press("Wide");
    expect(size()).toEqual(before);
    expect(body().style.getPropertyValue("--column-span")).toBe("2");
    await back();
    expect(body().style.getPropertyValue("--column-span")).toBe("1");
  });
});

describe("settings of the entity", () => {
  it("can be saved once something has changed", async () => {
    await show();
    await press("settings");
    const form = editSettings();
    await form.push({ name: "Lamp" });
    expect(form.canSave()).toBe(false);
    await form.push({ name: "Light" });
    expect(form.canSave()).toBe(true);
  });

  it("is not closed by accident with unsaved changes, as in Home Assistant", async () => {
    await show();
    expect(native()!.preventScrimClose).toBe(false);
    await press("settings");
    expect(native()!.preventScrimClose).toBe(false);
    const form = editSettings();
    await form.push({ name: "Lamp" });
    await form.push({ name: "Light" });
    expect(native()!.preventScrimClose).toBe(true);
    await form.push({ name: "Lamp" });
    expect(native()!.preventScrimClose).toBe(false);
  });

  it("forgets the changes when it is left without saving", async () => {
    await show();
    await press("settings");
    const form = editSettings();
    await form.push({ name: "Lamp" });
    await form.push({ name: "Light" });
    await back();
    expect(native()!.preventScrimClose).toBe(false);
    await press("settings");
    const again = editSettings();
    expect(again.canSave()).toBe(false);
    // Renamed meanwhile: what it starts with is what is saved.
    await again.push({ name: "Reading lamp" });
    expect(again.canSave()).toBe(false);
  });

  it("keeps them while a view of the settings is open", async () => {
    await show();
    await press("settings");
    const form = editSettings();
    await form.push({ name: "Lamp" });
    await form.push({ name: "Light" });
    await emit(content().firstElementChild!, "show-child-view", {
      viewTag: "div",
      viewTitle: "Voice",
    });
    expect(title()).toBe("Voice");
    expect(native()!.preventScrimClose).toBe(true);
    await back();
    expect(title()).toBe("settings");
    expect(form.canSave()).toBe(true);
  });

  it("does not close with dismissable: false, whatever the view", async () => {
    await show({ config: popup({ dismissable: false }) });
    expect(native()!.preventScrimClose).toBe(true);
  });
});

describe("closing", () => {
  it("empties the popup and tells the dialog manager", async () => {
    const done = vi.fn<(ev: Event) => void>();
    dialog.addEventListener("dialog-closed", done);
    await show();
    dialog.closeDialog();
    await settle();
    expect(native()!.open).toBe(false);
    await closed();
    expect(done).toHaveBeenCalledTimes(1);
    expect(native()).toBeNull();
    expect(getActivePopup()).toBeUndefined();
  });

  it.each([
    ["the button", () => dialog.closeDialog()],
    // The native dialog closes by itself: it doesn't ask.
    ["Esc, a tap outside or a swipe", () => emit(native()!, "wa-hide")],
  ])(
    "shows after it a popup opened while it closes with %s",
    async (_, close) => {
      const next = vi.fn<(ev: Event) => void>();
      dialog.addEventListener("show-dialog", next);
      await show();
      await close();
      await show({ config: popup({ popup_id: "room", name: "Room" }) });
      expect(title()).toBe("Lamp");
      await closed();
      expect(next).toHaveBeenCalledTimes(1);
      const { dialogParams } = (next.mock.calls[0]![0] as CustomEvent).detail;
      expect(dialogParams.config.popup_id).toBe("room");
    },
  );

  it("is not closing when it was prevented, or when a menu inside it hides", async () => {
    await show();
    const event = new Event("wa-hide", { cancelable: true });
    event.preventDefault();
    native()!.dispatchEvent(event);
    await emit(content(), "wa-hide");
    await show({ config: popup({ popup_id: "room", name: "Room" }) });
    expect(title()).toBe("Room");
  });

  it("does not react to the elements inside it that close", async () => {
    await show();
    await emit(content(), "closed");
    expect(native()).not.toBeNull();
  });

  it("closes after a while without activity", async () => {
    await show({ config: popup({ auto_close: 10 }) });
    await vi.advanceTimersByTimeAsync(9_000);
    dialog.dispatchEvent(new Event("pointerdown"));
    await vi.advanceTimersByTimeAsync(9_000);
    expect(dialog._open).toBe(true);
    await vi.advanceTimersByTimeAsync(1_000);
    expect(dialog._open).toBe(false);
  });

  it("leaves Esc to the dialog on top of it", async () => {
    await show();
    await emit(native()!, "opened");
    window.dispatchEvent(new Event("show-dialog"));
    await settle();
    expect(native()!.preventScrimClose).toBe(true);
    window.dispatchEvent(new Event("dialog-closed"));
    await settle();
    expect(native()!.preventScrimClose).toBe(false);
  });
});

describe("another popup over an open one", () => {
  it("starts at the top, with its own size", async () => {
    await show({ config: popup({ entity: undefined, name: "Room" }) });
    const before = content();
    await show({
      config: popup({
        popup_id: "kitchen",
        entity: undefined,
        name: "Kitchen",
      }),
    });
    expect(title()).toBe("Kitchen");
    expect(content()).not.toBe(before);
    expect(dialog._observedContent).toBe(content());
  });
});

describe("keep_alive", () => {
  it("shows the same cards the next time, and keeps them up to date", async () => {
    const config = popup({ keep_alive: true });
    await show({ config });
    const section = content().querySelector("hui-section") as Internals;
    dialog.closeDialog();
    await closed();
    const next = { ...hass } as HomeAssistant;
    dialog.hass = next;
    await settle();
    expect(section.hass).toBe(next);
    await show({ config });
    expect(content().querySelector("hui-section")).toBe(section);
  });

  it("makes new ones without it", async () => {
    await show();
    const section = content().querySelector("hui-section");
    dialog.closeDialog();
    await closed();
    await show();
    expect(content().querySelector("hui-section")).not.toBe(section);
  });
});

describe("entities opened from inside", () => {
  const moreInfo = (entityId: string | null, view?: string) =>
    emit(content(), "hass-more-info", { entityId, view });

  const withPopupFor = (entityId: string, patch = {}) => {
    const host = {
      popupConfig: popup({
        popup_id: "attic",
        entity: entityId,
        name: "Attic",
        replace_more_info: true,
        ...patch,
      }),
    } as unknown as PopupHost;
    vi.spyOn(getRegistry(), "findByEntity").mockImplementation((id) =>
      id === entityId ? host : undefined,
    );
  };

  afterEach(() => vi.restoreAllMocks());

  it("shows them with their own popup, and goes back", async () => {
    withPopupFor("fan.attic");
    await show();
    await moreInfo("fan.attic");
    expect(title()).toBe("Attic");
    expect(views()).toEqual(["root", "root"]);
    await back();
    expect(title()).toBe("Lamp");
  });

  it("shows the pages of the popup that was opened inside", async () => {
    withPopupFor("fan.attic", { pages });
    await show();
    expect(buttons()).toEqual(["history", "settings"]);
    await moreInfo("fan.attic");
    expect(buttons()).toEqual(["Air", "More", "history", "settings"]);
    await press("Air");
    await back();
    expect(title()).toBe("Attic");
  });

  it("shows them with the controls of Home Assistant", async () => {
    withPopupFor("fan.attic");
    await show({ config: popup({ nested_more_info: "native" }) });
    await moreInfo("fan.attic");
    expect(views()).toEqual(["root", "info"]);
    expect(title()).toBe("Attic fan");
  });

  it("leaves them to Home Assistant with nested_more_info: dialog", async () => {
    const outside = vi.fn<() => void>();
    document.body.addEventListener("hass-more-info", outside, { once: true });
    await show({ config: popup({ nested_more_info: "dialog" }) });
    await moreInfo("fan.attic");
    expect(outside).toHaveBeenCalled();
    expect(views()).toEqual(["root"]);
  });

  it("opens the native controls of its own entity, not itself again", async () => {
    withPopupFor("light.lamp", { popup_id: "lamp" });
    await show();
    await moreInfo("light.lamp");
    expect(views()).toEqual(["root", "info"]);
  });

  it("opens the view that is asked for of its own entity", async () => {
    await show();
    await moreInfo("light.lamp", "history");
    expect(views()).toEqual(["root", "history"]);
    await moreInfo("light.lamp", "settings");
    expect(views()).toEqual(["root", "history", "settings"]);
    await moreInfo("light.lamp", "settings");
    expect(views()).toEqual(["root", "history", "settings"]);
  });

  it("ignores a card that asks to close the more-info", async () => {
    await show();
    await moreInfo(null);
    expect(views()).toEqual(["root"]);
  });
});
