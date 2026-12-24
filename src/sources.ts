/**
 * Popups defined outside the view on screen.
 *
 * - `scope: dashboard`: cards on other views of the open dashboard.
 * - The library: every popup card of the `more-info-popups` dashboard, for
 *   all the dashboards.
 *
 * Each one is mounted as the same popup card, hidden under
 * `<home-assistant>`, so it registers and opens like a card of the view.
 */
import { CARD_TAG, CARD_TYPE, type PopupCardConfig } from "./config";
import {
  createDashboard,
  dashboardPanel,
  fetchDashboardConfig,
  homeAssistantRoot,
  onDashboard,
  onLovelace,
  openDashboard,
  saveDashboardConfig,
  savedDashboardConfig,
  subscribeDashboard,
  type HassConnection,
} from "./ha/dashboards";
import type {
  HomeAssistant,
  LovelaceCardConfig,
  LovelaceConfig,
  LovelaceSectionConfig,
  LovelaceViewConfig,
} from "./ha/types";
import type { VisibilityCondition } from "./ha/visibility";

/** URL of the dashboard whose popups work everywhere. Its title is free. */
export const LIBRARY_URL_PATH = "more-info-popups";

/** Where a popup works, from the closest to the view to the farthest. */
export type PopupLevel = "view" | "dashboard" | "library";

export interface PopupOrigin {
  level: "dashboard" | "library";
  urlPath: string;
  viewPath: string;
  /** Conditions of the card and of everything around it (all required). */
  visibility: VisibilityCondition[];
}

export interface FoundPopup {
  config: PopupCardConfig;
  viewPath: string;
  visibility: VisibilityCondition[];
}

export const isLibraryPath = (pathname: string): boolean =>
  pathname.split("/")[1] === LIBRARY_URL_PATH;

const conditionsOf = (value: unknown): VisibilityCondition[] =>
  Array.isArray(value) ? (value as VisibilityCondition[]) : [];

/** Every popup card of a dashboard, at any depth (stacks, conditional…). */
export const findPopups = (
  dashboard: LovelaceConfig | undefined,
): FoundPopup[] => {
  const found: FoundPopup[] = [];
  const walk = (
    value: unknown,
    viewPath: string,
    inherited: VisibilityCondition[],
  ) => {
    if (Array.isArray(value)) {
      value.forEach((item) => walk(item, viewPath, inherited));
      return;
    }
    if (!value || typeof value !== "object") return;
    const node = value as Record<string, unknown>;
    const visibility = [
      ...inherited,
      ...conditionsOf(node.visibility),
      ...(node.type === "conditional" ? conditionsOf(node.conditions) : []),
    ];
    if (node.type === `custom:${CARD_TYPE}`) {
      found.push({
        config: node as unknown as PopupCardConfig,
        viewPath,
        visibility,
      });
      return;
    }
    Object.values(node).forEach((child) => {
      if (child && typeof child === "object") {
        walk(child, viewPath, visibility);
      }
    });
  };
  if (Array.isArray(dashboard?.views)) {
    dashboard.views.forEach((view, index) =>
      walk(view, view?.path || String(index), []),
    );
  }
  return found;
};

/**
 * The library with one more popup, after the ones of its first view. Throws
 * when Home Assistant generates the dashboard (there is nowhere to add it).
 */
export const withPopup = (
  library: LovelaceConfig | undefined,
  popup: PopupCardConfig,
  title: string,
): LovelaceConfig => {
  if ((library as { strategy?: unknown } | undefined)?.strategy) {
    throw new Error("strategy");
  }
  const [first, ...others] = library?.views ?? [];
  if (!first) {
    return {
      ...library,
      views: [
        {
          title,
          type: "sections",
          sections: [{ type: "grid", cards: [popup] }],
        },
      ],
    };
  }
  if ((first as { strategy?: unknown }).strategy) throw new Error("strategy");
  let view: LovelaceViewConfig;
  if (first.type === "sections") {
    const sections: LovelaceSectionConfig[] = first.sections?.length
      ? [...first.sections]
      : [{ type: "grid", cards: [] }];
    const last = sections[sections.length - 1]!;
    sections[sections.length - 1] = {
      ...last,
      cards: [...(last.cards ?? []), popup],
    };
    view = { ...first, sections };
  } else {
    const cards = (first.cards as LovelaceCardConfig[] | undefined) ?? [];
    view = { ...first, cards: [...cards, popup] };
  }
  return { ...library, views: [view, ...others] };
};

