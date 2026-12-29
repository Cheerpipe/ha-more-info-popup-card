// Contains code derived from the Home Assistant frontend, licensed under the
// Apache License 2.0. This file has been modified. See NOTICE and
// LICENSE-APACHE in https://github.com/Cheerpipe/ha-more-info-popup-card

/**
 * `<more-info-popup-dialog>`: the singleton dialog opened through HA's
 * dialog manager (`show-dialog`). It reuses the native building blocks of the
 * more-info dialog (`ha-adaptive-dialog`, header slots, `ha-dropdown`, the
 * `ha-more-info-*` views) and renders the popup body as a native
 * `hui-section`, exactly like `more-info-content` does for group members.
 */
import {
  mdiClose,
  mdiCodeBraces,
  mdiDevices,
  mdiDotsVertical,
  mdiInformationOutline,
  mdiLinkVariant,
  mdiPencilOutline,
  mdiPlusBoxMultipleOutline,
  mdiTransitConnectionVariant,
  mdiTuneVariant,
  mdiViewDashboardEditOutline,
} from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { keyed } from "lit/directives/keyed.js";
import { styleMap } from "lit/directives/style-map.js";
import {
  activeLayout,
  DIALOG_TAG,
  dialogWidth,
  sizeStyles,
  type NativePage,
  type ResolvedPopupConfig,
} from "./config";
import { panelCardBox } from "./grid-align";
import { editPopup } from "./edit-popup";
import { haNavigate } from "./ha/actions";
import { DirtyStateProvider } from "./ha/dirty-state";
import { remeasureLists } from "./ha/lists";
import {
  computeDomain,
  computeEditPath,
  deviceInfoLabel,
  getDeviceId,
  getDeviceType,
  isAdmin,
  shouldShowAddTo,
  shouldShowEdit,
} from "./ha/entity";
import { fireEvent } from "./ha/fire-event";
import { isDefined, VIEW_ELEMENTS } from "./ha/internals";
import {
  bottomSheetStyles,
  contentStyles,
  dialogStyles,
  fadeStyles,
  headerStyles,
  scrollbarStyles,
} from "./ha/styles";
import type {
  ChildView,
  ExtEntityRegistryEntry,
  HomeAssistant,
  MoreInfoEventDetail,
  MoreInfoView,
} from "./ha/types";
import { localize } from "./localize/localize";
import { bindEntity } from "./match";
import {
  findPage,
  headerSlots,
  isOwnPage,
  nativePageIndex,
  ownPages,
  pageName,
  showsMenu,
  splitButtons,
} from "./pages";
import { isSamePopup, type PopupRequest } from "./open-when";
import {
  CONDITIONS_TIMEOUT,
  pageOfFrame,
  PagesVisibility,
} from "./page-visibility";
import { OPEN_PRELOAD_TIMEOUT, preloadPopupWithin, within } from "./preload";
import {
  computeHeaderInfo,
  frameBody,
  headerButtons,
  pageIdOf,
  pageOfButton,
  renderHeaderButton,
  renderTitle,
  type Frame,
  type HeaderButton,
  type HeaderInfo,
  type PopupBody,
  type PopupZones,
} from "./popup-header";
import { getRegistry } from "./registry";
import { setActivePopup } from "./state";
import { POPUP_FILL_EVENT } from "./controls/state-card";
import { renderBody, zoneStyles, ZoneSections } from "./zones";
import { PopupStyles } from "./ha/uix";
import {
  prepareTopSheet,
  shieldSheetTouches,
  startTopSheetSwipe,
} from "./top-sheet";

export interface PopupDialogParams extends PopupRequest {
  view?: MoreInfoView;
  /** Opens on this page of `pages` instead of on the main one. */
  page?: number;
  /** Link to the dashboard view that defines the popup, in edit mode. */
  editPath?: string;
  /** The page asked for is not there now: the main one is shown. */
  onPageHidden?: () => void;
}

/** A state card (`popupFills`, `popupFill`). */
type FillCard = HTMLElement & {
  readonly popupFills: boolean;
  popupFill: number;
};

const SCROLL_FADE_THRESHOLD = 24;
const SCROLL_FADE_SAFE_AREA = 4;
const AUTO_CLOSE_EVENTS = ["pointerdown", "keydown", "wheel", "touchstart"];

/**
 * From the native dialog on screen: not from one inside, nor from the one that
 * another mode has replaced, which finishes its closing out of the page.
 */
const isOwn = (ev: Event) =>
  ev.target === ev.currentTarget && (ev.target as Node).isConnected;

/** Native `withViewTransition` (`common/util/view-transition.ts`). */
const withViewTransition = (update: () => void) => {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => unknown;
  };
  if (
    doc.startViewTransition &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    doc.startViewTransition(update);
  } else {
    update();
  }
};

export class MoreInfoPopupDialog extends LitElement {
  @property({ attribute: false }) accessor hass!: HomeAssistant;

  @property({ type: Boolean, reflect: true, attribute: "fixed-top" })
  accessor fixedTop = true;

  /** The page on screen, for the styles of UIX. */
  @property({ reflect: true, attribute: "data-page" })
  accessor pageId: string | undefined;

  @state() accessor _params: PopupDialogParams | undefined;

  @state() accessor _open = false;

  @state() accessor _stack: Frame[] = [];

  @state() accessor _entries: Record<string, ExtEntityRegistryEntry | null> =
    {};

  @state() accessor _fill = false;

  @state() accessor _escapeEnabled = true;

  @state() accessor _detailsYaml = false;

  @state() accessor _contentScrolled = false;

  @state() accessor _contentScrollable = false;

  /** Popup bodies (one section per zone) cached by `keep_alive`. */
  private readonly _keepAlive = new Map<string, PopupZones>();

  /** Body of the last popup, kept up to date while closed (`keep_alive`). */
  private _idle?: ZoneSections;

  /** Unsaved changes of the settings view. */
  private readonly _dirty = new DirtyStateProvider(this, () =>
    this.requestUpdate(),
  );

  private readonly _childViews = new WeakMap<ChildView, HTMLElement>();

  private readonly _childHeaders = new WeakMap<ChildView, HTMLElement>();

  private _autoCloseTimer?: ReturnType<typeof setTimeout>;

  private _resizeObserver?: ResizeObserver;

  /** State cards in the popup body, in attach order (`POPUP_FILL_EVENT`). */
  private readonly _fillCards = new Set<FillCard>();

