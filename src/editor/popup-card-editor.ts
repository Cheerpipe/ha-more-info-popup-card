// Contains code derived from the Home Assistant frontend, licensed under the
// Apache License 2.0. This file has been modified. See NOTICE and
// LICENSE-APACHE in https://github.com/Cheerpipe/ha-more-info-popup-card

/**
 * Visual editor of the popup card, shown inside the native
 * `hui-dialog-edit-card`.
 *
 * - Popup options: `ha-form` with expandable sections (like the tile editor).
 * - Cards: one native `hui-section` per zone in edit mode, backed by a
 *   virtual Lovelace controller, so drag & drop (also between zones),
 *   resize, copy/cut (shared dashboard clipboard), delete and "add card" are
 *   the native ones. With `layout: zones` the zones are drawn as a frame
 *   (header, main, footer) with their own alignment.
 * - Editing/adding a child card opens an inline sub-editor (← back), because
 *   a second `hui-dialog-edit-card` would replace the one already open (the
 *   dialog manager keeps one element per tag).
 */
import {
  mdiAutoMode,
  mdiChartBoxOutline,
  mdiCodeBraces,
  mdiContentCopy,
  mdiContentCut,
  mdiContentDuplicate,
  mdiCogOutline,
  mdiDelete,
  mdiInformationOutline,
  mdiListBoxOutline,
  mdiPencil,
  mdiPlus,
  mdiViewCarouselOutline,
} from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";
import { classMap } from "lit/directives/class-map.js";
import { styleMap } from "lit/directives/style-map.js";
import {
  activeLayout,
  DEFAULTS,
  DIALOG_TAG,
  EDITOR_TAG,
  resolveConfig,
  validateConfig,
  validateStructure,
  type NativePage,
  type PopupCardConfig,
  type PopupPage,
  type PopupPageConfig,
  type PopupZoneConfig,
} from "../config";
import { setSectionLayout } from "../grid-align";
import { CONTROLS_CARD_TYPE, STATE_CARD_TYPE } from "../controls/card-types";
import { computeStateName } from "../ha/entity";
import { fireEvent } from "../ha/fire-event";
import { ensureDisplayList, ensureEditorElements } from "../ha/internals";
import type {
  HomeAssistant,
  Lovelace,
  LovelaceCardConfig,
  LovelaceConfig,
  LovelaceSectionConfig,
  ShowToastParams,
} from "../ha/types";
import {
  provideCurrentEntity,
  reuseEqualConditions,
  type VisibilityCondition,
} from "../ha/visibility";
import { localize } from "../localize/localize";
import {
  bodyAt,
  DEFAULT_PAGE_ICON,
  DEFAULT_PAGES,
  effectivePages,
  everyCard,
  isOwnPage,
  nativePageOf,
  newPageIndex,
  ownPages,
  pageConditions,
  pageName,
  popupBodies,
  showsMenu,
  withBodyAt,
  withConditions,
  withPages,
} from "../pages";
import {
  bindEntity,
  bindThis,
  cleanMatch,
  matchFormData,
  namesEntity,
  THIS_ENTITY,
  unbindThis,
} from "../match";
import {
  asTemplateCard,
  editingCandidates,
  editingSample,
  previewEntity,
  sampleCandidates,
  setActivePage,
  setActiveSample,
} from "../template-sample";
import {
  addParts,
  BLOCK_ID,
  historyCards,
  missingParts,
  nativeOffer,
  nativeParts,
  partChanges,
  partId,
  partLabel,
  pickedCard,
  splitBlock,
  stateCardEntity,
  type NativeOffer,
  type NativePart,
  type NativeTarget,
} from "../native-parts";
import {
  allCards,
  flattenCards,
  popupZones,
  withZoneCards,
  zoneCards,
  zoneSectionConfig,
  type BodyConfig,
  type Zone,
  type ZoneId,
} from "../zones";
import { dashboardPanel, isEditableDashboard } from "../ha/dashboards";
import type { PopupDialogParams } from "../popup-dialog";
import { signalOf } from "../open-when";
import { getRegistry } from "../registry";
import { addToLibrary, isLibraryPath, LIBRARY_URL_PATH } from "../sources";
import { ignoredParts, setIgnoredParts } from "./ignored-parts";
import {
  buildPageSchema,
  buildSchema,
  closeSchema,
  computeHelper,
  computeLabel,
  menuSchema,
  pageHelper,
  pageLabel,
  pageLinkSchema,
  type PopupFormData,
  type Schema,
} from "./schema";
import {
  CARD_CLIPBOARD_KEY,
  type CardActionHandler,
  cardPath,
  cardPathFromEvent,
  createCardActionHandler,
  createVirtualLovelace,
  sectionPath,
  sectionUsesPaths,
  VIRTUAL_VIEW_INDEX,
} from "./virtual-lovelace";

type SubView =
  { kind: "edit"; zone: ZoneId; index: number } | { kind: "add"; zone: ZoneId };

type ZoneCards = Partial<Record<ZoneId, LovelaceCardConfig[]>>;

interface UndoStep {
  /** Puts back what the step changed, and nothing else. */
  restore: (config: PopupCardConfig) => PopupCardConfig;
  /** Page that was being edited. */
  page: number | undefined;
  ignored: [NativeTarget, ReadonlySet<string>][];
}

/** Row of `ha-items-display-editor`. */
interface DisplayItem {
  value: string;
  label: string;
  description?: string;
  icon?: string;
  iconPath?: string;
  disableHiding?: boolean;
}

/** The visibility editor of the cards (Visibility tab). */
const VISIBILITY_EDITOR = "hui-card-visibility-editor";

/** The conditions inside it, without saying whether a card is visible. */
const CONDITIONS_EDITOR = "ha-card-conditions-editor";

/** The tabs of a page, as the ones of a card. */
const PAGE_TABS = ["config", "visibility"] as const;

const PAGES_KEYS = ["pages", "show_menu", "show_header_actions"] as const;

type SectionElement = HTMLElement & {
  hass?: HomeAssistant;
  config?: LovelaceSectionConfig;
  lovelace?: Lovelace;
  preview?: boolean;
  index?: number;
  viewIndex?: number;
  /** Home Assistant 2026.11+ (replaces `viewIndex` / `index`). */
  path?: (string | number)[];
};

/*
 * Fallback clipboard for Home Assistant 2026.11+ when `hui-view` is not
 * loaded: same storage as Home Assistant's, but its edit menus only see a
 * copy made here after a reload.
 */
const writeCardClipboard = (card: LovelaceCardConfig) => {
  try {
    sessionStorage.setItem(CARD_CLIPBOARD_KEY, JSON.stringify(card));
  } catch {
    // Storage unavailable (private mode): copy is best effort.
  }
};

const readCardClipboard = (): LovelaceCardConfig | undefined => {
  try {
    const value = sessionStorage.getItem(CARD_CLIPBOARD_KEY);
    const card = value ? (JSON.parse(value) as LovelaceCardConfig) : undefined;
    return card?.type ? card : undefined;
  } catch {
    return undefined;
  }
};

type CardElementEditor = HTMLElement & {
  toggleMode(): void;
  GUImode: boolean;
  value?: LovelaceCardConfig;
};

type YamlEditor = LitElement & { setValue?(value: unknown): void };

const UNDO_LIMIT = 30;

/** Cards whose own editors know `entity: this` (`template-sample.ts`). */
const TEMPLATE_AWARE_CARDS = [
  `custom:${STATE_CARD_TYPE}`,
  `custom:${CONTROLS_CARD_TYPE}`,
];

const ZONE_DEFAULTS = {
  vertical_align: "top",
  horizontal_align: "left",
} as const;

/** A header/footer without defaults or empty values; undefined if empty. */
const cleanZone = (
  zone: PopupZoneConfig | undefined,
): PopupZoneConfig | undefined => {
  if (!zone) return undefined;
  const next: Record<string, unknown> = { ...zone };
  for (const [key, value] of Object.entries(next)) {
    if (
      value === "" ||
      value === undefined ||
      value === ZONE_DEFAULTS[key as keyof typeof ZONE_DEFAULTS] ||
      (Array.isArray(value) && !value.length)
    ) {
      delete next[key];
    }
  }
  return Object.keys(next).length ? (next as PopupZoneConfig) : undefined;
};

/**
 * What the form gives back for the content of a popup or of a page, without
 * defaults or empty values: the YAML only has what was changed.
 */
const cleanBody = (next: Record<string, unknown>): void => {
  for (const [key, defaultValue] of Object.entries(DEFAULTS)) {
    if (next[key] === defaultValue) delete next[key];
  }
  for (const key of Object.keys(next)) {
    if (next[key] === "" || next[key] === undefined) delete next[key];
  }
  for (const zone of ["header", "footer"] as const) {
    const cleaned = cleanZone(next[zone] as PopupZoneConfig | undefined);
    if (cleaned) next[zone] = cleaned;
    else delete next[zone];
  }
};

/** `config` with the pages and the menu it had in `before`. */
const restorePages = (
  config: PopupCardConfig,
  before: PopupCardConfig,
): PopupCardConfig => {
  const restored: PopupCardConfig = { ...config };
  for (const key of PAGES_KEYS) {
    delete restored[key];
    if (key in before) restored[key as string] = before[key];
  }
  return restored;
};

/** Keeps popup ids valid while typing without fighting the user. */
const sanitizePopupId = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "_")
    .replace(/^[_-]+/, "");

export class MoreInfoPopupCardEditor extends LitElement {
  @property({ attribute: false }) accessor hass: HomeAssistant | undefined;

  /** Dashboard config; injected by `hui-element-editor` because it is declared. */
  @property({ attribute: false }) accessor lovelace: LovelaceConfig | undefined;

  @state() accessor _config: PopupCardConfig | undefined;

  @state() accessor _sub: SubView | undefined;

  /**
   * Page being edited, by its position in `pages`; undefined for the popup's
   * main content. Everything about cards below works on `_body`.
   */
  @state() accessor _page: number | undefined;

  @state() accessor _pageTab: (typeof PAGE_TABS)[number] = "config";

  /** The native list of pages is loaded; false if Home Assistant lacks it. */
  @state() accessor _displayList: boolean | undefined;

