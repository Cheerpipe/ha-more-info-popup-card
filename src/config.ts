import type { ActionConfig, LovelaceCardConfig } from "./ha/types";
import type { VisibilityCondition } from "./ha/visibility";
import type { EntityMatch } from "./match";
import type { BodyConfig } from "./zones";

export const CARD_TYPE = "more-info-popup-card";
export const CARD_TAG = "more-info-popup-card";
export const DIALOG_TAG = "more-info-popup-dialog";
export const EDITOR_TAG = "more-info-popup-card-editor";

export type PopupMode = "auto" | "dialog" | "bottom_sheet" | "top_sheet";
export type PopupWidth = "small" | "medium" | "large" | "full" | "custom";
/**
 * "native" sizes like HA's more-info (full-height sheet, content-sized
 * dialog); "auto" always fits the content.
 */
export type PopupHeight = "native" | "auto" | "custom";
/**
 * Entities opened from inside the popup: "inline" navigates inside it, to
 * their own popup if they have one; "native" always to HA's own controls;
 * "dialog" opens a separate dialog.
 */
export type NestedMoreInfo = "inline" | "native" | "dialog";
/** Where the popup works: the view its card is on, or its whole dashboard. */
export type PopupScope = "view" | "dashboard";
export type VerticalAlign = "top" | "center" | "bottom";
export type HorizontalAlign = "left" | "center" | "right";
export type PopupLayout = "single" | "zones" | "panel";

/** Header or footer zone of `layout: zones`. */
export interface PopupZoneConfig {
  cards?: LovelaceCardConfig[];
  vertical_align?: VerticalAlign;
  horizontal_align?: HorizontalAlign;
  /** Minimum height of the zone (CSS length). */
  min_height?: string;
}

/** The views of the entity that have an icon in the native header. */
export type NativePage = "history" | "settings";

/** A native page with conditions; without them, only its name is written. */
export interface NativePageConfig {
  page: NativePage;
  visibility?: VisibilityCondition[];
}

/** A page of the popup's own (`pages.ts`): its content, but not the dialog. */
export interface PopupPageConfig extends BodyConfig {
  /** For links to the page (`#popup_id/page_id`) and for its styles. */
  id?: string;
  name?: string;
  icon?: string;
  /** false: no button in the header; links and actions still open the page. */
  show_button?: boolean;
  /** When there is such a page: its icon, and what opens it. */
  visibility?: VisibilityCondition[];
  /** UIX styles of the popup while this page is on screen. */
  uix?: unknown;
  card_mod?: unknown;
}

export type PopupPage = NativePage | NativePageConfig | PopupPageConfig;

/** The only action when closing: the other ones would open something else. */
export interface CloseAction extends ActionConfig {
  action: "perform-action";
  /** `domain.action`; without one it does nothing, as in Home Assistant. */
  perform_action?: string;
  data?: Record<string, unknown>;
  target?: Record<string, unknown>;
}

export interface PopupCardConfig extends LovelaceCardConfig {
  type: `custom:${typeof CARD_TYPE}`;
  popup_id: string;
  /** Popups of the library dashboard work on every dashboard instead. */
  scope?: PopupScope;
  entity?: string;
  name?: string;
  icon?: string;
  /** "auto" (area ▸ device), "none", or a custom text. */
  breadcrumb?: string;
  mode?: PopupMode;
  width?: PopupWidth;
  custom_width?: string;
  height?: PopupHeight;
  min_height?: string;
  max_height?: string;
  column_span?: number;
  /**
   * "zones": header and footer pinned around a main zone that fills.
   * "panel": a single card edge to edge, like a panel view (`activeLayout`).
   */
  layout?: PopupLayout;
  header?: PopupZoneConfig;
  footer?: PopupZoneConfig;
  /** Position of the cards in the free space of a taller popup. */
  vertical_align?: VerticalAlign;
  /** Position of rows that do not fill every grid column. */
  horizontal_align?: HorizontalAlign;
  /** false removes the border and shadow of the cards inside the popup. */
  card_borders?: boolean;
  /**
   * Pages with an icon in the header, in order: the popup's own and the native
   * ones. By default `[history, settings]`.
   */
  pages?: PopupPage[];
  /** false removes the ⋮ menu. */
  show_menu?: boolean;
  /** Before `pages` and `show_menu`: false hides the native ones and the menu. */
  show_header_actions?: boolean;
  replace_more_info?: boolean;
  /** Template popup: the other entities whose more-info it replaces. */
  match?: EntityMatch;
  nested_more_info?: NestedMoreInfo;
  dismissable?: boolean;
  /** Seconds of inactivity before closing; 0 disables it. */
  auto_close?: number;
  /** Opens by itself each time they are met (`open-when.ts`). */
  open_when?: VisibilityCondition[];
  /** false: what opened it does not close it. */
  close_when_unmet?: boolean;
  /** Runs when it is closed, unless its conditions closed it. */
  on_close?: CloseAction;
  keep_alive?: boolean;
  /** UIX styles (https://github.com/Lint-Free-Technology/uix) for the popup. */
  uix?: unknown;
  card_mod?: unknown;
  cards: LovelaceCardConfig[];
}

