// Contains code derived from the Home Assistant frontend, licensed under the
// Apache License 2.0. This file has been modified. See NOTICE and
// LICENSE-APACHE in https://github.com/Cheerpipe/ha-more-info-popup-card

import { mdiChartBoxOutline, mdiCogOutline } from "@mdi/js";
import { html, nothing, type TemplateResult } from "lit";
import {
  RESERVED_PAGE_IDS,
  type PopupPageConfig,
  type ResolvedPopupConfig,
} from "./config";
import {
  computeEntityNameList,
  computeRTL,
  isAdmin,
  shouldShowHistory,
} from "./ha/entity";
import type { ChildView, HomeAssistant, MoreInfoView } from "./ha/types";
import {
  DEFAULT_PAGE_ICON,
  effectivePages,
  isOwnPage,
  nativePageOf,
  pageName,
  type PagesConfig,
} from "./pages";
import type { SectionElement, ZoneId, ZoneSections } from "./zones";

export interface Frame {
  entityId?: string;
  view: "root" | "page" | MoreInfoView;
  children: ChildView[];
  /** `root` frames: the popup they show (one per popup opened inside). */
  popup?: PopupBody;
  /** `page` frames: the page of the popup below them in the stack. */
  page?: PageBody;
}

/** The sections of a popup; the ones of a page once it has been opened. */
export interface PopupZones {
  main: ZoneSections;
  pages: Map<number, ZoneSections>;
}

/** A popup drawn in the dialog: the opened one or one opened from inside. */
export interface PopupBody {
  config: ResolvedPopupConfig;
  /** Link to the dashboard view that defines it, in edit mode. */
  editPath?: string;
  zones: PopupZones;
  sections: Map<ZoneId, SectionElement>;
}

/** A page of the popup's own. */
export interface PageBody {
  /** Its position in `pages`. */
  index: number;
  name: string;
  config: PopupPageConfig;
  zones: ZoneSections;
  sections: Map<ZoneId, SectionElement>;
}

/** The cards a frame shows, if it is not a view of an entity. */
export const frameBody = (
  frame: Frame | undefined,
): Pick<PageBody, "config" | "sections"> | undefined =>
  frame?.view === "page" ? frame.page : frame?.popup;

/**
 * The page a frame shows, as its buttons name it (`data-page`): `history`,
 * `settings` or the ID of an own one, which is empty when it has none.
 */
export const pageIdOf = (frame: Frame | undefined): string | undefined => {
  if (frame?.view === "page") return String(frame.page?.config.id ?? "");
  return (RESERVED_PAGE_IDS as readonly unknown[]).includes(frame?.view)
    ? frame!.view
    : undefined;
};

export interface HeaderInfo {
  title: string;
  breadcrumb: string[];
  breadcrumbClickable: boolean;
}

const rootNameList = (
  hass: HomeAssistant,
  config: ResolvedPopupConfig,
): string[] => {
  const entityList = config.entity
    ? computeEntityNameList(hass, config.entity)
    : [];
  const title = config.name ?? entityList[entityList.length - 1] ?? "";
  let breadcrumb: string[] = [];
  if (config.breadcrumb === "auto") {
    breadcrumb = entityList.slice(0, -1);
  } else if (config.breadcrumb !== "none" && config.breadcrumb) {
    breadcrumb = [config.breadcrumb];
  }
  return [...breadcrumb, title];
};

const viewTitle = (hass: HomeAssistant, frame: Frame): string | undefined => {
  const child = frame.children[frame.children.length - 1];
  switch (frame.view) {
    case "page":
      return child?.viewTitle || frame.page?.name;
    case "details":
      return hass.localize("ui.dialogs.more_info_control.details");
    case "related":
      return hass.localize("ui.dialogs.more_info_control.related");
    case "add_to":
      return hass.localize("ui.dialogs.more_info_control.add_to.item");
    case "settings":
      return (
        child?.viewTitle ||
        hass.localize("ui.dialogs.more_info_control.settings")
      );
    default:
      return child?.viewTitle;
  }
};

