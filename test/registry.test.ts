import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resolveConfig, type PopupCardConfig } from "../src/config";
import type { HomeAssistant } from "../src/ha/types";
import type { PopupSources } from "../src/sources";
import { PopupRegistry, type PopupHost } from "../src/registry";
import { setActivePopup } from "../src/state";
import { FakeWindow } from "./fake-window";

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

const host = (patch: Partial<PopupCardConfig> = {}, hass?: HomeAssistant) => {
  const el = document.createElement("div") as unknown as PopupHost & {
    openPopup: ReturnType<typeof vi.fn<(options?: unknown) => void>>;
  };
  document.body.appendChild(el);
  Object.defineProperty(el, "popupConfig", {
    value: resolveConfig({
      type: "custom:more-info-popup-card",
      popup_id: "salon",
      cards: [],
      ...patch,
    } as PopupCardConfig),
  });
  Object.defineProperty(el, "hass", { value: hass });
  el.openPopup = vi.fn<(options?: unknown) => void>();
  return el;
};

/** Mimics HA's navigate(): push stamps `from`, then fires location-changed. */
const navigate = (win: FakeWindow, path: string, replace = false) => {
  if (replace) {
    win.history.replaceState({ root: true }, "", path);
  } else {
    win.history.pushState({ from: win.location.pathname }, "", path);
  }
  win.dispatchEvent(
    new CustomEvent("location-changed", { detail: { replace } }),
  );
};

describe("PopupRegistry hash trigger", () => {
  let win: FakeWindow;
  let registry: PopupRegistry;

  beforeEach(() => {
    document.body.innerHTML = "";
    win = new FakeWindow("/lovelace/home");
    registry = new PopupRegistry(win as unknown as Window);
  });

  it("opens on a same-page push and leaves no extra history entry", async () => {
    const popup = host();
    registry.register(popup);
    await flush();

    navigate(win, "#salon");
    await flush();
    await flush();

    expect(popup.openPopup).toHaveBeenCalledOnce();
    expect(win.urls).toEqual(["/lovelace/home"]);
  });

  // A dialog that never fires `dialog-closed`, or that takes longer to close
  // than HA's navigate() waits, leaves its entry behind the hash.
  it("does not open on the entry of a dialog left behind", async () => {
    // `urlSyncMixin`: HA leaves such an entry with another back().
    win.addEventListener("popstate", (ev) => {
      if ((ev as PopStateEvent).state?.dialog) win.history.back();
    });
    win.history.replaceState({ root: true, opensDialog: true }, "");
    win.history.pushState({ dialog: "other-dialog" }, "", "/lovelace/home");
    const popup = host();
    let openedOn: unknown;
    popup.openPopup.mockImplementation(() => {
      openedOn = win.history.state;
    });
    registry.register(popup);
    await flush();

    navigate(win, "#salon");
    await vi.waitFor(() => expect(popup.openPopup).toHaveBeenCalled());

    expect(popup.openPopup).toHaveBeenCalledOnce();
    expect(openedOn).toEqual({ root: true, opensDialog: true });
    expect(win.urls).toEqual(["/lovelace/home"]);
  });

  it("strips the hash on replace navigation", async () => {
    const popup = host();
    registry.register(popup);
    await flush();

    navigate(win, "#salon", true);
    await flush();

    expect(popup.openPopup).toHaveBeenCalledOnce();
    expect(win.urls).toEqual(["/lovelace/home"]);
  });

  it("opens deep links once the card registers", async () => {
    win = new FakeWindow("/lovelace/home#salon");
    registry = new PopupRegistry(win as unknown as Window);
    const popup = host();
    registry.register(popup);
    await flush();

    expect(popup.openPopup).toHaveBeenCalledOnce();
    expect(win.location.hash).toBe("");
  });

  it("does not go back when the hash came with another page", async () => {
    const popup = host();
    registry.register(popup);
    await flush();

    navigate(win, "/lovelace/other#salon");
    await flush();

    expect(popup.openPopup).toHaveBeenCalledOnce();
    expect(win.urls).toEqual(["/lovelace/home", "/lovelace/other"]);
  });

  it("ignores unknown hashes", async () => {
    const popup = host();
    registry.register(popup);
    navigate(win, "#something-else");
    await flush();
    expect(popup.openPopup).not.toHaveBeenCalled();
    expect(win.location.hash).toBe("#something-else");
  });
});

