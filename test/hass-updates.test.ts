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
import { DIALOG_ELEMENTS } from "../src/ha/internals";
import type { HomeAssistant } from "../src/ha/types";
import { MoreInfoPopupCard } from "../src/more-info-popup-card";
import type { PopupDialogParams } from "../src/popup-dialog";
import { getRegistry } from "../src/registry";
import type { PopupOrigin } from "../src/sources";
import { FakeHuiCard } from "./fake-hui-card";

const LAMP = "light.lamp";
const OTHER = "light.other";

const stateOf = (entity_id: string, friendly_name: string, state = "on") => ({
  entity_id,
  state,
  attributes: { friendly_name },
});

const first = {
  language: "en",
  localize: (key: string) => key.split(".").pop(),
  user: { is_admin: true },
  auth: {},
  config: { version: "2026.12.3", components: [] },
  states: { [LAMP]: stateOf(LAMP, "Lamp"), [OTHER]: stateOf(OTHER, "Other") },
  entities: {},
  devices: {},
  areas: {},
  floors: {},
  panels: {},
} as unknown as HomeAssistant;

/** The next `hass`: Home Assistant only replaces what has changed. */
const next = (hass: HomeAssistant, patch: object = {}) =>
  ({ ...hass, ...patch }) as HomeAssistant;

const withState = (hass: HomeAssistant, entity: string, name: string) =>
  next(hass, {
    states: { ...hass.states, [entity]: stateOf(entity, name) },
  });

const popup = (patch: object = {}) =>
  ({
    type: "custom:more-info-popup-card",
    popup_id: "lamp",
    entity: LAMP,
    cards: [{ type: "tile", entity: LAMP }],
    ...patch,
  }) as PopupCardConfig;

const settle = () => vi.advanceTimersByTimeAsync(0);

type Where = "hidden" | "placeholder" | "preview";

/** What tells the placeholder of the dashboard from the preview. */
const place = (where: Where) => {
  const parent = document.createElement(
    where === "placeholder" ? "hui-card-edit-mode" : "div",
  );
  document.body.append(parent);
  return parent;
};

const draw = async (where: Where, patch: object = {}) => {
  const card = new MoreInfoPopupCard();
  card.setConfig(popup(patch));
  card.preview = where !== "hidden";
  card.hass = first;
  place(where).append(card);
  await settle();
  return card;
};

/** How many times a card is drawn while something is done. */
const draws = async (card: MoreInfoPopupCard, action: () => void) => {
  const spy = vi.spyOn(card as unknown as { render(): unknown }, "render");
  action();
  await settle();
  const { length } = spy.mock.calls;
  spy.mockRestore();
  return length;
};

const text = (card: MoreInfoPopupCard, selector: string) =>
  card.renderRoot.querySelector(selector)?.textContent;
const name = (card: MoreInfoPopupCard) => text(card, "[slot=primary]");
const note = (card: MoreInfoPopupCard) => text(card, ".note");

/** A popup of the library, mounted as `PopupSources` does. */
const mountLibrary = (popup_id = "lamp") => {
  const card = new MoreInfoPopupCard();
  card.setConfig(popup({ popup_id }));
  card.popupOrigin = {
    level: "library",
    urlPath: "more-info-popups",
    viewPath: "0",
    visibility: [],
  } satisfies PopupOrigin;
  card.hass = first;
  document.body.append(card);
  return card;
};

const preload = vi.fn<() => void>();

beforeAll(() => {
  customElements.define("hui-card", FakeHuiCard);
  for (const tag of [
    "ha-more-info-dialog",
    "hui-tile-card",
    ...DIALOG_ELEMENTS,
  ]) {
    customElements.define(tag, class extends HTMLElement {});
  }
  customElements.define(
    "x-preloaded-card",
    class extends HTMLElement {
      static preload = preload;
    },
  );
});

beforeEach(() => vi.useFakeTimers());

afterEach(() => {
  document.body.replaceChildren();
  history.replaceState(null, "", "/lovelace/0");
  vi.useRealTimers();
});

