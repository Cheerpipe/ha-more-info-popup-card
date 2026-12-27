import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import type { PopupCardConfig } from "../src/config";
import { DIALOG_ELEMENTS, VIEW_ELEMENTS } from "../src/ha/internals";
import type { HomeAssistant } from "../src/ha/types";
import { MoreInfoPopupCard } from "../src/more-info-popup-card";
import { OpenWhen } from "../src/open-when";
import {
  MoreInfoPopupDialog,
  type PopupDialogParams,
} from "../src/popup-dialog";
import { getRegistry, PopupRegistry } from "../src/registry";
import type { PopupOrigin, PopupSources } from "../src/sources";
import { getActivePopup } from "../src/state";
import { drawDashboard } from "./fake-dashboard";
import { answer, FakeHuiCard, templates, watched } from "./fake-hui-card";
import { FakeWindow } from "./fake-window";

/** Of a native dialog, both ways (ms). */
const ANIMATION = 200;

/**
 * Stand-in for the dialogs of Home Assistant: they open a moment after they
 * are told, and one that has not opened does not say that it closes.
 */
class FakeNativeDialog extends HTMLElement {
  private _wanted = false;

  private _shown = false;

  /** A slider in it is being moved: a sheet does not close then. */
  public busy = false;

  private _emit(type: string) {
    return this.dispatchEvent(
      new CustomEvent(type, { bubbles: true, cancelable: true }),
    );
  }

  public set open(open: boolean) {
    this._wanted = open;
    Promise.resolve()
      .then(() => undefined)
      .then(() => {
        if (this._wanted === this._shown) return;
        if (!this._wanted) {
          this.hide();
          return;
        }
        this._shown = true;
        this._emit("opened");
        setTimeout(() => this._shown && this._emit("after-show"), ANIMATION);
      });
  }

  /** Out of the page it closes all the same. */
  public disconnectedCallback() {
    this.open = false;
  }

  /** Also with Esc, a tap outside or a swipe. */
  public hide() {
    this.addEventListener(
      "wa-hide",
      (ev) => {
        if (this.busy) ev.preventDefault();
      },
      { once: true, capture: true },
    );
    if (!this._emit("wa-hide")) {
      this._wanted = true;
      return;
    }
    this._shown = false;
    setTimeout(() => this._emit("closed"), ANIMATION);
  }
}

const DOOR = "input_boolean.door";
const isOn = (entity = DOOR) => [{ condition: "state", entity, state: "on" }];
const turnOff = {
  action: "perform-action",
  perform_action: "input_boolean.turn_off",
  target: { entity_id: DOOR },
} as const;

const callService = vi.fn<HomeAssistant["callService"]>();

let states: Record<string, string>;

const buildHass = () =>
  ({
    language: "en",
    localize: (key: string) => key.split(".").pop(),
    callWS: () => Promise.resolve({ unique_id: "1" }),
    callService,
    user: { is_admin: true },
    auth: {},
    config: { version: "2026.12.3", components: ["history", "logbook"] },
    translationMetadata: { translations: {} },
    states: Object.fromEntries(
      Object.entries(states).map(([entity_id, state]) => [
        entity_id,
        { entity_id, state, attributes: { friendly_name: entity_id } },
      ]),
    ),
    entities: {},
    devices: {},
    areas: {},
    floors: {},
  }) as unknown as HomeAssistant;

const popup = (patch: object = {}) =>
  ({
    type: "custom:more-info-popup-card",
    popup_id: "door",
    cards: [],
    open_when: isOn(),
    on_close: turnOff,
    ...patch,
  }) as PopupCardConfig;

let dialog: MoreInfoPopupDialog;
let cards: MoreInfoPopupCard[] = [];

const wait = async (ms = 0) => {
  await vi.advanceTimersByTimeAsync(ms);
  for (let i = 0; i < 5; i += 1) await vi.advanceTimersByTimeAsync(0);
};

/** A state arrives, to everything on the page. */
const set = (patch: Record<string, string> = {}) => {
  states = { ...states, ...patch };
  const hass = buildHass();
  dialog.hass = hass;
  for (const card of cards) card.hass = hass;
};

const add = (
  config: PopupCardConfig,
  patch: Partial<MoreInfoPopupCard> = {},
) => {
  const card = Object.assign(new MoreInfoPopupCard(), patch);
  card.setConfig(config);
  card.hass = buildHass();
  cards.push(card);
  document.body.append(card);
  return card;
};

const remove = (card: MoreInfoPopupCard) => {
  cards = cards.filter((other) => other !== card);
  card.remove();
};

/** The popup on screen, if it is not closing. */
const shown = () => {
  const active = getActivePopup();
  return active?.isClosing?.() ? undefined : active?.popupId;
};