type OptionalKeys =
  | "entity"
  | "match"
  | "name"
  | "icon"
  | "custom_width"
  | "min_height"
  | "max_height"
  | "header"
  | "footer"
  | "pages"
  | "show_menu"
  | "open_when"
  | "on_close"
  | "uix"
  | "card_mod";

export type ResolvedPopupConfig = Required<
  Omit<PopupCardConfig, OptionalKeys>
> &
  Pick<PopupCardConfig, OptionalKeys>;

export const DEFAULTS = {
  scope: "view",
  breadcrumb: "auto",
  mode: "auto",
  width: "medium",
  height: "native",
  column_span: 1,
  layout: "single",
  vertical_align: "top",
  horizontal_align: "left",
  card_borders: true,
  show_header_actions: true,
  replace_more_info: false,
  nested_more_info: "inline",
  dismissable: true,
  auto_close: 0,
  close_when_unmet: true,
  keep_alive: false,
} as const satisfies Partial<PopupCardConfig>;

const MODES: PopupMode[] = ["auto", "dialog", "bottom_sheet", "top_sheet"];
const WIDTHS: PopupWidth[] = ["small", "medium", "large", "full", "custom"];
const HEIGHTS: PopupHeight[] = ["native", "auto", "custom"];
const NESTED: NestedMoreInfo[] = ["inline", "native", "dialog"];
const SCOPES: PopupScope[] = ["view", "dashboard"];
const VERTICAL: VerticalAlign[] = ["top", "center", "bottom"];
const HORIZONTAL: HorizontalAlign[] = ["left", "center", "right"];
const LAYOUTS: PopupLayout[] = ["single", "zones", "panel"];

export const POPUP_ID_PATTERN = /^[a-z0-9][a-z0-9_-]*$/;

/** CSS length accepted for custom sizes (px, %, vw, vh, dvh, svh, em, rem). */
const CSS_LENGTH = /^\d+(\.\d+)?(px|%|vw|vh|dvh|svh|lvh|em|rem)$/;

export const slugify = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "_")
    .replace(/^[_-]+|[_-]+$/g, "")
    .slice(0, 48);

const assertOneOf = <T extends string>(
  key: string,
  value: unknown,
  allowed: readonly T[],
) => {
  if (value !== undefined && !allowed.includes(value as T)) {
    throw new Error(`"${key}" must be one of: ${allowed.join(", ")}`);
  }
};

const assertLength = (key: string, value: unknown) => {
  if (value !== undefined && value !== "" && !CSS_LENGTH.test(String(value))) {
    throw new Error(`"${key}" must be a CSS length such as 720px or 80vh`);
  }
};

/** The type only: a text field may hold a value that is not finished. */
const assertText = (key: string, value: unknown) => {
  if (value != null && typeof value !== "string" && typeof value !== "number") {
    throw new Error(`"${key}" must be a text`);
  }
};

const ZONE_KEYS = ["cards", "vertical_align", "horizontal_align", "min_height"];

const validateZoneStructure = (
  name: "header" | "footer",
  zone: unknown,
  path = "",
) => {
  if (zone === undefined) return;
  const key = `${path}${name}`;
  if (!zone || typeof zone !== "object" || Array.isArray(zone)) {
    throw new Error(`"${key}" must be an object with: ${ZONE_KEYS.join(", ")}`);
  }
  const z = zone as Record<string, unknown>;
  const unknown = Object.keys(z).find((item) => !ZONE_KEYS.includes(item));
  if (unknown) {
    throw new Error(
      `Unknown "${key}.${unknown}"; use: ${ZONE_KEYS.join(", ")}`,
    );
  }
  if (z.cards !== undefined && !Array.isArray(z.cards)) {
    throw new Error(`"${key}.cards" must be a list`);
  }
  assertOneOf(`${key}.vertical_align`, z.vertical_align, VERTICAL);
  assertOneOf(`${key}.horizontal_align`, z.horizontal_align, HORIZONTAL);
  assertText(`${key}.min_height`, z.min_height);
};

