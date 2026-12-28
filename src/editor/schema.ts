import {
  mdiCogOutline,
  mdiDockWindow,
  mdiFilterVariant,
  mdiLinkVariant,
  mdiPaletteSwatchOutline,
  mdiViewSplitHorizontal,
} from "@mdi/js";
import {
  activeLayout,
  type PopupCardConfig,
  type PopupPageConfig,
  type PopupScope,
} from "../config";
import type { MatchFormData } from "../match";
import type { HomeAssistant } from "../ha/types";
import { DEFAULT_PAGE_ICON } from "../pages";
import { allCards, type BodyConfig, type ZoneId } from "../zones";
import { localize, type TranslationKey } from "../localize/localize";

export type Schema = Record<string, unknown>;

const options = (hass: HomeAssistant, key: string, values: string[]) =>
  values.map((value) => ({
    value,
    label: localize(hass, `editor.${key}.${value}` as TranslationKey),
  }));

const sorted = (items: { value: string; label: string }[]) =>
  items.sort((a, b) => a.label.localeCompare(b.label));

/** Integrations that provide entities (entity registry `platform`). */
const integrationOptions = (hass: HomeAssistant) =>
  sorted(
    [
      ...new Set(
        Object.values(hass.entities ?? {})
          .map((entry) => entry.platform)
          .filter((platform): platform is string => Boolean(platform)),
      ),
    ].map((value) => ({
      value,
      label: hass.localize(`component.${value}.title`) || value,
    })),
  );

const domainOptions = (hass: HomeAssistant) =>
  sorted(
    [...new Set(Object.keys(hass.states).map((id) => id.split(".")[0]))].map(
      (value) => ({
        value,
        label: hass.localize(`component.${value}.title`) || value,
      }),
    ),
  );

/** `library` is not saved: it is the dashboard the card lives in. */
export type ScopeChoice = PopupScope | "library";

/** What the form edits: the config, with the scope as the user sees it. */
export type PopupFormData = Omit<PopupCardConfig, "scope" | "match"> &
  BodyConfig & {
    scope?: ScopeChoice;
    match?: MatchFormData;
  };

/** Template popup criteria, stored under `match`. */
const matchSchema = (
  hass: HomeAssistant,
  match: MatchFormData | undefined,
): Schema => ({
  name: "match",
  type: "expandable",
  expanded: true,
  iconPath: mdiFilterVariant,
  title: localize(hass, "editor.match"),
  schema: [
    {
      name: "",
      type: "grid",
      schema: [
        {
          name: "integration",
          selector: {
            select: {
              mode: "dropdown",
              custom_value: true,
              options: integrationOptions(hass),
            },
          },
        },
        {
          name: "domain",
          selector: {
            select: {
              mode: "dropdown",
              custom_value: true,
              options: domainOptions(hass),
            },
          },
        },
      ],
    },
    // Not side by side: Home Assistant draws their labels differently.
    { name: "area", selector: { area: { multiple: true } } },
    { name: "label", selector: { label: { multiple: true } } },
    { name: "entity_glob", selector: { text: {} } },
    { name: "entities", selector: { entity: { multiple: true } } },
    { name: "exclude", selector: { entity: { multiple: true } } },
    // From YAML; most popups have none.
    ...(match?.exclude_glob !== undefined
      ? [{ name: "exclude_glob", selector: { text: {} } }]
      : []),
  ],
});

/**
 * `panel` has the name of Home Assistant's own view type. It can't be chosen
 * with more than one card; if it already was, it stays enabled because
 * `ha-form` draws a disabled option as not selected.
 */
const layoutOptions = (hass: HomeAssistant, config: BodyConfig) => [
  ...options(hass, "layout", ["single", "zones"]),
  {
    value: "panel",
    label:
      hass.localize("ui.panel.lovelace.editor.edit_view.types.panel") ||
      localize(hass, "editor.layout.panel"),
    disabled: config.layout !== "panel" && allCards(config).length > 1,
  },
];