/** Saves a popup in the library, which is created if there is none. */
export const addToLibrary = async (
  hass: HomeAssistant,
  popup: PopupCardConfig,
  title: string,
): Promise<void> => {
  if (!dashboardPanel(hass, LIBRARY_URL_PATH)) {
    await createDashboard(hass, LIBRARY_URL_PATH, title, "mdi:dock-window");
  }
  const library = await savedDashboardConfig(hass, LIBRARY_URL_PATH);
  await saveDashboardConfig(
    hass,
    LIBRARY_URL_PATH,
    withPopup(library, popup, title),
  );
};

/** A popup card mounted away from its view. */
export interface RemotePopup extends HTMLElement {
  hass?: HomeAssistant;
  popupOrigin?: PopupOrigin;
  /** Resolves once its visibility conditions are known. */
  popupReady?: Promise<unknown>;
  setConfig(config: PopupCardConfig): void;
}

/** Holds the mounted cards of one level and keeps the unchanged ones. */
class PopupGroup {
  private _cards = new Map<string, RemotePopup>();

  constructor(
    private readonly _container: HTMLElement,
    private readonly _level: PopupOrigin["level"],
  ) {}

  public get cards(): RemotePopup[] {
    return [...this._cards.values()];
  }

  public update(
    popups: FoundPopup[],
    urlPath: string,
    hass: HomeAssistant | undefined,
  ): void {
    const next = new Map<string, RemotePopup>();
    popups.forEach(({ config, viewPath, visibility }) => {
      const base = JSON.stringify([urlPath, viewPath, visibility, config]);
      let key = base;
      for (let copy = 1; next.has(key); copy += 1) key = `${base}#${copy}`;
      const card = this._cards.get(key) ?? this._create(config);
      if (!card) return;
      card.popupOrigin ??= {
        level: this._level,
        urlPath,
        viewPath,
        visibility,
      };
      if (!card.isConnected) {
        card.hass = hass;
        this._container.append(card);
      }
      next.set(key, card);
    });
    this._cards.forEach((card, key) => {
      if (!next.has(key)) card.remove();
    });
    this._cards = next;
  }

  private _create(config: PopupCardConfig): RemotePopup | undefined {
    const card = document.createElement(CARD_TAG) as unknown as RemotePopup;
    try {
      card.setConfig(config);
      return card;
    } catch (err) {
      // One broken popup must not take the others down.
      console.warn(
        `[more-info-popup-card] Popup "${config.popup_id}" ignored:`,
        err,
      );
      return undefined;
    }
  }
}

/** Longest wait for the first load of the library (ms). */
const LIBRARY_TIMEOUT = 3000;

/** Moments after a navigation to look for the dashboard that is loading. */
const WARM_UP_DELAYS = [0, 300, 800, 1500, 3000, 6000];

/** The view of a URL: by its path or position, the first one without any. */
const viewAt = (dashboard: LovelaceConfig, viewPath: string | undefined) =>
  dashboard.views?.find((view, index) =>
    viewPath
      ? view.path === viewPath || String(index) === viewPath
      : index === 0,
  );

export class PopupSources {
  private readonly _container: HTMLElement;

  private readonly _dashboard: PopupGroup;

  private readonly _library: PopupGroup;

  private _dashboardConfig?: LovelaceConfig;

  private _mounted = false;

  private _warmUps: ReturnType<typeof setTimeout>[] = [];

  /** The library loaded, or it does not exist. */
  public libraryLoaded = false;

  public readonly libraryReady: Promise<void>;

  private _resolveLibrary!: () => void;