const native = () =>
  dialog.renderRoot.querySelector<FakeNativeDialog>(
    "ha-adaptive-dialog, ha-dialog, ha-bottom-sheet",
  )!;

const services = () =>
  callService.mock.calls.map(([domain, service]) => `${domain}.${service}`);

const closed = vi.fn<() => void>();
/** A native dialog opens. */
const opened = vi.fn<() => void>();
const manager = (ev: Event) => {
  const { dialogParams } = (
    ev as CustomEvent<{ dialogParams: PopupDialogParams }>
  ).detail;
  // It waits for the history to be ready.
  setTimeout(() => dialog.showDialog(dialogParams));
};

beforeAll(() => {
  customElements.define("hui-card", FakeHuiCard);
  for (const tag of [
    "ha-more-info-dialog",
    "hui-tile-card",
    ...DIALOG_ELEMENTS,
    ...Object.values(VIEW_ELEMENTS),
  ]) {
    const Base = /^ha-(adaptive-dialog|dialog|bottom-sheet)$/.test(tag)
      ? FakeNativeDialog
      : HTMLElement;
    customElements.define(tag, class extends Base {});
  }
});

beforeEach(() => {
  vi.useFakeTimers();
  templates.clear();
  states = { [DOOR]: "off", "light.a": "off", "light.b": "off" };
  callService.mockReset().mockResolvedValue(undefined);
  closed.mockReset();
  opened.mockReset();
  // As in a page that has just been loaded.
  Object.assign(getRegistry(), {
    openWhen: new OpenWhen((id) => getRegistry().get(id)),
  });
  dialog = new MoreInfoPopupDialog();
  dialog.hass = buildHass();
  document.body.append(dialog);
  window.addEventListener("show-dialog", manager);
  window.addEventListener("dialog-closed", closed);
  dialog.renderRoot.addEventListener("opened", opened);
});

afterEach(async () => {
  cards.forEach((card) => card.remove());
  cards = [];
  dialog.closeDialog();
  await wait(1000);
  dialog.remove();
  document.body.replaceChildren();
  window.removeEventListener("show-dialog", manager);
  window.removeEventListener("dialog-closed", closed);
  vi.useRealTimers();
});

describe("a popup with open_when", () => {
  it("opens when they are met, and closes when they no longer are", async () => {
    add(popup());
    await wait();
    expect(shown()).toBeUndefined();
    set({ [DOOR]: "on" });
    await wait(ANIMATION);
    expect(shown()).toBe("door");
    set({ [DOOR]: "off" });
    await wait(200);
    expect(getActivePopup()).toBeUndefined();
    expect(closed).toHaveBeenCalledOnce();
    // It was not someone.
    expect(callService).not.toHaveBeenCalled();
  });

  it("opens when the page is loaded with them met", async () => {
    states[DOOR] = "on";
    add(popup());
    await wait();
    expect(shown()).toBe("door");
  });

  it("does not open again after it is closed by hand", async () => {
    add(popup());
    await wait();
    set({ [DOOR]: "on" });
    await wait();
    dialog.closeDialog();
    await wait(1000);
    set({ "light.a": "on" });
    await wait(1000);
    expect(shown()).toBeUndefined();
    expect(services()).toEqual(["input_boolean.turn_off"]);
    set({ [DOOR]: "off" });
    await wait();
    set({ [DOOR]: "on" });
    await wait();
    expect(shown()).toBe("door");
  });

  it.each([undefined, [], [{ ...isOn()[0], enabled: false }]])(
    "watches nothing with %j",
    async (open_when) => {
      states[DOOR] = "on";
      add(popup({ open_when }));
      await wait();
      expect(watched()).toBe(0);
      expect(shown()).toBeUndefined();
    },
  );

  it("closes if the entity is not available, or is gone", async () => {
    add(popup());
    set({ [DOOR]: "on" });
    await wait(ANIMATION);
    expect(shown()).toBe("door");
    set({ [DOOR]: "unavailable" });
    await wait(200);
    expect(getActivePopup()).toBeUndefined();
    expect(callService).not.toHaveBeenCalled();
  });

  it("does not open without an answer", async () => {
    const condition = { condition: "template", value_template: "t" };
    add(popup({ open_when: [condition] }));
    await wait(20000);
    set();
    await wait();
    expect(shown()).toBeUndefined();
    answer("t", true);
    await wait();
    expect(shown()).toBe("door");
  });

  it("has the entity of the popup as the current one", async () => {
    const open_when = [{ condition: "state", state: "on" }];
    add(popup({ open_when }));
    add(popup({ popup_id: "a", entity: "light.a", open_when }));
    await wait();
    set({ "light.a": "on" });
    await wait();
    expect(shown()).toBe("a");
  });

  it("does not open from the preview of its editor", async () => {
    states[DOOR] = "on";
    const card = add(popup());
    card.preview = true;
    await wait();
    expect(watched()).toBe(0);
    expect(shown()).toBeUndefined();
    // Out of edit mode.
    card.preview = false;
    await wait();
    expect(shown()).toBe("door");
  });
});