describe("a hidden card", () => {
  it("is not drawn again with each state of the home", async () => {
    const card = await draw("hidden");
    expect(await draws(card, () => (card.hass = next(first)))).toBe(0);
    expect(
      await draws(card, () => (card.hass = withState(first, LAMP, "New"))),
    ).toBe(0);
  });

  it("always gives the last `hass`", async () => {
    const card = await draw("hidden");
    const last = withState(first, LAMP, "New");
    card.hass = last;
    expect(card.hass).toBe(last);
  });

  it("opens its popup with the last `hass`", async () => {
    const card = await draw("hidden");
    const shown = vi.fn<(ev: Event) => void>();
    card.addEventListener("show-dialog", shown);
    // The dashboard can be edited now: the popup has a link to its view.
    card.hass = next(first, {
      panels: {
        lovelace: { component_name: "lovelace", config: { mode: "storage" } },
      },
    });
    card.openPopup();
    await vi.advanceTimersByTimeAsync(10_000);
    const { dialogParams } = (
      shown.mock.calls[0]![0] as CustomEvent<{
        dialogParams: PopupDialogParams;
      }>
    ).detail;
    expect(dialogParams.editPath).toBe("/lovelace/0?edit=1");
  });

  it("replaces the more-info of what matches now", async () => {
    const card = await draw("hidden", {
      entity: undefined,
      replace_more_info: true,
      match: { label: "ambient" },
    });
    expect(getRegistry().findByEntity(OTHER)).toBeUndefined();
    card.hass = next(first, {
      entities: { [OTHER]: { entity_id: OTHER, labels: ["ambient"] } },
    });
    expect(getRegistry().findByEntity(OTHER)).toBe(card);
  });

  it.each(["placeholder", "preview"] as const)(
    "draws its %s with the last `hass`",
    async (where) => {
      const card = await draw("hidden", { name: undefined });
      const last = withState(first, LAMP, "New");
      card.hass = last;
      await settle();
      place(where).append(card);
      card.preview = true;
      await settle();
      if (where === "placeholder") {
        expect(name(card)).toBe("New");
        return;
      }
      expect(text(card, ".title .main")).toBe("New");
      const section = card.renderRoot.querySelector("hui-section");
      expect((section as MoreInfoPopupCard | null)?.hass).toBe(last);
    },
  );

  it("is preloaded when `hass` comes after the config", async () => {
    const card = new MoreInfoPopupCard();
    card.setConfig(popup({ cards: [{ type: "custom:x-preloaded-card" }] }));
    document.body.append(card);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(preload).not.toHaveBeenCalled();
    card.hass = first;
    await vi.advanceTimersByTimeAsync(10_000);
    expect(preload).toHaveBeenCalledOnce();
    card.hass = next(first);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(preload).toHaveBeenCalledOnce();
  });

  it("still gives each `hass` to its conditions", async () => {
    const card = await draw("hidden", {
      open_when: [{ condition: "state", entity: OTHER, state: "off" }],
    });
    expect(card.popupMet).toBe(false);
    card.hass = next(first, {
      states: { ...first.states, [OTHER]: stateOf(OTHER, "Other", "off") },
    });
    await settle();
    expect(card.popupMet).toBe(true);
  });
});

describe("the preview of the editor", () => {
  it("is drawn with every `hass`", async () => {
    const card = await draw("preview");
    const last = next(first);
    expect(await draws(card, () => (card.hass = last))).toBe(1);
    const section = card.renderRoot.querySelector("hui-section");
    expect((section as MoreInfoPopupCard | null)?.hass).toBe(last);
  });

  // The sections ask for the size with every `hass` too.
  it("takes the whole width, unlike the others", async () => {
    const size = async (where: Where) => (await draw(where)).getGridOptions();
    expect(await size("preview")).toEqual({ columns: "full", rows: "auto" });
    expect(await size("placeholder")).toMatchObject({ columns: 6, rows: 1 });
    expect(await size("hidden")).toMatchObject({ columns: 6, rows: 1 });
  });

  it("has the last one after being a placeholder", async () => {
    const card = await draw("preview");
    const last = withState(first, OTHER, "New");
    place("placeholder").append(card);
    await settle();
    expect(await draws(card, () => (card.hass = last))).toBe(0);
    place("preview").append(card);
    await settle();
    const section = card.renderRoot.querySelector("hui-section");
    expect((section as MoreInfoPopupCard | null)?.hass).toBe(last);
  });
});