describe("PopupRegistry other triggers", () => {
  let win: FakeWindow;
  let registry: PopupRegistry;

  beforeEach(() => {
    document.body.innerHTML = "";
    win = new FakeWindow();
    registry = new PopupRegistry(win as unknown as Window);
  });

  it("handles fire-dom-event actions", () => {
    const popup = host();
    registry.register(popup);
    win.dispatchEvent(
      new CustomEvent("ll-custom", {
        detail: { more_info_popup: { open: "salon" } },
      }),
    );
    win.dispatchEvent(
      new CustomEvent("ll-custom", { detail: { more_info_popup: "salon" } }),
    );
    expect(popup.openPopup).toHaveBeenCalledTimes(2);
  });

  it("toggles and closes the active popup", () => {
    const popup = host();
    registry.register(popup);
    const close = vi.fn();
    setActivePopup({ popupId: "salon", close });
    win.dispatchEvent(
      new CustomEvent("ll-custom", {
        detail: { more_info_popup: { toggle: "salon" } },
      }),
    );
    expect(close).toHaveBeenCalledOnce();
    setActivePopup(undefined);
  });

  it("replaces the native more-info of its entity", () => {
    // Capture listeners only run on real propagation paths: use the real window.
    const real = new PopupRegistry(window);
    const popup = host({ entity: "light.salon", replace_more_info: true });
    real.register(popup);
    const source = document.createElement("div");
    document.body.appendChild(source);
    const nativeHandler = vi.fn();
    document.body.addEventListener("hass-more-info", nativeHandler);

    source.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId: "light.salon", view: "history" },
      }),
    );

    expect(popup.openPopup).toHaveBeenCalledWith({
      view: "history",
      entity: "light.salon",
    });
    expect(nativeHandler).not.toHaveBeenCalled();

    source.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId: "light.kitchen" },
      }),
    );
    expect(nativeHandler).toHaveBeenCalledOnce();
    real.unregister(popup);
  });

  it("does not intercept events coming from inside a popup", () => {
    const real = new PopupRegistry(window);
    const popup = host({ entity: "light.salon", replace_more_info: true });
    real.register(popup);
    const dialog = document.createElement("more-info-popup-dialog");
    const tile = document.createElement("div");
    dialog.appendChild(tile);
    document.body.appendChild(dialog);
    tile.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId: "light.salon" },
      }),
    );
    expect(popup.openPopup).not.toHaveBeenCalled();
    real.unregister(popup);
  });

  it("passes an entity with fire-dom-event open", () => {
    const popup = host();
    registry.register(popup);
    win.dispatchEvent(
      new CustomEvent("ll-custom", {
        detail: { more_info_popup: { open: "salon", entity: "light.a" } },
      }),
    );
    expect(popup.openPopup).toHaveBeenCalledWith({ entity: "light.a" });
  });
});