  /** Native pages as they were, to show them again with their conditions. */
  private readonly _nativePages = new Map<string, PopupPage>();

  /** The section of the pages was used: it stays open. */
  private _pagesOpen = false;

  /** Conditions last given to the native visibility editor of the page. */
  private _conditions?: VisibilityCondition[];

  /** The section that opens and closes by itself was used: it stays open. */
  private _openWhenOpen = false;

  /** Conditions last given to its native visibility editor. */
  private _openConditions?: VisibilityCondition[];

  @state() accessor _ready = false;

  @state() accessor _guiMode = true;

  @state() accessor _guiModeAvailable = true;

  private readonly _sections = new Map<ZoneId, SectionElement>();

  private _sectionsKey?: string;

  /** Virtual lovelace of the card actions, on the cards as saved. */
  private _lovelace?: Lovelace;

  /**
   * Entity shown for `this` in the cards (`template-sample.ts`). Everything
   * that comes back from the native grid and editors is unbound again.
   */
  @state() accessor _sample: string | undefined;

  /** Entities to choose the example from. */
  private _candidates: string[] = [];

  /** The entities the popup is for. */
  private _matches: string[] = [];

  /** The native controls were asked for with the button. */
  @state() accessor _showNative = false;

  private _sampleKey?: { config: PopupCardConfig; entities: unknown };

  /** "On every dashboard" was chosen: shows how to get there. */
  @state() accessor _wantsLibrary = false;

  /** What was typed in the exclusion patterns field (see `matchFormData`). */
  @state() accessor _excludePatterns: string | undefined;

  @state() accessor _addingToLibrary = false;

  /** ID the popup was added to the library with. */
  @state() accessor _addedToLibrary: string | undefined;

  @state() accessor _libraryError: string | undefined;

  private _actionHandler?: CardActionHandler;

  private _undo: UndoStep[] = [];

  @state() accessor _notice:
    { message: string; undo: boolean; pages?: boolean } | undefined;

  private _noticeTimer?: ReturnType<typeof setTimeout>;

  public setConfig(config: PopupCardConfig): void {
    // Not `validateConfig`: a value may be empty or half typed. The card itself
    // shows that error in the preview.
    validateStructure(config);
    const before = this._pageAt;
    // Configs coming from the edit dialog are deep-frozen.
    this._config = structuredClone(config);
    const page = this._pageAt;
    if (
      this._page !== undefined &&
      (!page || nativePageOf(page) !== nativePageOf(before))
    ) {
      this._showPage();
    }
  }

  override connectedCallback(): void {
    super.connectedCallback();
    ensureEditorElements().then(() => {
      this._ready = true;
    });
    setActiveSample(this._sample);
    setActivePage(this._page);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    setActiveSample(undefined);
    setActivePage(undefined);
  }

  private _titlesRequested = false;

  protected override willUpdate(changed: PropertyValues<this>): void {
    // Integration and domain names for the template popup selects.
    if (this.hass && !this._titlesRequested) {
      this._titlesRequested = true;
      this.hass.loadBackendTranslation?.("title");
      ensureDisplayList(this.hass, this.renderRoot).then((loaded) => {
        this._displayList = loaded;
      });
    }
    if (
      (changed.has("_config") || changed.has("hass") || changed.has("_page")) &&
      this._config &&
      this.hass
    ) {
      this._syncSample();
      this._syncSections();
    }
  }

  // ---------------------------------------------------------------------------
  // Example entity of a template popup
  // ---------------------------------------------------------------------------

  private _syncSample() {
    const hass = this.hass!;
    const config = this._config!;
    if (
      this._sampleKey?.config === config &&
      this._sampleKey.entities === hass.entities
    ) {
      return;
    }
    this._sampleKey = { config, entities: hass.entities };
    const resolved = resolveConfig(config);
    this._candidates = config.match ? editingCandidates(resolved, hass) : [];
    this._matches = config.match ? sampleCandidates(resolved, hass) : [];
    this._setSample(editingSample(resolved, hass, this._sample));
  }

  private _setSample(entityId: string | undefined) {
    this._sample = entityId;
    setActiveSample(entityId);
  }

  private _sampleChanged(ev: CustomEvent<{ value?: string }>) {
    ev.stopPropagation();
    const value = ev.detail.value;
    if (!value || !this._config) return;
    this._setSample(
      editingSample(resolveConfig(this._config), this.hass!, value),
    );
    this._syncSections();
  }

  private _bind<T>(value: T): T {
    return this._sample ? bindThis(value, this._sample) : value;
  }

  private _unbind<T>(value: T): T {
    return this._sample ? unbindThis(value, this._sample) : value;
  }

  // ---------------------------------------------------------------------------
  // Config helpers
  // ---------------------------------------------------------------------------

  /** The page being edited, own or native. */
  private get _pageAt(): PopupPage | undefined {
    return this._page === undefined || !this._config
      ? undefined
      : effectivePages(this._config)[this._page];
  }

  /** The page being edited, if it has content to edit. */
  private get _editedPage(): PopupPageConfig | undefined {
    const page = this._pageAt;
    return isOwnPage(page) ? page : undefined;
  }

  /** The content being edited: the popup's main one, or the page's. */
  private get _body(): BodyConfig {
    return this._config ? bodyAt(this._config, this._page) : {};
  }

  /** Cards of the content that is not being edited. */
  private get _elsewhere(): LovelaceCardConfig[] {
    const body = this._body;
    return popupBodies(this._config!)
      .filter((other) => other !== body)
      .flatMap(allCards);
  }

  private get _zones(): Zone[] {
    return this._config ? popupZones(this._body) : [];
  }

  private _cards(zone: ZoneId): LovelaceCardConfig[] {
    return zoneCards(this._body, zone);
  }

  private _zoneSectionConfig(zone: ZoneId): LovelaceSectionConfig {
    return zoneSectionConfig(this._body, this._cards(zone));
  }

  /**
   * The config with the styles of the popup: UIX takes them out of what the
   * editors get and puts them back in what they save.
   */
  private get _styledConfig(): PopupCardConfig {
    const { host } = this.getRootNode() as Partial<ShadowRoot>;
    const { uix, card_mod } =
      (host as { value?: Partial<PopupCardConfig> } | undefined)?.value ?? {};
    return {
      ...(uix ? { uix } : {}),
      ...(card_mod ? { card_mod } : {}),
      ...this._config!,
    };
  }

  private _emit(config: PopupCardConfig) {
    this._config = config;
    fireEvent(this, "config-changed", { config });
  }

  private _pushUndo(restore: UndoStep["restore"]) {
    const ignored = this._nativeTargets().map(
      (target): UndoStep["ignored"][number] => [target, this._ignored(target)],
    );
    this._undo = [...this._undo, { restore, page: this._page, ignored }].slice(
      -UNDO_LIMIT,
    );
  }

  /** The popup with the cards of some zones of what is edited replaced. */
  private _withCards(
    config: PopupCardConfig,
    changes: ZoneCards,
    page = this._page,
  ): PopupCardConfig {
    let body = bodyAt(config, page);
    for (const [zone, cards] of Object.entries(changes) as [
      ZoneId,
      LovelaceCardConfig[],
    ][]) {
      body = withZoneCards(body, zone, cards);
    }
    return withBodyAt(config, page, body);
  }

  /** Replaces the cards of some zones; one undo step. */
  private _setCards(changes: ZoneCards) {
    if (!this._config) return;
    const config = this._withCards(this._config, changes);
    if (JSON.stringify(config) === JSON.stringify(this._config)) return;
    const page = this._page;
    const previous: ZoneCards = Object.fromEntries(
      this._zones.map((zone) => [zone.id, structuredClone(zone.cards)]),
    );
    this._pushUndo((current) => this._withCards(current, previous, page));
    this._rememberRemoved(config);
    this._emit(config);
  }

  private _undoLast = () => {
    const previous = this._undo[this._undo.length - 1];
    this._notice = undefined;
    if (!previous) return;
    this._undo = this._undo.slice(0, -1);
    const config = previous.restore(this._config!);
    const samePage = previous.page === this._page;
    const before = this._editedCards;
    if (!samePage) {
      this._page = previous.page;
      setActivePage(previous.page);
    }
    if (JSON.stringify(config) !== JSON.stringify(this._config)) {
      this._emit(config);
    }
    this._keepEditing(samePage ? before : undefined);
    for (const [target, parts] of previous.ignored) {
      setIgnoredParts(this._config!.popup_id, target, parts);
    }
  };

  /** The cards of the zone of the card being edited. */
  private get _editedCards(): LovelaceCardConfig[] | undefined {
    return this._sub?.kind === "edit" ? this._cards(this._sub.zone) : undefined;
  }

  /** The card being edited stays open where it is now, or it is closed. */
  private _keepEditing(before: LovelaceCardConfig[] | undefined) {
    const sub = this._sub;
    const cards = this._editedCards;
    if (sub?.kind !== "edit" || !cards) return;
    const edited = JSON.stringify(before?.[sub.index]);
    const isEdited = (card: LovelaceCardConfig | undefined) =>
      edited !== undefined && JSON.stringify(card) === edited;
    if (isEdited(cards[sub.index])) return;
    const index = cards.findIndex(isEdited);
    if (index >= 0) this._sub = { ...sub, index };
    // As many cards: what was undone is a change of the one being edited.
    else if (before?.length !== cards.length) this._returnToCards();
  }

  /**
   * HA toasts live outside the (modal, top-layer) edit dialog, so their
   * buttons are inert while it is open: show the notice inside the editor.
   */
  private _toast = (params: ShowToastParams, pages = false) => {
    clearTimeout(this._noticeTimer);
    this._notice = {
      message: params.message,
      undo: Boolean(params.action) && this._undo.length > 0,
      pages,
    };
    this._noticeTimer = setTimeout(
      () => {
        this._notice = undefined;
      },
      params.duration && params.duration > 0 ? params.duration : 6000,
    );
  };

  // ---------------------------------------------------------------------------
  // Parts of the native more-info
  // ---------------------------------------------------------------------------

