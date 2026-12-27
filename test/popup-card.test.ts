import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { validateConfig, type PopupCardConfig } from "../src/config";
import { DIALOG_ELEMENTS } from "../src/ha/internals";
import type { HomeAssistant } from "../src/ha/types";
import { MoreInfoPopupCard } from "../src/more-info-popup-card";
import { getRegistry } from "../src/registry";
import { setActivePage } from "../src/template-sample";

// What a popup is drawn with, so that it does not wait for it.
for (const tag of [
  "ha-more-info-dialog",
  "hui-tile-card",
  ...DIALOG_ELEMENTS,
]) {
  customElements.define(tag, class extends HTMLElement {});
}

const hass = {
  language: "en",
  localize: (key: string) => key.split(".").pop(),
  user: { is_admin: true },
  auth: {},
  config: { version: "2026.12.3", components: ["history", "logbook"] },
  states: {
    "light.lamp": {
      entity_id: "light.lamp",
      state: "on",
      attributes: { friendly_name: "Lamp" },
    },
  },
  entities: {},
  devices: {},
  areas: {},
  floors: {},
} as unknown as HomeAssistant;

const tile = { type: "tile", entity: "light.lamp" };

const popup = (patch: object = {}) =>
  ({
    type: "custom:more-info-popup-card",
    popup_id: "lamp",
    entity: "light.lamp",
    cards: [tile],
    pages: [{ id: "air", name: "Air", cards: [tile, tile] }, "history"],
    ...patch,
  }) as PopupCardConfig;

