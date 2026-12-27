/**
 * `custom:more-info-popup-card`
 *
 * Invisible on the dashboard, a tile-like placeholder in edit mode and an
 * inline popup surface in the card editor preview. Opening it shows
 * `<more-info-popup-dialog>` through HA's dialog manager.
 */
import {
  mdiAlertOutline,
  mdiClose,
  mdiDockWindow,
  mdiDotsVertical,
  mdiEyeOff,
  mdiLayersOutline,
} from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { keyed } from "lit/directives/keyed.js";
import {
  CARD_TAG,
  CARD_TYPE,
  DIALOG_TAG,
  EDITOR_TAG,
  resolveConfig,
  slugify,
  validateConfig,
  type PopupCardConfig,
  type ResolvedPopupConfig,
} from "./config";
import { computeStateName, isAdmin } from "./ha/entity";
import { fireEvent } from "./ha/fire-event";
import {
  ensureDialogElements,
  isSupportedHaVersion,
  MIN_HA_VERSION,
} from "./ha/internals";
import { renderBody, zoneStyles, ZoneSections, type BodyConfig } from "./zones";
import { contentStyles, headerStyles } from "./ha/styles";
import type {
  HomeAssistant,
  LovelaceCard,
  LovelaceGridOptions,
} from "./ha/types";
import { PopupStyles } from "./ha/uix";
import { localize } from "./localize/localize";
import "./popup-dialog";
import type { PopupDialogParams } from "./popup-dialog";
import {
  everyCard,
  findPage,
  headerSlots,
  isOwnPage,
  pageConditions,
  pageName,
  popupBodies,
  showsMenu,
  splitButtons,
} from "./pages";
import {
  computeHeaderInfo,
  headerButtons,
  pageIdOf,
  renderHeaderButton,
  renderTitle,
  type Frame,
} from "./popup-header";
import { getRegistry, type OpenOptions, type PopupHost } from "./registry";
import { bindEntity } from "./match";
import { openConditions } from "./open-when";
import {
  activePage,
  activeSample,
  onSampleChange,
  previewEntity,
} from "./template-sample";
import {
  OPEN_PRELOAD_TIMEOUT,
  preloadPopup,
  preloadPopupWithin,
} from "./preload";
import {
  suggestControlsCard,
  suggestPopup,
  suggestStateCard,
} from "./suggestions";
import {
  isLibraryPath,
  PopupSources,
  type PopupLevel,
  type PopupOrigin,
} from "./sources";
import { isEditableDashboard, type HassConnection } from "./ha/dashboards";
import { VisibilityWatcher, type VisibilityCondition } from "./ha/visibility";
import "./editor/popup-card-editor";
import { CONTROLS_CARD_TYPE, STATE_CARD_TYPE } from "./controls/card-types";
import "./controls/controls-card";
import "./controls/state-card";

declare const __VERSION__: string;

type Surface = "hidden" | "placeholder" | "preview";

interface Watched {
  key: string;
  watcher: VisibilityWatcher;
}