  /** The popup's entity, or the one of a card, for its native parts. */
  private _nativeTarget(cardEntity?: string): NativeTarget | undefined {
    const config = this._config!;
    const hass = this.hass!;
    if (config.match && (!cardEntity || cardEntity === THIS_ENTITY)) {
      return this._matches.length
        ? { entity: THIS_ENTITY, entities: this._matches }
        : undefined;
    }
    const entity =
      cardEntity && cardEntity !== THIS_ENTITY
        ? cardEntity
        : (config.entity ?? stateCardEntity(config));
    return entity && hass.states[entity]
      ? {
          entity,
          entities: [entity],
          isThis: !config.match && entity === config.entity,
        }
      : undefined;
  }

  /** The popup's entity and the ones of its cards. */
  private _nativeTargets(): NativeTarget[] {
    const targets = new Map<string, NativeTarget>();
    const add = (entity?: string) => {
      const target = this._nativeTarget(entity);
      if (target) targets.set(target.entity, target);
    };
    add();
    for (const card of flattenCards(everyCard(this._config!))) {
      if (this._isOwnCard(card)) add(this._nativeCardEntity(card));
    }
    return [...targets.values()];
  }

  private _isOwnCard(card: LovelaceCardConfig): boolean {
    return TEMPLATE_AWARE_CARDS.includes(card.type);
  }

  /** Entity a control card is about: with several, the popup's. */
  private _nativeCardEntity(card: LovelaceCardConfig): string | undefined {
    if (typeof card.entity === "string") return card.entity;
    if (!Array.isArray(card.controls)) return undefined;
    const entities = card.controls.map(
      (item: { entity?: string } | undefined) => item?.entity,
    );
    const own = this._nativeTarget()?.entity;
    return own && entities.includes(own)
      ? own
      : entities.find((entity) => {
          const target = entity ? this._nativeTarget(entity) : undefined;
          return target && nativeParts(this.hass!, target).length > 1;
        });
  }

  /** What to offer of the target's more-info; a panel has one card only. */
  private _nativeOffer(target?: NativeTarget): NativeOffer | undefined {
    if (!target || this._body.layout === "panel") return undefined;
    return nativeOffer(
      this._body,
      this.hass!,
      target,
      this._ignored(target),
      this._elsewhere,
    );
  }

  private _ignored(target: NativeTarget): ReadonlySet<string> {
    return ignoredParts(this._config!.popup_id, target);
  }

  /** A native control the user removes is not offered again. */
  private _rememberRemoved(next: PopupCardConfig) {
    const hass = this.hass;
    if (!hass) return;
    // Moving a control to another page is not removing it.
    const before = { cards: everyCard(this._config!) };
    const after = { cards: everyCard(next) };
    for (const target of this._nativeTargets()) {
      const { removed, added } = partChanges(before, after, hass, target);
      if (!removed.length && !added.length) continue;
      const ignored = new Set([...this._ignored(target), ...removed]);
      added.forEach((id) => ignored.delete(id));
      setIgnoredParts(next.popup_id, target, ignored);
    }
  }

  /** Shows the config with new cards; the card being edited stays open. */
  private _applyCards(next: BodyConfig, message: string) {
    const sub = this._sub;
    const edited =
      sub?.kind === "edit" ? this._cards(sub.zone)[sub.index] : undefined;
    this._setCards(
      Object.fromEntries(popupZones(next).map((zone) => [zone.id, zone.cards])),
    );
    if (sub?.kind === "edit" && edited) {
      const index = this._cards(sub.zone).indexOf(edited);
      if (index >= 0) this._sub = { ...sub, index };
    } else if (sub) {
      this._returnToCards();
    }
    this._showNative = false;
    this._toast({
      message,
      action: {
        text: localize(this.hass, "editor.undo"),
        action: this._undoLast,
      },
    });
  }

  private _addNative(target: NativeTarget, parts: NativePart[]) {
    const hass = this.hass!;
    this._applyCards(
      addParts(this._body, hass, target, parts),
      localize(hass, "native.added", {
        parts: parts.map((part) => partLabel(hass, target, part)).join(", "),
      }),
    );
  }

  private _splitNative(target: NativeTarget) {
    this._applyCards(
      splitBlock(this._body, this.hass!, target, this._elsewhere),
      localize(this.hass, "native.split_done"),
    );
  }

  private _ignoreNative(target: NativeTarget, offer: NativeOffer) {
    setIgnoredParts(this._config!.popup_id, target, [
      ...this._ignored(target),
      ...(offer.kind === "block" ? [BLOCK_ID] : offer.parts.map(partId)),
    ]);
    this._showNative = false;
    this.requestUpdate();
  }

  private _nativeEntityPicked(ev: CustomEvent<{ value?: string }>) {
    ev.stopPropagation();
    if (ev.detail.value) {
      this._emit({ ...this._config!, entity: ev.detail.value });
    }
  }

  // ---------------------------------------------------------------------------
  // Native edit grid
  // ---------------------------------------------------------------------------

  private _syncSections() {
    const zones = this._zones;
    const panel = activeLayout(this._body) === "panel";
    const sectionConfigs = zones.map((zone) =>
      this._zoneSectionConfig(zone.id),
    );
    for (const zone of zones) {
      if (!this._sections.has(zone.id)) {
        this._sections.set(
          zone.id,
          document.createElement("hui-section") as SectionElement,
        );
      }
      const section = this._sections.get(zone.id)!;
      section.hass = this.hass;
      setSectionLayout(section, zone.horizontal_align, panel);
    }
    const shownConfigs = this._bind(sectionConfigs);
    const key = JSON.stringify([sectionConfigs, shownConfigs]);
    if (key === this._sectionsKey) return;
    this._sectionsKey = key;
    const save = (cards: LovelaceCardConfig[][]) =>
      this._setCards(
        Object.fromEntries(zones.map((zone, i) => [zone.id, cards[i] ?? []])),
      );
    // One controller for every zone, so cards can be dragged between them.
    const lovelace = createVirtualLovelace({
      sections: shownConfigs,
      locale: this.hass!.locale,
      onSave: (cards) => save(this._unbind(cards)),
      onToast: this._toast,
    });
    // Copy, cut and paste keep `this` in the shared clipboard.
    this._lovelace = createVirtualLovelace({
      sections: sectionConfigs,
      locale: this.hass!.locale,
      onSave: save,
      onToast: this._toast,
    });
    zones.forEach((zone, i) => {
      const section = this._sections.get(zone.id)!;
      section.viewIndex = VIRTUAL_VIEW_INDEX;
      section.index = i;
      section.path = sectionPath(i);
      section.preview = true;
      section.lovelace = lovelace;
      section.config = shownConfigs[i];
    });
  }

  /** Zone of a section index in the virtual view. */
  private _zoneAt(section: number): ZoneId | undefined {
    return this._zones[section]?.id;
  }

  /** Intercepted in the capture phase, before `hui-section` opens a dialog. */
  private _interceptEdit = {
    capture: true,
    handleEvent: (ev: CustomEvent<{ path?: unknown }>) => {
      const path = cardPathFromEvent(ev.detail?.path);
      const zone = path && this._zoneAt(path.section);
      if (!path || !zone) return;
      ev.stopPropagation();
      if (ev.type === "ll-duplicate-card") {
        this._duplicate(zone, path.card);
      } else {
        this._openEditor(zone, path.card);
      }
    },
  };

  private _interceptCreate = {
    capture: true,
    handleEvent: (ev: Event) => {
      ev.stopPropagation();
      const zone = (ev.currentTarget as HTMLElement).dataset.zone as ZoneId;
      this._sub = { kind: "add", zone: zone ?? "main" };
    },
  };

  /**
   * Home Assistant's card action handler (2026.11+), kept up to date with the
   * editor's `hass` and virtual lovelace.
   */
  private _cardActionHandler(): CardActionHandler | undefined {
    this._actionHandler ??= createCardActionHandler();
    const handler = this._actionHandler;
    if (!handler || !this._lovelace) return undefined;
    handler.hass = this.hass;
    handler.lovelace = this._lovelace;
    handler.index = VIRTUAL_VIEW_INDEX;
    return handler;
  }

  /** Runs a card action with Home Assistant's handler; false if there is none. */
  private _runCardAction(type: string, detail: { path: unknown }): boolean {
    const handler = this._cardActionHandler();
    if (!handler) return false;
    handler.dispatchEvent(new CustomEvent(type, { detail }));
    return true;
  }

  /**
   * Card actions that `hui-section` no longer handles since 2026.11 (they
   * moved to `hui-view`). Before that, the native handlers run.
   */
  private _interceptCardAction = {
    capture: true,
    handleEvent: (ev: CustomEvent<{ path?: unknown }>) => {
      if (!sectionUsesPaths()) return;
      const path = cardPathFromEvent(ev.detail?.path);
      const zone = path && this._zoneAt(path.section);
      if (!path || !zone) return;
      ev.stopPropagation();
      if (this._runCardAction(ev.type, ev.detail as { path: unknown })) return;
      const card = this._cards(zone)[path.card];
      switch (ev.type) {
        case "ll-delete-card":
          this._removeCard(zone, path.card, "editor.card_deleted");
          break;
        case "ll-copy-card":
          if (card) writeCardClipboard(card);
          break;
        case "ll-cut-card":
          if (card) writeCardClipboard(card);
          this._removeCard(zone, path.card, "editor.card_cut");
          break;
        case "ll-paste-card": {
          const pasted = readCardClipboard();
          if (!pasted) break;
          const cards = [...this._cards(zone)];
          cards.splice(path.card + 1, 0, pasted);
          this._setCards({ [zone]: cards });
          break;
        }
        default:
          break;
      }
    },
  };

  /**
   * `hui-grid-section` leaves a dragged card where it was dropped. Its cards
   * are copies after every change, so that one stayed as a ghost if it was
   * dropped in the last place. Put back by `ha-sortable`, before the grid is
   * drawn with the new order, it goes away with the rest.
   */
  private _rollbackDrag = {
    capture: true,
    handleEvent: (ev: Event) => {
      const sortable = ev
        .composedPath()
        .find((el) => (el as Partial<Element>).localName === "ha-sortable");
      if (sortable) Object.assign(sortable, { rollback: true });
    },
  };

