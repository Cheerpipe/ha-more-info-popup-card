/**
 * Global registry of the popups available on the current view and of their
 * triggers: `#popup_id` navigation, `fire-dom-event` and (optionally) the
 * native more-info of the popup's entity.
 *
 * A single instance is shared even if the bundle is loaded twice.
 */
import { DIALOG_TAG, type ResolvedPopupConfig } from "./config";
import { parsePopupHash, popHashEntry, stripHash } from "./history";
import type {
  HomeAssistant,
  MoreInfoEventDetail,
  MoreInfoView,
} from "./ha/types";
import { matchScore } from "./match";
import { OpenWhen } from "./open-when";
import type { PopupLevel, PopupSources } from "./sources";
import { getActivePopup } from "./state";

export interface OpenOptions {
  view?: MoreInfoView;
  /** A page of the popup, by its `id`, or `history` or `settings`. */
  page?: string;
  /** Entity the popup is opened for (template popups, `entity: this`). */
  entity?: string;
  /** Its conditions asked for it (`open-when.ts`). */
  isWanted?: () => boolean;
}

export interface PopupHost extends HTMLElement {
  readonly popupConfig: ResolvedPopupConfig | undefined;
  readonly hass?: HomeAssistant;
  /** Where the popup works; the view its card is on by default. */
  readonly popupLevel?: PopupLevel;
  /** Mounted by `PopupSources`: its card is on another view. */
  readonly popupRemote?: boolean;
  /** Drawn in the card editor or picker, not on the dashboard. */
  readonly popupIsPreview?: boolean;
  /** false while its visibility conditions are not met. */
  readonly popupEnabled?: boolean;
  /** Whether its `open_when` is met; undefined until it is known. */
  readonly popupMet?: boolean;
  /** Link to the view that defines it, in edit mode. */
  readonly popupEditPath?: string;
  openPopup(options?: OpenOptions): void;
  /** The popups of other views or of the library changed. */
  popupsChanged?(): void;
}

interface CustomActionDetail {
  more_info_popup?:
    | string
    | {
        open?: string;
        close?: string;
        toggle?: string;
        entity?: string;
        page?: string;
      };
}

/** The closest popup wins: the view, its dashboard, then the library. */
const LEVEL_RANK: Record<PopupLevel, number> = {
  view: 3,
  dashboard: 2,
  library: 1,
};

/** Longest wait for the library when nothing closer applies (ms). */
const LIBRARY_WAIT = 1500;

/**
 * Longest wait for the popup of a view, by a link with a hash or by the ones
 * that open by themselves (ms). Its config says that it is coming; only a
 * hidden section never draws it.
 */
const VIEW_WAIT = 5000;

const HASH_CHECK_INTERVAL = 100;

const REGISTRY_KEY = Symbol.for("more-info-popup-card.registry");

export class PopupRegistry {
  private readonly _hosts = new Set<PopupHost>();

  /** The popups that open by themselves. */
  public readonly openWhen = new OpenWhen((popupId) => this._closest(popupId));

  private _installed = false;

  private _consuming = false;

  private _checkScheduled = false;

  private _changeScheduled = false;

  /** The hash being looked for, since a link with it was followed. */
  private _hash?: { id: string; until: number };

  private _hashTimer?: ReturnType<typeof setTimeout>;

  /** How long to wait for the cards of the view on screen. */
  private _viewUntil = Date.now() + VIEW_WAIT;

  private _viewTimer?: ReturnType<typeof setTimeout>;

  private _sources?: PopupSources;

  /** Native events let through after waiting for the library. */
  private readonly _released = new WeakSet<Event>();

  constructor(private readonly _win: Window = window) {}

  /** Popups of the rest of the dashboard and of the library. */
  public useSources(sources: PopupSources): void {
    this._install();
    this._sources = sources;
  }

  public register(host: PopupHost): void {
    this._install();
    this._hosts.add(host);
    if (host.popupRemote) this.changed();
    // Deep link, or a navigation to another view that carries a hash: the
    // card registers after the view rendered, so check once it is in.
    this.checkLocation();
  }

  public unregister(host: PopupHost): void {
    this._hosts.delete(host);
    if (host.popupRemote) this.changed();
  }

  /** Tells the cards on the view that the popups from elsewhere changed. */
  public changed(): void {
    if (this._changeScheduled) return;
    this._changeScheduled = true;
    queueMicrotask(() => {
      this._changeScheduled = false;
      for (const host of this._hosts) {
        if (!host.popupRemote) host.popupsChanged?.();
      }
    });
  }

  /** The popups that can open now, in registration order. */
  private _available(): PopupHost[] {
    this._sources?.syncDashboard();
    const library = this._sources?.libraryActive ?? true;
    return [...this._hosts].filter(
      (host) =>
        host.isConnected &&
        host.popupConfig &&
        host.popupEnabled !== false &&
        (library || host.popupLevel !== "library"),
    );
  }