export class MoreInfoPopupCard
  extends LitElement
  implements LovelaceCard, PopupHost
{
  public static async getConfigElement(): Promise<HTMLElement> {
    return document.createElement(EDITOR_TAG);
  }

  public static getStubConfig(
    hass: HomeAssistant,
    entities: string[],
  ): Omit<PopupCardConfig, "type"> & { type: string } {
    const entity =
      entities.find((id) => id.startsWith("light.")) ?? entities[0];
    const stateObj = entity ? hass.states[entity] : undefined;
    const base = stateObj ? slugify(computeStateName(stateObj)) : "";
    const suffix = Math.random().toString(36).slice(2, 6);
    return {
      type: `custom:${CARD_TYPE}`,
      popup_id: base ? `${base}_${suffix}` : `popup_${suffix}`,
      cards: [],
    };
  }

  @property({ attribute: false }) accessor layout: string | undefined;

  @state() accessor _config: ResolvedPopupConfig | undefined;

  @state() accessor _surface: Surface = "hidden";

  /** Set on copies of a card of another view (`sources.ts`). */
  public popupOrigin?: PopupOrigin;

  private _hass?: HomeAssistant;

  private _visibility?: Watched;

  /** The conditions that open the popup (`open-when.ts`). */
  private _openWhen?: Watched;

  /** Keep connected while hidden so triggers stay registered (like `conditional`). */
  public connectedWhileHidden = true;

  private _preview = false;

  /** Out of the page, not just moved to another place of it. */
  private _away = false;

  private _previewZones?: ZoneSections;

  /** The popup of the preview, with the entity it is drawn for. */
  private _previewed?: {
    template: ResolvedPopupConfig;
    entity?: string;
    config: ResolvedPopupConfig;
  };

  private _previewFrame?: Frame;

  private readonly _previewStyles = new PopupStyles();

  private _unsubSample?: () => void;

  public get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  /**
   * Every card gets a new one each time anything changes in the home, and a
   * popup card almost never has anything to draw. It is decided here and not
   * in `shouldUpdate`, which would also drop the `requestUpdate()` of
   * `popupsChanged` if both come together.
   */
  public set hass(hass: HomeAssistant | undefined) {
    const previous = this._hass;
    this._hass = hass;
    if (this._needs(hass, previous)) this.requestUpdate("hass", previous);
  }

  /**
   * Whether there is something to do with a new `hass`. All that the
   * placeholder reads from it has to be here; the rest, in `popupsChanged`.
   */
  private _needs(
    hass: HomeAssistant | undefined,
    previous: HomeAssistant | undefined,
  ): boolean {
    // `willUpdate` gives it to the conditions, and starts the preload.
    if (this._visibility || this._openWhen) return true;
    if (this._preloaded !== this._config) return true;
    if (this._surface !== "placeholder") return this._surface === "preview";
    const entity = this._config?.entity;
    return (
      (entity !== undefined &&
        hass?.states[entity] !== previous?.states[entity]) ||
      hass?.entities !== previous?.entities ||
      hass?.language !== previous?.language ||
      hass?.config !== previous?.config
    );
  }

  public get preview(): boolean {
    return this._preview;
  }

  public set preview(value: boolean) {
    this._preview = Boolean(value);
    this._syncSurface();
    this._syncVisibility();
    // In the library it can be tapped, but not in edit mode.
    this.popupsChanged();
  }

  public get popupConfig(): ResolvedPopupConfig | undefined {
    return this._config;
  }

  /** Drawn in the card editor or picker, not a popup of the dashboard. */
  public get popupIsPreview(): boolean {
    return this._surface === "preview";
  }

  public get popupLevel(): PopupLevel {
    if (this.popupOrigin) return this.popupOrigin.level;
    if (isLibraryPath(window.location.pathname)) return "library";
    return this._config?.scope ?? "view";
  }

  public get popupRemote(): boolean {
    return Boolean(this.popupOrigin);
  }

  /**
   * Its `visibility` decides whether a dashboard or library popup applies.
   * On its own view a popup always opens, as it has always done.
   */
  public get popupEnabled(): boolean {
    return this._visibility?.watcher.visible ?? true;
  }

  public get popupMet(): boolean | undefined {
    return this._openWhen?.watcher.met;
  }

  public get popupReady(): Promise<unknown> | undefined {
    return this._visibility?.watcher.ready;
  }

  /** Link to the view the card is on, in edit mode; undefined if read-only. */
  public get popupEditPath(): string | undefined {
    const [, urlPath, viewPath] = this.popupOrigin
      ? ["", this.popupOrigin.urlPath, this.popupOrigin.viewPath]
      : window.location.pathname.split("/");
    if (!urlPath || !isEditableDashboard(this.hass, urlPath)) return undefined;
    return `/${urlPath}/${viewPath || "0"}?edit=1`;
  }

  public setConfig(config: PopupCardConfig): void {
    this._config = resolveConfig(validateConfig(config));
    // Attributes cannot be set in the constructor; this runs before hui-card
    // connects the element and checks its visibility.
    this._syncSurface();
    this._syncVisibility();
    if (this.isConnected && this.popupRemote) getRegistry().changed();
  }

  /** Something that the placeholder shows, and is not in `hass`, changed. */
  public popupsChanged(): void {
    if (this._surface === "placeholder") this.requestUpdate();
  }

  private _syncVisibility() {
    if (!this.isConnected) return;
    const conditions =
      this.popupLevel === "view" || this._preview
        ? []
        : (this.popupOrigin?.visibility ??
          (this._config as { visibility?: VisibilityCondition[] } | undefined)
            ?.visibility ??
          []);
    this._visibility = this._watch(this._visibility, conditions, () => {
      // A link with its hash may have been waiting for it, or its `open_when`.
      getRegistry().checkLocation();
      getRegistry().openWhen.resume();
    });
    this._openWhen = this._watch(
      this._openWhen,
      this._config && !this._preview ? openConditions(this._config) : [],
      undefined,
      (met) => getRegistry().openWhen.answer(this._config!, met),
    );
  }

  /** The watcher of some conditions of the popup: a new one if they change. */
  private _watch(
    current: Watched | undefined,
    conditions: VisibilityCondition[],
    onChange?: () => void,
    onAnswer?: (met: boolean) => void,
  ): Watched | undefined {
    const { popup_id: id, entity } = this._config ?? {};
    const key = JSON.stringify([id, conditions, entity]);
    if (current?.key === key) return current;
    current?.watcher.stop();
    if (!conditions.length) return undefined;
    const watcher = new VisibilityWatcher(
      conditions,
      entity,
      this,
      onChange,
      onAnswer,
    );
    watcher.hass = this.hass;
    return { key, watcher };
  }

  public getCardSize(): number {
    return this._surface === "hidden" ? 0 : this._surface === "preview" ? 6 : 1;
  }

  public getGridOptions(): LovelaceGridOptions {
    // The sections ask every card with each state: first what is cheap.
    if (this._preview && this._computeSurface() === "preview") {
      return { columns: "full", rows: "auto" };
    }
    return { columns: 6, rows: 1, min_columns: 3, max_rows: 1 };
  }

  public openPopup(options?: OpenOptions): void {
    if (!this._config) return;
    const config = bindEntity(this._config, options?.entity);
    const target = options?.page ? findPage(config, options.page) : undefined;
    const page = typeof target === "number" ? target : undefined;
    const view = typeof target === "string" ? target : options?.view;
    const { openWhen } = getRegistry();
    const params: PopupDialogParams = {
      config,
      view,
      page,
      isWanted: options?.isWanted,
    };
    openWhen.asked(params);
    ensureDialogElements().then(async (missing) => {
      if (
        missing.includes("ha-adaptive-dialog") ||
        missing.includes("hui-section")
      ) {
        if (!openWhen.isDue(params)) return;
        fireEvent(this, "hass-notification", {
          message: localize(this.hass, "card.missing_elements"),
        });
        // Once is enough: its conditions would ask for it again.
        openWhen.shown(params);
        return;
      }
      // Cards whose chunks are still loading draw empty: the popup would open
      // short and then grow. Usually already preloaded (`_schedulePreload`).
      const asked = page === undefined ? undefined : config.pages![page];
      const shown: BodyConfig[] = isOwnPage(asked) ? [asked] : [config];
      // A page with conditions may not be there: then the main one is shown.
      if (asked && pageConditions(asked)) shown.push(config);
      await Promise.all(
        shown.map((body) =>
          preloadPopupWithin(body, this.hass, OPEN_PRELOAD_TIMEOUT),
        ),
      );
      if (params.isWanted) await openWhen.settled;
      if (!this.isConnected || !openWhen.isDue(params)) {
        openWhen.dropped(params);
        return;
      }
      params.editPath = this.popupEditPath;
      fireEvent(this, "show-dialog", {
        dialogTag: DIALOG_TAG,
        dialogImport: () => Promise.resolve(),
        dialogParams: params,
        addHistory: true,
      });
    });
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this._syncVisibility();
    getRegistry().register(this);
    this._unsubSample = onSampleChange(() => {
      if (this._surface === "preview") this.requestUpdate();
    });
    this._syncSurface();
    // It is not told while its view is out of the page.
    if (this._away) this.popupsChanged();
    this._away = false;
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    // Home Assistant also moves the cards, in several steps, to start editing:
    // asking for a drawing at the first one would draw a preview for nothing.
    queueMicrotask(() => (this._away = !this.isConnected));
    getRegistry().unregister(this);
    this._unsubSample?.();
    this._visibility?.watcher.stop();
    this._visibility = undefined;
    this._openWhen?.watcher.stop();
    this._openWhen = undefined;
  }

  /**
   * - Dashboard in use: hidden (no gap in the grid).
   * - The library in use: placeholder, or it would look empty.
   * - Dashboard edit mode (inside `hui-card-edit-mode` / `hui-card-options`): placeholder.
   * - Card editor preview: inline popup surface.
   */
  private _computeSurface(): Surface {
    if (!this._preview) {
      return !this.popupOrigin && isLibraryPath(window.location.pathname)
        ? "placeholder"
        : "hidden";
    }
    return this.closest("hui-card-edit-mode, hui-card-options")
      ? "placeholder"
      : "preview";
  }

  private _syncSurface() {
    const surface = this._computeSurface();
    const previous = this._surface;
    if (surface !== previous) this._surface = surface;
    // Opening the dashboard in edit mode asks for the size before the card is
    // in the page, when a placeholder can't be told from the preview.
    if (
      this.isConnected &&
      surface === "placeholder" &&
      previous === "preview"
    ) {
      fireEvent(this, "card-updated");
    }
    const hidden = surface === "hidden";
    if (this.hasAttribute("hidden") !== hidden) {
      this.toggleAttribute("hidden", hidden);
      // hui-card only re-checks visibility on this event.
      if (this.isConnected) {
        fireEvent(this, "card-visibility-changed", { value: !hidden });
      }
    }
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("hass")) {
      if (this._previewZones) this._previewZones.hass = this.hass;
      if (this._visibility) this._visibility.watcher.hass = this.hass;
      if (this._openWhen) {
        this._openWhen.watcher.hass = this.hass;
        getRegistry().openWhen.resume();
      }
    }
    if (changed.has("hass") || changed.has("_config")) this._schedulePreload();
  }

  private _preloaded?: ResolvedPopupConfig;

  /**
   * Loads the chunks of the popup's cards while the dashboard is idle, so
   * the first open does not wait for them.
   */
  private _schedulePreload() {
    const template = this._config;
    if (!template || !this.hass || this._preloaded === template) return;
    this._preloaded = template;
    const run = () => {
      const hass = this.hass;
      if (!hass || this._config !== template) return;
      // A template popup preloads with one of its entities.
      const config = bindEntity(template, previewEntity(template, hass));
      popupBodies(config).forEach((body) => void preloadPopup(body, hass));
    };
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(run, { timeout: 5000 });
    } else {
      setTimeout(run, 1000);
    }
  }

  protected override render() {
    if (!this._config || !this.hass || this._surface === "hidden")
      return nothing;
    if (!isSupportedHaVersion(this.hass.config.version)) {
      return html`<ha-alert alert-type="warning">
        ${localize(this.hass, "card.unsupported_version", {
          version: MIN_HA_VERSION.join("."),
        })}
      </ha-alert>`;
    }
    return this._surface === "placeholder"
      ? this._renderPlaceholder(this._config)
      : this._renderPreview(this._config);
  }

  /** Opens the popup from its placeholder in the library. */
  private _openFromPlaceholder() {
    if (!this._config || !this.hass) return;
    this.openPopup({ entity: previewEntity(this._config, this.hass) });
  }

  /** What the placeholder says: the ID and its contents, scope or clash. */
  private _placeholderNote(config: ResolvedPopupConfig): {
    icon?: string;
    text: string;
    warning?: boolean;
  } {
    // Long IDs are cut off, so what matters more goes first.
    const first = (text: string) => `${text} · #${config.popup_id}`;
    const hass = this.hass!;
    const level = this.popupLevel;
    const library = getRegistry()
      .withId(config.popup_id, "library")
      .filter((host) => host.popupRemote);
    if (level === "library" && library.length > 1) {
      return {
        icon: mdiAlertOutline,
        text: first(localize(hass, "card.duplicate_id")),
        warning: true,
      };
    }
    if (level !== "library" && library.length) {
      return {
        icon: mdiLayersOutline,
        text: first(localize(hass, "card.overrides_library")),
      };
    }
    // The cards of the library are always in view.
    const icon = level === "library" ? undefined : mdiEyeOff;
    if (level === "dashboard") {
      return { icon, text: first(localize(hass, "card.scope_dashboard")) };
    }
    const count = everyCard(config).length;
    const cards =
      count === 1
        ? localize(hass, "card.cards_count_one")
        : localize(hass, "card.cards_count", { count });
    return { icon, text: `#${config.popup_id} · ${cards}` };
  }

  private _renderPlaceholder(config: ResolvedPopupConfig) {
    const hass = this.hass!;
    const stateObj = config.entity ? hass.states[config.entity] : undefined;
    const name =
      config.name ?? (stateObj ? computeStateName(stateObj) : config.popup_id);
    const note = this._placeholderNote(config);
    const interactive = !this._preview;
    return html`
      <ha-card class="placeholder">
        <ha-tile-container
          .interactive=${interactive}
          .actionHandlerOptions=${{}}
          @action=${interactive ? this._openFromPlaceholder : nothing}
        >
          <ha-tile-icon
            slot="icon"
            .icon=${config.icon}
            .iconPath=${config.icon ? undefined : mdiDockWindow}
          >
            ${
              config.icon || !stateObj
                ? nothing
                : html`<ha-state-icon
                    slot="icon"
                    .stateObj=${stateObj}
                    .hass=${hass}
                  ></ha-state-icon>`
            }
          </ha-tile-icon>
          <ha-tile-info slot="info">
            <span slot="primary">${name}</span>
            <span
              slot="secondary"
              class=${classMap({ secondary: true, warning: Boolean(note.warning) })}
              title=${localize(
                hass,
                this.popupLevel === "library"
                  ? "card.library_hint"
                  : "card.hidden_hint",
                { id: config.popup_id },
              )}
            >
              ${
                note.icon
                  ? html`<ha-svg-icon .path=${note.icon}></ha-svg-icon>`
                  : nothing
              }
              <span class="note">${note.text}</span>
            </span>
          </ha-tile-info>
        </ha-tile-container>
      </ha-card>
    `;
  }

  private _renderPreview(template: ResolvedPopupConfig) {
    const hass = this.hass!;
    // A template popup previews with the example entity of its editor.
    const entity = previewEntity(template, hass, activeSample());
    if (
      this._previewed?.template !== template ||
      this._previewed.entity !== entity
    ) {
      const config = bindEntity(template, entity);
      this._previewed = { template, entity, config };
    }
    const { config } = this._previewed;
    // The page its editor has open.
    const index = activePage();
    const page = index === undefined ? undefined : config.pages?.[index];
    const body = isOwnPage(page) ? page : config;
    this._previewZones ??= new ZoneSections();
    const sections = this._previewZones.update(body, hass);
    const frame: Frame = {
      entityId: config.entity,
      view: isOwnPage(page) ? "page" : "root",
      children: [],
      page: isOwnPage(page)
        ? {
            index: index!,
            name: pageName(hass, config, index!),
            config: page,
            zones: this._previewZones,
            sections,
          }
        : undefined,
    };
    this._previewFrame = frame;
    const info = computeHeaderInfo(hass, config, frame);
    return keyed(
      frame.page?.index,
      html`
        <div class="surface" inert>
          <ha-dialog-header>
            ${
              frame.page
                ? html`<ha-icon-button-prev
                    slot="navigationIcon"
                  ></ha-icon-button-prev>`
                : html`<ha-icon-button
                    slot="navigationIcon"
                    .label=${hass.localize("ui.common.close")}
                    .path=${mdiClose}
                  ></ha-icon-button>`
            }
            ${renderTitle(hass, info, "title")}
            ${frame.page ? nothing : this._renderPreviewButtons(config)}
          </ha-dialog-header>
          ${renderBody(body, sections)}
        </div>
      `,
    );
  }

  /** The `uix:` of the page: UIX does the one of the popup, as of any card. */
  protected override updated(): void {
    const surface = this.renderRoot.querySelector(".surface");
    const frame = surface ? this._previewFrame : undefined;
    const page = pageIdOf(frame);
    if (page === undefined) this.removeAttribute("data-page");
    else this.setAttribute("data-page", page);
    this._previewStyles.update(
      frame && {
        dialog: null,
        wrapper: null,
        content: surface,
        params: { config: this._previewed!.config },
        page: frame.page,
      },
    );
  }

  /** The buttons of the header, to see their order. */
  private _renderPreviewButtons(config: ResolvedPopupConfig) {
    const hass = this.hass!;
    const menu = Boolean(config.entity) && isAdmin(hass) && showsMenu(config);
    const { shown, rest } = splitButtons(
      headerButtons(hass, config, config.entity),
      menu,
      headerSlots(this.clientWidth),
    );
    return html`
      ${shown.map((button) => renderHeaderButton(button, "actionItems"))}
      ${
        menu || rest.length
          ? html`<ha-icon-button
              slot="actionItems"
              .label=${hass.localize("ui.common.menu")}
              .path=${mdiDotsVertical}
            ></ha-icon-button>`
          : nothing
      }
    `;
  }

  static override styles = [
    headerStyles,
    contentStyles,
    zoneStyles,
    css`
      :host {
        display: block;
      }
      :host([hidden]) {
        display: none;
      }
      ha-card.placeholder {
        height: 100%;
        border-style: dashed;
        --tile-color: var(--primary-color);
        position: relative;
      }
      ha-tile-icon {
        --tile-icon-color: var(--tile-color);
      }
      .secondary {
        display: flex;
        align-items: center;
        gap: var(--ha-space-1);
        min-width: 0;
      }
      .note {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .secondary.warning ha-svg-icon {
        color: var(--warning-color);
      }
      .secondary ha-svg-icon {
        --mdc-icon-size: 14px;
        flex: none;
      }
      .surface {
        display: flex;
        flex-direction: column;
        background: var(
          --ha-dialog-surface-background,
          var(--card-background-color, var(--ha-color-surface-default))
        );
        border-radius: var(
          --ha-dialog-border-radius,
          var(--ha-border-radius-3xl)
        );
        box-shadow: var(--dialog-box-shadow, var(--wa-shadow-l));
        overflow: hidden;
      }
    `,
  ];
}