describe("the placeholder", () => {
  it("is not drawn again for what it does not show", async () => {
    const card = await draw("placeholder");
    expect(
      await draws(card, () => (card.hass = withState(first, OTHER, "New"))),
    ).toBe(0);
    // Nor without an entity.
    const bare = await draw("placeholder", { entity: undefined });
    expect(
      await draws(bare, () => (bare.hass = withState(first, OTHER, "New"))),
    ).toBe(0);
  });

  it("follows its entity", async () => {
    const card = await draw("placeholder");
    expect(name(card)).toBe("Lamp");
    card.hass = withState(first, LAMP, "New");
    await settle();
    expect(name(card)).toBe("New");
    // Until it is gone.
    card.hass = next(first, { states: {} });
    await settle();
    expect(name(card)).toBe("lamp");
  });

  it("follows the language", async () => {
    const card = await draw("placeholder");
    expect(note(card)).toBe("#lamp · 1 card");
    card.hass = next(first, { language: "es" });
    await settle();
    expect(note(card)).toBe("#lamp · 1 tarjeta");
  });

  it("follows the entity registry, where the icon may be", async () => {
    const card = await draw("placeholder");
    const last = next(first, { entities: { [LAMP]: { icon: "mdi:lamp" } } });
    card.hass = last;
    await settle();
    const icon = card.renderRoot.querySelector("ha-state-icon");
    expect((icon as MoreInfoPopupCard | null)?.hass).toBe(last);
  });

  it("follows the version of Home Assistant", async () => {
    const card = await draw("placeholder");
    card.hass = next(first, {
      config: { ...first.config, version: "2026.11.4" },
    });
    await settle();
    expect(card.renderRoot.querySelector("ha-alert")).not.toBeNull();
  });

  it("does not miss what changed before the last `hass`", async () => {
    const card = await draw("placeholder");
    const renamed = withState(first, LAMP, "New");
    card.hass = renamed;
    card.hass = withState(renamed, OTHER, "New");
    await settle();
    expect(name(card)).toBe("New");
  });
});

/** None of this comes with `hass`, so each one has to tell. */
describe("what the placeholder says of the other popups", () => {
  const own = "#lamp · 1 card";
  const overrides = "Replaces the library's · #lamp";

  it("follows the library, also if it comes with a new `hass`", async () => {
    const card = await draw("placeholder");
    expect(note(card)).toBe(own);
    const copy = mountLibrary();
    card.hass = next(first);
    await settle();
    expect(note(card)).toBe(overrides);
    copy.remove();
    card.hass = next(first);
    await settle();
    expect(note(card)).toBe(own);
  });

  it("follows a copy that changes", async () => {
    const card = await draw("placeholder");
    const copy = mountLibrary("other");
    await settle();
    expect(note(card)).toBe(own);
    copy.setConfig(popup());
    await settle();
    expect(note(card)).toBe(overrides);
  });

  // Home Assistant keeps the views in memory, and the default dashboard.
  it("is right when it comes back to the page", async () => {
    const card = await draw("placeholder");
    const parent = card.parentElement!;
    parent.remove();
    mountLibrary();
    await settle();
    document.body.append(parent);
    await settle();
    expect(note(card)).toBe(overrides);
  });

  it("follows the dashboard it is on", async () => {
    const card = await draw("placeholder");
    const hint = () =>
      card.renderRoot.querySelector<HTMLElement>("[slot=secondary]")!.title;
    const before = hint();
    const parent = card.parentElement!;
    parent.remove();
    history.replaceState(null, "", "/more-info-popups/0");
    await settle();
    document.body.append(parent);
    await settle();
    expect(hint()).not.toBe(before);
  });

  // The steps of Home Assistant: it moves the section, and then each card.
  it("never draws the preview when the library starts to be edited", async () => {
    history.replaceState(null, "", "/more-info-popups/0");
    const card = await draw("hidden");
    const created = vi.spyOn(document, "createElement");
    place("hidden").append(card);
    queueMicrotask(() => place("placeholder").append(card));
    card.preview = true;
    await settle();
    expect(created).not.toHaveBeenCalledWith("hui-section");
    expect(name(card)).toBe("Lamp");
    created.mockRestore();
  });

  it("can be tapped in the library, except while it is edited", async () => {
    history.replaceState(null, "", "/more-info-popups/0");
    const card = await draw("hidden");
    const parent = place("placeholder");
    const canTap = () =>
      card.renderRoot.querySelector<HTMLElement & { interactive: boolean }>(
        "ha-tile-container",
      )!.interactive;
    expect(canTap()).toBe(true);
    parent.append(card);
    await settle();
    card.preview = true;
    await settle();
    expect(canTap()).toBe(false);
    card.preview = false;
    await settle();
    expect(canTap()).toBe(true);
  });
});