/** The native page an entry of `pages` is; undefined for an own one. */
export const nativePageOf = (
  page: PopupPage | undefined,
): NativePage | undefined => {
  if (typeof page === "string") return page;
  return page && "page" in page ? page.page : undefined;
};

export const isOwnPage = (
  page: PopupPage | undefined,
): page is PopupPageConfig =>
  typeof page === "object" && page !== null && !("page" in page);

export const RESERVED_PAGE_IDS: readonly NativePage[] = ["history", "settings"];

const NATIVE_PAGE_KEYS = ["page", "visibility"];

const PAGE_KEYS = [
  "id",
  "name",
  "icon",
  "show_button",
  "visibility",
  "cards",
  "layout",
  "header",
  "footer",
  "vertical_align",
  "horizontal_align",
  "column_span",
  "card_borders",
  "uix",
  "card_mod",
];

/** Options of the content of a popup or of one of its pages. */
const validateBodyStructure = (body: BodyConfig, path = "") => {
  if (body.cards !== undefined && !Array.isArray(body.cards)) {
    throw new Error(`"${path}cards" must be a list`);
  }
  assertOneOf(`${path}layout`, body.layout, LAYOUTS);
  validateZoneStructure("header", body.header, path);
  validateZoneStructure("footer", body.footer, path);
  assertOneOf(`${path}vertical_align`, body.vertical_align, VERTICAL);
  assertOneOf(`${path}horizontal_align`, body.horizontal_align, HORIZONTAL);
  if (
    body.card_borders !== undefined &&
    typeof body.card_borders !== "boolean"
  ) {
    throw new Error(`"${path}card_borders" must be true or false`);
  }
  if (
    body.column_span !== undefined &&
    (!Number.isInteger(body.column_span) ||
      body.column_span < 1 ||
      body.column_span > 4)
  ) {
    throw new Error(`"${path}column_span" must be an integer between 1 and 4`);
  }
};

const validatePagesStructure = (pages: unknown) => {
  if (pages === undefined) return;
  if (!Array.isArray(pages)) throw new Error('"pages" must be a list');
  pages.forEach((page: unknown, index) => {
    if (typeof page === "string") {
      assertOneOf(`pages[${index}]`, page, RESERVED_PAGE_IDS);
      return;
    }
    if (!page || typeof page !== "object" || Array.isArray(page)) {
      throw new Error(
        `"pages[${index}]" must be ${RESERVED_PAGE_IDS.join(", ")} or a page with its cards`,
      );
    }
    const path = `pages[${index}].`;
    const native = "page" in page;
    if (native) assertOneOf(`${path}page`, page.page, RESERVED_PAGE_IDS);
    const keys = native ? NATIVE_PAGE_KEYS : PAGE_KEYS;
    const unknown = Object.keys(page).find((key) => !keys.includes(key));
    if (unknown) {
      throw new Error(
        `Unknown "${path}${unknown}"; ${native ? "a page of Home Assistant" : "a page"} has: ${keys.join(", ")}`,
      );
    }
    const { visibility } = page as PopupPageConfig;
    if (visibility !== undefined && !Array.isArray(visibility)) {
      throw new Error(`"${path}visibility" must be a list`);
    }
    if (native) return;
    const p = page as PopupPageConfig;
    assertText(`${path}id`, p.id);
    assertText(`${path}name`, p.name);
    assertText(`${path}icon`, p.icon);
    if (p.show_button !== undefined && typeof p.show_button !== "boolean") {
      throw new Error(`"${path}show_button" must be true or false`);
    }
    validateBodyStructure(p, path);
  });
};

const validatePages = (pages: PopupPage[]) => {
  const seen = new Set<string>();
  pages.forEach((page, index) => {
    const own = isOwnPage(page) ? page : undefined;
    const id = own ? own.id : nativePageOf(page);
    if (own) {
      const reserved = (RESERVED_PAGE_IDS as readonly unknown[]).includes(id);
      if (id && (reserved || !POPUP_ID_PATTERN.test(id))) {
        throw new Error(
          reserved
            ? `"pages[${index}].id" can't be ${id}: it is a page of Home Assistant`
            : `"pages[${index}].id" may only contain lowercase letters, digits, "_" and "-"`,
        );
      }
      assertLength(`pages[${index}].header.min_height`, own.header?.min_height);
      assertLength(`pages[${index}].footer.min_height`, own.footer?.min_height);
    }
    if (!id) return;
    if (seen.has(id)) throw new Error(`"pages" has ${id} more than once`);
    seen.add(id);
  });
};