  /** Removes a card from the grid, with an undo notice. */
  private _removeCard(
    zone: ZoneId,
    index: number,
    message: "editor.card_deleted" | "editor.card_cut",
  ) {
    const cards = [...this._cards(zone)];
    if (!cards[index]) return;
    cards.splice(index, 1);
    this._setCards({ [zone]: cards });
    this._toast({
      message: localize(this.hass, message),
      action: {
        text: localize(this.hass, "editor.undo"),
        action: this._undoLast,
      },
    });
  }

  /** Index of a zone's section in the virtual view. */
  private _sectionIndex(zone: ZoneId): number {
    return this._zones.findIndex((item) => item.id === zone);
  }

  /** Copies with Home Assistant's handler so its clipboard is updated. */
  private _copyNative(zone: ZoneId, index: number) {
    if (sectionUsesPaths()) {
      const path = cardPath(this._sectionIndex(zone), index);
      if (this._runCardAction("ll-copy-card", { path })) return;
      const card = this._cards(zone)[index];
      if (card) writeCardClipboard(card);
      return;
    }
    const section = this._sections.get(zone);
    const target = section?.firstElementChild ?? section;
    if (!target) return;
    fireEvent(target, "ll-copy-card", {
      path: [VIRTUAL_VIEW_INDEX, section!.index ?? 0, index],
    });
  }

  // ---------------------------------------------------------------------------
  // Sub editors
  // ---------------------------------------------------------------------------

  private _openEditor(zone: ZoneId, index: number) {
    this._guiMode = true;
    this._guiModeAvailable = true;
    this._sub = { kind: "edit", zone, index };
  }

  private _back = () => {
    this._returnToCards();
  };

  /** Leaves a sub-editor and brings the cards grid back into view. */
  private _returnToCards() {
    this._sub = undefined;
    this.updateComplete.then(() =>
      this.renderRoot
        .querySelector(".cards-header")
        ?.scrollIntoView({ block: "start" }),
    );
  }

  private _duplicate(zone: ZoneId, index: number) {
    const cards = [...this._cards(zone)];
    cards.splice(index + 1, 0, structuredClone(cards[index]!));
    this._setCards({ [zone]: cards });
    this._openEditor(zone, index + 1);
  }

  private _delete(zone: ZoneId, index: number) {
    const cards = [...this._cards(zone)];
    cards.splice(index, 1);
    this._setCards({ [zone]: cards });
    this._returnToCards();
    this._toast({
      message: localize(this.hass, "editor.card_deleted"),
      action: {
        text: localize(this.hass, "editor.undo"),
        action: this._undoLast,
      },
    });
  }

  private _cut(zone: ZoneId, index: number) {
    this._returnToCards();
    if (
      sectionUsesPaths() &&
      this._runCardAction("ll-cut-card", {
        path: cardPath(this._sectionIndex(zone), index),
      })
    )
      return;
    this._copyNative(zone, index);
    this._removeCard(zone, index, "editor.card_cut");
  }

  private _cardPicked(ev: CustomEvent<{ config: LovelaceCardConfig }>) {
    ev.stopPropagation();
    const picked = ev.detail.config;
    if (!picked?.type || this._sub?.kind !== "add") return;
    const zone = this._sub.zone;
    // A pasted card keeps its entity; a new one starts with the opened one.
    const pasted =
      JSON.stringify(picked) === JSON.stringify(readCardClipboard());
    const target = this._nativeTarget();
    const card = pasted
      ? picked
      : target && this._isOwnCard(picked)
        ? pickedCard(picked, this._body, this.hass!, target, this._elsewhere)
        : this._config?.match && this._sample
          ? asTemplateCard(picked, this._sample)
          : picked;
    const cards = [...this._cards(zone), card];
    this._setCards({ [zone]: cards });
    this._openEditor(zone, cards.length - 1);
  }

  private _cardChanged(
    ev: CustomEvent<{ config: LovelaceCardConfig; guiModeAvailable?: boolean }>,
  ) {
    ev.stopPropagation();
    if (this._sub?.kind !== "edit") return;
    const { zone, index } = this._sub;
    const cards = [...this._cards(zone)];
    const { config } = ev.detail;
    // Written by hand, or in our own editors, an entity is just that entity.
    cards[index] = this._editsSample(config) ? this._unbind(config) : config;
    this._guiModeAvailable = ev.detail.guiModeAvailable ?? true;
    this._setCards({ [zone]: cards });
  }

  private _guiModeChanged(
    ev: CustomEvent<{ guiMode: boolean; guiModeAvailable: boolean }>,
  ) {
    ev.stopPropagation();
    const { guiMode, guiModeAvailable } = ev.detail;
    const toYaml = this._guiMode && !guiMode;
    this._guiMode = guiMode;
    this._guiModeAvailable = guiModeAvailable;
    // Cards without a visual editor switch by themselves, once drawn with the
    // example entity.
    if (toYaml) this._showSavedYaml(ev.currentTarget as CardElementEditor);
  }

  private async _showSavedYaml(editor: CardElementEditor) {
    if (this._sub?.kind !== "edit" || !this._sample) return;
    const card = this._cards(this._sub.zone)[this._sub.index];
    const yaml = editor.shadowRoot?.querySelector<YamlEditor>("ha-yaml-editor");
    await yaml?.updateComplete;
    if (card) yaml?.setValue?.(card);
  }

  private _toggleMode() {
    const editor = this.renderRoot.querySelector<CardElementEditor>(
      "hui-card-element-editor",
    );
    if (!editor || this._sub?.kind !== "edit") return;
    // The YAML editor reads its value only when it is first drawn.
    const card = this._cards(this._sub.zone)[this._sub.index];
    this._guiMode = !editor.GUImode;
    if (card) editor.value = this._shownCard(card);
    editor.toggleMode();
  }

  /** Whether the open editor shows the example entity instead of `this`. */
  private _editsSample(card: LovelaceCardConfig): boolean {
    return this._guiMode && !TEMPLATE_AWARE_CARDS.includes(card.type);
  }

  /** A card as its editor shows it: YAML and our own editors keep `this`. */
  private _shownCard(card: LovelaceCardConfig): LovelaceCardConfig {
    return this._editsSample(card) ? this._bind(card) : card;
  }

  // ---------------------------------------------------------------------------
  // Popup options
  // ---------------------------------------------------------------------------

  private _valueChanged(ev: CustomEvent<{ value: Partial<PopupFormData> }>) {
    ev.stopPropagation();
    if (!this._config) return;
    const value = { ...ev.detail.value };
    this._wantsLibrary = !this._inLibrary && value.scope === "library";
    // The dashboard a card is in decides it: there is nothing to save, and the
    // scope this card had stays.
    if (value.scope === "library") value.scope = this._config.scope;
    if (typeof value.popup_id === "string") {
      value.popup_id = sanitizePopupId(value.popup_id);
    }
    if (value.match && "exclude_glob" in value.match) {
      this._excludePatterns = value.match.exclude_glob ?? "";
    }
    const next: Record<string, unknown> = { ...this._config, ...value };
    if (!value.scope) delete next.scope;
    cleanBody(next);
    if (next.width !== "custom") delete next.custom_width;
    if (next.height !== "custom") {
      delete next.min_height;
      delete next.max_height;
    }
    const match = cleanMatch(next.match);
    if (match) next.match = match;
    else delete next.match;
    if (!next.replace_more_info) delete next.match;
    if (!next.entity && !next.match) delete next.show_header_actions;
    // Nothing to save, but the form may show something else (an ID with
    // characters that are not allowed).
    if (JSON.stringify(next) === JSON.stringify(this._config)) {
      this.requestUpdate();
      return;
    }
    this._emit(next as PopupCardConfig);
  }

  // ---------------------------------------------------------------------------
  // Open and close automatically
  // ---------------------------------------------------------------------------

  private _setOpenWhen(changes: Partial<PopupCardConfig>) {
    const next: Record<string, unknown> = { ...this._config, ...changes };
    cleanBody(next);
    if (!next.open_when) delete next.close_when_unmet;
    if (JSON.stringify(next) === JSON.stringify(this._config)) return;
    this._openWhenOpen = true;
    this._emit(next as PopupCardConfig);
  }

  private _openWhenChanged(ev: CustomEvent<{ value: VisibilityCondition[] }>) {
    ev.stopPropagation();
    const { value } = ev.detail;
    this._openConditions = value;
    this._setOpenWhen({ open_when: value.length ? value : undefined });
  }

  private _closeChanged(ev: CustomEvent<{ value: Partial<PopupCardConfig> }>) {
    ev.stopPropagation();
    const { on_close: action, ...value } = ev.detail.value;
    this._setOpenWhen({ ...value, on_close: this._unbind(action) });
  }

  private _renderOpenWhen() {
    const hass = this.hass!;
    const { open_when, on_close, entity, ...config } = this._config!;
    // About the popup's own entity, not the example: with several, there is
    // none until one is opened.
    this._openConditions = reuseEqualConditions(
      open_when,
      this._openConditions,
    );
    return html`
      <ha-expansion-panel
        outlined
        class="open-when"
        .expanded=${
          this._openWhenOpen ||
          Boolean(open_when || on_close || config.auto_close)
        }
      >
        <ha-svg-icon slot="leading-icon" .path=${mdiAutoMode}></ha-svg-icon>
        <div slot="header" role="heading" aria-level="3">
          ${localize(hass, "editor.section.open_when")}
        </div>
        <div class="panel-content">
          <p class="helper">${localize(hass, "editor.open_when_helper")}</p>
          ${
            customElements.get(CONDITIONS_EDITOR)
              ? keyed(
                  entity,
                  html`<ha-card-conditions-editor
                    .hass=${hass}
                    .conditions=${this._openConditions ?? []}
                    @context-request=${provideCurrentEntity(entity)}
                    @value-changed=${this._openWhenChanged}
                  ></ha-card-conditions-editor>`,
                )
              : html`<ha-alert alert-type="warning">
                  ${localize(hass, "editor.open_when_missing")}
                </ha-alert>`
          }
          <ha-form
            .hass=${hass}
            .data=${{
              close_when_unmet:
                config.close_when_unmet ?? DEFAULTS.close_when_unmet,
              auto_close: config.auto_close ?? DEFAULTS.auto_close,
              on_close: this._bind(on_close),
            }}
            .schema=${closeSchema(Boolean(open_when?.length))}
            .computeLabel=${computeLabel(hass)}
            .computeHelper=${computeHelper(hass, this._config!)}
            @value-changed=${this._closeChanged}
          ></ha-form>
          ${on_close ? nothing : this._renderSignal(signalOf(open_when))}
        </div>
      </ha-expansion-panel>
    `;
  }