describe("conditions that change while it opens or closes", () => {
  /** Its element is not there: it is waited for, for a second. */
  const slow = { cards: [{ type: "custom:slow-card" }] };
  const template = [{ condition: "template", value_template: "page" }];
  const pages = [{ id: "p", name: "P", cards: [], visibility: template }];
  /** From the server: each answer is told right when it comes. */
  const open_when = [{ condition: "template", value_template: "t" }];

  it.each([
    ["its cards load", slow],
    ["the conditions of its pages are not known", { pages }],
  ])("does not open if they end while %s", async (_name, patch) => {
    add(popup(patch));
    await wait();
    set({ [DOOR]: "on" });
    await wait(100);
    expect(shown()).toBeUndefined();
    set({ [DOOR]: "off" });
    await wait(2000);
    expect(opened).not.toHaveBeenCalled();
    expect(callService).not.toHaveBeenCalled();
    // And the next time it does.
    set({ [DOOR]: "on" });
    await wait(2000);
    expect(shown()).toBe("door");
  });

  it("tells that it closed if it was already asked for", async () => {
    add(popup({ pages }));
    set({ [DOOR]: "on" });
    await wait(100);
    set({ [DOOR]: "off" });
    await wait(1000);
    // Home Assistant had put it in the history.
    expect(closed).toHaveBeenCalledOnce();
  });

  it.each([slow, { pages }])(
    "stays for a pulse with close_when_unmet: false (%j)",
    async (patch) => {
      add(popup({ ...patch, open_when, close_when_unmet: false }));
      await wait();
      answer("t", true);
      answer("t", false);
      await wait(2000);
      expect(shown()).toBe("door");
      expect(callService).not.toHaveBeenCalled();
    },
  );

  it("does not open for a pulse that closes it too", async () => {
    add(popup({ open_when }));
    await wait();
    answer("t", true);
    answer("t", false);
    await wait(1000);
    expect(closed).not.toHaveBeenCalled();
    expect(callService).not.toHaveBeenCalled();
  });

  it("closes right after it opens if they ended meanwhile", async () => {
    add(popup({ open_when }));
    await wait();
    const show = dialog.showDialog.bind(dialog);
    dialog.showDialog = (params) => {
      show(params);
      // Before the native dialog is open.
      answer("t", false);
    };
    answer("t", true);
    // It finishes opening first.
    await wait(2 * ANIMATION);
    expect(closed).toHaveBeenCalledOnce();
    expect(getActivePopup()).toBeUndefined();
    expect(callService).not.toHaveBeenCalled();
    dialog.showDialog = show;
    answer("t", true);
    await wait(1000);
    expect(shown()).toBe("door");
  });

  it("stays open if they are met again at once", async () => {
    add(popup({ open_when }));
    answer("t", true);
    await wait();
    answer("t", false);
    answer("t", true);
    await wait(1000);
    expect(shown()).toBe("door");
    expect(closed).not.toHaveBeenCalled();
    expect(callService).not.toHaveBeenCalled();
  });

  it("closes although it had to change of element", async () => {
    const card = add(popup({ popup_id: "a", open_when: undefined }));
    add(popup({ mode: "bottom_sheet", open_when }));
    card.openPopup();
    await wait();
    const show = dialog.showDialog.bind(dialog);
    dialog.showDialog = (params) => {
      show(params);
      answer("t", false);
    };
    answer("t", true);
    await wait(1000);
    expect(closed).toHaveBeenCalledOnce();
    expect(getActivePopup()).toBeUndefined();
  });

  it("opens again if they are met while someone closes it", async () => {
    add(popup({ open_when }));
    answer("t", true);
    await wait();
    native().hide();
    answer("t", false);
    answer("t", true);
    await wait(1000);
    expect(shown()).toBe("door");
    expect(services()).toEqual(["input_boolean.turn_off"]);
    // Now by hand, after the conditions have closed it once.
    answer("t", false);
    await wait(1000);
    expect(callService).toHaveBeenCalledOnce();
    answer("t", true);
    await wait();
    expect(shown()).toBe("door");
    dialog.closeDialog();
    await wait(1000);
    expect(callService).toHaveBeenCalledTimes(2);
  });

  it("closes later if a slider in it is being moved", async () => {
    add(popup());
    set({ [DOOR]: "on" });
    await wait(ANIMATION);
    native().busy = true;
    set({ [DOOR]: "off" });
    await wait(1000);
    expect(shown()).toBe("door");
    // Other changes meanwhile do not leave it half closed.
    set({ [DOOR]: "off", "light.a": "on" });
    await wait(1000);
    expect(shown()).toBe("door");
    native().busy = false;
    native().dispatchEvent(new CustomEvent("slider-interaction-stop"));
    await wait(1000);
    expect(getActivePopup()).toBeUndefined();
    expect(callService).not.toHaveBeenCalled();
  });

  it("can be closed by hand after the conditions could not", async () => {
    add(popup());
    set({ [DOOR]: "on" });
    await wait(ANIMATION);
    native().busy = true;
    set({ [DOOR]: "off" });
    await wait(1000);
    native().busy = false;
    dialog.closeDialog();
    await wait(1000);
    expect(getActivePopup()).toBeUndefined();
    expect(services()).toEqual(["input_boolean.turn_off"]);
  });

  it("opens again once it has closed", async () => {
    add(popup());
    set({ [DOOR]: "on" });
    await wait(ANIMATION);
    set({ [DOOR]: "off" });
    await wait(100);
    expect(shown()).toBeUndefined();
    set({ [DOOR]: "on" });
    await wait(50);
    expect(shown()).toBeUndefined();
    await wait(100);
    expect(shown()).toBe("door");
    expect(callService).not.toHaveBeenCalled();
  });

  it("is not shown nor closed if it is cancelled before", async () => {
    add(popup({ pages }));
    set({ [DOOR]: "on" });
    await wait(100);
    dialog.closeDialog();
    await wait(100);
    expect(shown()).toBeUndefined();
    expect(closed).toHaveBeenCalledOnce();
    // It is still to be seen.
    await wait(2000);
    expect(shown()).toBe("door");
    expect(callService).not.toHaveBeenCalled();
  });
});