const MATCH_KEYS = [
  "integration",
  "domain",
  "entities",
  "entity_glob",
  "label",
  "area",
  "exclude",
];

const isTextOrList = (value: unknown): boolean =>
  typeof value === "string"
    ? value !== ""
    : Array.isArray(value) &&
      value.every((item) => typeof item === "string" && item !== "");

const validateMatchStructure = (match: unknown) => {
  if (match === undefined) return;
  if (!match || typeof match !== "object" || Array.isArray(match)) {
    throw new Error(`"match" must be an object with: ${MATCH_KEYS.join(", ")}`);
  }
  const m = match as Record<string, unknown>;
  const unknown = Object.keys(m).find((key) => !MATCH_KEYS.includes(key));
  if (unknown) {
    throw new Error(
      `Unknown "match.${unknown}"; use: ${MATCH_KEYS.join(", ")}`,
    );
  }
  if (!MATCH_KEYS.some((key) => m[key] !== undefined)) {
    throw new Error(`"match" needs one of: ${MATCH_KEYS.join(", ")}`);
  }
  for (const key of ["integration", "domain", "entity_glob"]) {
    if (m[key] !== undefined && (typeof m[key] !== "string" || !m[key])) {
      throw new Error(`"match.${key}" must be a text`);
    }
  }
  for (const key of ["label", "area", "exclude"]) {
    if (m[key] !== undefined && !isTextOrList(m[key])) {
      throw new Error(`"match.${key}" must be a text or a list of texts`);
    }
  }
  if (
    m.entities !== undefined &&
    (!Array.isArray(m.entities) ||
      m.entities.some((id) => typeof id !== "string"))
  ) {
    throw new Error('"match.entities" must be a list of entity IDs');
  }
};

const validateOpenWhenStructure = (c: PopupCardConfig) => {
  if (c.open_when !== undefined && !Array.isArray(c.open_when)) {
    throw new Error('"open_when" must be a list of conditions');
  }
  if (
    c.close_when_unmet !== undefined &&
    typeof c.close_when_unmet !== "boolean"
  ) {
    throw new Error('"close_when_unmet" must be true or false');
  }
  const action: unknown = c.on_close;
  if (
    action !== undefined &&
    (!action || typeof action !== "object" || Array.isArray(action))
  ) {
    throw new Error('"on_close" must be an action');
  }
};

const validateCloseAction = ({ action, perform_action }: CloseAction) => {
  if (action !== "perform-action") {
    throw new Error('"on_close.action" must be perform-action');
  }
  if (perform_action && !/^[a-z0-9_]+\.[a-z0-9_]+$/.test(perform_action)) {
    throw new Error(
      '"on_close.perform_action" must be an action such as input_boolean.turn_off',
    );
  }
};

/**
 * What the visual editor needs to show a config: the type of each option and
 * the fixed choices, but not whether a value is missing or half typed. Home
 * Assistant gives every change of the form back to the editor, and replaces
 * it with the YAML editor if it throws.
 */
export const validateStructure = (config: unknown): PopupCardConfig => {
  if (!config || typeof config !== "object") {
    throw new Error("Invalid configuration");
  }
  const c = config as PopupCardConfig;
  assertText("popup_id", c.popup_id);
  if (c.entity !== undefined && typeof c.entity !== "string") {
    throw new Error('"entity" must be an entity ID');
  }
  validateMatchStructure(c.match);
  validateBodyStructure(c);
  validatePagesStructure(c.pages);
  if (c.show_menu !== undefined && typeof c.show_menu !== "boolean") {
    throw new Error('"show_menu" must be true or false');
  }
  assertOneOf("scope", c.scope, SCOPES);
  assertOneOf("mode", c.mode, MODES);
  assertOneOf("width", c.width, WIDTHS);
  assertOneOf("height", c.height, HEIGHTS);
  assertOneOf("nested_more_info", c.nested_more_info, NESTED);
  assertText("custom_width", c.custom_width);
  assertText("min_height", c.min_height);
  assertText("max_height", c.max_height);
  if (c.auto_close !== undefined && typeof c.auto_close !== "number") {
    throw new Error('"auto_close" must be a positive number of seconds');
  }
  validateOpenWhenStructure(c);
  return c;
};