  /** What is easy to miss with a helper that opens the popup, solved. */
  private _renderSignal(entityId: string | undefined) {
    const stateObj = entityId && this.hass!.states[entityId];
    if (!stateObj) return nothing;
    return html`
      <ha-alert alert-type="info" class="signal">
        ${localize(this.hass, "editor.signal_stays_on", {
          name: computeStateName(stateObj),
        })}
        <ha-button
          slot="action"
          appearance="plain"
          size="s"
          @click=${() =>
            this._setOpenWhen({
              on_close: {
                action: "perform-action",
                perform_action: "input_boolean.turn_off",
                target: { entity_id: entityId },
              },
            })}
        >
          ${localize(this.hass, "editor.signal_turn_off")}
        </ha-button>
      </ha-alert>
    `;
  }

  // ---------------------------------------------------------------------------
  // Pages
  // ---------------------------------------------------------------------------

  /** Goes to a page, or back to the popup without one. */
  private _showPage(index?: number) {
    this._page = index;
    this._sub = undefined;
    this._notice = undefined;
    this._undo = [];
    this._showNative = false;
    this._conditions = undefined;
    this._pageTab = "config";
    setActivePage(index);
  }

  private _openPage(index: number) {
    this._showPage(index);
    this.updateComplete.then(() => this.scrollIntoView({ block: "start" }));
  }

  private _closePage = () => {
    this._showPage();
    const scroll = () =>
      this.renderRoot
        .querySelector(".pages")
        ?.scrollIntoView({ block: "center" });
    // The forms above draw their fields in a later frame, and move it down.
    this.updateComplete.then(() =>
      requestAnimationFrame(() => requestAnimationFrame(scroll)),
    );
  };

  /** Changes the list of pages; one undo step if there is something to say. */
  private _setPages(
    changes: { pages?: readonly PopupPage[]; menu?: boolean },
    message?: string,
  ) {
    const before = this._config!;
    const next = withPages(before, changes);
    if (JSON.stringify(next) === JSON.stringify(before)) return;
    // The steps of before were about pages in another position.
    this._undo = [];
    this._notice = undefined;
    this._pagesOpen = true;
    if (message) {
      this._pushUndo((config) => restorePages(config, before));
    }
    this._emit(next);
    if (message) {
      this._toast(
        {
          message,
          action: {
            text: localize(this.hass, "editor.undo"),
            action: this._undoLast,
          },
        },
        true,
      );
    }
  }

  private _addPage() {
    const pages = effectivePages(this._config!);
    const index = newPageIndex(pages);
    this._setPages({ pages: pages.toSpliced(index, 0, { cards: [] }) });
    this._openPage(index);
  }

  private _deletePage(index: number) {
    if (this._page !== undefined) this._closePage();
    this._setPages(
      { pages: effectivePages(this._config!).toSpliced(index, 1) },
      localize(this.hass, "editor.page_deleted"),
    );
  }

  /** The native pages follow an entity; without one there are none to show. */
  private get _hasEntity(): boolean {
    return Boolean(this._config?.entity || this._config?.match);
  }

  private _nativePageIndex(id: string): number {
    return effectivePages(this._config!).findIndex(
      (page) => nativePageOf(page) === id,
    );
  }

  private _pageItems(): DisplayItem[] {
    const hass = this.hass!;
    const config = this._config!;
    const describe = (text: string, page: PopupPage | undefined) =>
      [
        text,
        ...(isOwnPage(page) && page.show_button === false
          ? [localize(hass, "editor.page_no_button")]
          : []),
        ...(pageConditions(page)
          ? [hass.localize("ui.panel.lovelace.editor.edit_card.tab_visibility")]
          : []),
      ].join(" · ");
    const own = effectivePages(config).flatMap((page, index): DisplayItem[] => {
      if (!isOwnPage(page)) return [];
      const count = allCards(page).length;
      return [
        {
          value: String(index),
          label: pageName(hass, config, index),
          description: describe(
            count === 1
              ? localize(hass, "card.cards_count_one")
              : localize(hass, "card.cards_count", { count }),
            page,
          ),
          icon: page.icon || DEFAULT_PAGE_ICON,
          disableHiding: true,
        },
      ];
    });
    if (!this._hasEntity) return own;
    const native = (id: NativePage) =>
      effectivePages(config)[this._nativePageIndex(id)];
    return [
      ...own,
      {
        value: "history",
        label: hass.localize("ui.dialogs.more_info_control.history"),
        description: describe(
          localize(hass, "editor.page_history"),
          native("history"),
        ),
        iconPath: mdiChartBoxOutline,
      },
      {
        value: "settings",
        label: hass.localize("ui.dialogs.more_info_control.settings"),
        description: describe(
          localize(hass, "editor.page_settings"),
          native("settings"),
        ),
        iconPath: mdiCogOutline,
      },
    ];
  }

  private _pagesChanged(ev: CustomEvent<{ value: { order: string[] } }>) {
    ev.stopPropagation();
    const pages = effectivePages(this._config!);
    const { order } = ev.detail.value;
    for (const page of pages) {
      const id = nativePageOf(page);
      if (id) this._nativePages.set(id, page);
    }
    const next = order.flatMap((value): PopupPage[] => {
      const page =
        pages[Number(value)] ??
        this._nativePages.get(value) ??
        DEFAULT_PAGES.find((id) => id === value);
      return page ? [page] : [];
    });
    this._setPages({
      pages: this._hasEntity
        ? next
        : // Not in the list now, but they are if the popup gets an entity.
          [...next, ...pages.filter((page) => !isOwnPage(page))],
    });
  }

  private _menuChanged(ev: CustomEvent<{ value: { show_menu: boolean } }>) {
    ev.stopPropagation();
    this._setPages({ menu: ev.detail.value.show_menu });
  }

  /** The bin is for the own pages; the native ones have the eye. */
  private _renderPageActions = (item: DisplayItem) => {
    const native = Number.isNaN(Number(item.value));
    const index = native
      ? this._nativePageIndex(item.value)
      : Number(item.value);
    // A hidden one is not in the config: there is nowhere to write.
    if (index < 0 || (native && !this._hasVisibility)) return nothing;
    const hass = this.hass!;
    // Drawn inside the list, out of reach of the styles of this editor.
    return html`
      <div style="display: flex; gap: var(--ha-space-4)">
        <ha-icon-button
          .label=${hass.localize("ui.common.edit")}
          .path=${mdiPencil}
          @click=${() => this._openPage(index)}
        ></ha-icon-button>
        ${
          native
            ? nothing
            : html`<ha-icon-button
                .label=${hass.localize("ui.common.delete")}
                .path=${mdiDelete}
                @click=${() => this._deletePage(index)}
              ></ha-icon-button>`
        }
      </div>
    `;
  };

  private _renderPages() {
    const hass = this.hass!;
    const config = this._config!;
    const items = this._pageItems();
    const pages = effectivePages(config);
    const order = pages.map((page, index) =>
      isOwnPage(page) ? String(index) : nativePageOf(page)!,
    );
    const hidden = items
      .map(({ value }) => value)
      .filter((value) => !order.includes(value));
    return html`
      <ha-expansion-panel
        outlined
        class="pages"
        .expanded=${this._pagesOpen || ownPages(config).length > 0}
      >
        <ha-svg-icon
          slot="leading-icon"
          .path=${mdiViewCarouselOutline}
        ></ha-svg-icon>
        <div slot="header" role="heading" aria-level="3">
          ${localize(hass, "editor.section.pages")}
        </div>
        <div class="panel-content">
          <p class="helper">${localize(hass, "editor.pages_helper")}</p>
          ${this._notice?.pages ? this._renderNotice() : nothing}
          ${
            this._displayList === false
              ? html`<ha-alert alert-type="warning">
                  ${localize(hass, "editor.pages_missing")}
                </ha-alert>`
              : this._displayList && items.length
                ? html`<ha-items-display-editor
                    .items=${items}
                    .value=${{ order, hidden }}
                    .actionsRenderer=${this._renderPageActions}
                    @value-changed=${this._pagesChanged}
                  ></ha-items-display-editor>`
                : nothing
          }
          <ha-button appearance="filled" size="s" @click=${this._addPage}>
            <ha-svg-icon slot="start" .path=${mdiPlus}></ha-svg-icon>
            ${localize(hass, "editor.page_add")}
          </ha-button>
          ${
            this._hasEntity
              ? html`<ha-form
                  .hass=${hass}
                  .data=${{ show_menu: showsMenu(config) }}
                  .schema=${menuSchema}
                  .computeLabel=${computeLabel(hass)}
                  @value-changed=${this._menuChanged}
                ></ha-form>`
              : nothing
          }
        </div>
      </ha-expansion-panel>
    `;
  }

  private _setPage(page: PopupPageConfig) {
    const config = withBodyAt(this._config!, this._page, page);
    if (JSON.stringify(config) === JSON.stringify(this._config)) {
      this.requestUpdate();
      return;
    }
    this._emit(config);
  }

  private _pageChanged(ev: CustomEvent<{ value: Record<string, unknown> }>) {
    ev.stopPropagation();
    if (!this._editedPage) return;
    const next = { ...this._editedPage, ...ev.detail.value };
    if (typeof next.id === "string") next.id = sanitizePopupId(next.id);
    if (next.show_button) delete next.show_button;
    cleanBody(next);
    this._setPage(next);
  }

