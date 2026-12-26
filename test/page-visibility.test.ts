import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import {
  resolveConfig,
  validateConfig,
  validateStructure,
  type PopupCardConfig,
  type PopupPage,
} from "../src/config";
import { VIEW_ELEMENTS } from "../src/ha/internals";
import type { HomeAssistant } from "../src/ha/types";
import { CardVisibilityWatcher } from "../src/ha/visibility";
import { bindEntity } from "../src/match";
import { CONDITIONS_TIMEOUT, pageOfFrame } from "../src/page-visibility";
import {
  effectivePages,
  everyCard,
  findPage,
  isOwnPage,
  nativePageIndex,
  nativePageOf,
  pageConditions,
  withConditions,
  withPages,
} from "../src/pages";
import {
  MoreInfoPopupDialog,
  type PopupDialogParams,
} from "../src/popup-dialog";
import { headerButtons, type Frame } from "../src/popup-header";
import { getRegistry, type PopupHost } from "../src/registry";
import { getActivePopup } from "../src/state";
import { editingCandidates, usesThis } from "../src/template-sample";
import { answer, FakeHuiCard, templates, watched } from "./fake-hui-card";

const isOn = [{ condition: "state", entity: "light.lamp", state: "on" }];
/** What the editor of Home Assistant writes for "Current entity". */
const currentIsOn = [{ condition: "state", state: "on" }];
const template = [{ condition: "template", value_template: "t" }];
const history = { page: "history", visibility: isOn } as const;
const settings = { page: "settings", visibility: isOn } as const;

const hass = (states: Record<string, string> = {}, admin = true) =>
  ({
    language: "en",
    localize: (key: string) => key.split(".").pop(),
    callWS: () => Promise.resolve({ unique_id: "1" }),
    user: { is_admin: admin },
    auth: {},
    config: { version: "2026.12.3", components: ["history", "logbook"] },
    translationMetadata: { translations: {} },
    states: Object.fromEntries(
      Object.entries({ "light.lamp": "on", "fan.attic": "on", ...states }).map(
        ([entity_id, state]) => [
          entity_id,
          { entity_id, state, attributes: { friendly_name: entity_id } },
        ],
      ),
    ),
    entities: {},
    devices: {},
    areas: {},
    floors: {},
  }) as unknown as HomeAssistant;

const popup = (patch: Partial<PopupCardConfig> = {}) =>
  ({
    type: "custom:more-info-popup-card",
    popup_id: "lamp",
    entity: "light.lamp",
    cards: [],
    ...patch,
  }) as PopupCardConfig;

beforeAll(() => {
  customElements.define("hui-card", FakeHuiCard);
  for (const tag of ["hui-section", ...Object.values(VIEW_ELEMENTS)]) {
    customElements.define(tag, class extends HTMLElement {});
  }
});

beforeEach(() => templates.clear());