it("does nothing when it closes if the action is not chosen yet", async () => {
  add(popup({ on_close: { action: "perform-action" } }));
  set({ [DOOR]: "on" });
  await wait();
  expect(shown()).toBe("door");
  dialog.closeDialog();
  await wait(1000);
  expect(shown()).toBeUndefined();
  expect(callService).not.toHaveBeenCalled();
});

describe("several popups", () => {
  const other = (patch: object = {}) =>
    popup({
      popup_id: "other",
      open_when: isOn("light.a"),
      on_close: { ...turnOff, perform_action: "light.turn_off" },
      ...patch,
    });

  it("shows the last one, and the other one after it", async () => {
    Object.assign(states, { [DOOR]: "on", "light.a": "on" });
    add(popup());
    add(other());
    await wait();
    expect(shown()).toBe("other");
    dialog.closeDialog();
    await wait(1000);
    expect(shown()).toBe("door");
    dialog.closeDialog();
    await wait(1000);
    expect(shown()).toBeUndefined();
    expect(services()).toEqual(["light.turn_off", "input_boolean.turn_off"]);
  });

  it.each(["auto", "bottom_sheet"])(
    "leaves for later the one that nobody could see (%s)",
    async (mode) => {
      add(popup());
      add(other({ mode }));
      set({ [DOOR]: "on" });
      await wait();
      expect(opened).toHaveBeenCalledOnce();
      // While it was appearing: it has not been shown, nor closed.
      set({ "light.a": "on" });
      await wait(1000);
      expect(shown()).toBe("other");
      expect(callService).not.toHaveBeenCalled();
      dialog.closeDialog();
      await wait(1000);
      expect(shown()).toBe("door");
      expect(services()).toEqual(["light.turn_off"]);
      dialog.closeDialog();
      await wait(1000);
      expect(shown()).toBeUndefined();
      expect(services()).toEqual(["light.turn_off", "input_boolean.turn_off"]);
    },
  );

  it("counts what is seen in each native dialog, and not inside it", async () => {
    const card = add(popup({ popup_id: "a", open_when: undefined }));
    add(popup({ mode: "bottom_sheet" }));
    add(other({ mode: "bottom_sheet" }));
    card.openPopup();
    await wait(ANIMATION);
    set({ [DOOR]: "on" });
    await wait();
    // The one of the person was seen, and this one was not.
    expect(callService).toHaveBeenCalledOnce();
    native().firstElementChild!.dispatchEvent(
      new CustomEvent("after-show", { bubbles: true }),
    );
    set({ "light.a": "on" });
    await wait(1000);
    expect(shown()).toBe("other");
    expect(callService).toHaveBeenCalledOnce();
  });

  it("does not bring back what a person opened and nobody saw", async () => {
    const card = add(popup());
    add(other());
    set({ [DOOR]: "on" });
    await wait(ANIMATION);
    dialog.closeDialog();
    await wait(1000);
    card.openPopup();
    await wait();
    set({ "light.a": "on" });
    await wait(1000);
    expect(shown()).toBe("other");
    dialog.closeDialog();
    await wait(1000);
    expect(shown()).toBeUndefined();
  });

  it("replaces the one on screen, which counts as closed", async () => {
    add(popup());
    add(other());
    set({ [DOOR]: "on" });
    await wait(ANIMATION);
    set({ "light.a": "on" });
    await wait();
    expect(shown()).toBe("other");
    expect(services()).toEqual(["input_boolean.turn_off"]);
    // It was replaced: its conditions have nothing to close.
    set({ [DOOR]: "off" });
    await wait(1000);
    expect(shown()).toBe("other");
  });

  it.each(["dialog", "bottom_sheet", "top_sheet"])(
    "stays on screen if it needs another element (%s)",
    async (mode) => {
      add(popup());
      add(other({ mode }));
      set({ [DOOR]: "on" });
      await wait(ANIMATION);
      set({ "light.a": "on" });
      await wait(1000);
      expect(shown()).toBe("other");
      expect(services()).toEqual(["input_boolean.turn_off"]);
      expect(closed).not.toHaveBeenCalled();
      native().hide();
      await wait(1000);
      expect(services()).toEqual(["input_boolean.turn_off", "light.turn_off"]);
      expect(closed).toHaveBeenCalledOnce();
    },
  );

  it("opens the one a person asks for, and waits", async () => {
    add(popup({ cards: [{ type: "custom:slow-card" }] }));
    const tapped = add(other({ open_when: undefined }));
    await wait();
    set({ [DOOR]: "on" });
    await wait(100);
    tapped.openPopup();
    await wait(2000);
    expect(shown()).toBe("other");
    expect(opened).toHaveBeenCalledOnce();
    set();
    await wait();
    expect(shown()).toBe("other");
    dialog.closeDialog();
    await wait(3000);
    expect(shown()).toBe("door");
    expect(services()).toEqual(["light.turn_off"]);
  });

  it("does not lose the last one to a slower one asked for before", async () => {
    add(popup());
    const tapped = add(
      other({ open_when: undefined, cards: [{ type: "custom:slow-card" }] }),
    );
    await wait();
    tapped.openPopup();
    await wait(100);
    set({ [DOOR]: "on" });
    await wait(3000);
    expect(shown()).toBe("door");
    expect(callService).not.toHaveBeenCalled();
    // The next one is later.
    tapped.openPopup();
    await wait(3000);
    expect(shown()).toBe("other");
    expect(services()).toEqual(["input_boolean.turn_off"]);
  });

  it("opens the slower one if the last one is being closed", async () => {
    add(popup());
    const tapped = add(
      other({ open_when: undefined, cards: [{ type: "custom:slow-card" }] }),
    );
    await wait();
    tapped.openPopup();
    await wait(100);
    set({ [DOOR]: "on" });
    await wait(850);
    expect(shown()).toBe("door");
    native().hide();
    await wait(1000);
    expect(shown()).toBe("other");
  });

  it("opens the slower one if the last one did not get to open", async () => {
    const slow = { cards: [{ type: "custom:slow-card" }] };
    add(popup(slow));
    const tapped = add(other({ open_when: undefined, ...slow }));
    await wait();
    tapped.openPopup();
    await wait(100);
    set({ [DOOR]: "on" });
    await wait(100);
    set({ [DOOR]: "off" });
    await wait(3000);
    expect(shown()).toBe("other");
  });

  it("leaves the one that opens when another one closes", async () => {
    add(popup());
    const tapped = add(other({ open_when: undefined, pages: [] }));
    set({ [DOOR]: "on" });
    await wait();
    // Asked for from inside it, and it waits for its pages.
    const visibility = [{ condition: "template", value_template: "page" }];
    tapped.setConfig(
      other({
        open_when: undefined,
        pages: [{ id: "p", name: "P", cards: [], visibility }],
      }),
    );
    tapped.openPopup();
    await wait(100);
    set({ [DOOR]: "off" });
    await wait(1000);
    expect(shown()).toBe("other");
    expect(callService).not.toHaveBeenCalled();
  });

  it("waits a moment after another one has closed", async () => {
    add(other());
    const card = add(popup({ open_when: undefined }));
    card.openPopup();
    await wait();
    dialog.closeDialog();
    await wait(250);
    expect(closed).toHaveBeenCalledOnce();
    // `navigate()` closes what is open until it gets there.
    set({ "light.a": "on" });
    await wait(400);
    expect(shown()).toBeUndefined();
    await wait(100);
    expect(shown()).toBe("other");
  });

  it("leaves the one on screen if the last one is cancelled", async () => {
    const visibility = [{ condition: "template", value_template: "page" }];
    add(popup());
    add(other({ pages: [{ id: "p", name: "P", cards: [], visibility }] }));
    set({ [DOOR]: "on" });
    await wait();
    set({ "light.a": "on" });
    await wait(100);
    set({ "light.a": "off" });
    await wait(1000);
    expect(shown()).toBe("door");
    expect(closed).not.toHaveBeenCalled();
    expect(callService).not.toHaveBeenCalled();
  });

  it("only runs the action of the one that defines the dialog", async () => {
    add(popup());
    add(
      other({
        entity: "light.a",
        replace_more_info: true,
        open_when: undefined,
      }),
    );
    set({ [DOOR]: "on" });
    await wait();
    dialog.renderRoot
      .querySelector(".content")!
      .dispatchEvent(
        new CustomEvent("hass-more-info", { detail: { entityId: "light.a" } }),
      );
    await wait();
    expect(dialog._stack.at(-1)!.popup?.config.popup_id).toBe("other");
    dialog.closeDialog();
    await wait(1000);
    expect(services()).toEqual(["input_boolean.turn_off"]);
  });
});