if (!customElements.get(CARD_TAG)) {
  customElements.define(CARD_TAG, MoreInfoPopupCard);
  const sources = new PopupSources();
  getRegistry().useSources(sources);
  sources.start(window.hassConnection);
  window.customCards = window.customCards ?? [];
  window.customCards.push({
    type: CARD_TYPE,
    name: localize(undefined, "card.name"),
    description: localize(undefined, "card.description"),
    preview: false,
    documentationURL: "https://github.com/Cheerpipe/ha-more-info-popup-card",
    getEntitySuggestion: (hass, entityId) =>
      suggestPopup(hass, entityId, (id) => getRegistry().isTaken(id)),
  });
  window.customCards.push(
    {
      type: STATE_CARD_TYPE,
      name: localize(undefined, "state_card.name"),
      description: localize(undefined, "state_card.description"),
      preview: true,
      documentationURL: "https://github.com/Cheerpipe/ha-more-info-popup-card",
      getEntitySuggestion: suggestStateCard,
    },
    {
      type: CONTROLS_CARD_TYPE,
      name: localize(undefined, "controls_card.name"),
      description: localize(undefined, "controls_card.description"),
      preview: true,
      documentationURL: "https://github.com/Cheerpipe/ha-more-info-popup-card",
      getEntitySuggestion: suggestControlsCard,
    },
  );
  console.info(
    `%c MORE-INFO-POPUP-CARD %c ${__VERSION__} `,
    "color: white; background: #03a9f4; font-weight: 700;",
    "color: #03a9f4; background: white; font-weight: 700;",
  );
}

declare global {
  interface Window {
    hassConnection?: Promise<{ conn: HassConnection }>;
  }
  interface HTMLElementTagNameMap {
    [CARD_TAG]: MoreInfoPopupCard;
  }
}