  constructor() {
    super();
    // A link may open the popup before UIX has loaded.
    customElements.whenDefined("uix-node").then(() => this.requestUpdate());
  }

  /** The popup that was opened: it defines the dialog itself. */
  private get _config(): ResolvedPopupConfig | undefined {
    return this._params?.config;
  }

  /** The popup on screen: the opened one, or one opened from inside it. */
  private get _popup(): PopupBody | undefined {
    for (let i = this._stack.length - 1; i >= 0; i -= 1) {
      const popup = this._stack[i]!.popup;
      if (popup) return popup;
    }
    return undefined;
  }

  private get _frame(): Frame | undefined {
    return this._stack[this._stack.length - 1];
  }

  // ---------------------------------------------------------------------------
  // Dialog manager contract (`src/dialogs/make-dialog-manager.ts`)
  // ---------------------------------------------------------------------------

  public showDialog(params: PopupDialogParams): void {
    const { config } = params;
    this._opening = params;
    const known = this._pagesKnown(config);
    if (!known) {
      this._show(params);
      return;
    }
    // Then nothing in it appears late, or is there only for a moment.
    known.then(() => {
      if (this._opening === params) this._show(params);
      this._known(config);
    });
  }

  /** The popup that waits for the conditions of its pages. */
  private _opening?: PopupDialogParams;

  private _show(params: PopupDialogParams) {
    this._opening = undefined;
    if (!getRegistry().openWhen.isDue(params)) {
      this._drop(params);
      return;
    }
    if (this._params && (!this._open || this._hiding)) {
      // Still closing: its `closed` event would empty the new popup.
      this._next = params;
      return;
    }
    const { config, view, page, editPath } = params;
    const replaced = this._params;
    if (replaced && !isSamePopup(replaced.config, config)) {
      if (this._seen) this._runOnClose(replaced.config);
      else getRegistry().openWhen.unseen(replaced);
    }
    // Another native element has to open.
    if (replaced?.config.mode !== config.mode) this._seen = false;
    this._idle = undefined;
    this._params = params;
    this._stack = [
      {
        entityId: config.entity,
        view: "root",
        children: [],
        popup: this._createBody(config, editPath),
      },
    ];
    // `_leaveHiddenPages` goes back to the main one before anything is drawn.
    const asked = page ?? (view ? nativePageIndex(config, view) : -1);
    if (this._isPageHidden(config, asked)) params.onPageHidden?.();
    const pageFrame = page === undefined ? undefined : this._pageFrame(page);
    if (pageFrame) {
      this._stack = [...this._stack, pageFrame];
    } else if (view && config.entity && this._canShowView(view)) {
      this._stack = [
        ...this._stack,
        { entityId: config.entity, view, children: [] },
      ];
    }
    this._fill = false;
    this._detailsYaml = false;
    this._escapeEnabled = true;
    this._open = true;
    if (config.entity) this._loadEntry(config.entity);
    setActivePopup({
      popupId: config.popup_id,
      config,
      close: () => this.closeDialog(),
      showPage: this._showPage,
      isClosing: () => !this._open || this._hiding,
      isUnsaved: () => this._dirty.isDirty,
      update: () => this.requestUpdate(),
    });
    getRegistry().openWhen.shown(params);
    this._armAutoClose();
  }

  /** A popup opened during the closing animation; shown when it ends. */
  private _next?: PopupDialogParams;

  /** The native dialog has begun to close, also with Esc or a swipe. */
  private _hiding = false;

  private _dialogHide(ev: Event) {
    // A click outside while it closes tells it again.
    if (!isOwn(ev) || this._hiding) return;
    const unmet = this._unmet;
    this._unmet = false;
    if (ev.defaultPrevented) {
      // It stays: a sheet does not close while the volume of a media player in
      // it is being moved. It tells when it no longer is.
      this._open = true;
      return;
    }
    this._hiding = true;
    // Not once it has closed: with the page in the background that is when
    // someone looks at it again, perhaps because it has opened again.
    if (this._config && !unmet) this._runOnClose(this._config);
  }

  public closeDialog(): boolean {
    const opening = this._opening;
    this._opening = undefined;
    this._open = false;
    if (opening) this._drop(opening);
    return true;
  }

  /** A popup that will not be shown. */
  private _drop(params: PopupDialogParams) {
    getRegistry().openWhen.dropped(params);
    // There is no closing animation to wait for.
    if (!this._params) this._leave();
  }

  /** Nothing is left on screen. */
  private _leave() {
    getRegistry().openWhen.closed();
    fireEvent(this, "dialog-closed", { dialog: this.localName });
  }

  private _dialogClosed(ev: Event) {
    if (!isOwn(ev)) return;
    this._hiding = false;
    const last = this._stack[0]?.popup;
    this._idle = last?.config.keep_alive ? last.zones.main : undefined;
    this._params = undefined;
    this._stack = [];
    this._entries = {};
    this._fill = false;
    this._detailsYaml = false;
    this._contentScrolled = false;
    this._contentScrollable = false;
    this._clearAutoClose();
    window.removeEventListener("dialog-closed", this._enableEscape);
    window.removeEventListener("show-dialog", this._disableEscape);
    setActivePopup(undefined);
    // The last one that was asked for.
    this._next = this._opening ?? this._next;
    this._opening = undefined;
    this._leave();
    if (this._next) {
      const dialogParams = this._next;
      this._next = undefined;
      // Through the dialog manager again, which has just closed its entry.
      fireEvent(this, "show-dialog", {
        dialogTag: DIALOG_TAG,
        dialogImport: () => Promise.resolve(),
        dialogParams,
        addHistory: true,
      });
    }
  }

  private _dialogOpened(ev: Event) {
    if (!isOwn(ev)) return;
    this._hiding = false;
    window.addEventListener("dialog-closed", this._enableEscape);
    window.addEventListener("show-dialog", this._disableEscape);
  }

  // Same as the native dialog: while a dialog is stacked on top, Esc and the
  // scrim must only close that one.
  private _enableEscape = () => {
    this._escapeEnabled = true;
  };

  private _disableEscape = () => {
    this._escapeEnabled = false;
  };

  // ---------------------------------------------------------------------------
  // Conditions that open it (`open-when.ts`)
  // ---------------------------------------------------------------------------

  /**
   * The native dialog has finished opening. Before that nobody has seen what
   * it has, and if it has not even begun, it does not tell that it closes.
   */
  private _seen = false;