describe("native pages with conditions", () => {
  it("are valid, and are what their name is", () => {
    const pages: PopupPage[] = [history, { page: "settings" }, { id: "a" }];
    expect(() => validateConfig(popup({ pages }))).not.toThrow();
    expect(pages.map(nativePageOf)).toEqual(["history", "settings", undefined]);
    expect(pages.map(isOwnPage)).toEqual([false, false, true]);
    expect(findPage({ pages }, "history")).toBe("history");
    expect(nativePageIndex({ pages }, "settings")).toBe(1);
    expect(nativePageIndex({}, "settings")).toBe(-1);
    expect(everyCard(popup({ pages }))).toEqual([]);
    expect(pageConditions(history)).toBe(isOn);
    expect(pageConditions({ visibility: [] })).toBeUndefined();
  });

  it.each([
    [{ page: "related" }, /pages\[0\].page" must be one of: history, settings/],
    [{ page: null }, /pages\[0\].page"/],
    [{ page: "history", name: "Past" }, /Unknown "pages\[0\].name"/],
    [{ page: "history", cards: [] }, /page of Home Assistant has: page, vis/],
    [{ page: "history", visibility: {} }, /pages\[0\].visibility" must be/],
  ])("rejects %j", (page, message) => {
    expect(() => validateStructure(popup({ pages: [page] as never }))).toThrow(
      message,
    );
  });

  it("can't be twice, in either way", () => {
    expect(() =>
      validateConfig(popup({ pages: ["history", history] })),
    ).toThrow(/history more than once/);
  });

  it("have the native button and rules", () => {
    const values = (admin: boolean, isHidden?: (index: number) => boolean) =>
      headerButtons(
        hass({}, admin),
        { pages: [settings, history] },
        "light.lamp",
        { isHidden },
      ).map(({ value, page, native }) => [value, page, native]);
    expect(values(true)).toEqual([
      ["settings", "settings", true],
      ["history", "history", true],
    ]);
    expect(values(false)).toEqual([["history", "history", true]]);
    expect(values(true, (index) => index === 1)).toEqual([
      ["settings", "settings", true],
    ]);
  });

  it("are only their name without conditions", () => {
    expect(withConditions("history", isOn)).toEqual(history);
    expect(withConditions(history, undefined)).toBe("history");
    expect(withConditions(history, [])).toBe("history");
    const own = { name: "A", cards: [] };
    expect(withConditions(own, isOn)).toEqual({ ...own, visibility: isOn });
    expect(withConditions({ ...own, visibility: isOn }, [])).toEqual(own);
    // And then the list may be the default one, which is not written.
    expect(
      withPages(popup({ pages: [history, "settings"] }), {
        pages: ["history", "settings"],
      }),
    ).toEqual(popup());
    expect(effectivePages(popup({ pages: [history] }))).toEqual([history]);
  });

  it("follow the opened entity", () => {
    const visibility = [{ condition: "state", entity: "this", state: "on" }];
    const config = resolveConfig(
      popup({
        entity: undefined,
        replace_more_info: true,
        match: { entities: ["light.lamp", "fan.attic"] },
        pages: [{ page: "history", visibility }, "settings"],
      }),
    );
    expect(bindEntity(config, "light.lamp").pages).toEqual([
      history,
      "settings",
    ]);
    expect(usesThis(config)).toBe(true);
    // The example is not an entity that a condition names itself.
    const named = { ...config, pages: [history] };
    expect(editingCandidates(named, hass())).toEqual(["fan.attic"]);
  });
});

describe("CardVisibilityWatcher", () => {
  const container = document.createElement("div");
  document.body.append(container);

  const watch = async (
    conditions: Record<string, unknown>[],
    entity?: string,
    state = "on",
  ) => {
    const changed = vi.fn<() => void>();
    const ready = vi.fn<() => void>();
    const watcher = new CardVisibilityWatcher(
      conditions,
      entity,
      hass({ "light.lamp": state }),
      container,
      changed,
    );
    watcher.ready.then(ready);
    await vi.waitFor(() => expect(container.childElementCount).toBeDefined());
    await new Promise((resolve) => setTimeout(resolve));
    return { watcher, changed, ready };
  };

  afterEach(() => container.replaceChildren());

  it("follows the conditions, and tells only about changes", async () => {
    const { watcher, changed, ready } = await watch(isOn);
    expect(watcher.visible).toBe(true);
    expect(ready).toHaveBeenCalled();
    // Only one card is left once the answer is known.
    expect(container.childElementCount).toBe(1);
    watcher.hass = hass({ "light.lamp": "off" });
    expect(watcher.visible).toBe(false);
    watcher.hass = hass({ "light.lamp": "off" });
    expect(changed).toHaveBeenCalledTimes(2);
    watcher.stop();
    expect(container.childElementCount).toBe(0);
  });

  it("knows that they are not met", async () => {
    const { watcher, ready } = await watch(isOn, undefined, "off");
    expect(ready).toHaveBeenCalled();
    expect(watcher.visible).toBe(false);
  });

  it("knows what the current entity is", async () => {
    expect((await watch(currentIsOn, "light.lamp")).watcher.visible).toBe(true);
    const other = await watch(currentIsOn, "light.lamp", "off");
    expect(other.watcher.visible).toBe(false);
    expect(other.ready).toHaveBeenCalled();
    expect((await watch(currentIsOn)).watcher.visible).toBe(false);
  });

  it("has no answer before the card knows its entity", async () => {
    const watcher = new CardVisibilityWatcher(
      currentIsOn,
      "light.lamp",
      hass(),
      container,
      () => undefined,
    );
    await watcher.ready;
    expect(watcher.visible).toBe(true);
  });

  it("waits for the server, hidden meanwhile", async () => {
    const { watcher, changed, ready } = await watch(template);
    expect(watcher.visible).toBe(false);
    expect(ready).not.toHaveBeenCalled();
    answer("t", true);
    await Promise.resolve();
    expect(ready).toHaveBeenCalled();
    expect(watcher.visible).toBe(true);
    expect(changed).toHaveBeenCalledOnce();
  });

  it("keeps the event from reaching what is around", async () => {
    const outer = vi.fn<() => void>();
    container.addEventListener("card-visibility-changed", outer);
    const { watcher } = await watch(isOn);
    watcher.hass = hass({ "light.lamp": "off" });
    expect(outer).not.toHaveBeenCalled();
    container.removeEventListener("card-visibility-changed", outer);
  });

  it("hides nothing if Home Assistant has no such card", async () => {
    const get = vi.spyOn(customElements, "get").mockReturnValue(undefined);
    const { watcher, ready } = await watch(isOn, undefined, "off");
    get.mockRestore();
    expect(watcher.visible).toBe(true);
    expect(ready).toHaveBeenCalled();
  });
});

describe("pages with conditions in the popup", () => {
  type Internals = Record<string, any>;

  const air = { id: "air", name: "Air", visibility: isOn, cards: [] };
  const free = { id: "free", name: "Free", cards: [] };
  const pages = [air, free, history, settings] as PopupPage[];

  let dialog: HTMLElement & Internals;

  const settle = async () => {
    for (let i = 0; i < 5; i += 1) await vi.advanceTimersByTimeAsync(0);
  };
  const show = async (
    patch: Partial<PopupCardConfig> = {},
    params: Partial<PopupDialogParams> = {},
  ) => {
    dialog.showDialog({
      config: resolveConfig(popup({ pages, ...patch })),
      ...params,
    });
    await settle();
  };
  const lamp = async (state: string) => {
    dialog.hass = hass({ "light.lamp": state });
    await settle();
  };
  const root = () => dialog.renderRoot as ShadowRoot;
  const views = () => dialog._stack.map((frame: Internals) => frame.view);
  const buttons = () =>
    [...root().querySelectorAll<HTMLElement & Internals>("ha-icon-button")]
      .filter((button) => button.slot === "headerActionItems")
      .map((button) => button.label);
  const back = async () => {
    root().querySelector<HTMLElement>("ha-icon-button-prev")!.click();
    await settle();
  };
  const emit = async (type: string, detail: unknown) => {
    root()
      .querySelector(".content")!
      .firstElementChild!.dispatchEvent(
        new CustomEvent(type, { detail, bubbles: true, composed: true }),
      );
    await settle();
  };
  const ask = async (id: string) => {
    expect(getActivePopup()!.showPage!("lamp", id)).toBe(true);
    await settle();
  };

  beforeEach(() => {
    vi.useFakeTimers();
    dialog = new MoreInfoPopupDialog() as unknown as typeof dialog;
    dialog.hass = hass();
    document.body.append(dialog);
  });

  afterEach(() => {
    dialog.remove();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("opens at once if none has conditions", () => {
    dialog.showDialog({
      config: resolveConfig(popup({ pages: [free, "history"] })),
    });
    expect(dialog._open).toBe(true);
    expect(watched()).toBe(0);
  });

  it("has the button and the page while they are met", async () => {
    await show({}, { page: 0 });
    expect(views()).toEqual(["root", "page"]);
    await back();
    expect(buttons()).toEqual(["Air", "Free", "history", "settings"]);
    await lamp("off");
    expect(buttons()).toEqual(["Free"]);
    await lamp("on");
    expect(buttons()).toEqual(["Air", "Free", "history", "settings"]);
  });

  it.each([
    { page: 0 },
    { view: "history" as const },
    { view: "settings" as const },
  ])("shows the main one when asked for %j", async (params) => {
    dialog.hass = hass({ "light.lamp": "off" });
    const onPageHidden = vi.fn<() => void>();
    await show({}, { ...params, onPageHidden });
    expect(views()).toEqual(["root"]);
    expect(onPageHidden).toHaveBeenCalledOnce();
  });

  it("says nothing about a page that is there", async () => {
    const onPageHidden = vi.fn<() => void>();
    await show({}, { page: 1, onPageHidden });
    await show({}, { onPageHidden });
    expect(onPageHidden).not.toHaveBeenCalled();
  });

  it("can't be opened with an action when it is open", async () => {
    dialog.hass = hass({ "light.lamp": "off" });
    for (const id of ["air", "history", "settings"]) {
      await show({}, { page: 1 });
      await ask(id);
      expect(views()).toEqual(["root"]);
    }
    await ask("free");
    expect(views()).toEqual(["root", "page"]);
  });

  it.each(["air", "history", "settings"])(
    "leaves %s when they are no longer met, and stays out",
    async (id) => {
      await show();
      await ask(id);
      expect(views()).toHaveLength(2);
      expect(dialog.pageId).toBe(id);
      await lamp("off");
      expect(views()).toEqual(["root"]);
      expect(dialog.pageId).toBeUndefined();
      await lamp("on");
      expect(views()).toEqual(["root"]);
    },
  );

  it("does not draw the page that has gone", async () => {
    await show({}, { page: 0 });
    const seen: string[] = [];
    const updated = dialog.updated.bind(dialog);
    dialog.updated = (changed: Map<PropertyKey, unknown>) => {
      seen.push(views().join());
      updated(changed);
    };
    await lamp("off");
    expect(seen).not.toContain("root,page,page");
    expect(seen.at(-1)).toBe("root");
    seen.length = 0;
    dialog._openPage(0);
    await settle();
    expect(seen).not.toContain("root,page");
  });

  it("keeps what is open over it, and goes back past it", async () => {
    await show({}, { page: 0 });
    await emit("hass-more-info", { entityId: "fan.attic" });
    const content = root().querySelector(".content");
    await lamp("off");
    expect(views()).toEqual(["root", "page", "info"]);
    expect(root().querySelector(".content")).toBe(content);
    await back();
    expect(views()).toEqual(["root"]);
  });

  it("goes back to it if they are met again by then", async () => {
    await show({}, { page: 0 });
    await emit("hass-more-info", { entityId: "fan.attic" });
    await lamp("off");
    await lamp("on");
    await back();
    expect(views()).toEqual(["root", "page"]);
  });

  it("keeps a view of its cards until it is left", async () => {
    await show({}, { page: 0 });
    await emit("show-child-view", { viewTag: "div", viewTitle: "Areas" });
    await lamp("off");
    expect(views()).toEqual(["root", "page"]);
    await back();
    expect(views()).toEqual(["root"]);
  });

  it("does not lose the settings that are not saved", async () => {
    await show();
    await ask("settings");
    const dirty = vi
      .spyOn(dialog._dirty, "isDirty", "get")
      .mockReturnValue(true);
    await lamp("off");
    expect(views()).toEqual(["root", "settings"]);
    dirty.mockReturnValue(false);
    dialog.requestUpdate();
    await settle();
    expect(views()).toEqual(["root"]);
  });

  it("is only about the pages, not Home Assistant's own controls", async () => {
    dialog.hass = hass({ "light.lamp": "off" });
    await show();
    dialog._setView("info");
    await settle();
    dialog._setView("settings");
    await settle();
    expect(views()).toEqual(["root", "info", "settings"]);
    dialog._setView("history");
    await settle();
    expect(views()).toEqual(["root", "info", "settings", "history"]);
  });

  it("also when a card asks for the view of the same entity", async () => {
    dialog.hass = hass({ "light.lamp": "off" });
    await show({}, { page: 1 });
    await emit("hass-more-info", { entityId: "light.lamp", view: "history" });
    expect(views()).toEqual(["root", "page"]);
  });

  it("are the views of the entity of the popup only", () => {
    const frame = (view: string, entityId = "light.lamp", more = {}) =>
      ({ view, entityId, children: [], ...more }) as unknown as Frame;
    const main = frame("root", "light.lamp", {
      popup: { config: resolveConfig(popup({ pages })) },
    });
    const own = frame("page", "light.lamp", { page: { index: 1 } });
    expect(pageOfFrame([])).toBeUndefined();
    expect(pageOfFrame([main])).toBeUndefined();
    expect(pageOfFrame([main, own])).toBe(1);
    expect(pageOfFrame([main, own, frame("history")])).toBe(2);
    expect(pageOfFrame([main, frame("history", "fan.attic")])).toBeUndefined();
    expect(pageOfFrame([main, frame("related")])).toBeUndefined();
  });

  it("opens the hidden ones of the eye, as always", async () => {
    dialog.hass = hass({ "light.lamp": "off" });
    await show({ pages: [air] }, { view: "history" });
    expect(views()).toEqual(["root", "history"]);
  });

  describe("that the server evaluates", () => {
    const asked = { ...air, visibility: template };

    it("waits for it before opening", async () => {
      await show({ pages: [asked] }, { page: 0 });
      expect(dialog._open).toBe(false);
      answer("t", true);
      await settle();
      expect(dialog._open).toBe(true);
      expect(views()).toEqual(["root", "page"]);
    });

    it("does not wait for long, and shows the button later", async () => {
      await show({ pages: [asked] }, { page: 0 });
      await vi.advanceTimersByTimeAsync(CONDITIONS_TIMEOUT);
      expect(views()).toEqual(["root"]);
      expect(buttons()).toEqual([]);
      answer("t", true);
      await settle();
      expect(views()).toEqual(["root"]);
      expect(buttons()).toEqual(["Air"]);
    });

    it("does not open if it was closed meanwhile", async () => {
      const closed = vi.fn<() => void>();
      dialog.addEventListener("dialog-closed", closed);
      await show({ pages: [asked] });
      dialog.closeDialog();
      expect(closed).toHaveBeenCalledOnce();
      answer("t", true);
      await vi.advanceTimersByTimeAsync(CONDITIONS_TIMEOUT);
      expect(dialog._open).toBe(false);
      expect(views()).toEqual([]);
      expect(watched()).toBe(0);
    });

    it("opens the last one that was asked for", async () => {
      await show({ popup_id: "one", pages: [asked] });
      await show({ popup_id: "two", pages: [free] });
      expect(dialog._config.popup_id).toBe("two");
      answer("t", true);
      await vi.advanceTimersByTimeAsync(CONDITIONS_TIMEOUT);
      expect(dialog._config.popup_id).toBe("two");
      expect(watched()).toBe(0);
    });

    it("opens after the popup that closes meanwhile", async () => {
      const next = vi.fn<(ev: Event) => void>();
      dialog.addEventListener("show-dialog", next);
      await show({ popup_id: "one", pages: [free] });
      await show({ popup_id: "two", pages: [asked] });
      expect(dialog._config.popup_id).toBe("one");
      root()
        .querySelector("ha-adaptive-dialog")!
        .dispatchEvent(new CustomEvent("closed"));
      expect(next).toHaveBeenCalledOnce();
      const { dialogParams } = (next.mock.calls[0]![0] as CustomEvent).detail;
      expect(dialogParams.config.popup_id).toBe("two");
    });

    it("draws a popup opened inside with its buttons", async () => {
      const host = {
        popupConfig: resolveConfig(
          popup({ popup_id: "attic", entity: "fan.attic", pages: [asked] }),
        ),
      } as unknown as PopupHost;
      vi.spyOn(getRegistry(), "findByEntity").mockReturnValue(host);
      await show();
      await emit("hass-more-info", { entityId: "fan.attic" });
      expect(views()).toEqual(["root"]);
      answer("t", true);
      await settle();
      expect(views()).toEqual(["root", "root"]);
      expect(buttons()).toEqual(["Air"]);
      await back();
      expect(buttons()).toEqual(["Air", "Free", "history", "settings"]);
    });
  });

  it("stops watching when it closes", async () => {
    await show();
    expect(watched()).toBe(3);
    dialog.closeDialog();
    root()
      .querySelector("ha-adaptive-dialog")!
      .dispatchEvent(new CustomEvent("closed"));
    await settle();
    expect(watched()).toBe(0);
  });
});