  constructor(private readonly _win: Window = window) {
    this._container = this._win.document.createElement("div");
    this._container.hidden = true;
    this._container.style.display = "none";
    this._container.setAttribute("data-more-info-popups", "");
    // Home Assistant sets it on every change (`provideHass`).
    Object.defineProperty(this._container, "hass", {
      configurable: true,
      set: (hass: HomeAssistant | undefined) => {
        for (const card of [...this._dashboard.cards, ...this._library.cards]) {
          card.hass = hass;
        }
      },
    });
    this._dashboard = new PopupGroup(this._container, "dashboard");
    this._library = new PopupGroup(this._container, "library");
    this.libraryReady = new Promise((resolve) => {
      this._resolveLibrary = () => {
        this.libraryLoaded = true;
        resolve();
      };
    });
  }

  /** Whether the popups of the library apply to the panel on screen. */
  public get libraryActive(): boolean {
    return onDashboard(this._root);
  }

  /**
   * Whether the view on screen has a card for this popup, by its config: the
   * card itself may not be drawn yet. True while the dashboard loads.
   */
  public viewDefines(popupId: string): boolean {
    if (!onLovelace(this._root)) return false;
    const open = openDashboard(this._root);
    if (!open) return true;
    const [, urlPath, viewPath] = this._win.location.pathname.split("/");
    if (open.urlPath !== urlPath) return true;
    const view = viewAt(open.config, viewPath);
    return findPopups(view && { views: [view] }).some(
      ({ config }) => config.popup_id === popupId,
    );
  }

  public start(connection: Promise<{ conn: HassConnection }> | undefined) {
    setTimeout(this._resolveLibrary, LIBRARY_TIMEOUT);
    if (connection) {
      connection
        .then(({ conn }) => this._watchLibrary(conn))
        .catch(this._resolveLibrary);
    } else {
      this._resolveLibrary();
    }
    this._win.addEventListener("location-changed", this._warmUp);
    this._win.addEventListener("popstate", this._warmUp);
    this._warmUp();
  }

  /**
   * Mounts the `scope: dashboard` popups of the dashboard on screen. Home
   * Assistant already has its config in memory, and replaces the object when
   * it changes, so this is free when nothing did.
   */
  public syncDashboard = (): boolean => {
    const open = openDashboard(this._root);
    if (open?.config === this._dashboardConfig) return Boolean(open);
    this._dashboardConfig = open?.config;
    this._update(
      this._dashboard,
      open && open.urlPath !== LIBRARY_URL_PATH
        ? findPopups(open.config).filter(
            ({ config }) => config.scope === "dashboard",
          )
        : [],
      open?.urlPath ?? "",
    );
    return Boolean(open);
  };

  private get _root() {
    return homeAssistantRoot(this._win.document);
  }

  /** So the first popup opens at once, and links with a hash find theirs. */
  private _warmUp = () => {
    this._warmUps.forEach(clearTimeout);
    this._warmUps = WARM_UP_DELAYS.map((delay) =>
      setTimeout(this.syncDashboard, delay),
    );
  };

  private _update(group: PopupGroup, popups: FoundPopup[], urlPath: string) {
    if (popups.length) this._mount();
    group.update(popups, urlPath, this._root?.hass);
  }

  private _mount() {
    const root = this._root;
    if (this._mounted || !root) return;
    this._mounted = true;
    (root.shadowRoot ?? root).append(this._container);
    root.provideHass?.(this._container);
  }

  private async _watchLibrary(connection: HassConnection) {
    const load = async () => {
      let config: LovelaceConfig | undefined;
      try {
        config = await fetchDashboardConfig(connection, LIBRARY_URL_PATH);
      } catch (err) {
        // Most users have no library; keep the popups if the server is away.
        const { code } = (err ?? {}) as { code?: unknown };
        if (code !== "config_not_found") return;
      }
      this._update(this._library, findPopups(config), LIBRARY_URL_PATH);
      await Promise.all(this._library.cards.map((card) => card.popupReady));
    };
    connection.addEventListener("ready", load);
    try {
      await Promise.all([
        load(),
        subscribeDashboard(connection, LIBRARY_URL_PATH, load),
      ]);
    } finally {
      this._resolveLibrary();
    }
  }
}