  /**
   * The best host: the closest level, then the highest score, then a card on
   * this view over its copy, then the most recently registered.
   */
  private _best(score: (host: PopupHost) => number): PopupHost | undefined {
    let found: { host: PopupHost; rank: number[] } | undefined;
    for (const host of this._available()) {
      const value = score(host);
      if (value <= 0) continue;
      const rank = [
        LEVEL_RANK[host.popupLevel ?? "view"],
        value,
        host.popupRemote ? 0 : 1,
      ];
      const current = found?.rank ?? [];
      const diff = rank.findIndex((part, i) => part !== current[i]);
      if (!found || diff === -1 || rank[diff]! > current[diff]!) {
        found = { host, rank };
      }
    }
    return found?.host;
  }

  /** The popup with an id; the closest one if it is repeated. */
  public get(popupId: string | undefined): PopupHost | undefined {
    if (!popupId) return undefined;
    return this._best((host) =>
      host.popupConfig!.popup_id === popupId ? 1 : 0,
    );
  }

  /**
   * The one that opens by itself. After loading the page or changing view, the
   * library is there before the view is drawn, which may have a closer one.
   */
  private _closest(popupId: string): PopupHost | undefined {
    const host = this.get(popupId);
    if (
      !host ||
      Date.now() >= this._viewUntil ||
      !this._viewPending(host, popupId)
    ) {
      return host;
    }
    clearTimeout(this._viewTimer);
    this._viewTimer = setTimeout(
      () => this.openWhen.resume(),
      HASH_CHECK_INTERVAL,
    );
    return undefined;
  }

  /**
   * The `replace_more_info` popup for an entity. In the closest level that
   * has one: its own `entity` first, then the most specific `match`.
   */
  public findByEntity(entityId: string): PopupHost | undefined {
    return this._best((host) =>
      matchScore(host.popupConfig!, entityId, host.hass ?? this._hass()),
    );
  }

  /** The cards with this id drawn on the view, not mounted from elsewhere. */
  public onView(popupId: string): PopupHost[] {
    return [...this._hosts].filter(
      (host) =>
        host.isConnected &&
        !host.popupRemote &&
        host.popupConfig?.popup_id === popupId,
    );
  }

  /** Popups with this id in each level (notices of the placeholders). */
  public withId(popupId: string, level: PopupLevel): PopupHost[] {
    return [...this._hosts].filter(
      (host) =>
        host.isConnected &&
        host.popupConfig?.popup_id === popupId &&
        (host.popupLevel ?? "view") === level,
    );
  }

  /** Whether a popup that can be opened from this view has that id. */
  public isTaken(popupId: string): boolean {
    return [...this._hosts].some(
      (host) =>
        host.isConnected &&
        !host.popupIsPreview &&
        host.popupConfig?.popup_id === popupId,
    );
  }

  /** Whether the library may still bring a popup for what was asked. */
  private get _libraryPending(): boolean {
    return Boolean(
      this._sources &&
      !this._sources.libraryLoaded &&
      this._sources.libraryActive,
    );
  }

  private _libraryLoaded(): Promise<unknown> {
    return Promise.race([
      this._sources?.libraryReady,
      new Promise((resolve) => setTimeout(resolve, LIBRARY_WAIT)),
    ]);
  }

  /** The app's `hass`, for hosts that have not received theirs yet. */
  private _hass(): HomeAssistant | undefined {
    const root = this._win.document?.querySelector("home-assistant") as
      (Element & { hass?: HomeAssistant }) | null;
    return root?.hass;
  }

  public open(popupId: string, options?: OpenOptions): boolean {
    // Already on screen: only its page changes.
    if (
      options?.page &&
      getActivePopup()?.showPage?.(popupId, options.page, options.entity)
    ) {
      return true;
    }
    const host = this.get(popupId);
    if (!host && this._libraryPending) {
      this._libraryLoaded().then(() => this.get(popupId)?.openPopup(options));
      return false;
    }
    host?.openPopup(options);
    return Boolean(host);
  }

  public close(popupId?: string): void {
    const active = getActivePopup();
    if (active && (!popupId || active.popupId === popupId)) active.close();
  }

  public toggle(popupId: string, entity?: string, page?: string): void {
    if (getActivePopup()?.popupId === popupId) this.close(popupId);
    else this.open(popupId, { entity, ...(page ? { page } : {}) });
  }

  private _install() {
    if (this._installed) return;
    this._installed = true;
    this._win.addEventListener("location-changed", this._onLocationChanged);
    this._win.addEventListener("popstate", this._onPopState);
    this._win.addEventListener("ll-custom", this._onCustomAction);
    this._win.addEventListener("hass-more-info", this._onMoreInfo, {
      capture: true,
    });
  }

  /** Opens the popup of the URL's hash, if there is one now. */
  public checkLocation(): void {
    if (this._checkScheduled) return;
    this._checkScheduled = true;
    queueMicrotask(() => {
      this._checkScheduled = false;
      const target = this._hashTarget();
      if (target && !this._consuming) {
        stripHash(this._win);
        target.open();
      }
    });
  }