describe("a popup that a person opened", () => {
  it("is not closed by the conditions", async () => {
    const card = add(popup());
    card.openPopup();
    await wait();
    set({ [DOOR]: "on" });
    await wait();
    set({ [DOOR]: "off" });
    await wait(1000);
    expect(shown()).toBe("door");
    expect(callService).not.toHaveBeenCalled();
    dialog.closeDialog();
    await wait(1000);
    expect(services()).toEqual(["input_boolean.turn_off"]);
  });

  it("counts as seen if it is closed with them met", async () => {
    const card = add(popup());
    card.openPopup();
    await wait();
    set({ [DOOR]: "on" });
    await wait();
    dialog.closeDialog();
    await wait(1000);
    set();
    await wait(1000);
    expect(shown()).toBeUndefined();
  });

  it("is not closed when it is asked for again", async () => {
    const card = add(popup({ entity: "light.a" }));
    card.openPopup();
    await wait(ANIMATION);
    card.openPopup();
    await wait();
    expect(callService).not.toHaveBeenCalled();
    card.openPopup({ entity: "light.b" });
    await wait();
    expect(services()).toEqual(["input_boolean.turn_off"]);
  });
});

describe("on_close", () => {
  const CLOSINGS: [string, () => void][] = [
    [
      "its button",
      () =>
        [...dialog.renderRoot.querySelectorAll<HTMLElement>("ha-icon-button")]
          .find((button) => (button as { label?: string }).label === "close")!
          .click(),
    ],
    ["Esc, a tap outside or a swipe", () => native().hide()],
    ["Back, or a navigation", () => dialog.closeDialog()],
    [
      "an action",
      () =>
        window.dispatchEvent(
          new CustomEvent("ll-custom", {
            detail: { more_info_popup: { close: "door" } },
          }),
        ),
    ],
    ["auto_close", () => void vi.advanceTimersByTimeAsync(30000)],
  ];

  describe.each(["auto", "bottom_sheet"] as const)("in mode %s", (mode) => {
    it.each(CLOSINGS)("runs once with %s", async (_name, close) => {
      const data = { transition: 1 };
      add(popup({ mode, auto_close: 30, on_close: { ...turnOff, data } }));
      set({ [DOOR]: "on" });
      await wait();
      close();
      await wait(1000);
      expect(getActivePopup()).toBeUndefined();
      expect(callService.mock.calls).toEqual([
        ["input_boolean", "turn_off", data, { entity_id: DOOR }],
      ]);
      // What it turns off does nothing else.
      set({ [DOOR]: "off" });
      await wait(1000);
      expect(callService).toHaveBeenCalledOnce();
    });
  });

  it("runs when it starts to close: nobody may be there to see it", async () => {
    add(popup());
    set({ [DOOR]: "on" });
    await wait(ANIMATION);
    native().hide();
    // A click outside while it closes.
    native().dispatchEvent(new CustomEvent("wa-hide"));
    expect(services()).toEqual(["input_boolean.turn_off"]);
    expect(closed).not.toHaveBeenCalled();
    // Then it does not turn off the next time, which is shown.
    set({ [DOOR]: "off" });
    await wait();
    set({ [DOOR]: "on" });
    await wait(1000);
    expect(shown()).toBe("door");
    expect(callService).toHaveBeenCalledOnce();
  });

  it("works without conditions, for the entity it was opened for", async () => {
    const on_close = { ...turnOff, target: { entity_id: "this" } };
    const card = add(popup({ open_when: undefined, on_close }));
    card.openPopup({ entity: "light.b" });
    await wait();
    dialog.closeDialog();
    await wait(200);
    expect(callService.mock.lastCall![3]).toEqual({ entity_id: "light.b" });
  });

  it("runs if someone closes it before the conditions do", async () => {
    add(popup());
    set({ [DOOR]: "on" });
    await wait();
    native().hide();
    set({ [DOOR]: "off" });
    await wait(1000);
    expect(services()).toEqual(["input_boolean.turn_off"]);
  });

  it("runs the next time if they ended while someone closed it", async () => {
    add(popup());
    for (const times of [1, 2]) {
      set({ [DOOR]: "on" });
      await wait(ANIMATION);
      native().hide();
      set({ [DOOR]: "off" });
      await wait(1000);
      expect(callService).toHaveBeenCalledTimes(times);
    }
  });

  it("runs if the conditions end at the same time", async () => {
    const open_when = [{ condition: "template", value_template: "t" }];
    add(popup({ open_when }));
    answer("t", true);
    await wait();
    dialog.closeDialog();
    answer("t", false);
    await wait(1000);
    expect(services()).toEqual(["input_boolean.turn_off"]);
  });

  it("leaves the error to Home Assistant", async () => {
    const handled = vi.fn<Promise<unknown>["catch"]>();
    callService.mockReturnValue({ catch: handled } as never);
    add(popup());
    set({ [DOOR]: "on" });
    await wait();
    dialog.closeDialog();
    await wait(1000);
    expect(callService).toHaveBeenCalledOnce();
    expect(handled).toHaveBeenCalledOnce();
    expect(getActivePopup()).toBeUndefined();
  });

  it("does nothing without it", async () => {
    const card = add(popup({ open_when: undefined, on_close: undefined }));
    card.openPopup();
    await wait();
    dialog.closeDialog();
    await wait(1000);
    expect(callService).not.toHaveBeenCalled();
  });
});