/** As Home Assistant gives it: its configs can't be changed. */
const freeze = <T>(value: T): T => {
  if (value && typeof value === "object") {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
};

const settle = () => vi.advanceTimersByTimeAsync(0);

const draw = async (
  config: PopupCardConfig,
  { preview = false, parent = document.body as HTMLElement } = {},
) => {
  const card = new MoreInfoPopupCard();
  card.setConfig(freeze(config));
  card.preview = preview;
  card.hass = hass;
  parent.append(card);
  await settle();
  return card;
};

const labels = (card: MoreInfoPopupCard) =>
  [
    ...card.renderRoot.querySelectorAll<HTMLElement & { label?: string }>(
      "ha-icon-button[slot=actionItems]",
    ),
  ].map((button) => button.label);

const title = (card: MoreInfoPopupCard) =>
  card.renderRoot.querySelector(".title .main")?.textContent;

beforeEach(() => vi.useFakeTimers());

afterEach(() => {
  document.body.replaceChildren();
  setActivePage(undefined);
  vi.useRealTimers();
});

describe("card in a dashboard", () => {
  it("takes no room, and its popup can be opened", async () => {
    const card = await draw(popup());
    expect(card.hasAttribute("hidden")).toBe(true);
    expect(card.connectedWhileHidden).toBe(true);
    expect(card.getCardSize()).toBe(0);
    expect(card.renderRoot.childElementCount).toBe(0);
    expect(getRegistry().isTaken("lamp")).toBe(true);
    const { _hosts: hosts } = getRegistry() as unknown as {
      _hosts: Set<unknown>;
    };
    expect(hosts.has(card)).toBe(true);
    card.remove();
    expect(getRegistry().isTaken("lamp")).toBe(false);
    // Nor is it kept in memory after leaving the view.
    expect(hosts.has(card)).toBe(false);
  });

  it("is a small placeholder while the dashboard is edited", async () => {
    const parent = document.createElement("hui-card-edit-mode");
    document.body.append(parent);
    const card = await draw(popup(), { preview: true, parent });
    expect(card.hasAttribute("hidden")).toBe(false);
    expect(card.getCardSize()).toBe(1);
    expect(card.getGridOptions()).toMatchObject({ columns: 6, rows: 1 });
    expect(card.renderRoot.querySelector("[slot=primary]")?.textContent).toBe(
      "Lamp",
    );
    expect(card.renderRoot.querySelector(".body")).toBeNull();
  });

  it("asks for a newer Home Assistant instead of failing", async () => {
    const card = await draw(popup(), { preview: true });
    card.hass = {
      ...hass,
      config: { ...hass.config, version: "2026.11.4" },
    } as HomeAssistant;
    await settle();
    expect(card.renderRoot.querySelector("ha-alert")).not.toBeNull();
    expect(card.renderRoot.querySelector(".body")).toBeNull();
  });

  it("says what is wrong in the config", () => {
    const card = new MoreInfoPopupCard();
    for (const [patch, message] of [
      [{ popup_id: undefined }, /popup_id/],
      [{ cards: "tile" }, /cards/],
      [{ pages: "history" }, /pages/],
      [{ pages: ["weather"] }, /pages/],
      [{ pages: [{ id: "a" }, { id: "a" }] }, /more than once/],
    ] as const) {
      expect(() => card.setConfig(popup(patch as never))).toThrow(message);
    }
  });
});

describe("preview in the editor", () => {
  it("has the title and the buttons of the popup, in order", async () => {
    const card = await draw(popup(), { preview: true });
    expect(title(card)).toBe("Lamp");
    expect(labels(card)).toEqual(["Air", "history", "menu"]);
    expect(card.popupIsPreview).toBe(true);
  });

  it("shows the page that its editor has open", async () => {
    const card = await draw(popup(), { preview: true });
    setActivePage(0);
    await settle();
    expect(title(card)).toBe("Air");
    expect(labels(card)).toEqual([]);
    const section = card.renderRoot.querySelector("hui-section") as unknown as {
      config: { cards: unknown[] };
    };
    expect(section.config.cards).toHaveLength(2);
    setActivePage(undefined);
    await settle();
    expect(title(card)).toBe("Lamp");
  });

  it("goes on with the popup if that page is no longer there", async () => {
    setActivePage(5);
    const card = await draw(popup(), { preview: true });
    expect(title(card)).toBe("Lamp");
  });
});

describe("opening", () => {
  const params = async (card: MoreInfoPopupCard, options?: object) => {
    const shown = vi.fn<(ev: Event) => void>();
    card.addEventListener("show-dialog", shown);
    card.openPopup(options);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(shown).toHaveBeenCalledTimes(1);
    return (shown.mock.calls[0]![0] as CustomEvent).detail.dialogParams;
  };

  it.each([
    [undefined, { page: undefined, view: undefined }],
    [{ page: "air" }, { page: 0, view: undefined }],
    [{ page: "history" }, { page: undefined, view: "history" }],
    // It is not in the list, but a link opens it.
    [{ page: "settings" }, { page: undefined, view: "settings" }],
    [{ page: "nope" }, { page: undefined, view: undefined }],
    [{ view: "history" }, { page: undefined, view: "history" }],
  ])("with %j", async (options, expected) => {
    expect(await params(await draw(popup()), options)).toMatchObject(expected);
  });

  it("also loads the main page if the one asked for may not be there", async () => {
    const preload = vi.fn<() => void>();
    customElements.define(
      "x-main-card",
      class extends HTMLElement {
        static preload = preload;
      },
    );
    const main = { type: "custom:x-main-card" };
    const open = async (page: object) => {
      const config = popup({ cards: [main], pages: [{ id: "air", ...page }] });
      const card = await draw(config);
      // The first load is while the dashboard is idle.
      await vi.advanceTimersByTimeAsync(10_000);
      preload.mockClear();
      await params(card, { page: "air" });
      return preload.mock.calls.length;
    };
    const visibility = [{ condition: "user", users: ["a"] }];
    expect(await open({ cards: [tile] })).toBe(0);
    expect(await open({ cards: [tile], visibility })).toBe(1);
  });

  it("fills `this` in the pages with the entity that is opened", async () => {
    const template = popup({
      entity: undefined,
      match: { domain: "light" },
      replace_more_info: true,
      pages: [{ name: "Air", cards: [{ type: "tile", entity: "this" }] }],
    });
    const { config } = await params(await draw(template), {
      entity: "light.lamp",
    });
    expect(config.entity).toBe("light.lamp");
    expect(config.pages[0].cards[0].entity).toBe("light.lamp");
  });
});

describe("new card", () => {
  it("is valid, and has only what is needed", () => {
    const stub = MoreInfoPopupCard.getStubConfig(hass, ["light.lamp"]);
    expect(() => validateConfig(stub as PopupCardConfig)).not.toThrow();
    expect(Object.keys(stub).sort()).toEqual(["cards", "popup_id", "type"]);
    expect(
      () => MoreInfoPopupCard.getStubConfig(hass, []) as unknown,
    ).not.toThrow();
  });

  it("is in the card picker once, with its two cards", () => {
    const types = window.customCards!.map(({ type }) => type);
    expect(types).toEqual([
      "more-info-popup-card",
      "more-info-state-card",
      "more-info-controls-card",
    ]);
  });
});