  /** `hui-card-visibility-editor` answers with its config and the conditions. */
  private _visibilityChanged(
    ev: CustomEvent<{ value: { visibility?: VisibilityCondition[] } }>,
  ) {
    ev.stopPropagation();
    const page = this._pageAt;
    if (!page) return;
    const { visibility } = ev.detail.value;
    this._conditions = visibility;
    const next = withConditions(page, this._unbind(visibility));
    if (isOwnPage(next)) {
      this._setPage(next);
      return;
    }
    const pages = effectivePages(this._config!).with(this._page!, next);
    this._emit(withPages(this._config!, { pages }));
  }

  private get _hasVisibility(): boolean {
    return Boolean(customElements.get(VISIBILITY_EDITOR));
  }

  /** The content of the Visibility tab of a card. */
  private _renderPageVisibility(page: PopupPage) {
    // The same objects as last time, so that open conditions stay open.
    this._conditions = reuseEqualConditions(
      this._bind(pageConditions(page)),
      this._conditions,
    );
    return html`
      <hui-card-visibility-editor
        .hass=${this.hass}
        .config=${{ visibility: this._conditions }}
        .entityId=${this._sample ?? this._config!.entity}
        @value-changed=${this._visibilityChanged}
      ></hui-card-visibility-editor>
    `;
  }

  private _pageTabChanged(
    ev: CustomEvent<{ name: MoreInfoPopupCardEditor["_pageTab"] }>,
  ) {
    ev.stopPropagation();
    this._pageTab = ev.detail.name;
  }

  /** The tabs of `hui-card-element-editor`. */
  private _renderPageTabs() {
    return html`
      <ha-tab-group @wa-tab-show=${this._pageTabChanged}>
        ${PAGE_TABS.map(
          (tab) => html`
            <ha-tab-group-tab
              slot="nav"
              .active=${this._pageTab === tab}
              panel=${tab}
            >
              ${this.hass!.localize(`ui.panel.lovelace.editor.edit_card.tab_${tab}`)}
            </ha-tab-group-tab>
          `,
        )}
      </ha-tab-group>
    `;
  }

  /** A page of Home Assistant: only when it is there can be changed. */
  private _renderNativePage(page: PopupPage) {
    return html`
      ${this._renderSubHeader(
        this.hass!.localize(
          `ui.dialogs.more_info_control.${nativePageOf(page)}`,
        ),
        nothing,
        this._closePage,
      )}
      ${this._renderPageVisibility(page)}
    `;
  }

  /** One page: its options and its cards, as in the popup. */
  private _renderPage(index: number, page: PopupPageConfig) {
    const hass = this.hass!;
    const id = this._config!.popup_id;
    const data = {
      ...DEFAULTS,
      show_button: true,
      ...page,
      header: { ...ZONE_DEFAULTS, ...page.header },
      footer: { ...ZONE_DEFAULTS, ...page.footer },
    };
    const form = (schema: Schema[]) => html`
      <ha-form
        .hass=${hass}
        .data=${data}
        .schema=${schema}
        .computeLabel=${pageLabel(hass)}
        .computeHelper=${pageHelper(hass, page, id)}
        @value-changed=${this._pageChanged}
      ></ha-form>
    `;
    const tabs = this._hasVisibility;
    return html`
      ${this._renderSubHeader(
        pageName(hass, this._config!, index),
        html`<ha-icon-button
          .label=${hass.localize("ui.common.delete")}
          .path=${mdiDelete}
          @click=${() => this._deletePage(index)}
        ></ha-icon-button>`,
        this._closePage,
      )}
      ${tabs ? this._renderPageTabs() : nothing}
      ${
        tabs && this._pageTab === "visibility"
          ? this._renderPageVisibility(page)
          : html`
              ${form(buildPageSchema(hass, page))}
              ${form(pageLinkSchema(hass, id))}
              ${
                page.show_button === false && !page.id
                  ? html`<ha-alert class="unreachable" alert-type="warning">
                      ${localize(hass, "editor.page_unreachable")}
                    </ha-alert>`
                  : nothing
              }
              ${this._renderCards()}
            `
      }
    `;
  }

  /** What an empty page can start from: the native page it may replace. */
  private get _historyStart():
    { target: NativeTarget; cards: LovelaceCardConfig[] } | undefined {
    const target = this._nativeTarget();
    if (!this._hasEntity || !target) return undefined;
    const cards = historyCards(this.hass!, target);
    return cards.length ? { target, cards } : undefined;
  }

  /** Copies of the native history that can be changed, in its place. */
  private _startFromHistory(cards: LovelaceCardConfig[]) {
    const hass = this.hass!;
    const before = structuredClone(this._config!);
    const page = this._page!;
    const replaced = this._nativePageIndex("history");
    const visibility = pageConditions(effectivePages(before)[replaced]);
    const filled = withBodyAt(before, page, {
      ...(visibility ? { visibility } : {}),
      name: hass.localize("ui.dialogs.more_info_control.history"),
      icon: "mdi:chart-box-outline",
      ...this._editedPage,
      cards,
    } as PopupPageConfig);
    this._pushUndo((config) => restorePages(config, before));
    const pages = effectivePages(filled).filter(
      (item) => nativePageOf(item) !== "history",
    );
    // The page moves up if the native one was before it.
    this._page = pages.findIndex(
      (item) => isOwnPage(item) && item.cards === cards,
    );
    setActivePage(this._page);
    this._emit(withPages(filled, { pages }));
    this._toast({
      message: localize(hass, "editor.page_from_history_done"),
      action: {
        text: localize(hass, "editor.undo"),
        action: this._undoLast,
      },
    });
  }

  private _renderHistoryStart({
    target,
    cards,
  }: {
    target: NativeTarget;
    cards: LovelaceCardConfig[];
  }) {
    const hass = this.hass!;
    return html`
      <div class="native">
        <div class="native-title">
          ${localize(hass, "editor.page_from_history")}
        </div>
        <p>
          ${localize(hass, "editor.page_from_history_text", {
            name: this._nativeName(target),
          })}
        </p>
        <div class="native-actions">
          <ha-button size="s" @click=${() => this._startFromHistory(cards)}>
            ${localize(hass, "editor.page_from_history_add")}
          </ha-button>
        </div>
      </div>
    `;
  }

  /** The card being edited is in the library, or is being added to it. */
  private get _inLibrary(): boolean {
    return isLibraryPath(window.location.pathname);
  }

  private async _addToLibrary() {
    const hass = this.hass!;
    this._libraryError = undefined;
    this._addingToLibrary = true;
    try {
      const popup = structuredClone(this._styledConfig);
      delete popup.scope;
      await addToLibrary(
        hass,
        validateConfig(popup),
        localize(hass, "editor.library_dashboard"),
      );
      this._addedToLibrary = popup.popup_id;
    } catch (err) {
      const { message } = (err ?? {}) as { message?: string };
      this._libraryError =
        message === "strategy"
          ? localize(hass, "editor.library_generated")
          : localize(hass, "editor.library_error", {
              error: message ?? String(err),
            });
    } finally {
      this._addingToLibrary = false;
    }
  }

  private _testPopup() {
    if (!this._config) return;
    let config;
    try {
      config = resolveConfig(validateConfig(this._styledConfig));
    } catch (err) {
      this._toast({ message: (err as Error).message });
      return;
    }
    // A template popup is tested with its example entity.
    config = bindEntity(
      config,
      previewEntity(config, this.hass!, this._sample),
    );
    // A test changes nothing in the house, nor counts as having been shown.
    config = { ...config, open_when: undefined, on_close: undefined };
    fireEvent(this, "show-dialog", {
      dialogTag: DIALOG_TAG,
      dialogImport: () => Promise.resolve(),
      dialogParams: {
        config,
        page: this._page,
        onPageHidden: () => this._tellHidden(),
      } satisfies PopupDialogParams,
      addHistory: true,
    });
  }

