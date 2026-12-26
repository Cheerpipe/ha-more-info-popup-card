/**
 * Pages of a popup: views opened with an icon of its header, like the native
 * history and settings, and left with ←. The popup's own cards are its main
 * page and are not in the list, so a popup without `pages` is just that page
 * with the native icons.
 */
import {
  isOwnPage,
  nativePageOf,
  RESERVED_PAGE_IDS,
  type NativePage,
  type PopupCardConfig,
  type PopupPage,
  type PopupPageConfig,
} from "./config";
import type { HomeAssistant, LovelaceCardConfig } from "./ha/types";
import type { VisibilityCondition } from "./ha/visibility";
import { localize } from "./localize/localize";
import { allCards, type BodyConfig } from "./zones";

export { isOwnPage, nativePageOf };

/** The part of the config that decides what the header offers. */
export type PagesConfig = Pick<
  PopupCardConfig,
  "pages" | "show_menu" | "show_header_actions"
>;

export const DEFAULT_PAGES: readonly NativePage[] = RESERVED_PAGE_IDS;

/** The older option: anything but unset or true hides all of them. */
const showsNativeActions = ({
  show_header_actions: show = true,
}: PagesConfig): boolean => Boolean(show);

/**
 * The pages with an icon, in order. Without a list they are the native ones,
 * unless they were hidden with the older `show_header_actions: false`.
 */
export const effectivePages = (config: PagesConfig): readonly PopupPage[] =>
  config.pages ?? (showsNativeActions(config) ? DEFAULT_PAGES : []);

export const showsMenu = (config: PagesConfig): boolean =>
  config.show_menu ?? showsNativeActions(config);

/** The popup's own pages, with their position in `pages`. */
export const ownPages = (
  config: PagesConfig,
): { page: PopupPageConfig; index: number }[] =>
  (config.pages ?? []).flatMap((page, index) =>
    isOwnPage(page) ? [{ page, index }] : [],
  );

/** Everything with cards in a popup: its main page and its own pages. */
export const popupBodies = (config: BodyConfig & PagesConfig): BodyConfig[] => [
  config,
  ...ownPages(config).map(({ page }) => page),
];

/** Every card of the popup, on any page. */
export const everyCard = (
  config: BodyConfig & PagesConfig,
): LovelaceCardConfig[] => popupBodies(config).flatMap(allCards);

export const DEFAULT_PAGE_ICON = "mdi:page-layout-body";

/** Name of a page: numbered when it has none, so a button is never empty. */
export const pageName = (
  hass: HomeAssistant | undefined,
  config: PagesConfig,
  index: number,
): string => {
  const page = config.pages?.[index];
  if (isOwnPage(page) && page.name) return String(page.name);
  const number = ownPages(config).findIndex((own) => own.index === index) + 1;
  // The main page is the first one.
  return localize(hass, "page.unnamed", { number: number + 1 });
};

/** The conditions of a page, if it has any. */
export const pageConditions = (
  page: PopupPage | undefined,
): VisibilityCondition[] | undefined => {
  const conditions = typeof page === "object" ? page.visibility : undefined;
  return conditions?.length ? conditions : undefined;
};

/** Position of a native page in `pages`; -1 if it is not in the list. */
export const nativePageIndex = (config: PagesConfig, id: string): number =>
  config.pages?.findIndex((page) => nativePageOf(page) === id) ?? -1;

/** A page asked for from outside: a native one, or the position of an own. */
export const findPage = (
  config: PagesConfig,
  id: string,
): NativePage | number | undefined => {
  if ((RESERVED_PAGE_IDS as readonly string[]).includes(id)) {
    return id as NativePage;
  }
  return ownPages(config).find(({ page }) => page.id === id)?.index;
};

// ---------------------------------------------------------------------------
// Header buttons
// ---------------------------------------------------------------------------

const BUTTON_WIDTH = 48;
/** ✕ or ←, and the padding of the header. */
const HEADER_RESERVED = 72;
/** What is left for the title at least. */
const TITLE_WIDTH = 104;

/** Buttons that fit next to the title, the ⋮ menu included. */
export const headerSlots = (width: number): number =>
  width > 0
    ? Math.max(
        2,
        Math.floor((width - HEADER_RESERVED - TITLE_WIDTH) / BUTTON_WIDTH),
      )
    : Infinity;

/**
 * The buttons shown and the ones that move to the ⋮ menu. A header with only
 * native buttons is left as Home Assistant draws it, however narrow it is.
 */
export const splitButtons = <T extends { native: boolean }>(
  buttons: T[],
  menu: boolean,
  slots: number,
): { shown: T[]; rest: T[] } => {
  const fits = buttons.length + Number(menu) <= slots;
  if (fits || buttons.every(({ native }) => native)) {
    return { shown: buttons, rest: [] };
  }
  return { shown: buttons.slice(0, slots - 1), rest: buttons.slice(slots - 1) };
};

// ---------------------------------------------------------------------------
// Changes made in the editor
// ---------------------------------------------------------------------------

/**
 * The config with another list of pages or menu. What is the same as without
 * them is not written, and the older option is replaced by the new ones.
 */
export const withPages = <T extends PagesConfig>(
  config: T,
  changes: { pages?: readonly PopupPage[]; menu?: boolean },
): T => {
  const pages = changes.pages ?? effectivePages(config);
  const menu = changes.menu ?? showsMenu(config);
  const next = { ...config };
  delete next.pages;
  delete next.show_menu;
  delete next.show_header_actions;
  const isDefault =
    pages.length === DEFAULT_PAGES.length &&
    pages.every((page, i) => page === DEFAULT_PAGES[i]);
  if (!isDefault) next.pages = [...pages];
  if (!menu) next.show_menu = false;
  return next;
};

/** The content being edited: the main page, or the one at a position. */
export const bodyAt = (
  config: PopupCardConfig,
  index: number | undefined,
): BodyConfig => {
  const page = index === undefined ? undefined : config.pages?.[index];
  return isOwnPage(page) ? page : config;
};

/** A page with other conditions; a native one without them is only its name. */
export const withConditions = (
  page: PopupPage,
  conditions: VisibilityCondition[] | undefined,
): PopupPage => {
  const visibility = conditions?.length ? { visibility: conditions } : {};
  if (isOwnPage(page)) {
    const next = { ...page, ...visibility };
    if (!conditions?.length) delete next.visibility;
    return next;
  }
  const native = nativePageOf(page)!;
  return conditions?.length ? { page: native, ...visibility } : native;
};

/** The opposite of `bodyAt`: the popup with that content changed. */
export const withBodyAt = (
  config: PopupCardConfig,
  index: number | undefined,
  body: BodyConfig,
): PopupCardConfig =>
  index !== undefined && isOwnPage(config.pages?.[index])
    ? { ...config, pages: config.pages!.with(index, body) }
    : (body as PopupCardConfig);

/** Where a new page goes: after the own ones, before the native ones. */
export const newPageIndex = (pages: readonly PopupPage[]): number =>
  pages.findLastIndex(isOwnPage) + 1;