/** Same title/breadcrumb rules as `ha-more-info-dialog` (`render()`). */
export const computeHeaderInfo = (
  hass: HomeAssistant,
  config: ResolvedPopupConfig,
  frame: Frame,
): HeaderInfo => {
  const list =
    frame.entityId && frame.entityId !== config.entity
      ? computeEntityNameList(hass, frame.entityId)
      : rootNameList(hass, config);
  const title =
    frame.view === "root" && !frame.children.length
      ? undefined
      : viewTitle(hass, frame);
  const breadcrumb = title ? list : list.slice(0, -1);
  return {
    title: title ?? list[list.length - 1] ?? "",
    breadcrumb: breadcrumb.filter(Boolean),
    breadcrumbClickable:
      Boolean(frame.entityId) &&
      isAdmin(hass) &&
      (frame.view !== "root" || config.breadcrumb === "auto"),
  };
};

export const renderTitle = (
  hass: HomeAssistant,
  info: HeaderInfo,
  slot: string,
  onTitleClick?: () => void,
  onBreadcrumbClick?: (ev: Event) => void,
): TemplateResult => {
  const separator = computeRTL(hass) ? " ◂ " : " ▸ ";
  const crumb = info.breadcrumb.join(separator);
  return html`
    <span slot=${slot} class="title" @click=${onTitleClick}>
      ${
        info.breadcrumb.length
          ? info.breadcrumbClickable && onBreadcrumbClick
            ? html`<button class="breadcrumb" @click=${onBreadcrumbClick}>
                ${crumb}
              </button>`
            : html`<p class="breadcrumb">${crumb}</p>`
          : nothing
      }
      <p class="main">${info.title}</p>
    </span>
  `;
};

/** A button of the header that opens a page. */
export interface HeaderButton {
  /** `history`, `settings`, or `page:` and the position of an own page. */
  value: string;
  /** The page it opens (`pageIdOf`). */
  page: string;
  native: boolean;
  label: string;
  icon?: string;
  iconPath?: string;
}

const PAGE_PREFIX = "page:";

/** Position of the own page a button opens. */
export const pageOfButton = (value: string | undefined): number | undefined =>
  value?.startsWith(PAGE_PREFIX)
    ? Number(value.slice(PAGE_PREFIX.length))
    : undefined;

/**
 * The pages with a button that the user can open, in order; the native ones
 * need an entity.
 */
export const headerButtons = (
  hass: HomeAssistant,
  config: PagesConfig,
  entityId: string | undefined,
  options: {
    /** Native rule for the history button (`shouldShowHistory`). */
    strict?: boolean;
    /** Pages whose visibility conditions are not met. */
    isHidden?: (index: number) => boolean;
  } = {},
): HeaderButton[] =>
  effectivePages(config).flatMap((page, index): HeaderButton[] => {
    if (options.isHidden?.(index)) return [];
    if (isOwnPage(page)) {
      if (page.show_button === false) return [];
      return [
        {
          value: `${PAGE_PREFIX}${index}`,
          page: String(page.id ?? ""),
          native: false,
          label: pageName(hass, config, index),
          icon: page.icon || DEFAULT_PAGE_ICON,
        },
      ];
    }
    if (!entityId) return [];
    const id = nativePageOf(page)!;
    if (id === "history") {
      return shouldShowHistory(hass, entityId, options.strict ?? false)
        ? [
            {
              value: id,
              page: id,
              native: true,
              label: hass.localize("ui.dialogs.more_info_control.history"),
              iconPath: mdiChartBoxOutline,
            },
          ]
        : [];
    }
    return isAdmin(hass)
      ? [
          {
            value: id,
            page: id,
            native: true,
            label: hass.localize("ui.dialogs.more_info_control.settings"),
            iconPath: mdiCogOutline,
          },
        ]
      : [];
  });

export const renderHeaderButton = (
  button: HeaderButton,
  slot: string,
  onClick?: (value: string) => void,
): TemplateResult => html`
  <ha-icon-button
    slot=${slot}
    data-page=${button.page}
    .label=${button.label}
    .path=${button.iconPath}
    @click=${() => onClick?.(button.value)}
  >
    ${button.icon ? html`<ha-icon .icon=${button.icon}></ha-icon>` : nothing}
  </ha-icon-button>
`;