/** Validates a user config; throws errors that HA shows in its error card. */
export const validateConfig = (config: unknown): PopupCardConfig => {
  const c = validateStructure(config);
  if (!c.popup_id || typeof c.popup_id !== "string") {
    throw new Error('"popup_id" is required');
  }
  if (!POPUP_ID_PATTERN.test(c.popup_id)) {
    throw new Error(
      '"popup_id" may only contain lowercase letters, digits, "_" and "-"',
    );
  }
  if (c.entity !== undefined && !c.entity.includes(".")) {
    throw new Error('"entity" must be an entity ID');
  }
  if (c.match?.domain !== undefined && !/^[a-z0-9_]+$/.test(c.match.domain)) {
    throw new Error('"match.domain" must be a domain such as light');
  }
  if (c.match?.entities?.some((id) => !id.includes("."))) {
    throw new Error('"match.entities" must be a list of entity IDs');
  }
  assertLength("custom_width", c.custom_width);
  assertLength("min_height", c.min_height);
  assertLength("max_height", c.max_height);
  assertLength("header.min_height", c.header?.min_height);
  assertLength("footer.min_height", c.footer?.min_height);
  if (c.pages) validatePages(c.pages);
  if (c.auto_close !== undefined && c.auto_close < 0) {
    throw new Error('"auto_close" must be a positive number of seconds');
  }
  if (c.on_close) validateCloseAction(c.on_close);
  return c;
};

export const resolveConfig = (
  config: PopupCardConfig,
): ResolvedPopupConfig => ({
  ...DEFAULTS,
  ...config,
  cards: config.cards ?? [],
});

/**
 * The layout a popup is drawn with. A panel is for one card: with more, they
 * are all shown in one zone.
 */
export const activeLayout = (config: BodyConfig): PopupLayout => {
  const layout = config.layout ?? DEFAULTS.layout;
  return layout === "panel" && (config.cards?.length ?? 0) > 1
    ? "single"
    : layout;
};

/** Dialog width preset for the native components. */
export const dialogWidth = (
  config: ResolvedPopupConfig,
): "small" | "medium" | "large" | "full" => {
  if (config.width === "custom") return "medium";
  // A panel has no grid to make wider.
  if (
    config.width === "medium" &&
    config.column_span > 1 &&
    activeLayout(config) !== "panel"
  ) {
    return "large";
  }
  return config.width;
};

const SHEET_WIDTHS: Record<string, string | undefined> = {
  small: "var(--ha-dialog-width-sm, 320px)",
  medium: "var(--ha-dialog-width-md, 580px)",
  large: "var(--ha-dialog-width-lg, 1024px)",
};

const FULL_SHEET_HEIGHT =
  "calc(100dvh - max(var(--safe-area-inset-top), 48px))";

/** CSS custom properties that size the native dialog / bottom sheet. */
export const sizeStyles = (
  config: ResolvedPopupConfig,
): Record<string, string> => {
  const styles: Record<string, string> = {};
  if (config.width === "custom" && config.custom_width) {
    styles["--ha-dialog-width-md"] = config.custom_width;
    styles["--ha-bottom-sheet-max-width"] = config.custom_width;
  } else {
    // The sheet has no width presets: give it the dialog's width.
    const width = SHEET_WIDTHS[dialogWidth(config)];
    if (width) styles["--ha-bottom-sheet-max-width"] = width;
  }
  if (config.height === "native") {
    // Full-height bottom sheet, like the native more-info.
    styles["--ha-bottom-sheet-height"] = FULL_SHEET_HEIGHT;
    styles["--ha-bottom-sheet-max-height"] = FULL_SHEET_HEIGHT;
  }
  if (config.height === "custom") {
    if (config.min_height) {
      styles["--ha-dialog-min-height"] = config.min_height;
      styles["--ha-bottom-sheet-height"] = config.min_height;
    }
    if (config.max_height) {
      styles["--ha-dialog-max-height"] = config.max_height;
      styles["--ha-bottom-sheet-max-height"] = config.max_height;
    }
  }
  return styles;
};

/** Config keys that HA interprets on any card and must keep their meaning. */
export const RESERVED_KEYS = [
  "visibility",
  "grid_options",
  "layout_options",
  "disabled",
  "view_layout",
];
