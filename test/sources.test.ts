import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { vi } from "vitest";
import { CARD_TAG, type PopupCardConfig } from "../src/config";
import type { HassConnection } from "../src/ha/dashboards";
import type { HomeAssistant, LovelaceConfig, PanelInfo } from "../src/ha/types";
import {
  findPopups,
  isLibraryPath,
  LIBRARY_URL_PATH,
  PopupSources,
  type RemotePopup,
  withPopup,
} from "../src/sources";

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

const popup = (popup_id: string, patch: Record<string, unknown> = {}) =>
  ({
    type: "custom:more-info-popup-card",
    popup_id,
    cards: [],
    ...patch,
  }) as unknown as PopupCardConfig;

const dashboard = (...views: unknown[]) =>
  ({ views }) as unknown as LovelaceConfig;

describe("isLibraryPath", () => {
  it("only accepts the library dashboard", () => {
    expect(isLibraryPath("/more-info-popups/0")).toBe(true);
    expect(isLibraryPath("/more-info-popups")).toBe(true);
    expect(isLibraryPath("/more-info-popups-2/0")).toBe(false);
    expect(isLibraryPath("/lovelace/more-info-popups")).toBe(false);
  });
});

describe("findPopups", () => {
  it("finds the popups of any view, at any depth", () => {
    const found = findPopups(
      dashboard(
        { path: "home", cards: [popup("a"), { type: "tile" }] },
        {
          type: "sections",
          sections: [
            { cards: [{ type: "vertical-stack", cards: [popup("b")] }] },
          ],
        },
      ),
    );
    expect(found.map((p) => [p.config.popup_id, p.viewPath])).toEqual([
      ["a", "home"],
      ["b", "1"],
    ]);
  });

  it("does not look inside a popup", () => {
    const found = findPopups(
      dashboard({ cards: [popup("a", { cards: [popup("inner")] })] }),
    );
    expect(found.map((p) => p.config.popup_id)).toEqual(["a"]);
  });

  it("adds up the conditions around the card", () => {
    const admin = { condition: "user", users: ["x"] };
    const wide = { condition: "screen", media_query: "(min-width: 1px)" };
    const on = { condition: "state", entity: "light.a", state: "on" };
    const [found] = findPopups(
      dashboard({
        sections: [
          {
            visibility: [admin],
            cards: [
              {
                type: "conditional",
                conditions: [on],
                card: popup("a", { visibility: [wide] }),
              },
            ],
          },
        ],
      }),
    );
    expect(found!.visibility).toEqual([admin, on, wide]);
  });

  it("copes with generated and empty dashboards", () => {
    expect(findPopups(undefined)).toEqual([]);
    expect(findPopups({ strategy: {} } as unknown as LovelaceConfig)).toEqual(
      [],
    );
    expect(findPopups(dashboard(null, {}))).toEqual([]);
  });
});

describe("withPopup", () => {
  const added = popup("new");

  it("starts a library that was never edited", () => {
    const { views } = withPopup(undefined, added, "Popups");
    expect(views).toEqual([
      {
        title: "Popups",
        type: "sections",
        sections: [{ type: "grid", cards: [added] }],
      },
    ]);
    expect(withPopup(dashboard(), added, "Popups").views).toEqual(views);
  });

  it("adds after the last card of the first view", () => {
    const other = { title: "Other", cards: [popup("z")] };
    const sections = dashboard(
      {
        type: "sections",
        sections: [{ cards: [popup("a")] }, { cards: [popup("b")] }],
      },
      other,
    );
    const next = withPopup(sections, added, "Popups");
    expect(next.views[0]!.sections![0]).toEqual({ cards: [popup("a")] });
    expect(next.views[0]!.sections![1]!.cards).toEqual([popup("b"), added]);
    expect(next.views[1]).toBe(other);
    // The saved config is frozen: nothing is changed in place.
    expect(sections.views[0]!.sections![1]!.cards).toEqual([popup("b")]);

    const masonry = withPopup(
      dashboard({ cards: [popup("a")] }),
      added,
      "Popups",
    );
    expect(masonry.views[0]!.cards).toEqual([popup("a"), added]);
  });

  it("never replaces a generated dashboard", () => {
    const generated = { strategy: { type: "home" } } as unknown;
    expect(() =>
      withPopup(generated as LovelaceConfig, added, "Popups"),
    ).toThrow("strategy");
    expect(() =>
      withPopup(dashboard({ strategy: { type: "area" } }), added, "Popups"),
    ).toThrow("strategy");
  });
});