  /** Test popup, on a page that is not there now: why it shows the main one. */
  private _tellHidden() {
    const hass = this.hass!;
    fireEvent(this, "hass-notification", {
      message: `${pageName(hass, this._config!, this._page!)}: ${hass.localize(
        "ui.panel.lovelace.editor.condition-editor.visibility_status.hidden.supporting",
      )}`,
    });
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  protected override render() {
    if (!this.hass || !this._config) return nothing;
    if (!this._ready) return html`<ha-spinner size="small"></ha-spinner>`;
    if (this._sub?.kind === "add") return this._renderAdd();
    if (
      this._sub?.kind === "edit" &&
      this._cards(this._sub.zone)[this._sub.index]
    ) {
      return this._renderEdit(this._sub.zone, this._sub.index);
    }
    const page = this._pageAt;
    if (!page) return this._renderMain();
    return isOwnPage(page)
      ? this._renderPage(this._page!, page)
      : this._renderNativePage(page);
  }

  private _renderMain() {
    const hass = this.hass!;
    const config = this._config!;
    // Zone selects show their defaults (the YAML keeps only changes).
    const inLibrary = this._inLibrary;
    const data = {
      ...DEFAULTS,
      ...config,
      ...(inLibrary || this._wantsLibrary ? { scope: "library" as const } : {}),
      ...(config.match || this._excludePatterns !== undefined
        ? { match: matchFormData(config.match ?? {}, this._excludePatterns) }
        : {}),
      header: { ...ZONE_DEFAULTS, ...config.header },
      footer: { ...ZONE_DEFAULTS, ...config.footer },
    };
    const [general, ...rest] = buildSchema(hass, data, inLibrary);
    const form = (schema: unknown[]) => html`
      <ha-form
        .hass=${hass}
        .data=${data}
        .schema=${schema}
        .computeLabel=${computeLabel(hass)}
        .computeHelper=${computeHelper(hass, config, inLibrary)}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
    return html`
      ${form([general])}
      ${this._wantsLibrary ? this._renderLibraryNotice() : nothing}
      ${form(rest)} ${this._renderOpenWhen()} ${this._renderPages()}
      ${this._renderCards()}
    `;
  }

  /** The cards of the popup's main content, or of the page being edited. */
  private _renderCards() {
    const hass = this.hass!;
    const config = this._config!;
    const body = this._body;
    const onPage = this._editedPage !== undefined;
    const target = this._nativeTarget();
    // The more-info is for the main content; a page has the history.
    const offer = onPage ? undefined : this._nativeOffer(target);
    const count = allCards(body).length;
    const empty = !count;
    const panel = body.layout === "panel";
    const history = onPage && empty && !panel ? this._historyStart : undefined;
    return html`
      <div class="cards-header">
        <h3>${localize(hass, "editor.tab.cards")}</h3>
        <div class="cards-actions">
          ${
            offer?.hidden && !this._showNative
              ? html`<ha-button
                  appearance="plain"
                  size="s"
                  @click=${() => {
                    this._showNative = true;
                  }}
                >
                  ${localize(
                    hass,
                    offer.kind === "block" ? "native.split" : "native.add",
                  )}
                </ha-button>`
              : nothing
          }
          <ha-button appearance="plain" size="s" @click=${this._testPopup}>
            ${localize(hass, "editor.test_popup")}
          </ha-button>
        </div>
      </div>
      ${this._notice?.pages ? nothing : this._renderNotice()}
      ${panel ? this._renderPanelNote(count) : nothing} ${this._renderSample()}
      ${history ? this._renderHistoryStart(history) : nothing}
      ${
        target && offer && (!offer.hidden || this._showNative)
          ? this._renderNativeOffer(target, offer)
          : nothing
      }
      ${
        empty && !onPage && !config.match && !target && !panel
          ? this._renderNativeStart()
          : nothing
      }
      ${
        body.layout === "zones"
          ? html`<div class="zones">
              ${this._zones.map((zone) => this._renderZone(zone))}
            </div>`
          : html`
              ${
                empty && (onPage || config.match || panel) && !offer
                  ? html`<p class="empty">
                      ${localize(
                        hass,
                        onPage ? "editor.page_empty" : "editor.empty",
                      )}
                    </p>`
                  : nothing
              }
              ${this._renderGrid("main")}
            `
      }
    `;
  }

  private _renderNotice() {
    if (!this._notice) return nothing;
    return html`
      <ha-alert alert-type="info" class="notice">
        ${this._notice.message}
        ${
          this._notice.undo
            ? html`<ha-button
                slot="action"
                appearance="plain"
                size="s"
                @click=${this._undoLast}
              >
                ${localize(this.hass, "editor.undo")}
              </ha-button>`
            : nothing
        }
      </ha-alert>
    `;
  }

  /** `layout: panel`: why there is no "Add card", or that it has too many. */
  private _renderPanelNote(count: number) {
    if (!count) return nothing;
    return count > 1
      ? html`<ha-alert alert-type="warning" class="notice">
          ${localize(this.hass, "editor.panel_many", { count })}
        </ha-alert>`
      : html`<p class="empty">${localize(this.hass, "editor.panel_one")}</p>`;
  }

  /** Name of what the native parts are about. */
  private _nativeName(target: NativeTarget): string {
    const stateObj = this.hass!.states[target.entity];
    return stateObj
      ? computeStateName(stateObj)
      : localize(this.hass, "native.opened_entity");
  }

  /** An empty popup with no entity: which more-info to start from. */
  private _renderNativeStart() {
    const hass = this.hass!;
    return html`
      <div class="native">
        <div class="native-title">${localize(hass, "native.start_title")}</div>
        <p>${localize(hass, "native.start_pick")}</p>
        <ha-selector
          .hass=${hass}
          .selector=${{ entity: {} }}
          .required=${false}
          @value-changed=${this._nativeEntityPicked}
        ></ha-selector>
      </div>
    `;
  }

  /** What the native more-info has and the popup doesn't. */
  private _renderNativeOffer(target: NativeTarget, offer: NativeOffer) {
    const hass = this.hass!;
    const name = this._nativeName(target);
    if (offer.kind === "start") {
      return html`
        <div class="native">
          <div class="native-title">
            ${localize(hass, "native.start_title")}
          </div>
          <p>${localize(hass, "native.start_text", { name })}</p>
          <p class="native-list">
            ${offer.parts
              .map((part) => partLabel(hass, target, part))
              .join(" · ")}
          </p>
          <div class="native-actions">
            <ha-button
              size="s"
              @click=${() => this._addNative(target, offer.parts)}
            >
              ${localize(hass, "native.add")}
            </ha-button>
          </div>
        </div>
      `;
    }
    // Asked for with the button: there is nothing to ignore, only to close.
    const ignore = offer.hidden
      ? html`
          <ha-button
            appearance="plain"
            size="s"
            @click=${() => {
              this._showNative = false;
            }}
          >
            ${hass.localize("ui.common.close")}
          </ha-button>
        `
      : html`
          <ha-button
            appearance="plain"
            size="s"
            @click=${() => this._ignoreNative(target, offer)}
          >
            ${localize(hass, "native.ignore")}
          </ha-button>
        `;
    if (offer.kind === "block") {
      return html`
        <div class="native">
          <p>${localize(hass, "native.block_text")}</p>
          <div class="native-actions">
            <ha-button
              appearance="filled"
              size="s"
              @click=${() => this._splitNative(target)}
            >
              ${localize(hass, "native.split")}
            </ha-button>
            ${ignore}
          </div>
        </div>
      `;
    }
    return html`
      <div class="native">
        <p>${localize(hass, "native.missing_text", { name })}</p>
        ${this._renderNativeParts(target, offer.parts)}
        <div class="native-actions">
          ${this._renderAddAll(target, offer.parts)} ${ignore}
        </div>
      </div>
    `;
  }

  private _renderAddAll(target: NativeTarget, parts: NativePart[]) {
    if (parts.length < 2) return nothing;
    return html`
      <ha-button
        appearance="filled"
        size="s"
        @click=${() => this._addNative(target, parts)}
      >
        ${localize(this.hass, "native.add_all")}
      </ha-button>
    `;
  }

  /** One button per part, to add only that one. */
  private _renderNativeParts(target: NativeTarget, parts: NativePart[]) {
    return html`
      <div class="native-parts">
        ${parts.map(
          (part) => html`
            <ha-button
              appearance="outlined"
              variant="neutral"
              size="s"
              @click=${() => this._addNative(target, [part])}
            >
              <ha-svg-icon slot="start" .path=${mdiPlus}></ha-svg-icon>
              ${partLabel(this.hass!, target, part)}
            </ha-button>
          `,
        )}
      </div>
    `;
  }

  /** While adding a card: the native parts the popup doesn't have. */
  private _renderSuggested() {
    const target = this._nativeTarget();
    if (!target || this._body.layout === "panel") return nothing;
    const parts = missingParts(this._body, this.hass!, target, this._elsewhere);
    if (!parts.length) return nothing;
    return html`
      <div class="native">
        <p>
          ${localize(this.hass, "native.suggested", {
            name: this._nativeName(target),
          })}
        </p>
        ${this._renderNativeParts(target, parts)}
        <div class="native-actions">${this._renderAddAll(target, parts)}</div>
      </div>
    `;
  }

  /** While editing one of our cards: what it doesn't show of its entity. */
  private _renderCardOffer(card: LovelaceCardConfig) {
    // The YAML editor doesn't see changes from outside.
    if (!this._isOwnCard(card) || !this._guiMode) return nothing;
    const entity = this._nativeCardEntity(card);
    const target = entity ? this._nativeTarget(entity) : undefined;
    if (!target) return nothing;
    const offer = this._nativeOffer(target);
    return offer && !offer.hidden
      ? this._renderNativeOffer(target, offer)
      : nothing;
  }

  /** How to have the popup on every dashboard: add it to the library. */
  private _renderLibraryNotice() {
    const hass = this.hass!;
    const id = this._config!.popup_id;
    const panel = dashboardPanel(hass, LIBRARY_URL_PATH);
    const title = panel?.title ?? localize(hass, "editor.library_dashboard");
    if (this._addedToLibrary !== undefined && this._addedToLibrary === id) {
      return html`<ha-alert class="library" alert-type="success">
        ${localize(hass, "editor.library_added", { title })}
      </ha-alert>`;
    }
    const repeated = getRegistry()
      .withId(id, "library")
      .some((host) => host.popupRemote);
    // A YAML dashboard is not written from the UI.
    const yaml = Boolean(panel) && !isEditableDashboard(hass, LIBRARY_URL_PATH);
    const canAdd = !repeated && !yaml;
    const text = repeated
      ? localize(hass, "editor.library_repeated", { title, id })
      : localize(
          hass,
          yaml ? "editor.library_yaml" : "editor.library_add_text",
          { title, url: `/${LIBRARY_URL_PATH}` },
        );
    return html`
      <ha-alert
        class="library"
        alert-type=${repeated ? "warning" : "info"}
        .narrow=${canAdd}
        .title=${localize(hass, "editor.library_title")}
      >
        ${text}
        ${
          canAdd
            ? html`<ha-button
                slot="action"
                appearance="plain"
                size="s"
                .loading=${this._addingToLibrary}
                @click=${this._addToLibrary}
              >
                ${localize(hass, "editor.library_add")}
              </ha-button>`
            : nothing
        }
      </ha-alert>
      ${
        this._libraryError
          ? html`<ha-alert class="library" alert-type="error">
              ${this._libraryError}
            </ha-alert>`
          : nothing
      }
    `;
  }

  /** What the cards of a template popup are shown with, and how many match. */
  private _renderSample() {
    const hass = this.hass!;
    if (!this._config?.match) return nothing;
    if (!this._sample) {
      return this._matches.length
        ? nothing
        : html`<ha-alert alert-type="warning" class="notice">
            ${localize(hass, "editor.no_match")}
          </ha-alert>`;
    }
    const count = this._matches.length;
    return html`
      <ha-selector
        class="sample"
        .hass=${hass}
        .label=${localize(hass, "editor.sample")}
        .helper=${
          count === 1
            ? localize(hass, "editor.sample_helper_one")
            : localize(hass, "editor.sample_helper", { count })
        }
        .selector=${{ entity: { include_entities: this._candidates } }}
        .required=${true}
        .value=${this._sample}
        @value-changed=${this._sampleChanged}
      ></ha-selector>
    `;
  }

  /**
   * In a template popup, whether a card follows the opened entity, and how to
   * make it do so. Our own editors have it in their entity picker.
   */
  private _renderSampleNote(card: LovelaceCardConfig) {
    const sample = this._sample;
    if (!sample || TEMPLATE_AWARE_CARDS.includes(card.type)) return nothing;
    const name = (entityId: string) => {
      const stateObj = this.hass!.states[entityId];
      return stateObj ? computeStateName(stateObj) : entityId;
    };
    const follows = namesEntity(card, THIS_ENTITY);
    if (!follows && asTemplateCard(card, sample) === card) return nothing;
    return html`
      <div class="sample-note">
        <ha-svg-icon .path=${mdiInformationOutline}></ha-svg-icon>
        <span>
          ${
            follows
              ? localize(this.hass, "editor.sample_note", {
                  name: name(sample),
                })
              : localize(this.hass, "editor.fixed_note", {
                  name: name(card.entity as string),
                })
          }
        </span>
        ${
          follows
            ? nothing
            : html`<ha-button
                appearance="plain"
                size="s"
                @click=${this._followEntity}
              >
                ${localize(this.hass, "editor.follow_entity")}
              </ha-button>`
        }
      </div>
    `;
  }

  private _followEntity() {
    if (this._sub?.kind !== "edit" || !this._sample) return;
    const { zone, index } = this._sub;
    const cards = [...this._cards(zone)];
    cards[index] = asTemplateCard(cards[index]!, this._sample);
    this._setCards({ [zone]: cards });
  }

  private _renderGrid(zone: ZoneId) {
    const config = this._body;
    return html`
      <div
        class=${classMap({
          grid: true,
          borderless: config.card_borders === false,
        })}
        data-zone=${zone}
        style=${styleMap({ "--column-span": String(config.column_span ?? 1) })}
        @ll-edit-card=${this._interceptEdit}
        @ll-duplicate-card=${this._interceptEdit}
        @ll-create-card=${this._interceptCreate}
        @ll-delete-card=${this._interceptCardAction}
        @ll-copy-card=${this._interceptCardAction}
        @ll-cut-card=${this._interceptCardAction}
        @ll-paste-card=${this._interceptCardAction}
        @pointerdown=${this._rollbackDrag}
      >
        ${this._sections.get(zone)}
      </div>
    `;
  }

  /** One zone of the layout frame: its name, options and cards. */
  private _renderZone(zone: Zone) {
    const hass = this.hass!;
    return html`
      <section class="zone zone-${zone.id}">
        <div class="zone-label">
          <span class="zone-title">
            ${localize(hass, `editor.zone.${zone.id}`)}
          </span>
          <span class="zone-hint">
            ${localize(hass, `editor.zone.${zone.id}_hint`)}
          </span>
        </div>
        ${this._renderGrid(zone.id)}
      </section>
    `;
  }

  private _renderSubHeader(
    title: string,
    actions: unknown = nothing,
    back = this._back,
  ) {
    return html`
      <div class="sub-header">
        <ha-icon-button-prev
          .label=${localize(this.hass, "editor.back")}
          @click=${back}
        ></ha-icon-button-prev>
        <span class="sub-title">${title}</span>
        <div class="sub-actions">${actions}</div>
      </div>
    `;
  }

  private _renderAdd() {
    return html`
      ${this._renderSubHeader(localize(this.hass, "editor.add_card"))}
      ${this._renderSuggested()}
      <hui-card-picker
        .hass=${this.hass}
        .lovelace=${this.lovelace ?? { views: [] }}
        @config-changed=${this._cardPicked}
      ></hui-card-picker>
    `;
  }

  private _renderEdit(zone: ZoneId, index: number) {
    const hass = this.hass!;
    const card = this._cards(zone)[index];
    const label = (key: string) =>
      hass.localize(`ui.panel.lovelace.editor.edit_card.${key}`);
    const actions = html`
      <ha-icon-button
        .label=${label(this._guiMode ? "show_code_editor" : "show_visual_editor")}
        .path=${this._guiMode ? mdiCodeBraces : mdiListBoxOutline}
        .disabled=${!this._guiModeAvailable}
        @click=${this._toggleMode}
      ></ha-icon-button>
      <ha-icon-button
        .label=${label("duplicate")}
        .path=${mdiContentDuplicate}
        @click=${() => this._duplicate(zone, index)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${label("copy")}
        .path=${mdiContentCopy}
        @click=${() => this._copyNative(zone, index)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${label("cut")}
        .path=${mdiContentCut}
        @click=${() => this._cut(zone, index)}
      ></ha-icon-button>
      <ha-icon-button
        .label=${label("delete")}
        .path=${mdiDelete}
        @click=${() => this._delete(zone, index)}
      ></ha-icon-button>
    `;
    return html`
      ${this._renderSubHeader(localize(hass, "editor.edit_card"), actions)}
      ${this._renderNotice()} ${this._renderCardOffer(card!)}
      ${this._renderSampleNote(card!)}
      <hui-card-element-editor
        .hass=${hass}
        .lovelace=${this.lovelace}
        .value=${this._shownCard(card!)}
        .sectionConfig=${this._zoneSectionConfig(zone)}
        show-visibility-tab
        @config-changed=${this._cardChanged}
        @GUImode-changed=${this._guiModeChanged}
      ></hui-card-element-editor>
    `;
  }

  static override styles = css`
    :host {
      display: block;
    }
    .cards-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin: var(--ha-space-6) 0 var(--ha-space-2);
    }
    .cards-header h3 {
      margin: 0;
      font-size: var(--ha-font-size-l);
      font-weight: var(--ha-font-weight-medium);
    }
    .cards-header {
      flex-wrap: wrap;
      gap: 0 var(--ha-space-2);
    }
    .cards-actions {
      display: flex;
      flex-wrap: wrap;
      margin-inline-start: auto;
    }
    .native {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-3);
      margin-bottom: var(--ha-space-4);
      padding: var(--ha-space-4);
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-border-radius-lg);
    }
    .native p {
      margin: 0;
      color: var(--secondary-text-color);
    }
    .native-title {
      font-size: var(--ha-font-size-l);
      font-weight: var(--ha-font-weight-medium);
    }
    .native .native-list {
      color: var(--primary-text-color);
    }
    .native-parts,
    .native-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ha-space-2);
    }
    .native-actions:empty {
      display: none;
    }
    .notice {
      display: block;
      margin-bottom: var(--ha-space-2);
    }
    ha-form {
      display: block;
    }
    ha-form + ha-form,
    .library,
    .library + ha-form,
    .open-when ha-form {
      display: block;
      margin-top: var(--ha-space-6);
    }
    .unreachable {
      display: block;
      margin-top: var(--ha-space-4);
    }
    /* The alert makes its action as narrow as the longest word. */
    .library ha-button,
    .signal ha-button {
      min-width: max-content;
    }
    .signal {
      display: block;
      margin-top: var(--ha-space-3);
    }
    .library + .library {
      margin-top: var(--ha-space-2);
    }
    .sample {
      display: block;
      margin-bottom: var(--ha-space-2);
    }
    .sample-note {
      display: flex;
      align-items: center;
      gap: var(--ha-space-2);
      margin: 0 0 var(--ha-space-4);
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s);
    }
    .sample-note span {
      flex: 1;
      min-width: 0;
    }
    .sample-note ha-svg-icon {
      --mdc-icon-size: 18px;
      flex: none;
    }
    .sample-note ha-button {
      flex: none;
    }
    /* The expandable sections of ha-form. */
    ha-expansion-panel {
      display: block;
      margin-top: var(--ha-space-6);
      --expansion-panel-content-padding: 0;
      border-radius: var(--ha-border-radius-md);
      --ha-card-border-radius: var(--ha-border-radius-md);
    }
    ha-expansion-panel > ha-svg-icon {
      color: var(--secondary-text-color);
    }
    .panel-content {
      padding: var(--ha-space-3);
    }
    .panel-content .helper {
      margin: 0 0 var(--ha-space-3);
      color: var(--secondary-text-color);
    }
    .pages .panel-content > ha-button {
      margin: var(--ha-space-3) 0;
    }
    /* The gap ha-form leaves for a field below. */
    .pages .panel-content > ha-form {
      margin-bottom: calc(-1 * var(--ha-space-6));
    }
    /* As in hui-card-element-editor. */
    ha-tab-group {
      margin-bottom: 16px;
    }
    ha-tab-group-tab {
      flex: 1;
    }
    ha-tab-group-tab::part(base) {
      width: 100%;
      justify-content: center;
    }
    .empty {
      color: var(--secondary-text-color);
      margin: 0 0 var(--ha-space-2);
    }
    .grid {
      display: block;
      padding: var(--ha-space-2) 0;
    }
    /* card_borders: false, as in the popup */
    .grid.borderless {
      --ha-card-border-width: 0;
      --ha-card-box-shadow: none;
    }
    /* layout: zones, drawn as the popup frame */
    .zones {
      display: flex;
      flex-direction: column;
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-border-radius-lg);
      overflow: hidden;
    }
    .zone {
      padding: var(--ha-space-2) var(--ha-space-3) 0;
    }
    .zone + .zone {
      border-top: 1px dashed var(--divider-color);
    }
    .zone-main {
      background: var(--secondary-background-color);
      padding-bottom: var(--ha-space-4);
    }
    .zone-label {
      display: flex;
      align-items: baseline;
      gap: var(--ha-space-2);
      margin-bottom: var(--ha-space-2);
    }
    .zone-title {
      font-weight: var(--ha-font-weight-medium);
    }
    .zone-hint {
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s);
    }
    .sub-header {
      display: flex;
      align-items: center;
      gap: var(--ha-space-1);
      margin: 0 0 var(--ha-space-4);
      border-bottom: 1px solid var(--divider-color);
      padding-bottom: var(--ha-space-2);
    }
    .sub-title {
      flex: 1;
      font-size: var(--ha-font-size-l);
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .sub-actions {
      display: flex;
    }
  `;
}

if (!customElements.get(EDITOR_TAG)) {
  customElements.define(EDITOR_TAG, MoreInfoPopupCardEditor);
}

declare global {
  interface HTMLElementTagNameMap {
    [EDITOR_TAG]: MoreInfoPopupCardEditor;
  }
}