/** Appearance of the content: the same for the popup and for its pages. */
const bodyFields = (hass: HomeAssistant, body: BodyConfig): Schema[] => [
  ...(activeLayout(body) === "panel"
    ? []
    : [
        {
          name: "column_span",
          selector: {
            number: {
              min: 1,
              max: 4,
              step: 1,
              mode: "slider",
              slider_ticks: true,
            },
          },
        },
      ]),
  {
    name: "layout",
    selector: {
      select: {
        mode: "list",
        options: layoutOptions(hass, body),
      },
    },
  },
  // With zones, each zone has its alignment in the Zones section. The card
  // of a panel has nothing to align, nor a border.
  ...(activeLayout(body) === "single" ? [alignSchema(hass)] : []),
  ...(activeLayout(body) === "panel"
    ? []
    : [{ name: "card_borders", selector: { boolean: {} } }]),
];

/** Built per config, like native editors do, to show dependent fields only when relevant. */
export const buildSchema = (
  hass: HomeAssistant,
  config: PopupFormData,
  inLibrary = false,
): Schema[] => [
  {
    name: "general",
    type: "expandable",
    flatten: true,
    expanded: true,
    iconPath: mdiDockWindow,
    title: localize(hass, "editor.section.general"),
    schema: [
      { name: "popup_id", required: true, selector: { text: { prefix: "#" } } },
      { name: "entity", selector: { entity: {} } },
      {
        name: "",
        type: "grid",
        schema: [
          { name: "name", selector: { text: {} } },
          {
            name: "icon",
            selector: { icon: {} },
            context: { icon_entity: "entity" },
          },
        ],
      },
      {
        name: "scope",
        disabled: inLibrary,
        selector: {
          select: {
            mode: "dropdown",
            options: options(hass, "scope", ["view", "dashboard", "library"]),
          },
        },
      },
    ],
  },
  {
    name: "appearance",
    type: "expandable",
    flatten: true,
    iconPath: mdiPaletteSwatchOutline,
    title: localize(hass, "editor.section.appearance"),
    schema: [
      {
        name: "mode",
        selector: {
          select: {
            mode: "dropdown",
            options: options(hass, "mode", [
              "auto",
              "dialog",
              "bottom_sheet",
              "top_sheet",
            ]),
          },
        },
      },
      {
        name: "breadcrumb",
        selector: {
          select: {
            mode: "dropdown",
            custom_value: true,
            options: options(hass, "breadcrumb", ["auto", "none"]),
          },
        },
      },
      {
        name: "",
        type: "grid",
        schema: [
          {
            name: "width",
            selector: {
              select: {
                mode: "dropdown",
                options: options(hass, "width", [
                  "small",
                  "medium",
                  "large",
                  "full",
                  "custom",
                ]),
              },
            },
          },
          ...(config.width === "custom"
            ? [{ name: "custom_width", selector: { text: {} } }]
            : []),
        ],
      },
      {
        name: "",
        type: "grid",
        schema: [
          {
            name: "height",
            selector: {
              select: {
                mode: "dropdown",
                options: options(hass, "height", ["native", "auto", "custom"]),
              },
            },
          },
        ],
      },
      ...(config.height === "custom"
        ? [
            {
              name: "",
              type: "grid",
              schema: [
                { name: "min_height", selector: { text: {} } },
                { name: "max_height", selector: { text: {} } },
              ],
            },
          ]
        : []),
      ...bodyFields(hass, config),
    ],
  },
  ...(config.layout === "zones" ? [zonesSchema(hass)] : []),
  {
    name: "behavior",
    type: "expandable",
    flatten: true,
    iconPath: mdiCogOutline,
    title: localize(hass, "editor.section.behavior"),
    schema: [
      { name: "replace_more_info", selector: { boolean: {} } },
      ...(config.replace_more_info ? [matchSchema(hass, config.match)] : []),
      {
        name: "nested_more_info",
        selector: {
          select: {
            mode: "list",
            options: options(hass, "nested_more_info", [
              "inline",
              "native",
              "dialog",
            ]),
          },
        },
      },
      { name: "dismissable", selector: { boolean: {} } },
      { name: "keep_alive", selector: { boolean: {} } },
    ],
  },
];