describe("settings that are not saved", () => {
  /** What the forms of Home Assistant do with the dialog around them. */
  const edit = async () => {
    let context: Record<string, any> = {};
    (dialog as unknown as { _setView(view: string): void })._setView(
      "settings",
    );
    await wait();
    dialog.renderRoot
      .querySelector(".content")!
      .firstElementChild!.dispatchEvent(
        Object.assign(
          new Event("context-request", { bubbles: true, composed: true }),
          {
            context: "dirtyState",
            subscribe: true,
            callback: (value: typeof context) => {
              context = value;
            },
          },
        ),
      );
    context.setState({ name: "A" }, "form");
    context.setState({ name: "B" }, "form");
    await wait();
    return context;
  };

  const settings = { entity: "light.a" };

  it("keep it open until they are saved", async () => {
    add(popup(settings));
    set({ [DOOR]: "on" });
    await wait();
    const context = await edit();
    set({ [DOOR]: "off" });
    await wait(1000);
    expect(shown()).toBe("door");
    context.markClean();
    await wait(1000);
    expect(getActivePopup()).toBeUndefined();
    expect(callService).not.toHaveBeenCalled();
  });

  it("keep it open until they are undone, unless they are met again", async () => {
    add(popup(settings));
    set({ [DOOR]: "on" });
    await wait();
    const context = await edit();
    set({ [DOOR]: "off" });
    await wait(1000);
    set({ [DOOR]: "on" });
    context.setState({ name: "A" }, "form");
    await wait(1000);
    expect(shown()).toBe("door");
    set({ [DOOR]: "off" });
    await wait(1000);
    expect(getActivePopup()).toBeUndefined();
  });

  it("are not replaced: the other one opens when it closes", async () => {
    add(popup(settings));
    add(
      popup({
        popup_id: "other",
        open_when: isOn("light.b"),
        on_close: undefined,
      }),
    );
    set({ [DOOR]: "on" });
    await wait();
    const context = await edit();
    set({ "light.b": "on" });
    await wait(1000);
    expect(shown()).toBe("door");
    context.markClean();
    await wait(1000);
    expect(shown()).toBe("door");
    dialog.closeDialog();
    await wait(1000);
    expect(shown()).toBe("other");
  });
});