describe("PopupRegistry template popups", () => {
  const hass = {
    entities: {
      "light.wled": { entity_id: "light.wled", platform: "wled" },
      "light.wled_segment_1": {
        entity_id: "light.wled_segment_1",
        platform: "wled",
      },
      "switch.wled_sync": { entity_id: "switch.wled_sync", platform: "wled" },
      "light.kitchen": { entity_id: "light.kitchen", platform: "hue" },
    },
  } as unknown as HomeAssistant;

  let registry: PopupRegistry;

  beforeEach(() => {
    document.body.innerHTML = "";
    registry = new PopupRegistry(new FakeWindow() as unknown as Window);
  });

  const template = (
    popup_id: string,
    match: PopupCardConfig["match"],
    patch: Partial<PopupCardConfig> = {},
  ) => {
    const el = host(
      { popup_id, replace_more_info: true, match, ...patch },
      hass,
    );
    registry.register(el);
    return el;
  };

  it("matches by integration and domain", () => {
    const wled = template("wled", { integration: "wled", domain: "light" });
    expect(registry.findByEntity("light.wled_segment_1")).toBe(wled);
    expect(registry.findByEntity("switch.wled_sync")).toBeUndefined();
    expect(registry.findByEntity("light.kitchen")).toBeUndefined();
  });

  it("matches explicit lists and globs", () => {
    const listed = template("listed", { entities: ["light.kitchen"] });
    const glob = template("glob", { entity_glob: "light.wled_*" });
    expect(registry.findByEntity("light.kitchen")).toBe(listed);
    expect(registry.findByEntity("light.wled_segment_1")).toBe(glob);
    expect(registry.findByEntity("light.wled")).toBeUndefined();
  });

  it("needs replace_more_info", () => {
    template("off", { integration: "wled" }, { replace_more_info: false });
    expect(registry.findByEntity("light.wled")).toBeUndefined();
  });

  it("prefers the exact entity, then the most specific match", () => {
    const exact = template("exact", undefined, { entity: "light.wled" });
    const specific = template("specific", {
      integration: "wled",
      domain: "light",
    });
    const broad = template("broad", { integration: "wled" });
    const listed = template("listed", { entities: ["switch.wled_sync"] });
    expect(registry.findByEntity("light.wled")).toBe(exact);
    expect(registry.findByEntity("light.wled_segment_1")).toBe(specific);
    expect(registry.findByEntity("switch.wled_sync")).toBe(listed);
    registry.unregister(listed);
    expect(registry.findByEntity("switch.wled_sync")).toBe(broad);
  });

  it("breaks ties with the most recently registered popup", () => {
    template("first", { integration: "wled" });
    const second = template("second", { integration: "wled" });
    expect(registry.findByEntity("light.wled")).toBe(second);
  });
});

describe("PopupRegistry levels", () => {
  let registry: PopupRegistry;
  let sources: { libraryActive: boolean; libraryLoaded: boolean };

  beforeEach(() => {
    document.body.innerHTML = "";
    registry = new PopupRegistry(new FakeWindow() as unknown as Window);
    sources = Object.assign(
      { libraryActive: true, libraryLoaded: true },
      { syncDashboard: () => true, libraryReady: Promise.resolve() },
    );
    registry.useSources(sources as unknown as PopupSources);
  });

  const at = (
    level: PopupHost["popupLevel"],
    patch: Partial<PopupCardConfig>,
    extra: Partial<Pick<PopupHost, "popupRemote" | "popupEnabled">> = {},
  ) => {
    const el = host({ replace_more_info: true, ...patch });
    Object.entries({ popupLevel: level, ...extra }).forEach(([key, value]) =>
      Object.defineProperty(el, key, { value, configurable: true }),
    );
    registry.register(el);
    return el;
  };

  it("tells the cards on the view once when popups from elsewhere change", async () => {
    const view = at("view", {});
    view.popupsChanged = vi.fn<() => void>();
    const remote = { popupRemote: true };
    const first = at("library", { popup_id: "a" }, remote);
    first.popupsChanged = vi.fn<() => void>();
    at("library", { popup_id: "b" }, remote);
    await flush();
    expect(view.popupsChanged).toHaveBeenCalledTimes(1);
    expect(first.popupsChanged).not.toHaveBeenCalled();
    registry.unregister(first);
    await flush();
    expect(view.popupsChanged).toHaveBeenCalledTimes(2);
  });

  it("prefers the closest level, even over a more specific popup", () => {
    const view = at("view", { match: { domain: "light" } });
    const dashboard = at("dashboard", { match: { entities: ["light.a"] } });
    const library = at("library", { entity: "light.a" });
    expect(registry.findByEntity("light.a")).toBe(view);
    registry.unregister(view);
    expect(registry.findByEntity("light.a")).toBe(dashboard);
    registry.unregister(dashboard);
    expect(registry.findByEntity("light.a")).toBe(library);
  });

  it("goes to the next level for entities a level leaves out", () => {
    at("view", { match: { domain: "light", exclude: ["light.a"] } });
    const library = at("library", { match: { domain: "light" } });
    expect(registry.findByEntity("light.a")).toBe(library);
  });

  it("opens the closest popup with a repeated ID", () => {
    const view = at("view", {});
    at("library", {}, { popupRemote: true });
    expect(registry.get("salon")).toBe(view);
  });

  it("prefers the card on the view over its copy", () => {
    const card = at("dashboard", { entity: "light.a" });
    at("dashboard", { entity: "light.a" }, { popupRemote: true });
    expect(registry.get("salon")).toBe(card);
    expect(registry.findByEntity("light.a")).toBe(card);
  });

  it("skips popups whose visibility is not met", () => {
    const library = at("library", { match: { domain: "light" } });
    at("dashboard", { entity: "light.a" }, { popupEnabled: false });
    expect(registry.findByEntity("light.a")).toBe(library);
  });

  it("does not use the library outside the dashboards", () => {
    at("library", { entity: "light.a" });
    sources.libraryActive = false;
    expect(registry.findByEntity("light.a")).toBeUndefined();
    expect(registry.get("salon")).toBeUndefined();
  });
});