/** Options of a page: its name and icon, then what the popup has for its cards. */
export const buildPageSchema = (
  hass: HomeAssistant,
  page: PopupPageConfig,
): Schema[] => [
  {
    name: "",
    type: "grid",
    schema: [
      { name: "name", selector: { text: {} } },
      {
        name: "icon",
        selector: { icon: { placeholder: DEFAULT_PAGE_ICON } },
      },
    ],
  },
  {
    name: "appearance",
    type: "expandable",
    flatten: true,
    iconPath: mdiPaletteSwatchOutline,
    title: localize(hass, "editor.section.appearance"),
    schema: bodyFields(hass, page),
  },
  ...(page.layout === "zones" ? [zonesSchema(hass)] : []),
];

/** How to open the popup on a page, below its other options. */
export const pageLinkSchema = (
  hass: HomeAssistant,
  popupId: string,
): Schema[] => [
  {
    name: "link",
    type: "expandable",
    flatten: true,
    iconPath: mdiLinkVariant,
    title: localize(hass, "editor.section.link"),
    schema: [
      { name: "id", selector: { text: { prefix: `#${popupId || "…"}/` } } },
      { name: "show_button", selector: { boolean: {} } },
    ],
  },
];

/** The ⋮ menu, below the list of pages. */
export const menuSchema: Schema[] = [
  { name: "show_menu", selector: { boolean: {} } },
];

/** Below the conditions that open the popup. */
export const closeSchema = (withConditions: boolean): Schema[] => [
  ...(withConditions
    ? [{ name: "close_when_unmet", selector: { boolean: {} } }]
    : []),
  {
    name: "auto_close",
    selector: {
      number: {
        min: 0,
        max: 3600,
        step: 5,
        mode: "box",
        unit_of_measurement: "s",
      },
    },
  },
  {
    name: "on_close",
    selector: {
      ui_action: { actions: ["perform-action"], default_action: "none" },
    },
  },
];

const alignSchema = (hass: HomeAssistant, withHeight = false) => ({
  name: "",
  type: "grid",
  schema: [
    {
      name: "vertical_align",
      selector: {
        select: {
          mode: "dropdown",
          options: options(hass, "vertical_align", ["top", "center", "bottom"]),
        },
      },
    },
    {
      name: "horizontal_align",
      selector: {
        select: {
          mode: "dropdown",
          options: options(hass, "horizontal_align", [
            "left",
            "center",
            "right",
          ]),
        },
      },
    },
    ...(withHeight ? [{ name: "min_height", selector: { text: {} } }] : []),
  ],
});

/**
 * `layout: zones`: alignment of each zone, kept out of the cards frame.
 * Header and footer edit their nested object; the main zone uses the
 * top-level keys.
 */
const zonesSchema = (hass: HomeAssistant): Schema => {
  const zone = (id: ZoneId) => ({
    name: id === "main" ? "main_zone" : id,
    type: "expandable",
    flatten: id === "main",
    title: `${localize(hass, `editor.zone.${id}`)} · ${localize(
      hass,
      `editor.zone.${id}_hint`,
    )}`,
    schema: [alignSchema(hass, id !== "main")],
  });
  return {
    name: "zones",
    type: "expandable",
    flatten: true,
    expanded: true,
    iconPath: mdiViewSplitHorizontal,
    title: localize(hass, "editor.section.zones"),
    schema: [zone("header"), zone("main"), zone("footer")],
  };
};