  /** Its conditions are what has closed it. */
  private _unmet = false;

  /** Closes the popup that its conditions opened once they are not met. */
  private _closeUnmet() {
    if (this._params?.isWanted?.() !== false) return;
    if (!this._seen || this._hiding) return;
    // Changes that are not saved are not lost by accident.
    if (this._dirty.isDirty) return;
    this._unmet = true;
    this._open = false;
  }

  private _runOnClose({ on_close: action }: ResolvedPopupConfig) {
    if (!action?.perform_action) return;
    const [domain, service] = action.perform_action.split(".");
    this.hass
      .callService(domain!, service!, action.data, action.target)
      // Home Assistant has already told about it.
      .catch(() => undefined);
  }

  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener("close-dialog", this._closeFromEvent);
    this.addEventListener("close-child-view", this._goBackFromEvent);
    this.addEventListener(POPUP_FILL_EVENT, this._registerFillCard);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener("close-dialog", this._closeFromEvent);
    this.removeEventListener("close-child-view", this._goBackFromEvent);
    this.removeEventListener(POPUP_FILL_EVENT, this._registerFillCard);
    this._resizeObserver?.disconnect();
    this._widthObserver?.disconnect();
    this._widthObserver = undefined;
    this._clearAutoClose();
  }

  private _closeFromEvent = (ev: Event) => {
    ev.stopPropagation();
    this.closeDialog();
  };

  private _goBackFromEvent = () => this._goBack();

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("hass")) {
      for (const { popup, page } of this._stack) {
        if (popup) popup.zones.main.hass = this.hass;
        if (page) page.zones.hass = this.hass;
      }
      if (this._idle) this._idle.hass = this.hass;
      for (const pages of this._pages.values()) pages.hass = this.hass;
    }
    this._leaveHiddenPages();
    // Not again right after the native dialog has refused to close.
    if (!changed.has("_open")) this._closeUnmet();
    if ((changed as Map<PropertyKey, unknown>).has("_stack")) {
      this._syncPages();
      this.pageId = pageIdOf(this._frame);
      const shown = this._settingsShown();
      if (shown !== this._settings) {
        this._settings = shown;
        this._dirty.reset();
      }
    }
  }

  private _settings?: string;

  /** The settings on screen; another value each time they are drawn anew. */
  private _settingsShown(): string | undefined {
    const frame = this._frame;
    return frame?.view === "settings"
      ? `${this._stack.length}:${frame.entityId}`
      : undefined;
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    // With zones, only the main zone scrolls.
    const content =
      this.renderRoot.querySelector<HTMLElement>(".body.zones .zone-main") ??
      this.renderRoot.querySelector<HTMLElement>(".content");
    if (content && content !== this._observedContent) {
      this._observedContent = content;
      this._resizeObserver ??= new ResizeObserver(() => {
        this._updateFill();
        this._updateScrollState();
      });
      this._resizeObserver.disconnect();
      this._resizeObserver.observe(content);
      if (content.firstElementChild) {
        this._resizeObserver.observe(content.firstElementChild);
      }
      this._observePanel(content);
      this._updateFill();
      this._updateScrollState();
    }
    this._observeWidth();
    this._applyStyles();
    // The cards update by themselves: nothing else is new with each state.
    if (changed.size !== 1 || !changed.has("hass")) this._styles.refresh();
    this._prepareTopSheet();
  }

  private _observedContent?: HTMLElement;

  /** The card of a panel grows over the body, which stays like the popup. */
  private async _observePanel(content: HTMLElement) {
    const section = content.querySelector<HTMLElement>(
      ":scope > .body.panel > hui-section",
    );
    const card = section && (await panelCardBox(section));
    if (card && content === this._observedContent) {
      this._resizeObserver?.observe(card);
    }
  }

  // ---------------------------------------------------------------------------
  // Buttons of the pages
  // ---------------------------------------------------------------------------

  /** Header buttons that fit; the other ones go to the ⋮ menu. */
  @state() accessor _slots = Infinity;

  private _widthObserver?: ResizeObserver;

  private _measured?: Element;

  /** Only for popups with pages: the native buttons are never moved. */
  private _observeWidth() {
    const wrapper =
      this._popup && ownPages(this._popup.config).length
        ? (this.renderRoot.querySelector(".content-wrapper") ?? undefined)
        : undefined;
    if (wrapper === this._measured && this._widthObserver) return;
    this._widthObserver?.disconnect();
    this._widthObserver = undefined;
    this._measured = wrapper;
    if (!wrapper) return;
    this._widthObserver = new ResizeObserver(([entry]) => {
      // Hidden or still opening: nothing to go by.
      if (entry?.contentRect.width) {
        this._slots = headerSlots(entry.contentRect.width);
      }
    });
    this._widthObserver.observe(wrapper);
  }

  // ---------------------------------------------------------------------------
  // Pages with conditions (`page-visibility.ts`)
  // ---------------------------------------------------------------------------

  /** The ones of the popups in the stack and of the ones about to open. */
  private readonly _pages = new Map<ResolvedPopupConfig, PagesVisibility>();

  private readonly _coming = new Set<ResolvedPopupConfig>();

  /**
   * Before a popup is shown: resolves once it is known which pages it has.
   * Undefined if none has conditions. `_known` goes after it.
   */
  private _pagesKnown(config: ResolvedPopupConfig): Promise<void> | undefined {
    const pages = PagesVisibility.of(config, this.hass, this, () =>
      this.requestUpdate(),
    );
    if (!pages) return undefined;
    this._pages.get(config)?.stop();
    this._pages.set(config, pages);
    this._coming.add(config);
    return within(pages.ready, CONDITIONS_TIMEOUT);
  }

  private _known(config: ResolvedPopupConfig) {
    this._coming.delete(config);
    this._syncPages();
  }

  /** Stops watching the pages of the popups that are gone. */
  private _syncPages() {
    for (const [config, pages] of this._pages) {
      if (
        this._coming.has(config) ||
        this._stack.some(({ popup }) => popup?.config === config)
      ) {
        continue;
      }
      pages.stop();
      this._pages.delete(config);
    }
  }

  private _isPageHidden(config: ResolvedPopupConfig, index: number): boolean {
    return this._pages.get(config)?.isHidden(index) ?? false;
  }

  /**
   * The only gate of the pages with conditions, before each render: one that
   * is not there is never drawn, whatever opened it, and it goes away at once
   * when they are no longer met, as a card does. What was opened over it
   * stays, and ← skips the page.
   */
  private _leaveHiddenPages() {
    for (;;) {
      const frame = this._frame;
      const config = this._popup?.config;
      const index = pageOfFrame(this._stack);
      if (!frame || !config || index === undefined) return;
      if (frame.children.length || !this._isPageHidden(config, index)) return;
      // Changes that are not saved are not lost by accident.
      if (frame.view === "settings" && this._dirty.isDirty) return;
      this._stack = this._stack.slice(0, -1);
    }
  }

  // ---------------------------------------------------------------------------
  // Top sheet (`top-sheet.ts`)
  // ---------------------------------------------------------------------------

  /** The drawer is placed at the top before the sheet first opens. */
  @state() accessor _topSheetReady = false;

  private _topSheet?: Element;

  private async _prepareTopSheet() {
    if (this._config?.mode !== "top_sheet") return;
    const sheet = this.renderRoot.querySelector("ha-bottom-sheet");
    if (!sheet || sheet === this._topSheet) return;
    this._topSheet = sheet;
    this._topSheetReady = false;
    // Its own drag gesture (swipe down to close) must not start on our nodes.
    sheet.querySelectorAll(":scope > *").forEach((node) => {
      node.addEventListener("touchstart", shieldSheetTouches as EventListener);
    });
    this._topSheetReady = await prepareTopSheet(
      sheet as unknown as Parameters<typeof prepareTopSheet>[0],
    );
  }

  private _topSwipe = (ev: TouchEvent) => {
    const sheet = this.renderRoot.querySelector("ha-bottom-sheet");
    if (!sheet) return;
    startTopSheetSwipe(
      ev,
      sheet as unknown as Parameters<typeof startTopSheetSwipe>[1],
      () => this.closeDialog(),
    );
  };

  // ---------------------------------------------------------------------------
  // UIX (`ha/uix.ts`)
  // ---------------------------------------------------------------------------

  private readonly _styles = new PopupStyles();

  private _applyStyles() {
    const params = this._params;
    const nested = this._popup?.config;
    this._styles.update(
      params && {
        dialog: this.renderRoot.querySelector(
          "ha-adaptive-dialog, ha-dialog, ha-bottom-sheet",
        ),
        wrapper: this.renderRoot.querySelector(".content-wrapper"),
        content: this.renderRoot.querySelector(".content"),
        params,
        nested: nested === params.config ? undefined : nested,
        page: this._frame?.page,
      },
    );
  }

  // ---------------------------------------------------------------------------
  // Body
  // ---------------------------------------------------------------------------

  private _createBody(
    config: ResolvedPopupConfig,
    editPath?: string,
  ): PopupBody {
    // A template popup keeps one body per entity it was opened for.
    const cacheKey = `${config.popup_id}:${config.entity ?? ""}`;
    let zones = config.keep_alive ? this._keepAlive.get(cacheKey) : undefined;
    // The one in use can't be shown twice (a popup inside itself).
    if (zones && this._stack.some(({ popup }) => popup?.zones === zones)) {
      zones = undefined;
    }
    if (!zones) {
      zones = { main: new ZoneSections(), pages: new Map() };
      if (config.keep_alive) this._keepAlive.set(cacheKey, zones);
    }
    return {
      config,
      editPath,
      zones,
      sections: zones.main.update(config, this.hass),
    };
  }

  /** A page of the popup on screen; undefined if it has no such page. */
  private _pageFrame(index: number): Frame | undefined {
    const popup = this._popup;
    const page = popup?.config.pages?.[index];
    if (!popup || !isOwnPage(page)) return undefined;
    // Kept while the popup is open, so the page comes back as it was left.
    let zones = popup.zones.pages.get(index);
    if (!zones) {
      zones = new ZoneSections();
      popup.zones.pages.set(index, zones);
    }
    return {
      entityId: popup.config.entity,
      view: "page",
      children: [],
      page: {
        index,
        name: pageName(this.hass, popup.config, index),
        config: page,
        zones,
        sections: zones.update(page, this.hass),
      },
    };
  }

  private async _loadEntry(entityId: string) {
    if (entityId in this._entries) return;
    let entry: ExtEntityRegistryEntry | null;
    try {
      entry = await this.hass.callWS<ExtEntityRegistryEntry>({
        type: "config/entity_registry/get",
        entity_id: entityId,
      });
    } catch {
      entry = null;
    }
    this._entries = { ...this._entries, [entityId]: entry };
  }

  // ---------------------------------------------------------------------------
  // Navigation between views (same semantics as the native dialog)
  // ---------------------------------------------------------------------------

  private _canShowView(view: MoreInfoView): boolean {
    return isDefined(VIEW_ELEMENTS[view]);
  }

  private _pushFrame(frame: Frame) {
    if (
      frame.view !== "root" &&
      frame.view !== "page" &&
      !this._canShowView(frame.view)
    ) {
      // Fallback for a future frontend without the view element: hand over
      // to the native more-info, stacked on top.
      fireEvent(this, "hass-more-info", {
        entityId: frame.entityId ?? null,
        view: frame.view,
      });
      return;
    }
    if (frame.entityId) this._loadEntry(frame.entityId);
    this._detailsYaml = false;
    this._stack = [...this._stack, frame];
  }

  private _setView(view: MoreInfoView) {
    const frame = this._frame;
    if (!frame) return;
    this._pushFrame({ entityId: frame.entityId, view, children: [] });
  }

  /** `below`: the frames it opens on; what is on screen stays meanwhile. */
  private _openPage(index: number, below = this._stack) {
    const page = this._popup?.config.pages?.[index];
    if (!isOwnPage(page)) return;
    const from = this._stack;
    // Usually loaded by now: its cards are drawn complete, not one by one.
    preloadPopupWithin(page, this.hass, OPEN_PRELOAD_TIMEOUT).then(() => {
      if (!this._open || this._stack !== from) return;
      this._stack = below;
      const frame = this._pageFrame(index);
      if (frame) this._pushFrame(frame);
    });
  }

  private _openButton = (value: string) => {
    const index = pageOfButton(value);
    if (index !== undefined) this._openPage(index);
    else this._setView(value as NativePage);
  };

  /** A page asked for with an action, from inside the popup or not. */
  private _showPage = (popupId: string, id: string, entity?: string) => {
    const { config } = this._popup ?? {};
    if (
      !this._open ||
      config?.popup_id !== popupId ||
      (entity && entity !== config.entity)
    ) {
      return false;
    }
    const page = findPage(config, id);
    const frame = this._frame!;
    const isShown =
      frame.view === "page" ? frame.page?.index === page : frame.view === page;
    if (page !== undefined && isShown) return true;
    // From the main page, as with its button: ← goes back to it.
    const main = this._stack.slice(
      0,
      this._stack.findLastIndex(({ popup }) => popup) + 1,
    );
    if (typeof page === "number") {
      this._openPage(page, main);
      return true;
    }
    this._detailsYaml = false;
    this._stack = main;
    if (page && config.entity) this._setView(page);
    return true;
  };

  private _goBack = () => {
    const frame = this._frame;
    if (!frame) return;
    if (frame.children.length) {
      this._replaceTop({ ...frame, children: frame.children.slice(0, -1) });
      this._detailsYaml = false;
      return;
    }
    if (this._stack.length > 1) {
      this._detailsYaml = false;
      this._stack = this._stack.slice(0, -1);
    }
  };

  private _replaceTop(frame: Frame) {
    this._stack = [...this._stack.slice(0, -1), frame];
  }

  private _showChildView(ev: CustomEvent<ChildView>) {
    ev.stopPropagation();
    const frame = this._frame;
    if (!frame) return;
    const child = ev.detail;
    child.viewImport?.();
    child.viewHeaderImport?.();
    this._replaceTop({ ...frame, children: [...frame.children, child] });
  }

  private _handleMoreInfo(ev: CustomEvent<MoreInfoEventDetail>) {
    if (this._popup?.config.nested_more_info === "dialog") return;
    ev.stopPropagation();
    const { entityId } = ev.detail;
    if (!entityId) return;
    const view = ev.detail.view ?? ev.detail.tab ?? "info";
    const frame = this._frame;
    // Another view of the entity on screen. The popup itself is not its
    // "info" view, so from there it still opens.
    if (
      frame?.entityId === entityId &&
      (frame.view !== "root" || view !== "info")
    ) {
      if (frame.view !== view) this._setView(view);
      return;
    }
    if (view === "info" && this._openInside(entityId)) return;
    this._pushFrame({
      entityId,
      view: view === "details" ? view : "info",
      children: [],
    });
  }

  /**
   * Shows the entity's own popup inside this one (← goes back). False when
   * it has none, or when it is already open for that entity: from there the
   * entity opens with Home Assistant's controls.
   */
  private _openInside(entityId: string): boolean {
    if (this._popup?.config.nested_more_info === "native") return false;
    const host = getRegistry().findByEntity(entityId);
    if (!host?.popupConfig) return false;
    const config = bindEntity(host.popupConfig, entityId);
    if (
      this._stack.some(
        ({ popup }) =>
          popup !== undefined &&
          popup.config.popup_id === config.popup_id &&
          popup.config.entity === entityId,
      )
    ) {
      return false;
    }
    const from = this._stack;
    // Same as opening it: its cards are drawn once they have loaded.
    Promise.all([
      preloadPopupWithin(config, this.hass, OPEN_PRELOAD_TIMEOUT),
      this._pagesKnown(config),
    ]).then(() => {
      if (this._open && this._stack === from) {
        this._pushFrame({
          entityId,
          view: "root",
          children: [],
          popup: this._createBody(config, host.popupEditPath),
        });
      }
      this._known(config);
    });
    return true;
  }

  private _entryUpdated(ev: CustomEvent<ExtEntityRegistryEntry>) {
    const entry = ev.detail;
    if (entry?.entity_id) {
      this._entries = { ...this._entries, [entry.entity_id]: entry };
    }
  }

  private _enlarge = () => {
    withViewTransition(() => {
      this._fill = !this._fill;
    });
  };

  private _breadcrumbClick = (ev: Event) => {
    ev.stopPropagation();
    this._setView("related");
  };

  private _handleMenu(ev: CustomEvent<{ item?: { value?: string } }>) {
    const frame = this._frame;
    const entityId = frame?.entityId;
    const action = ev.detail?.item?.value;
    if (action === "edit_popup") {
      const popup = frame?.popup;
      if (popup?.editPath) {
        editPopup(this, popup.config.popup_id, popup.editPath);
      }
      return;
    }
    if (pageOfButton(action) !== undefined) {
      this._openButton(action!);
      return;
    }
    if (!entityId) return;
    switch (action) {
      case "history":
      case "settings":
      case "info":
      case "related":
      case "details":
      case "add_to":
        this._setView(action);
        break;
      case "device": {
        const deviceId = getDeviceId(this.hass, entityId);
        if (deviceId) haNavigate(this, `/config/devices/device/${deviceId}`);
        break;
      }
      case "edit": {
        const stateObj = this.hass.states[entityId];
        const path =
          stateObj &&
          computeEditPath(stateObj, this._entries[entityId]?.unique_id);
        if (path) haNavigate(this, path);
        break;
      }
      default:
        break;
    }
  }

  // ---------------------------------------------------------------------------
  // Auto close
  // ---------------------------------------------------------------------------

  private _armAutoClose = () => {
    this._clearAutoClose(false);
    const seconds = this._config?.auto_close ?? 0;
    if (seconds <= 0) return;
    for (const type of AUTO_CLOSE_EVENTS) {
      this.addEventListener(type, this._armAutoClose, { passive: true });
    }
    this._autoCloseTimer = setTimeout(() => this.closeDialog(), seconds * 1000);
  };

  private _clearAutoClose(removeListeners = true) {
    clearTimeout(this._autoCloseTimer);
    this._autoCloseTimer = undefined;
    if (removeListeners) {
      for (const type of AUTO_CLOSE_EVENTS) {
        this.removeEventListener(type, this._armAutoClose);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Full-height layout (`.controls { flex: 1 }` in the native more-info)
  // ---------------------------------------------------------------------------

  private _registerFillCard = (ev: Event) => {
    ev.stopPropagation();
    this._fillCards.add(ev.composedPath()[0] as FillCard);
    this._updateFill();
  };

  /**
   * On a full-height sheet the native more-info centers the main control in
   * the free space. Grid cards size to their content, so give that space to
   * the first state card instead. Measured with the fill removed so a
   * content-sized dialog never keeps a stale fill.
   */
  private _updateFill() {
    for (const card of this._fillCards) {
      if (!card.isConnected) this._fillCards.delete(card);
    }
    const target = [...this._fillCards].find((card) => card.popupFills);
    for (const card of this._fillCards) if (card !== target) card.popupFill = 0;
    if (!target) return;
    // With zones the main zone takes the free height itself, and in a panel
    // the card does.
    const shown = frameBody(this._frame) ?? this._popup;
    if (shown && activeLayout(shown.config) !== "single") {
      target.popupFill = 0;
      return;
    }
    target.popupFill = 0;
    const content = this._observedContent;
    const body = content?.firstElementChild as HTMLElement | null | undefined;
    if (!content || !body || !frameBody(this._frame)) return;
    target.popupFill = Math.floor(content.clientHeight - body.offsetHeight);
  }

  // ---------------------------------------------------------------------------
  // Scroll fades (`ScrollableFadeMixin`)
  // ---------------------------------------------------------------------------

  private _updateScrollState = () => {
    const el = this._observedContent;
    if (!el) return;
    this._contentScrolled = el.scrollTop > SCROLL_FADE_THRESHOLD;
    this._contentScrollable =
      el.scrollHeight - el.scrollTop - el.clientHeight > SCROLL_FADE_SAFE_AREA;
  };

  /** The open animation has ended: what was measured during it is wrong. */
  private _afterShow = (ev: Event) => {
    if (this._observedContent) void remeasureLists(this._observedContent);
    if (!isOwn(ev)) return;
    this._seen = true;
    this._closeUnmet();
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  protected override render() {
    const config = this._config;
    const frame = this._frame;
    if (!config || !frame || !this.hass) return nothing;

    // As in the native dialog, unsaved settings are not lost by accident.
    const unsaved =
      (frame.view === "settings" || frame.children.length > 0) &&
      this._dirty.isDirty;
    const preventScrimClose =
      !config.dismissable || unsaved || !this._escapeEnabled;
    const style = styleMap(sizeStyles(config));
    const content = this._renderContent(frame);
    const info = computeHeaderInfo(
      this.hass,
      this._popup?.config ?? config,
      frame,
    );
    // The dialog can't point to a title that is in a slot (native too).
    const label = info.title || undefined;

    if (config.mode === "bottom_sheet" || config.mode === "top_sheet") {
      const top = config.mode === "top_sheet";
      // One sheet per mode: a reused one would keep its drawer at the top.
      return keyed(
        config.mode,
        html`
          <ha-bottom-sheet
            class=${classMap({ top })}
            style=${style}
            .open=${this._open && (!top || this._topSheetReady)}
            .accessibleLabel=${label}
            .preventScrimClose=${preventScrimClose}
            flexcontent
            @opened=${this._dialogOpened}
            @after-show=${this._afterShow}
            @wa-hide=${this._dialogHide}
            @slider-interaction-stop=${this._closeUnmet}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            <ha-dialog-header
              slot="header"
              @touchstart=${top ? this._topSwipe : nothing}
            >
              ${this._renderNavigation(frame, "navigationIcon")}
              ${this._renderTitle(config, info, "title")}
              ${this._renderActions(config, frame, "actionItems")}
            </ha-dialog-header>
            ${content}
            ${
              top
                ? html`<div
                    slot="footer"
                    class="top-sheet-handle"
                    aria-hidden="true"
                    @touchstart=${this._topSwipe}
                  ></div>`
                : nothing
            }
          </ha-bottom-sheet>
        `,
      );
    }

    const tag = config.mode === "dialog" ? "ha-dialog" : "ha-adaptive-dialog";
    const width = this._fill ? "full" : dialogWidth(config);
    const slots = html`
      ${this._renderNavigation(frame, "headerNavigationIcon")}
      ${this._renderTitle(config, info, "headerTitle")}
      ${this._renderActions(config, frame, "headerActionItems")} ${content}
    `;
    return tag === "ha-dialog"
      ? html`
          <ha-dialog
            style=${style}
            .open=${this._open}
            .width=${width}
            .accessibleLabel=${label}
            .preventScrimClose=${preventScrimClose}
            flexcontent
            @opened=${this._dialogOpened}
            @after-show=${this._afterShow}
            @wa-hide=${this._dialogHide}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            ${slots}
          </ha-dialog>
        `
      : html`
          <ha-adaptive-dialog
            style=${style}
            .open=${this._open}
            .width=${width}
            .accessibleLabel=${label}
            .preventScrimClose=${preventScrimClose}
            flexcontent
            @opened=${this._dialogOpened}
            @after-show=${this._afterShow}
            @wa-hide=${this._dialogHide}
            @slider-interaction-stop=${this._closeUnmet}
            @closed=${this._dialogClosed}
            @show-child-view=${this._showChildView}
          >
            ${slots}
          </ha-adaptive-dialog>
        `;
  }

  private _isDefaultView(frame: Frame) {
    return (
      (frame.view === "root" || frame.view === "info") && !frame.children.length
    );
  }

  private _renderNavigation(frame: Frame, slot: string) {
    const showClose = this._stack.length === 1 && !frame.children.length;
    return showClose
      ? html`
          <ha-icon-button
            slot=${slot}
            .label=${this.hass.localize("ui.common.close")}
            .path=${mdiClose}
            @click=${this.closeDialog}
          ></ha-icon-button>
        `
      : html`
          <ha-icon-button-prev
            slot=${slot}
            .label=${this.hass.localize("ui.dialogs.more_info_control.back_to_info")}
            @click=${this._goBack}
          ></ha-icon-button-prev>
        `;
  }

  private _renderTitle(
    config: ResolvedPopupConfig,
    info: HeaderInfo,
    slot: string,
  ) {
    return renderTitle(
      this.hass,
      info,
      slot,
      config.mode === "bottom_sheet" || config.mode === "top_sheet"
        ? undefined
        : this._enlarge,
      this._breadcrumbClick,
    );
  }

  /** The ⋮ menu of the header. */
  private _renderMenu(slot: string, items: unknown) {
    return html`
      <ha-dropdown
        slot=${slot}
        placement="bottom-end"
        @closed=${(ev: Event) => ev.stopPropagation()}
        @opened=${(ev: Event) => ev.stopPropagation()}
        @wa-select=${this._handleMenu}
      >
        <ha-icon-button
          slot="trigger"
          .label=${this.hass.localize("ui.common.menu")}
          .path=${mdiDotsVertical}
        ></ha-icon-button>
        ${items}
      </ha-dropdown>
    `;
  }

  private _renderEditItem() {
    return html`
      <ha-dropdown-item value="edit_popup">
        <ha-svg-icon slot="icon" .path=${mdiViewDashboardEditOutline}>
        </ha-svg-icon>
        ${localize(this.hass, "dialog.edit_popup")}
      </ha-dropdown-item>
    `;
  }

  private _renderActions(
    config: ResolvedPopupConfig,
    frame: Frame,
    slot: string,
  ) {
    const popup = this._popup?.config ?? config;
    const entityId = frame.entityId;
    const isRoot = frame.view === "root";
    if (!this._isDefaultView(frame)) {
      if (!entityId) return nothing;
      if (frame.view === "details" && !frame.children.length) {
        return html`
          <ha-icon-button
            slot=${slot}
            .label=${this.hass.localize("ui.dialogs.more_info_control.toggle_yaml_mode")}
            .path=${mdiCodeBraces}
            @click=${() => {
              this._detailsYaml = !this._detailsYaml;
            }}
          ></ha-icon-button>
        `;
      }
      const child = frame.children[frame.children.length - 1];
      if (child?.viewHeaderTag) {
        const el = this._childElement(child, child.viewHeaderTag, "header");
        el.slot = slot;
        Object.assign(el, { hass: this.hass, params: child.viewParams });
        return el;
      }
      return nothing;
    }

    const hass = this.hass;
    const admin = isAdmin(hass);
    const editPath = isRoot && admin ? frame.popup?.editPath : undefined;
    // An entity opened inside has the native buttons, whatever the popup has.
    const buttons = headerButtons(hass, isRoot ? popup : {}, entityId, {
      strict: !isRoot,
      isHidden: (index) => isRoot && this._isPageHidden(popup, index),
    });
    const showMenu = !isRoot || showsMenu(popup);
    // As in the native dialog, the menu is for administrators. A popup without
    // entity (a room) only has its own option.
    const menu = showMenu && (entityId ? admin : Boolean(editPath));
    const addTo =
      showMenu && Boolean(entityId) && !admin && shouldShowAddTo(hass);
    const { shown, rest } = splitButtons(buttons, menu || addTo, this._slots);
    return html`
      ${shown.map((button) =>
        renderHeaderButton(button, slot, this._openButton),
      )}
      ${
        menu || rest.length
          ? this._renderMenu(
              slot,
              html`
                ${this._renderPageItems(rest, menu || addTo)}
                ${
                  menu
                    ? entityId
                      ? this._renderEntityItems(entityId, isRoot, editPath)
                      : this._renderEditItem()
                    : addTo
                      ? this._renderAddToItem()
                      : nothing
                }
              `,
            )
          : addTo
            ? html`
                <ha-icon-button
                  slot=${slot}
                  .label=${hass.localize("ui.dialogs.more_info_control.add_to.item")}
                  .path=${mdiPlusBoxMultipleOutline}
                  @click=${() => this._setView("add_to")}
                ></ha-icon-button>
              `
            : nothing
      }
    `;
  }

  /** The pages whose button does not fit in the header. */
  private _renderPageItems(buttons: HeaderButton[], divider: boolean) {
    if (!buttons.length) return nothing;
    return html`
      ${buttons.map(
        ({ value, page, label, icon, iconPath }) => html`
          <ha-dropdown-item value=${value} data-page=${page}>
            ${
              icon
                ? html`<ha-icon slot="icon" .icon=${icon}></ha-icon>`
                : html`<ha-svg-icon
                    slot="icon"
                    .path=${iconPath}
                  ></ha-svg-icon>`
            }
            ${label}
          </ha-dropdown-item>
        `,
      )}
      ${divider ? html`<wa-divider></wa-divider>` : nothing}
    `;
  }

  private _renderAddToItem() {
    return html`
      <ha-dropdown-item value="add_to">
        <ha-svg-icon
          slot="icon"
          .path=${mdiPlusBoxMultipleOutline}
        ></ha-svg-icon>
        ${this.hass.localize("ui.dialogs.more_info_control.add_to.item")}
      </ha-dropdown-item>
    `;
  }

  /** The ⋮ menu of an entity, like the native one. */
  private _renderEntityItems(
    entityId: string,
    isRoot: boolean,
    editPath: string | undefined,
  ) {
    const hass = this.hass;
    const stateObj = hass.states[entityId];
    const deviceId = getDeviceId(hass, entityId);
    const deviceType = getDeviceType(hass, deviceId);
    const domain = computeDomain(entityId);
    return html`
      ${
        isRoot
          ? html`
              <ha-dropdown-item value="info">
                <ha-svg-icon slot="icon" .path=${mdiTuneVariant}></ha-svg-icon>
                ${localize(hass, "dialog.entity_controls")}
              </ha-dropdown-item>
              <wa-divider></wa-divider>
            `
          : nothing
      }
      ${
        shouldShowAddTo(hass)
          ? html`${this._renderAddToItem()}<wa-divider></wa-divider>`
          : nothing
      }
      ${
        deviceId
          ? html`
              <ha-dropdown-item value="device">
                <ha-svg-icon
                  slot="icon"
                  .path=${deviceType === "service" ? mdiTransitConnectionVariant : mdiDevices}
                ></ha-svg-icon>
                ${deviceInfoLabel(hass, deviceType)}
              </ha-dropdown-item>
            `
          : nothing
      }
      ${
        shouldShowEdit(stateObj)
          ? html`
              <ha-dropdown-item value="edit">
                <ha-svg-icon
                  slot="icon"
                  .path=${mdiPencilOutline}
                ></ha-svg-icon>
                ${
                  hass.localize(
                    `ui.dialogs.more_info_control.edit_domain.${domain}`,
                  ) || hass.localize("ui.dialogs.more_info_control.edit")
                }
              </ha-dropdown-item>
            `
          : nothing
      }
      <ha-dropdown-item value="related">
        <ha-svg-icon slot="icon" .path=${mdiLinkVariant}></ha-svg-icon>
        ${hass.localize("ui.dialogs.more_info_control.related")}
      </ha-dropdown-item>
      <ha-dropdown-item value="details">
        <ha-svg-icon slot="icon" .path=${mdiInformationOutline}></ha-svg-icon>
        ${hass.localize("ui.dialogs.more_info_control.details")}
      </ha-dropdown-item>
      ${
        editPath
          ? html`<wa-divider></wa-divider>${this._renderEditItem()}`
          : nothing
      }
    `;
  }

  private _childElement(
    child: ChildView,
    tag: string,
    kind: "view" | "header",
  ): HTMLElement {
    const cache = kind === "view" ? this._childViews : this._childHeaders;
    let el = cache.get(child);
    if (!el) {
      el = document.createElement(tag);
      cache.set(child, el);
    }
    return el;
  }

  private _renderContent(frame: Frame) {
    const key = [
      this._stack.length,
      frame.entityId,
      frame.view,
      this._popup?.config.popup_id,
      frame.page?.index,
    ].join(":");
    // The zones body draws its own fades around the main zone.
    const ownFades =
      !frame.children.length && frameBody(frame)?.config.layout === "zones";
    return html`
      <div
        class=${classMap({
          "content-wrapper": true,
          "settings-view": frame.view === "settings",
        })}
      >
        ${keyed(
          key,
          html`
            <div
              class="content ha-scrollbar"
              tabindex="-1"
              @scroll=${this._updateScrollState}
              @hass-more-info=${this._handleMoreInfo}
              @entity-entry-updated=${this._entryUpdated}
            >
              ${this._renderFrame(frame)}
            </div>
          `,
        )}
        <div
          class=${classMap({
            "fade-top": true,
            visible: this._contentScrolled && !ownFades,
          })}
        ></div>
        <div
          class=${classMap({
            "fade-bottom": true,
            visible: this._contentScrollable && !ownFades,
          })}
        ></div>
      </div>
    `;
  }

  private _renderChild(frame: Frame) {
    const child = frame.children[frame.children.length - 1];
    if (!child) return nothing;
    const el = this._childElement(child, child.viewTag, "view");
    Object.assign(el, {
      hass: this.hass,
      entry: frame.entityId ? this._entries[frame.entityId] : undefined,
      params: child.viewParams,
    });
    return html`<div class="child-view">${el}</div>`;
  }

  private _renderFrame(frame: Frame) {
    const hass = this.hass;
    const entityId = frame.entityId;
    const entry = entityId ? this._entries[entityId] : undefined;

    // Child views opened by the cards (vacuum clean areas) cover the grid,
    // which stays rendered so it keeps its state.
    const body = frameBody(frame);
    if (body) {
      return html`
        ${renderBody(body.config, body.sections, {
          hidden: frame.children.length > 0,
          onScroll: this._updateScrollState,
          fadeTop: this._contentScrolled,
          fadeBottom: this._contentScrollable,
        })}
        ${this._renderChild(frame)}
      `;
    }
    if (!entityId) return nothing;

    if (frame.view === "settings") {
      return html`
        <div ?hidden=${frame.children.length > 0}>
          <ha-more-info-settings
            .hass=${hass}
            .entityId=${entityId}
            .entry=${entry}
          ></ha-more-info-settings>
        </div>
        ${this._renderChild(frame)}
      `;
    }
    if (frame.children.length) return this._renderChild(frame);

    switch (frame.view) {
      case "info":
        return html`
          <ha-more-info-info
            .hass=${hass}
            .entityId=${entityId}
            .entry=${entry}
            .editMode=${false}
          ></ha-more-info-info>
        `;
      case "history":
        return html`
          <ha-more-info-history-and-logbook
            .hass=${hass}
            .entityId=${entityId}
          ></ha-more-info-history-and-logbook>
        `;
      case "related":
        return html`
          <ha-more-info-related
            .hass=${hass}
            .entry=${entry}
            .params=${{ entityId }}
          ></ha-more-info-related>
        `;
      case "add_to":
        return html`
          <ha-more-info-add-to
            .entityId=${entityId}
            @add-to-action-selected=${this._goBack}
          ></ha-more-info-add-to>
        `;
      case "details":
        return html`
          <ha-more-info-details
            .hass=${hass}
            .entry=${entry}
            .params=${{ entityId }}
            .yamlMode=${this._detailsYaml}
          ></ha-more-info-details>
        `;
      default:
        return nothing;
    }
  }

  static override styles = [
    dialogStyles,
    bottomSheetStyles,
    scrollbarStyles,
    fadeStyles,
    headerStyles,
    contentStyles,
    zoneStyles,
    css`
      [hidden] {
        display: none !important;
      }
      /* vertical_align: the body fills the free space of a taller popup. */
      .content:has(> .body:is(.align-center, .align-bottom):not([hidden])) {
        display: flex;
        flex-direction: column;
      }
      .body.align-center,
      .body.align-bottom {
        flex: 1 0 auto;
      }
      .body.align-center {
        justify-content: center;
      }
      .body.align-bottom {
        justify-content: flex-end;
      }
      /* layout: panel. The card fills the popup, up to the scrollbar. */
      .content:has(> .body.panel:not([hidden])) {
        display: flex;
        flex-direction: column;
      }
      .content:has(> .body.panel:not(.inset, [hidden])) {
        scrollbar-gutter: auto;
      }
      /* layout: zones. The main zone takes the free height; the header and
         footer stay pinned while it scrolls between them. */
      .content:has(> .body.zones:not([hidden])) {
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .body.zones {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
      }
      /* top-sheet.ts: the safe area moves to the top edge. */
      ha-bottom-sheet.top {
        --ha-bottom-sheet-padding: var(--safe-area-inset-top)
          var(--safe-area-inset-right) 0 var(--safe-area-inset-left);
        --ha-bottom-sheet-content-padding: 0;
      }
      /* The drag handle of ha-bottom-sheet, at the bottom edge. */
      .top-sheet-handle {
        display: flex;
        justify-content: center;
        padding: var(--ha-space-2) 0 var(--ha-space-3);
        cursor: grab;
        touch-action: none;
      }
      .top-sheet-handle::after {
        content: "";
        width: 40px;
        height: 4px;
        border-radius: var(--ha-border-radius-md);
        background: var(--ha-bottom-sheet-handle-color, var(--divider-color));
      }
    `,
  ];
}

if (!customElements.get(DIALOG_TAG)) {
  customElements.define(DIALOG_TAG, MoreInfoPopupDialog);
}

declare global {
  interface HTMLElementTagNameMap {
    [DIALOG_TAG]: MoreInfoPopupDialog;
  }
}