describe("PopupRegistry links to a popup of two levels", () => {
  let win: FakeWindow;
  let registry: PopupRegistry;
  let viewDefines: ReturnType<typeof vi.fn<(id: string) => boolean>>;

  const card = (level: PopupHost["popupLevel"], popupRemote: boolean) => {
    const el = host();
    Object.defineProperty(el, "popupLevel", { value: level });
    Object.defineProperty(el, "popupRemote", { value: popupRemote });
    registry.register(el);
    return el;
  };

  beforeEach(() => {
    vi.useFakeTimers();
    document.body.innerHTML = "";
    win = new FakeWindow("/lovelace/home#salon");
    registry = new PopupRegistry(win as unknown as Window);
    viewDefines = vi.fn<(id: string) => boolean>(() => true);
    registry.useSources({
      libraryActive: true,
      libraryLoaded: true,
      libraryReady: Promise.resolve(),
      syncDashboard: () => true,
      viewDefines,
    } as unknown as PopupSources);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("waits for the card of the view instead of using the library", async () => {
    const library = card("library", true);
    await vi.advanceTimersByTimeAsync(400);
    expect(library.openPopup).not.toHaveBeenCalled();
    const view = card("view", false);
    await vi.advanceTimersByTimeAsync(6000);
    expect(view.openPopup).toHaveBeenCalledTimes(1);
    expect(library.openPopup).not.toHaveBeenCalled();
    expect(win.location.hash).toBe("");
  });

  it("uses the library at once when the view has no such popup", async () => {
    viewDefines.mockReturnValue(false);
    const library = card("library", true);
    await vi.advanceTimersByTimeAsync(0);
    expect(library.openPopup).toHaveBeenCalledTimes(1);
  });

  it("does not wait forever for a card that is never drawn", async () => {
    const library = card("library", true);
    await vi.advanceTimersByTimeAsync(5200);
    expect(library.openPopup).toHaveBeenCalledTimes(1);
  });
});

describe("PopupRegistry while the library loads", () => {
  const tap = (entityId: string, view?: string) => {
    const source = document.createElement("div");
    document.body.appendChild(source);
    source.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId, view },
      }),
    );
  };

  const setup = () => {
    document.body.innerHTML = "";
    let loaded!: () => void;
    const sources = {
      libraryActive: true,
      libraryLoaded: false,
      syncDashboard: () => true,
      libraryReady: new Promise<void>((resolve) => {
        loaded = () => {
          sources.libraryLoaded = true;
          resolve();
        };
      }),
    };
    const registry = new PopupRegistry(window);
    registry.useSources(sources as unknown as PopupSources);
    const native = vi.fn();
    document.body.addEventListener("hass-more-info", native);
    return { registry, sources, native, loaded };
  };

  it("holds the more-info and opens the popup of the library", async () => {
    const { registry, native, loaded } = setup();
    tap("light.a", "history");
    expect(native).not.toHaveBeenCalled();
    const popup = host({ entity: "light.a", replace_more_info: true });
    Object.defineProperty(popup, "popupLevel", { value: "library" });
    registry.register(popup);
    loaded();
    await flush();
    expect(popup.openPopup).toHaveBeenCalledExactlyOnceWith({
      view: "history",
      entity: "light.a",
    });
    expect(native).not.toHaveBeenCalled();
    registry.unregister(popup);
  });

  it("lets the same more-info through when there is no popup", async () => {
    const { native, loaded } = setup();
    tap("light.other", "history");
    loaded();
    await flush();
    expect(native).toHaveBeenCalledOnce();
    expect((native.mock.calls[0]![0] as CustomEvent).detail).toEqual({
      entityId: "light.other",
      view: "history",
    });
  });
});