class FakePopupCard extends HTMLElement {
  public config?: PopupCardConfig;

  public hass?: HomeAssistant;

  public setConfig(config: PopupCardConfig) {
    if (config.popup_id === "broken") throw new Error("Bad config");
    this.config = config;
  }
}

describe("PopupSources", () => {
  beforeAll(() => {
    customElements.define(CARD_TAG, FakePopupCard);
  });

  let panel: HTMLElement & {
    lovelace?: { config: LovelaceConfig; urlPath: string };
  };
  let root: HTMLElement & {
    hass: HomeAssistant;
    provideHass: ReturnType<typeof vi.fn>;
  };

  const setPanel = (tag: string) => {
    panel = document.createElement(tag);
    root
      .shadowRoot!.querySelector("home-assistant-main")!
      .shadowRoot!.querySelector("partial-panel-resolver")!
      .replaceChildren(panel);
  };

  beforeEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
    root = document.createElement("home-assistant") as unknown as typeof root;
    root.attachShadow({ mode: "open" });
    root.hass = {
      panelUrl: "lovelace",
      panels: {
        lovelace: { component_name: "lovelace", url_path: "lovelace" },
        config: { component_name: "config", url_path: "config" },
      } as unknown as Record<string, PanelInfo>,
    } as unknown as HomeAssistant;
    root.provideHass = vi.fn();
    const main = document.createElement("home-assistant-main");
    main.attachShadow({ mode: "open" });
    main.shadowRoot!.append(document.createElement("partial-panel-resolver"));
    root.shadowRoot!.append(main);
    document.body.append(root);
    setPanel("ha-panel-lovelace");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  const container = () =>
    root.shadowRoot!.querySelector("[data-more-info-popups]");
  const mounted = () =>
    [...(container()?.children ?? [])] as (FakePopupCard & RemotePopup)[];
  const ids = () => mounted().map((card) => card.config!.popup_id);

  describe("dashboard popups", () => {
    const show = (config: LovelaceConfig, urlPath = "lovelace") => {
      panel.lovelace = { config, urlPath };
    };

    it("mounts only the ones for the whole dashboard", () => {
      const sources = new PopupSources();
      show(
        dashboard(
          { path: "a", cards: [popup("one")] },
          { path: "b", cards: [popup("two", { scope: "dashboard" })] },
        ),
      );
      expect(sources.syncDashboard()).toBe(true);
      expect(ids()).toEqual(["two"]);
      expect(mounted()[0]!.popupOrigin).toEqual({
        level: "dashboard",
        urlPath: "lovelace",
        viewPath: "b",
        visibility: [],
      });
      expect(mounted()[0]!.hass).toBe(root.hass);
    });

    it("knows the popups of the view on screen before they are drawn", () => {
      const sources = new PopupSources();
      const at = (path: string) => window.history.replaceState(null, "", path);
      at("/lovelace/a");
      // Still loading, or still showing the previous dashboard.
      expect(sources.viewDefines("one")).toBe(true);
      show(dashboard({ path: "x", cards: [] }), "other");
      expect(sources.viewDefines("one")).toBe(true);
      show(
        dashboard(
          { path: "a", cards: [popup("one")] },
          { path: "b", cards: [popup("two")] },
        ),
      );
      expect(sources.viewDefines("one")).toBe(true);
      expect(sources.viewDefines("two")).toBe(false);
      at("/lovelace/1");
      expect(sources.viewDefines("two")).toBe(true);
      at("/lovelace");
      expect(sources.viewDefines("one")).toBe(true);
      root.hass.panelUrl = "config";
      expect(sources.viewDefines("one")).toBe(false);
    });

    it("keeps the unchanged ones and drops the removed ones", () => {
      const sources = new PopupSources();
      const one = popup("one", { scope: "dashboard" });
      show(dashboard({ cards: [one, popup("two", { scope: "dashboard" })] }));
      sources.syncDashboard();
      const [first] = mounted();
      show(dashboard({ cards: [one, popup("three", { scope: "dashboard" })] }));
      sources.syncDashboard();
      expect(ids()).toEqual(["one", "three"]);
      expect(mounted()[0]).toBe(first);
    });

    it("clears them on a panel that is not a dashboard", () => {
      const sources = new PopupSources();
      show(dashboard({ cards: [popup("one", { scope: "dashboard" })] }));
      sources.syncDashboard();
      setPanel("ha-panel-config");
      expect(sources.syncDashboard()).toBe(false);
      expect(ids()).toEqual([]);
    });

    it("ignores the scope inside the library", () => {
      const sources = new PopupSources();
      show(
        dashboard({ cards: [popup("one", { scope: "dashboard" })] }),
        LIBRARY_URL_PATH,
      );
      sources.syncDashboard();
      expect(ids()).toEqual([]);
    });

    it("skips a broken popup and keeps the rest", () => {
      const warn = vi.spyOn(console, "warn").mockReturnValue(undefined);
      const sources = new PopupSources();
      show(
        dashboard({
          cards: [
            popup("broken", { scope: "dashboard" }),
            popup("one", { scope: "dashboard" }),
          ],
        }),
      );
      sources.syncDashboard();
      expect(ids()).toEqual(["one"]);
      expect(warn).toHaveBeenCalledOnce();
    });

    it("gives hass to its popups on every change, with one container", () => {
      const sources = new PopupSources();
      show(dashboard({ cards: [popup("one", { scope: "dashboard" })] }));
      sources.syncDashboard();
      show(dashboard({ cards: [popup("two", { scope: "dashboard" })] }));
      sources.syncDashboard();
      expect(root.provideHass).toHaveBeenCalledExactlyOnceWith(container());
      const next = { ...root.hass } as HomeAssistant;
      (container() as unknown as { hass: HomeAssistant }).hass = next;
      expect(mounted()[0]!.hass).toBe(next);
    });
  });

  describe("library", () => {
    const connect = (
      respond: () => Promise<LovelaceConfig>,
    ): {
      connection: Promise<{ conn: HassConnection }>;
      saved: (urlPath: string) => void;
      reconnected: () => void;
      send: ReturnType<typeof vi.fn>;
    } => {
      let saved!: (event: { data: { url_path: string } }) => void;
      let ready!: () => void;
      const send = vi.fn(respond);
      return {
        connection: Promise.resolve({
          conn: {
            sendMessagePromise: send,
            subscribeEvents: async (callback: typeof saved) => {
              saved = callback;
              return () => undefined;
            },
            addEventListener: (_type: string, callback: () => void) => {
              ready = callback;
            },
          } as unknown as HassConnection,
        }),
        saved: (url_path) => saved({ data: { url_path } }),
        reconnected: () => ready(),
        send,
      };
    };

    it("mounts every popup and follows its changes", async () => {
      let config = dashboard({ path: "lights", cards: [popup("one")] });
      const { connection, saved, send } = connect(async () => config);
      const sources = new PopupSources();
      sources.start(connection);
      expect(sources.libraryLoaded).toBe(false);
      await sources.libraryReady;
      expect(sources.libraryLoaded).toBe(true);
      expect(ids()).toEqual(["one"]);
      expect(mounted()[0]!.popupOrigin).toMatchObject({
        level: "library",
        urlPath: LIBRARY_URL_PATH,
        viewPath: "lights",
      });

      config = dashboard({ cards: [popup("two")] });
      saved("lovelace");
      await flush();
      expect(send).toHaveBeenCalledOnce();
      saved(LIBRARY_URL_PATH);
      await flush();
      expect(ids()).toEqual(["two"]);
    });

    it("is empty when it does not exist", async () => {
      const { connection } = connect(() =>
        Promise.reject({ code: "config_not_found" }),
      );
      const sources = new PopupSources();
      sources.start(connection);
      await sources.libraryReady;
      expect(ids()).toEqual([]);
      expect(container()).toBeNull();
    });

    it("keeps its popups while the server is away, and reloads", async () => {
      let fail = false;
      let config = dashboard({ cards: [popup("one")] });
      const { connection, reconnected } = connect(async () => {
        if (fail) throw { code: 3 };
        return config;
      });
      const sources = new PopupSources();
      sources.start(connection);
      await sources.libraryReady;
      fail = true;
      reconnected();
      await flush();
      expect(ids()).toEqual(["one"]);
      fail = false;
      config = dashboard({ cards: [popup("two")] });
      reconnected();
      await flush();
      expect(ids()).toEqual(["two"]);
    });

    it("does not wait without a connection", async () => {
      const sources = new PopupSources();
      sources.start(undefined);
      expect(sources.libraryLoaded).toBe(true);
    });

    it("applies on dashboards only", () => {
      const sources = new PopupSources();
      expect(sources.libraryActive).toBe(true);
      root.hass = { ...root.hass, panelUrl: "config" } as HomeAssistant;
      expect(sources.libraryActive).toBe(false);
    });
  });
});