describe("other views", () => {
  const origin = {
    level: "dashboard",
    urlPath: "home",
    viewPath: "0",
    visibility: [],
  } as unknown as PopupOrigin;

  it("does not open again when it comes back", async () => {
    const card = add(popup());
    set({ [DOOR]: "on" });
    await wait();
    dialog.closeDialog();
    await wait(1000);
    remove(card);
    // Nothing is watched there.
    expect(card.childElementCount).toBe(0);
    await wait();
    add(popup());
    await wait(1000);
    expect(shown()).toBeUndefined();
  });

  it("opens for another entity in another view", async () => {
    const open_when = [
      { condition: "state", entity: "this", state: "on" },
    ] as PopupCardConfig["open_when"];
    const first = add(popup({ entity: "light.a", open_when }));
    set({ "light.a": "on", "light.b": "on" });
    await wait(ANIMATION);
    dialog.closeDialog();
    await wait(1000);
    remove(first);
    add(popup({ entity: "light.b", open_when }));
    await wait(1000);
    expect(shown()).toBe("door");
    expect(getActivePopup()!.config!.entity).toBe("light.b");
  });

  it("is ready for the next time if they ended meanwhile", async () => {
    const card = add(popup());
    set({ [DOOR]: "on" });
    await wait();
    remove(card);
    dialog.closeDialog();
    await wait(1000);
    set({ [DOOR]: "off" });
    add(popup());
    await wait();
    set({ [DOOR]: "on" });
    await wait();
    expect(shown()).toBe("door");
  });

  it("can't tell a new time from the same one, unless it is everywhere", async () => {
    const card = add(popup());
    add(popup({ popup_id: "all" }), { popupOrigin: origin });
    set({ [DOOR]: "on" });
    await wait();
    dialog.closeDialog();
    await wait(1000);
    dialog.closeDialog();
    await wait(1000);
    expect(shown()).toBeUndefined();
    remove(card);
    set({ [DOOR]: "off" });
    await wait();
    set({ [DOOR]: "on" });
    await wait();
    expect(shown()).toBe("all");
    dialog.closeDialog();
    await wait(1000);
    add(popup());
    await wait(1000);
    expect(shown()).toBeUndefined();
  });

  it("is lost with its card, and opens with the next one", async () => {
    const card = add(popup({ cards: [{ type: "custom:slow-card" }] }));
    await wait();
    set({ [DOOR]: "on" });
    await wait(100);
    remove(card);
    await wait(2000);
    expect(shown()).toBeUndefined();
    add(popup({ cards: [{ type: "custom:slow-card" }] }));
    await wait(2000);
    expect(shown()).toBe("door");
  });

  it("does not flash if they ended while it had not been seen", async () => {
    const open_when = [{ condition: "template", value_template: "t" }];
    const card = add(
      popup({ open_when, cards: [{ type: "custom:slow-card" }] }),
    );
    answer("t", true);
    await wait(100);
    remove(card);
    await wait(6000);
    // The server takes a moment to say it.
    templates.delete("t");
    add(popup({ open_when }));
    await wait(100);
    answer("t", false);
    await wait(1000);
    expect(opened).not.toHaveBeenCalled();
  });

  it("opens once with the card of the view and its copy", async () => {
    const asked = vi.fn<() => void>();
    window.addEventListener("show-dialog", asked);
    add(popup({ scope: "dashboard" }));
    add(popup({ scope: "dashboard" }), { popupOrigin: origin });
    // Over another one, whichever of them knows it first.
    const other = add(popup({ popup_id: "a", open_when: undefined }));
    other.openPopup();
    await wait();
    asked.mockClear();
    set({ [DOOR]: "on" });
    await wait(1000);
    expect(shown()).toBe("door");
    expect(asked).toHaveBeenCalledOnce();
    window.removeEventListener("show-dialog", asked);
  });

  it("waits for its own visibility, or its dashboard", async () => {
    states[DOOR] = "on";
    const visibility = [{ condition: "template", value_template: "here" }];
    add(popup(), { popupOrigin: { ...origin, visibility } });
    await wait(1000);
    expect(shown()).toBeUndefined();
    answer("here", true);
    await wait();
    expect(shown()).toBe("door");
  });

  it("opens after the dashboard is edited", async () => {
    const panel = drawDashboard({ editMode: true });
    add(popup(), { popupOrigin: origin });
    await wait();
    set({ [DOOR]: "on" });
    await wait(1000);
    expect(opened).not.toHaveBeenCalled();
    panel.lovelace.editMode = false;
    set();
    await wait();
    expect(shown()).toBe("door");
  });

  it("does not open from the library outside the dashboards", async () => {
    const win = new FakeWindow("/config/dashboard");
    const registry = new PopupRegistry(win as unknown as Window);
    const sources = {
      libraryActive: false,
      libraryLoaded: true,
      syncDashboard: () => undefined,
      viewDefines: () => false,
    };
    registry.useSources(sources as unknown as PopupSources);
    const card = add(popup(), { popupOrigin: { ...origin, level: "library" } });
    getRegistry().unregister(card);
    const openPopup = vi.spyOn(card, "openPopup").mockReturnValue();
    registry.register(card);
    states[DOOR] = "on";
    set();
    await wait();
    registry.openWhen.answer(card.popupConfig!, true);
    expect(openPopup).not.toHaveBeenCalled();
    sources.libraryActive = true;
    registry.openWhen.resume();
    expect(openPopup).toHaveBeenCalledOnce();
  });
});