const HELPERS: Partial<Record<string, TranslationKey>> = {
  entity: "editor.entity_helper",
  breadcrumb: "editor.breadcrumb_helper",
  custom_width: "editor.length_helper",
  min_height: "editor.length_helper",
  max_height: "editor.length_helper",
  column_span: "editor.column_span_helper",
  horizontal_align: "editor.horizontal_align_helper",
  replace_more_info: "editor.replace_more_info_helper",
  entity_glob: "editor.entity_glob_helper",
  entities: "editor.match_entities_helper",
  exclude_glob: "editor.match_exclude_glob_helper",
  on_close: "editor.on_close_helper",
  show_button: "editor.show_button_helper",
};

const LABELS: Partial<Record<string, TranslationKey>> = {
  popup_id: "editor.popup_id",
  entity: "editor.entity",
  name: "editor.name",
  icon: "editor.icon",
  scope: "editor.scope",
  breadcrumb: "editor.breadcrumb",
  mode: "editor.mode",
  width: "editor.width",
  custom_width: "editor.custom_width",
  height: "editor.height",
  min_height: "editor.min_height",
  max_height: "editor.max_height",
  column_span: "editor.column_span",
  layout: "editor.layout",
  vertical_align: "editor.vertical_align",
  horizontal_align: "editor.horizontal_align",
  card_borders: "editor.card_borders",
  show_menu: "editor.show_menu",
  show_button: "editor.show_button",
  replace_more_info: "editor.replace_more_info",
  integration: "editor.match_integration",
  domain: "editor.match_domain",
  entity_glob: "editor.entity_glob",
  entities: "editor.match_entities",
  label: "editor.match_label",
  area: "editor.match_area",
  exclude: "editor.match_exclude",
  exclude_glob: "editor.match_exclude_glob",
  nested_more_info: "editor.nested_more_info",
  dismissable: "editor.dismissable",
  auto_close: "editor.auto_close",
  close_when_unmet: "editor.close_when_unmet",
  on_close: "editor.on_close",
  keep_alive: "editor.keep_alive",
};

export const computeLabel =
  (hass: HomeAssistant) =>
  (schema: { name: string; title?: string }): string => {
    if (schema.title) return schema.title;
    const key = LABELS[schema.name];
    return key ? localize(hass, key) : schema.name;
  };

/** What the layout does and, with more cards, why it can't be a panel. */
const layoutHelper = (hass: HomeAssistant, config: BodyConfig): string => {
  const count = allCards(config).length;
  const panel = config.layout === "panel";
  if (count < 2) {
    return localize(
      hass,
      panel ? "editor.layout_panel_helper" : "editor.layout_helper",
    );
  }
  const limit = localize(hass, "editor.layout_panel_limit", { count });
  return panel ? limit : `${localize(hass, "editor.layout_helper")} ${limit}`;
};

export const computeHelper =
  (hass: HomeAssistant, config: PopupCardConfig, inLibrary = false) =>
  (schema: { name: string }): string | undefined => {
    if (schema.name === "scope") {
      return localize(
        hass,
        inLibrary ? "editor.scope_library_helper" : "editor.scope_helper",
      );
    }
    if (schema.name === "layout") return layoutHelper(hass, config);
    if (schema.name === "popup_id") {
      return localize(hass, "editor.popup_id_helper", {
        id: config.popup_id || "…",
      });
    }
    const key = HELPERS[schema.name];
    return key ? localize(hass, key) : undefined;
  };

/** Labels of the options that mean something else in a page. */
export const pageLabel =
  (hass: HomeAssistant) =>
  (schema: { name: string; title?: string }): string => {
    if (schema.name === "name") return localize(hass, "editor.page_name");
    if (schema.name === "id") return localize(hass, "editor.page_id");
    return computeLabel(hass)(schema);
  };

export const pageHelper =
  (hass: HomeAssistant, page: PopupPageConfig, popupId: string) =>
  (schema: { name: string }): string | undefined => {
    if (schema.name === "layout") return layoutHelper(hass, page);
    if (schema.name === "id") {
      return localize(hass, "editor.page_id_helper", {
        id: `${popupId || "…"}/${page.id || "…"}`,
      });
    }
    const key = HELPERS[schema.name];
    return key ? localize(hass, key) : undefined;
  };