  /**
   * The popup of the URL's hash. The dashboard may still be loading: until its
   * card is drawn, the popup of the view would lose to one with the same id
   * from the library, so this waits for it.
   */
  private _hashTarget(): { open: () => void } | undefined {
    const link = parsePopupHash(this._win.location.hash);
    if (!link) {
      this._hash = undefined;
      return undefined;
    }
    const { id, page } = link;
    if (this._hash?.id !== id) {
      this._hash = { id, until: Date.now() + VIEW_WAIT };
    }
    const host = this.get(id);
    const waiting = Date.now() < this._hash.until;
    if (host && !(waiting && this._viewPending(host, id))) {
      this._hash = undefined;
      return {
        open: () => (page ? host.openPopup({ page }) : host.openPopup()),
      };
    }
    if (waiting) {
      clearTimeout(this._hashTimer);
      this._hashTimer = setTimeout(
        () => this.checkLocation(),
        HASH_CHECK_INTERVAL,
      );
    }
    return undefined;
  }

  /** Whether the view on screen has its own card for this popup to come. */
  private _viewPending(host: PopupHost, id: string): boolean {
    if (!host.popupRemote || !this._sources) return false;
    const drawn = [...this._hosts].some(
      (other) =>
        !other.popupRemote &&
        other.isConnected &&
        other.popupConfig?.popup_id === id,
    );
    return !drawn && this._sources.viewDefines(id);
  }

  private _onLocationChanged = (ev: Event) => {
    this._viewUntil = Date.now() + VIEW_WAIT;
    if (this._consuming) return;
    const target = this._hashTarget();
    if (!target) return;
    const replace = Boolean(
      (ev as CustomEvent<{ replace?: boolean }>).detail?.replace,
    );
    // HA's navigate() stamps `from` with the previous path on push.
    const samePagePush =
      !replace && this._win.history.state?.from === this._win.location.pathname;
    this._consuming = true;
    const ready = samePagePush
      ? popHashEntry(this._win)
      : Promise.resolve(stripHash(this._win));
    ready.then(() => {
      this._consuming = false;
      target.open();
    });
  };

  private _onPopState = () => {
    this._viewUntil = Date.now() + VIEW_WAIT;
    if (this._consuming) return;
    // Forward navigation into a `#popup_id` entry.
    const target = this._hashTarget();
    if (target) {
      stripHash(this._win);
      target.open();
    }
  };

  private _onCustomAction = (ev: Event) => {
    const detail = (ev as CustomEvent<CustomActionDetail>).detail;
    const action = detail?.more_info_popup;
    if (!action) return;
    if (typeof action === "string") {
      this.open(action);
    } else if (action.open) {
      this.open(action.open, {
        entity: action.entity,
        ...(action.page ? { page: action.page } : {}),
      });
    } else if (action.toggle) {
      this.toggle(action.toggle, action.entity, action.page);
    } else if (action.close !== undefined) {
      this.close(action.close || undefined);
    }
  };

  private _onMoreInfo = (ev: Event) => {
    const detail = (ev as CustomEvent<MoreInfoEventDetail>).detail;
    if (!detail?.entityId || this._released.has(ev)) return;
    // Events coming from inside a popup are handled by the popup itself.
    const fromPopup = ev
      .composedPath()
      .some((node) => (node as Element).localName === DIALOG_TAG);
    if (fromPopup) return;
    const host = this.findByEntity(detail.entityId);
    if (host) {
      ev.stopImmediatePropagation();
      this._openFor(host, detail);
    } else if (this._libraryPending) {
      // Right after loading the page: the library may have a popup for it.
      ev.stopImmediatePropagation();
      this._openOrRelease(ev, detail);
    }
  };

  private _openFor(host: PopupHost, detail: MoreInfoEventDetail) {
    const view = detail.view ?? detail.tab;
    host.openPopup({
      view: view && view !== "info" ? view : undefined,
      entity: detail.entityId!,
    });
  }

  private async _openOrRelease(ev: Event, detail: MoreInfoEventDetail) {
    const target = ev.composedPath()[0] ?? this._win;
    await this._libraryLoaded();
    const host = this.findByEntity(detail.entityId!);
    if (host) {
      this._openFor(host, detail);
      return;
    }
    const native = new CustomEvent(ev.type, {
      bubbles: ev.bubbles,
      cancelable: ev.cancelable,
      composed: ev.composed,
      detail,
    });
    this._released.add(native);
    // The card may be gone by now: Home Assistant listens on its root.
    const node = target as Partial<Node>;
    (node.isConnected === false
      ? (this._win.document?.querySelector("home-assistant") ?? this._win)
      : target
    ).dispatchEvent(native);
  }
}

export const getRegistry = (): PopupRegistry => {
  const store = window as unknown as Record<symbol, PopupRegistry | undefined>;
  store[REGISTRY_KEY] ??= new PopupRegistry(window);
  return store[REGISTRY_KEY];
};
