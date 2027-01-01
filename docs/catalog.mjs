// Single source of truth for the documentation: every example below is
// installed in the "Popup docs" dashboard of the dev Home Assistant
// (`node dev/docs.mjs dashboard`), captured to docs/images/<id>.png and rendered
// into docs/*.md (`node dev/docs.mjs markdown`). Entities come from HA's `demo`
// integration.

const POPUP = "custom:more-info-popup-card";
const STATE = "custom:more-info-state-card";
const CONTROLS = "custom:more-info-controls-card";

const tile = (entity, extra = {}) => ({ type: "tile", entity, ...extra });
const heading = (text, extra = {}) => ({
  type: "heading",
  heading: text,
  ...extra,
});
const state = (entity, extra = {}) => ({ type: STATE, entity, ...extra });
const controls = (items, extra = {}) => ({
  type: CONTROLS,
  controls: items,
  ...extra,
});

/** A popup example. `open` / `setup` describe how the screenshot is taken. */
const popup = (id, title, text, config, opts = {}) => ({
  id,
  title,
  text,
  kind: "popup",
  config: { type: POPUP, popup_id: id, ...config },
  ...opts,
});

/**
 * An example shown only as YAML: its entities are not in the `demo`
 * integration, so it is not installed in the docs dashboard nor captured.
 */
const snippet = (id, title, text, yaml) => ({
  id,
  title,
  text,
  kind: "snippet",
  yaml,
});

/** A popup whose body is a single building-block card (for the card pages). */
const inPopup = (id, title, text, entity, cards, opts = {}) =>
  popup(
    id,
    title,
    text,
    { entity, cards },
    { yaml: cards.length === 1 ? cards[0] : cards, ...opts },
  );

const vacuum = "vacuum.demo_vacuum_0_ground_floor";

export const PAGES = [
  // ---------------------------------------------------------------------------
  {
    file: "popup-card.md",
    title: "Popup card",
    intro:
      "`custom:more-info-popup-card` is a container: it is invisible on the dashboard and opens as a popup that uses Home Assistant's own more-info dialog. Its body is a sections grid of any cards.",
    sections: [
      {
        title: "Basics",
        examples: [
          popup(
            "basic",
            "A popup without entity",
            "Only `popup_id` and `cards` are needed. Open it with a Navigate action to `#basic`.",
            {
              name: "Living room",
              cards: [
                heading("Lights"),
                tile("light.ceiling_lights"),
                tile("light.living_room_rgbww_lights"),
                tile("light.bed_light"),
                tile("switch.decorative_lights"),
              ],
            },
          ),
          popup(
            "with_entity",
            "Bound to an entity",
            "With `entity`, the header shows the native history, settings and ⋮ menu, and the title, breadcrumb and views follow that entity.",
            {
              entity: "light.ceiling_lights",
              cards: [
                tile("light.ceiling_lights", {
                  features: [{ type: "light-brightness" }],
                  grid_options: { columns: 12 },
                }),
                tile("light.living_room_rgbww_lights"),
                tile("light.bed_light"),
              ],
            },
          ),
          popup(
            "breadcrumb_text",
            "Custom title and breadcrumb",
            "`name` replaces the title and `breadcrumb` the text above it (`auto` = area ▸ device, `none`, or any text).",
            {
              name: "Kitchen",
              breadcrumb: "Ground floor",
              icon: "mdi:silverware-fork-knife",
              cards: [
                tile("light.kitchen_lights"),
                tile("switch.decorative_lights"),
              ],
            },
          ),
          popup(
            "no_header_actions",
            "Entity without header buttons",
            "`show_header_actions: false` keeps the entity title but hides history, settings and the menu.",
            {
              entity: "climate.ecobee",
              show_header_actions: false,
              cards: [
                tile("climate.ecobee", {
                  features: [{ type: "target-temperature" }],
                }),
                tile("sensor.outside_temperature"),
              ],
            },
          ),
        ],
      },
      {
        title: "Size",
        examples: [
          popup("width_small", "Small", "`width: small` (320 px).", {
            name: "Small popup",
            width: "small",
            cards: [
              tile("light.bed_light", { grid_options: { columns: 12 } }),
              tile("switch.decorative_lights", {
                grid_options: { columns: 12 },
              }),
            ],
          }),
          popup(
            "width_large",
            "Large with a 24-column grid",
            "`column_span: 2` gives a 24-column grid (two dashboard sections wide) and opens a large dialog.",
            {
              name: "Climate",
              column_span: 2,
              cards: [
                tile("climate.hvac", {
                  features: [{ type: "target-temperature" }],
                }),
                tile("climate.ecobee"),
                {
                  type: "weather-forecast",
                  entity: "weather.demo_weather_south",
                  grid_options: { columns: 12 },
                },
                tile("sensor.outside_temperature"),
                tile("sensor.outside_humidity"),
              ],
            },
          ),
          popup(
            "width_custom",
            "Custom width",
            "`width: custom` with any CSS length in `custom_width`.",
            {
              name: "720 px wide",
              width: "custom",
              custom_width: "720px",
              cards: [
                tile("light.ceiling_lights"),
                tile("light.kitchen_lights"),
                tile("light.bed_light"),
                tile("light.office_rgbw_lights"),
              ],
            },
          ),
          popup(
            "height_custom",
            "Custom height",
            "`height: custom` with `min_height` / `max_height` (here both `60vh`). Longer content scrolls inside, with the native scroll fades.",
            {
              name: "Fixed height",
              height: "custom",
              min_height: "60vh",
              max_height: "60vh",
              cards: [
                heading("Lights"),
                tile("light.ceiling_lights"),
                tile("light.kitchen_lights"),
                tile("light.bed_light"),
                tile("light.office_rgbw_lights"),
              ],
            },
          ),
          popup(
            "align_center",
            "Centered cards without borders",
            "`vertical_align: center` and `horizontal_align: center` place the cards in the middle of a popup taller than its content (a custom height, or the full-height bottom sheet on a phone); `horizontal_align` affects rows narrower than the grid. `card_borders: false` removes the border and shadow of the cards, like the native more-info.",
            {
              name: "Bedroom",
              height: "custom",
              min_height: "50vh",
              vertical_align: "center",
              horizontal_align: "center",
              card_borders: false,
              cards: [
                tile("light.bed_light", { grid_options: { columns: 6 } }),
              ],
            },
          ),
          popup(
            "zones",
            "Header, main and footer",
            "`layout: zones` splits the popup in three: the `header` and `footer` stay pinned at the top and bottom, and the main `cards` take the free height between them (and scroll when they do not fit). Each zone has its own `vertical_align` and `horizontal_align`; the header and footer also take a `min_height`. The main zone uses the top-level options. Give the popup a height (or open it as the full-height bottom sheet on a phone) so the main zone has room to fill. In the visual editor, the zones are drawn as a frame, and cards can be dragged between them.",
            {
              name: "Bed light",
              entity: "light.bed_light",
              height: "custom",
              min_height: "70vh",
              layout: "zones",
              card_borders: false,
              vertical_align: "center",
              header: {
                horizontal_align: "right",
                cards: [
                  tile("switch.decorative_lights", {
                    grid_options: { columns: 6 },
                  }),
                ],
              },
              cards: [state("light.bed_light")],
              footer: {
                cards: [
                  tile("light.kitchen_lights", {
                    grid_options: { columns: 6 },
                  }),
                  tile("light.ceiling_lights", {
                    grid_options: { columns: 6 },
                  }),
                ],
              },
            },
          ),
          popup(
            "panel",
            "One card in the whole popup",
            "`layout: panel` is the popup version of the **Panel (single card)** view of a dashboard, for a list, a map or a calendar. The card goes edge to edge, without border, and takes the whole height of the popup. A card with a fixed number of `rows` (activity, calendar, map, webpage) scrolls inside; one with `rows: auto` (entities, markdown, a stack) grows, and the popup scrolls. The state, controls and WLED cards have no box of their own, so they keep the margin of the more-info. A card with a `max-width` of its own is centered; if you add that limit to its `ha-card`, add `margin: 0 auto` too. It needs a single card (a stack counts as one, and so does a hidden card): with more, they are all shown as `single`. `height` still decides how tall the popup is: on a computer it fits the card, so use `height: custom` for a taller one. `column_span`, `vertical_align`, `horizontal_align` and `card_borders` have no effect on it.",
            {
              name: "Activity",
              layout: "panel",
              cards: [
                {
                  type: "logbook",
                  target: {
                    entity_id: [
                      "light.bed_light",
                      "light.ceiling_lights",
                      "light.kitchen_lights",
                      "switch.decorative_lights",
                    ],
                  },
                },
              ],
            },
            { viewport: "mobile" },
          ),
        ],
      },
      {
        title: "Presentation",
        examples: [
          popup(
            "sheet_desktop",
            "Bottom sheet on desktop",
            "`mode: bottom_sheet` always slides up from the bottom, with the native drag handle. `mode: top_sheet` is the same sheet dropping from the top like a marquee, with the handle at the bottom: swipe up to close.",
            {
              name: "Kitchen",
              mode: "bottom_sheet",
              cards: [
                tile("light.kitchen_lights"),
                tile("switch.decorative_lights"),
              ],
            },
          ),
          popup(
            "auto_mobile",
            "Automatic on a phone",
            "`mode: auto` (default) behaves like Home Assistant: dialog on large screens, bottom sheet on phones.",
            {
              entity: "light.ceiling_lights",
              cards: [
                tile("light.ceiling_lights"),
                tile("light.bed_light"),
                tile("climate.ecobee"),
                tile("sensor.outside_temperature"),
              ],
            },
            { viewport: "mobile" },
          ),
          popup(
            "dialog_mobile",
            "Dialog forced on a phone",
            "`mode: dialog` keeps the dialog; like native dialogs it becomes full screen on small phones.",
            {
              name: "Dialog",
              mode: "dialog",
              cards: [tile("light.ceiling_lights"), tile("light.bed_light")],
            },
            { viewport: "mobile" },
          ),
        ],
      },
      {
        title: "Entity views",
        text: "With an entity, the header buttons open the native views inside the popup, with the back arrow, exactly like the more-info dialog.",
        examples: [
          popup(
            "view_history",
            "History",
            "Chart button.",
            {
              entity: "sensor.outside_temperature",
              replace_more_info: true,
              cards: [tile("sensor.outside_temperature")],
            },
            { open: { view: "history" } },
          ),
          popup(
            "view_settings",
            "Settings",
            "Cog button (admins).",
            {
              entity: "light.kitchen_lights",
              replace_more_info: true,
              cards: [tile("light.kitchen_lights")],
            },
            { open: { view: "settings" } },
          ),
          popup(
            "view_related",
            "Related",
            "Menu ▸ Related, or click the breadcrumb.",
            {
              entity: "light.office_rgbw_lights",
              replace_more_info: true,
              cards: [tile("light.office_rgbw_lights")],
            },
            { open: { view: "related" } },
          ),
          popup(
            "view_details",
            "Details / attributes",
            "Menu ▸ Details, with the YAML toggle.",
            {
              entity: "climate.heatpump",
              replace_more_info: true,
              cards: [tile("climate.heatpump")],
            },
            { open: { view: "details" } },
          ),
          popup(
            "view_menu",
            "The ⋮ menu",
            "Same entries as the native menu, plus **Entity controls** (the native more-info of the entity) and, for administrators, **Edit popup** (the view that has the card, in edit mode).",
            {
              entity: "light.entrance_color_white_lights",
              cards: [tile("light.entrance_color_white_lights")],
            },
            { setup: "menu" },
          ),
          popup(
            "nested_inline",
            "Entities opened from inside",
            "`nested_more_info: inline` (default): a card inside the popup that opens a more-info navigates inside the popup, with the back arrow. If that entity has its own popup, its cards are shown; if not, the native controls. `native` always shows the native controls, and `dialog` opens a separate dialog instead.",
            {
              name: "Lights",
              cards: [
                tile("light.living_room_rgbww_lights"),
                tile("light.bed_light"),
              ],
            },
            { setup: "nested:light.living_room_rgbww_lights" },
          ),
        ],
      },
      {
        title: "Pages",
        text: "History and settings are pages: a button of the header opens them and ← goes back. `pages` is the list of those buttons, and it can have pages of your own. What is in the list is shown, in that order: without `history`, there is no history button. By default it is `[history, settings]`.",
        examples: [
          popup(
            "pages_own",
            "A page of your own",
            "Each page has a `name`, an `icon` and its `cards`, with the same options as the popup for them: `layout`, `header`, `footer`, `vertical_align`, `horizontal_align`, `column_span` and `card_borders`. The size and the behavior are the popup's, for all its pages. With UIX, a page can also have [its own styles](uix.md#the-pages).",
            {
              entity: "climate.ecobee",
              cards: [state("climate.ecobee")],
              pages: [
                {
                  name: "Air",
                  icon: "mdi:air-filter",
                  cards: [
                    tile("fan.living_room_fan", {
                      features: [{ type: "fan-speed" }],
                    }),
                    tile("humidifier.hygrostat"),
                    tile("sensor.outside_humidity"),
                  ],
                },
                "history",
                "settings",
              ],
            },
            { setup: "button:0" },
          ),
          popup(
            "pages_history",
            "Your own history",
            "The native history is not in the list, and a page takes its place. In the editor, an empty page offers **Start from the entity's history**, which does this with cards that you can change.",
            {
              entity: "sensor.outside_temperature",
              cards: [tile("sensor.outside_temperature")],
              pages: [
                {
                  name: "History",
                  icon: "mdi:chart-box-outline",
                  cards: [
                    {
                      type: "history-graph",
                      title: "Outside",
                      hours_to_show: 48,
                      entities: [
                        "sensor.outside_temperature",
                        "sensor.outside_humidity",
                      ],
                      grid_options: { columns: "full" },
                    },
                  ],
                },
                "settings",
              ],
            },
            { setup: "button:0" },
          ),
          popup(
            "pages_room",
            "Pages without an entity",
            "A popup without an entity shows its own pages only. The buttons that don't fit next to the title go to the ⋮ menu, the last ones of the list first. That only happens in popups with pages of their own.",
            {
              name: "Living room",
              cards: [
                tile("light.living_room_rgbww_lights"),
                tile("media_player.living_room"),
              ],
              pages: [
                {
                  name: "Climate",
                  icon: "mdi:thermostat",
                  cards: [tile("climate.ecobee"), tile("fan.living_room_fan")],
                },
                {
                  name: "Covers",
                  icon: "mdi:window-shutter",
                  cards: [tile("cover.living_room_window")],
                },
              ],
            },
          ),
          {
            id: "pages_visibility",
            kind: "text",
            title: "When a page is shown",
            text: "`visibility` takes the same conditions as a card. While they are not met the page is not there: neither its button nor its link, which opens the main page of the popup instead. If that happens with the page on screen, the popup goes back. In a popup for many entities, `entity: this` is the one that was opened.\n\nHistory and settings can have conditions too, written as `page: history`. Settings are for administrators only in any case.\n\nAs with the cards of Home Assistant, this is not a security measure: whoever can open the dashboard can still read its configuration and the entities.",
            yaml: {
              type: POPUP,
              popup_id: "boiler",
              entity: "climate.ecobee",
              cards: [],
              pages: [
                {
                  name: "Maintenance",
                  icon: "mdi:wrench",
                  visibility: [{ condition: "user", users: ["<user id>"] }],
                  cards: [],
                },
                {
                  page: "history",
                  visibility: [
                    { condition: "screen", media_query: "(min-width: 768px)" },
                  ],
                },
                "settings",
              ],
            },
          },
          {
            id: "pages_no_button",
            kind: "text",
            title: "A page without a button",
            text: "With `show_button: false` a page has no button, neither in the header nor in the ⋮ menu, but its [link](#opening-a-popup) still opens it, and ← goes to the main page. It is what `visible: false` does with the tab of a view in Home Assistant. Use it for a page that is opened from somewhere else, like a card of the dashboard or a card of the popup itself. The page needs an `id`: here the link is `#living_room/climate`.\n\nIt is not the same as `visibility`, which decides whether the page is there at all. A page can have both: while its conditions are not met, the link does not open it either.\n\nHistory and settings don't need this option: without them in `pages` they have no button, and `#living_room/history` still opens the history if the popup has an entity.",
            yaml: {
              type: POPUP,
              popup_id: "living_room",
              name: "Living room",
              cards: [tile("light.living_room_rgbww_lights")],
              pages: [
                {
                  id: "climate",
                  name: "Climate",
                  show_button: false,
                  cards: [tile("climate.ecobee")],
                },
              ],
            },
          },
          {
            id: "pages_menu",
            kind: "text",
            title: "Without the ⋮ menu",
            text: "`show_menu: false` removes it, with **Edit popup**. With `pages: []` there are no buttons left. `show_header_actions: false`, from before there were pages, still does both.",
            yaml: {
              type: POPUP,
              popup_id: "boiler",
              entity: "climate.ecobee",
              pages: [],
              show_menu: false,
              cards: [],
            },
          },
        ],
      },
      {
        title: "Opening a popup",
        text: "A popup is available on the view where its card is placed. For a whole dashboard or for every dashboard, see [Where a popup works](scopes.md).",
        examples: [
          {
            id: "trigger_navigate",
            kind: "text",
            title: "Navigate action",
            text: "From any card, badge or button. The hash is consumed, so the browser history keeps a single entry and Back closes the popup.",
            yaml: tile("light.ceiling_lights", {
              tap_action: { action: "navigate", navigation_path: "#basic" },
            }),
          },
          {
            id: "trigger_replace",
            kind: "text",
            title: "Replace an entity's more-info",
            text: "With `replace_more_info: true`, anything that opens the entity's more-info (tiles, the search, history…) opens the popup instead. Requested views (history, settings…) open inside the popup.",
            yaml: {
              type: POPUP,
              popup_id: "living_room",
              entity: "light.ceiling_lights",
              replace_more_info: true,
              cards: [],
            },
          },
          {
            id: "trigger_template",
            kind: "text",
            title: "One popup for many entities",
            text: "This single card makes every WLED light on the view (each segment and the main light) open the WLED card instead of the native more-info. With `match`, one popup replaces the more-info of every entity it matches: `integration` (the integration that provides the entity), `domain`, `area`, `label` and `entity_glob` (`*` matches any text) must all match, `entities` are always included and `exclude` never. The opened entity becomes the popup's entity (title, history, settings, menu) and replaces `this` in `entity: this`, `entity_id: this` and `entities` lists of the cards. When several popups match, the one with that `entity` wins, then an `entities` entry, then the one with more criteria.",
            yaml: {
              type: POPUP,
              popup_id: "wled_lights",
              replace_more_info: true,
              match: { integration: "wled", domain: "light" },
              cards: [
                { type: "custom:more-info-wled-state-card", entity: "this" },
              ],
            },
          },
          {
            id: "trigger_template_covers",
            kind: "text",
            title: "Any domain or integration",
            text: "The same works for any integration or domain, for example every cover on the view. `entity_glob` narrows it down by entity ID (`light.living_room_*`).",
            yaml: {
              type: POPUP,
              popup_id: "covers",
              replace_more_info: true,
              match: { domain: "cover" },
              cards: [
                state("this"),
                tile("this", { features: [{ type: "cover-open-close" }] }),
              ],
            },
          },
          {
            id: "trigger_dom_event",
            kind: "text",
            title: "fire-dom-event",
            text: "`open`, `close` (optionally with an id) and `toggle`. `open` and `toggle` also take an `entity` for popups that use `entity: this`, and a `page`: the `id` of one of its [pages](#pages), `history` or `settings`. From a card of the same popup, `open` with a `page` changes the page without closing it.",
            yaml: {
              type: "button",
              name: "Toggle living room",
              tap_action: {
                action: "fire-dom-event",
                more_info_popup: { toggle: "living_room" },
              },
            },
          },
          {
            id: "trigger_link",
            kind: "text",
            title: "Links and bookmarks",
            text: "`/dashboard/view#living_room` opens the popup when the view loads. `#living_room/climate` opens it on the [page](#pages) with `id: climate`, and ← goes to the popup; `#living_room/history` and `#living_room/settings` open the native ones.",
          },
        ],
      },
      {
        title: "Opening and closing by itself",
        text: "With `open_when`, a popup opens by itself, for example when someone rings the doorbell. In the editor it is **Open and close automatically**.",
        examples: [
          {
            id: "auto_basics",
            kind: "text",
            title: "With conditions",
            text: [
              "`open_when` takes the same conditions as the `visibility` of a card: state, numeric state, template, user, screen, time… The popup opens when all of them are met, also if they already are when the page loads.",
              "",
              "- It opens **once each time**. If you close it, it does not come back until the conditions stop being met and are met again.",
              "- When they are no longer met, it closes. With `close_when_unmet: false` it stays. A popup that you opened yourself is never closed by them.",
              "- `on_close` performs an action when the popup closes: with the ✕, Esc, a click outside, a swipe, Back, `auto_close`, leaving the view, or another popup taking its place. It is not performed when the conditions are what closes it. It also works in a popup without `open_when`.",
              "- `on_close` should turn off what opens the popup, as here. It is what tells Home Assistant that someone has seen it.",
            ].join("\n"),
            yaml: {
              type: POPUP,
              popup_id: "doorbell",
              name: "Doorbell",
              open_when: [
                {
                  condition: "state",
                  entity: "input_boolean.popup_doorbell",
                  state: "on",
                },
              ],
              on_close: {
                action: "perform-action",
                perform_action: "input_boolean.turn_off",
                target: { entity_id: "input_boolean.popup_doorbell" },
              },
              cards: [],
            },
          },
          {
            id: "auto_script",
            kind: "text",
            title: "From a script or an automation",
            text: "Create a toggle helper (`input_boolean`) for the popup above. The script opens the popup by turning it on, waits until someone closes it, and goes on. To close the popup from the script, turn the helper off.\n\nThe last step is needed: if no screen had a dashboard open, nobody closed the popup and the helper is still on. Turning it on again would change nothing, and the popup would not open the next time.",
            yaml: {
              script: {
                show_doorbell: {
                  alias: "Show the doorbell",
                  mode: "restart",
                  sequence: [
                    {
                      action: "input_boolean.turn_on",
                      target: { entity_id: "input_boolean.popup_doorbell" },
                    },
                    {
                      wait_for_trigger: [
                        {
                          trigger: "state",
                          entity_id: "input_boolean.popup_doorbell",
                          to: "off",
                        },
                      ],
                      timeout: { minutes: 2 },
                    },
                    {
                      action: "input_boolean.turn_off",
                      target: { entity_id: "input_boolean.popup_doorbell" },
                    },
                  ],
                },
              },
            },
          },
          {
            id: "auto_short",
            kind: "text",
            title: "With a short signal",
            text: "Some sensors are only on for a moment. `close_when_unmet: false` keeps the popup open after it, and `auto_close` closes it when nobody touches it. There is nothing to turn off, so it needs no `on_close`.",
            yaml: {
              type: POPUP,
              popup_id: "entrance",
              name: "Someone is at the door",
              open_when: [
                {
                  condition: "state",
                  entity: "binary_sensor.entrance_motion",
                  state: "on",
                },
              ],
              close_when_unmet: false,
              auto_close: 30,
              cards: [],
            },
          },
          {
            id: "auto_event",
            kind: "text",
            title: "With a doorbell that is an event",
            text: "The state of an `event` entity is the date of the last event, so it is compared with a template. This one opens the popup when the doorbell rings, and closes it 30 seconds later. If it rings again in that time it stays open longer, but if you had closed it, it does not come back.",
            yaml: {
              type: POPUP,
              popup_id: "doorbell",
              name: "Doorbell",
              open_when: [
                {
                  condition: "template",
                  value_template:
                    "{{ has_value('event.doorbell') and now() - states('event.doorbell') | as_datetime < timedelta(seconds=30) }}",
                },
              ],
              cards: [],
            },
          },
          {
            id: "auto_screens",
            kind: "text",
            title: "On one screen only",
            text: [
              "The conditions are about the house, not about a browser: the popup opens **on every screen** that has it available. If `on_close` turns off what opens it, closing it on one screen closes it on all of them, also when it is the `auto_close` of a screen that nobody is looking at.",
              "",
              "To choose the screen, add a condition that only that one meets: a `user` for the tablet on the wall, or `screen` for its size. Two tablets with the same user and the same size can't be told apart.",
            ].join("\n"),
            yaml: {
              type: POPUP,
              popup_id: "doorbell",
              open_when: [
                {
                  condition: "state",
                  entity: "input_boolean.popup_doorbell",
                  state: "on",
                },
                { condition: "user", users: ["<user id of the tablet>"] },
              ],
              cards: [],
            },
          },
          {
            id: "auto_limits",
            kind: "text",
            title: "Where and when it opens",
            text: [
              "- It opens where the popup works: on its view, on its dashboard with `scope: dashboard`, or on every dashboard from the [library](scopes.md#4-every-dashboard). Not in Settings, History or other pages: there it waits until you go back to a dashboard.",
              "- A popup of a **view** is only watched while that view is on screen. If its conditions stop being met and are met again while you are on another view, it is taken as the same time, and it does not open again when you come back. With `scope: dashboard` it is watched from all the views.",
              "- If two popups are met, the last one is shown, and the other one opens when it closes if nobody had seen it yet. A popup that you had open is replaced, unless it has settings that are not saved.",
              "- Nothing opens while you edit the dashboard. It opens when you finish, if the conditions are still met.",
              "- An entity that is not available does not meet its conditions, and neither does a condition that is not complete.",
              "- **For at least** (`for`) needs `entity_id` instead of `entity`, as the editor writes it. With `entity` Home Assistant leaves it out, as in the visibility of a card.",
              "- `entity: this`, or **Current entity**, is the `entity` of the popup. With `match`, a popup is not opened for each of the entities.",
              "- **Test popup** does not perform `on_close`.",
            ].join("\n"),
          },
        ],
      },
      {
        title: "Behavior",
        examples: [
          {
            id: "behavior_options",
            kind: "text",
            title: "Closing and lifecycle",
            text: "`dismissable: false` ignores Esc, outside clicks and swipes (the ✕ still closes). `auto_close` closes after N seconds without interaction. `keep_alive` keeps the cards loaded while closed for a faster reopen.",
            yaml: {
              type: POPUP,
              popup_id: "doorbell",
              dismissable: false,
              auto_close: 30,
              keep_alive: true,
              cards: [],
            },
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    file: "state-card.md",
    title: "State card",
    intro:
      "`custom:more-info-state-card` renders the top of a native more-info: the state header (state and last changed) and the big native control. `control: auto` picks the same control as Home Assistant; any other value forces one.",
    sections: [
      {
        title: "Controls",
        text: "Lights get the whole native light control: the brightness slider, the button bar (power, brightness, color, color temperature, white) and the favorite colors; on/off lights get the lightbulb toggle. Entities whose more-info is a view of its own (camera, conversation, counter, date, datetime, group, image, input_datetime, person, remote, sun, time, timer, update, weather) and those whose more-info is only the state row (number, select, text, scene and the `input_*` helpers) use `control: more_info`: the native more-info content itself, under the native state row where more-info shows one. The state header is then hidden by default (`show_state: true` adds it back). On a full-height sheet, the control sits in the free height like in more-info. Scripts, buttons and automations, which more-info only gives plain buttons, get `control: trigger`: a momentary switch with the shape, size and colors of the toggle. Tapping it sends the handle up in the state color, confirms with a check (or an error) and drops it back; a running script keeps it up and breathing, with Cancel below (`show_cancel: false` hides it). Automations run their actions (conditions skipped, like more-info) and get an on/off button below; scripts with fields show the native fields form, and the switch waits for the required ones. The header says when it last ran or was pressed. `control: script` and `control: press` keep the plain native buttons. `control: state_row`, `history` and `logbook` are the three parts of the more-info of a sensor, a number or a select, each as a card of its own. `control: push` is the same action as one big stateless push button, lit only while the action happens (the press, a running script); `button_layout` shapes it: `vertical` (like the toggle, default), `horizontal`, `square` or `circle`. `icon` (and `icon_off` for the toggle) replace the entity icon of the toggle, trigger and push controls; `color` and `color_off` recolor the native control through the state color variables it reads, so they reach every control that uses the state color.",
        examples: [
          inPopup(
            "state_toggle",
            "toggle",
            "Switches, input booleans, sirens. Lights without brightness use the lightbulb icons; sirens get the volume icons and, when they have tones, volume or duration, the native More controls dialog.",
            "switch.decorative_lights",
            [state("switch.decorative_lights")],
          ),
          inPopup(
            "state_brightness",
            "brightness",
            "Lights with brightness, with the native button bar and favorite colors. The header shows the brightness like more-info.",
            "light.ceiling_lights",
            [state("light.ceiling_lights")],
          ),
          inPopup(
            "state_fan_speed",
            "fan_speed",
            "Fans with speeds (segments for few speeds, a slider otherwise).",
            "fan.living_room_fan",
            [state("fan.living_room_fan")],
          ),
          inPopup(
            "state_position",
            "position",
            "Covers, like more-info: the drawing of the cover that you drag, the switch between position and tilt when it has both, the open / stop / close buttons and the favorite positions. While it moves, the header says the position you asked for.",
            "cover.living_room_window",
            [state("cover.living_room_window")],
          ),
          inPopup(
            "state_tilt",
            "tilt",
            "Cover tilt alone: a forced control shows only that control, without the switch, the buttons or the favorites. `position` does the same with the position.",
            "cover.pergola_roof",
            [state("cover.pergola_roof", { control: "tilt" })],
          ),
          inPopup(
            "state_cover_buttons",
            "cover_buttons",
            "Only the open / stop / close buttons.",
            "cover.garage_door",
            [state("cover.garage_door", { control: "cover_buttons" })],
          ),
          inPopup(
            "state_valve_position",
            "valve_position",
            "Valves with position, with the switch to the buttons and the favorite positions like more-info.",
            "valve.back_garden",
            [state("valve.back_garden")],
          ),
          inPopup(
            "state_valve_toggle",
            "valve_toggle",
            "Open / close valves without position (with stop they get `valve_buttons`).",
            "valve.front_garden",
            [state("valve.front_garden")],
          ),
          inPopup(
            "state_lock",
            "lock",
            "Lock toggle. Locks that open get the Open button (tap twice to confirm); a jammed lock shows its pulsing icon with Unlock / Lock. Codes are asked with the native code dialog unless the entity has a default code.",
            "lock.front_door",
            [state("lock.front_door")],
          ),
          inPopup(
            "state_alarm",
            "alarm_modes",
            "Alarm panel modes. While arming, pending or triggered: the pulsing state icon and the Disarm button (native code dialog).",
            "alarm_control_panel.security",
            [state("alarm_control_panel.security")],
          ),
          inPopup(
            "state_temperature",
            "temperature",
            "Climate, like more-info: the current temperature and humidity above the dial, and the switch between temperature and humidity when it has both. It has no state header natively. The modes and presets are chips of the [controls card](controls-card.md#climate-modes). `control: temperature` is the dial alone, with the current temperature inside.",
            "climate.hvac",
            [state("climate.hvac")],
          ),
          inPopup(
            "state_climate_humidity",
            "climate_humidity",
            "Target humidity of a climate entity, alone.",
            "climate.hvac",
            [state("climate.hvac", { control: "climate_humidity" })],
          ),
          inPopup(
            "state_humidity",
            "humidity",
            "Humidifiers, with the current humidity above the dial when they measure it. `control: humidity` is the dial alone.",
            "humidifier.hygrostat",
            [state("humidifier.hygrostat")],
          ),
          inPopup(
            "state_water_heater",
            "water_heater",
            "Water heaters, with the current temperature above the dial when they measure it. `control: water_heater` is the dial alone.",
            "water_heater.demo_water_heater_celsius",
            [state("water_heater.demo_water_heater_celsius")],
          ),
          inPopup(
            "state_vacuum",
            "vacuum_status",
            "Vacuum illustration (animated while cleaning), the command buttons (start / pause, stop, return home, locate, clean spot) and Cleaning by area, which opens the native view inside the popup. The header shows the status and the device battery. The fan speed is left to the controls card, and Cleaning by area can be there too (`show_clean_areas: false` here and a `clean_area` chip there), like in more-info. Lawn mowers get start / pause, stop and dock.",
            vacuum,
            [state(vacuum)],
          ),
          inPopup(
            "state_appliance",
            "appliance",
            [
              "A washing machine, a dryer or a dishwasher, drawn like the vacuum, for the sensor with its state: Home Assistant has no entity for them. It is never automatic: choose it in **Main control → Appliance**, or add it from **Add card → By entity**, which suggests it for the sensors it knows. It is animated, white and grey like a vacuum in its dock, with the color of what the machine is doing. In an error the circle behind is red too.",
              [
                "| Option | What it does |",
                "| --- | --- |",
                "| `appliance` | `washer`, `dryer` or `dishwasher`. Without it, or with `auto`, the card finds it out [when it can](#which-appliance-it-is) |",
                "| `time_entity` | Sensor with the time at which the cycle ends, or with how long is left |",
                "| `appliance_states` | What the states of [other machines](#appliances-with-other-states) mean |",
                "| `color` | One color for everything but an error |",
                "| `color_off` | The grey of the machine |",
              ].join("\n"),
              "With `time_entity`, the time left goes under the state during a cycle, in the place of the last change. Tap it to see how long the cycle has been running, and again to go back. That time comes from the history of the sensor in Home Assistant: if the recorder leaves the sensor out, or the cycle started more than a day ago, a tap does nothing.",
              "The colors, the animations and the drawing itself can be changed, also for images of your own: see [Appliances](uix.md#appliances) in the UIX page.",
              "The buttons and settings of the machine, which each brand has its own, go under it in a [controls card](controls-card.md). `control: washer` and `washer_states`, from older versions, still work.",
            ].join("\n\n"),
            "sensor.washer",
            [
              state("sensor.washer", {
                control: "appliance",
                appliance: "washer",
                time_entity: "sensor.washer_end",
              }),
            ],
          ),
          inPopup(
            "state_appliance_dryer",
            "A dryer",
            "It has a drawing of its own for the time after the cycle in which it keeps the clothes moving so they don't crease.",
            "sensor.dryer",
            [
              state("sensor.dryer", {
                control: "appliance",
                appliance: "dryer",
              }),
            ],
          ),
          inPopup(
            "state_appliance_dishwasher",
            "A dishwasher",
            "",
            "sensor.dishwasher",
            [
              state("sensor.dishwasher", {
                control: "appliance",
                appliance: "dishwasher",
              }),
            ],
          ),
          inPopup(
            "state_appliance_type",
            "Which appliance it is",
            [
              "To Home Assistant these sensors are all alike, so it depends on the integration. What you choose always wins.",
              [
                "| Integration | `appliance` |",
                "| --- | --- |",
                "| LG ThinQ, Miele, SmartThings, Whirlpool | Automatic: the integration says what the machine is |",
                "| Home Connect | The card works it out from the programs and the other entities of the machine. The editor shows what it found and saves it, so you can correct it |",
                "| MQTT, templates, smart plugs and any other | Choose it |",
              ].join("\n"),
              "A washer-dryer is a `washer`: it has the drawings of both. An LG WashTower that is only one device has to be chosen too.",
              "Without an appliance, the card draws a machine that could be any of them, like this one. It shows that it is working, paused or finished, without a drum or plates.",
            ].join("\n\n"),
            "sensor.washer",
            [state("sensor.washer", { control: "appliance" })],
          ),
          inPopup(
            "state_appliance_states",
            "Appliances with other states",
            [
              "The card knows the states of LG ThinQ, SmartThings, Home Connect, Miele and Whirlpool. A binary sensor or a switch that is on is a machine that works.",
              'Any other machine works too, whatever its sensor says. `appliance_states` tells the card what each value means. On the left goes the value of the sensor, as it is in **Developer tools → States** (capital letters, spaces and hyphens make no difference), and on the right one of these drawings. Write `"off"` and `"on"` with quotes: without them, YAML can read them as false and true.',
              [
                "| Drawing | The machine is | Washer | Dryer | Dishwasher |",
                "| --- | --- | :-: | :-: | :-: |",
                "| `off` | Off | ✓ | ✓ | ✓ |",
                "| `ready` | On, without a cycle | ✓ | ✓ | ✓ |",
                "| `delayed` | Waiting for a delayed start | ✓ | ✓ | ✓ |",
                "| `detecting` | Weighing the load | ✓ | ✓ | `washing` |",
                "| `washing` | Washing | ✓ | `drying` | ✓ |",
                "| `rinsing` | Rinsing | ✓ | `drying` | ✓ |",
                "| `spinning` | Spinning | ✓ | `drying` | `washing` |",
                "| `drying` | Drying | ✓ | ✓ | ✓ |",
                "| `steaming` | Using steam | ✓ | ✓ | `washing` |",
                "| `cooling` | Cooling down | ✓ | ✓ | ✓ |",
                "| `wrinkle` | Moving the clothes so they don't crease | `done` | ✓ | `done` |",
                "| `paused` | Paused | ✓ | ✓ | ✓ |",
                "| `done` | Finished | ✓ | ✓ | ✓ |",
                "| `error` | Stopped by a problem | ✓ | ✓ | ✓ |",
              ].join("\n"),
              "Where a machine does not have a drawing, the table says the one it has instead.",
              "The text is the name of the drawing, in your language, unless Home Assistant already has a text for the state. To write your own, use `phase` and `name` (the names are only in YAML). In this example the sensor says `W3`, and the card shows **Second rinse** with the drawing of `rinsing`.",
              "With only `name`, a state that the card knows keeps its drawing and changes its text: `running: { name: Washing clothes }`. A state that is neither known nor in the list is drawn as a machine at rest, with the text of Home Assistant.",
            ].join("\n\n"),
            "sensor.old_washer",
            [
              state("sensor.old_washer", {
                control: "appliance",
                appliance: "washer",
                appliance_states: {
                  W0: "off",
                  W1: "washing",
                  W2: "rinsing",
                  W3: { phase: "rinsing", name: "Second rinse" },
                  W4: "spinning",
                  W5: { phase: "done", name: "Ready to hang out" },
                  E1: { phase: "error", name: "No water" },
                },
              }),
            ],
          ),
          inPopup(
            "state_history",
            "state_row, history, logbook",
            "What the more-info of a sensor is made of, in parts you can move or remove. Sensors with a number have no activity in Home Assistant.",
            "binary_sensor.movement_backyard",
            [
              state("binary_sensor.movement_backyard", {
                control: "state_row",
              }),
              state("binary_sensor.movement_backyard", { control: "history" }),
              state("binary_sensor.movement_backyard", { control: "logbook" }),
            ],
          ),
        ],
      },
      {
        title: "Remote",
        text: [
          "Media players get the remote of their device: a **Now playing / Remote** switch above the native media player control. Nothing to configure (`remote: auto`) for the integrations with a key preset: Apple TV, Samsung Smart TV, Android TV Remote (NVIDIA Shield, Google TV Streamer, Chromecast with Google TV), Android Debug Bridge (Fire TV, Android TV), Roku and LG webOS TV. Other media players are unchanged unless you set their keys. The Remote view draws the Siri Remote with the shapes and colors of the native controls.",
          "",
          "- **Clickpad.** The ring clicks the arrows (held, they repeat). The center works like the touch surface as far as the integration allows: it only takes key presses, so a drag sends one arrow every few millimeters, a fast flick adds a few more, and a finger that stays still after a drag keeps scrolling that way. A tap is select; a long press holds select where the integration can hold a key (Apple TV: context menu). Arrow keys and Enter drive the focused clickpad.",
          "- **Buttons.** Back, home (the TV key on Apple TV; held: Control Center), play / pause, mute and the volume pill. The pill steps with a tap on + or −, repeats while held, and also takes a swipe up or down anywhere on it: a step every few millimeters, then on while the finger stays still, with the pill stretching toward where the volume goes. A key with nothing to send is left out, and the others keep their place.",
          "- **Media player first.** Play / pause, volume, mute and power use the media player of the device where it supports them and the preset has no key of its own: power always goes through `media_player.turn_on` / `turn_off` (the turn on trigger and Wake-on-LAN of Samsung and LG, the Frame TV power off, the on / off commands of ADB), play / pause through `media_player.media_play_pause` when the preset has no toggle (Samsung, LG), and mute through `media_player.volume_mute`, which also shows when it is muted.",
          "- **Now playing strip.** Cover, title, power and, for media players that can seek, a seek slider: it follows the playback, shows the target time while dragged and seeks on release (arrow keys jump 10 s). `seek_color` colors it: `theme` (default), `art` (the dominant color of the cover, kept readable on light and dark themes) or any theme or CSS color. The power button is filled with `power_color` while the device is on, with a black or white icon, whichever reads on that color; off, on standby or unavailable it stays grey.",
          "- **Commands.** They go one call at a time; `remote.send_command` merges presses into `num_repeats` when they come faster than the device answers, and repeats still waiting are dropped when the finger leaves, so the focus stops with it. A command the device refuses shows Home Assistant's error toast.",
          "- **Haptics.** Keys and gestures give haptic feedback in the companion apps (and vibrate in Android browsers); `haptics: false` turns it off.",
          "",
          "| Option | Default | |",
          "| --- | --- | --- |",
          "| `remote` | `auto` | `auto` finds the remote of the device, `none` hides it, a `remote.*` entity uses that remote, and another media player uses the remote of its device (for `universal`, group or template media players) |",
          "| `remote_profile` | `auto` | Key preset: `auto` (the preset of the remote's integration), `apple_tv`, `samsungtv`, `androidtv_remote`, `androidtv`, `roku`, `webostv`, or `none` (only `remote_keys`) |",
          "| `remote_keys` | | Keys of your own, over the preset's (YAML only, see [Key presets and your own keys](#key-presets-and-your-own-keys)) |",
          "| `remote_device` | | `device` of every command: a Harmony hub device, or the device of Broadlink learned commands |",
          "| `remote_view` | `now_playing` | View the media player opens on: `now_playing` or `remote` |",
          "| `audio_entity` | | Media player that takes the volume and mute instead of the remote (an AVR or sound system) |",
          "| `power_color` | `primary` | Color of the power button while the device is on: a theme color name or any CSS color |",
          "| `seek_color` | `theme` | `theme`, `art` or a color |",
          "| `haptics` | `true` | Haptic feedback of keys and gestures |",
          "",
          "`control: remote` shows the remote alone. The visual editor lists the remotes and the media players of supported integrations for `remote`, and names the preset it found under Key preset. The screenshots use the stand-in Apple TV of the dev instance (`dev/config/custom_components/apple_tv`).",
        ].join("\n"),
        examples: [
          inPopup(
            "state_remote",
            "Remote view",
            "The Remote view of an Apple TV media player, with the seek slider in the color of the cover.",
            "media_player.living_room_apple_tv",
            [
              state("media_player.living_room_apple_tv", {
                remote_view: "remote",
                seek_color: "art",
              }),
            ],
          ),
          inPopup(
            "state_remote_now_playing",
            "Now playing view",
            "Opened on the native media player (the default), with the switch to the remote above it.",
            "media_player.living_room_apple_tv",
            [state("media_player.living_room_apple_tv")],
          ),
          inPopup(
            "state_remote_phone",
            "On a phone",
            "The same remote in the bottom sheet of a phone.",
            "media_player.living_room_apple_tv",
            [
              state("media_player.living_room_apple_tv", {
                remote_view: "remote",
                seek_color: "art",
              }),
            ],
            { viewport: "mobile" },
          ),
          inPopup(
            "state_remote_control",
            "Remote alone",
            "`control: remote` on the `remote.*` entity (or on a media player with one): only the remote, with the Now playing strip of the media player of the same device.",
            "remote.living_room_apple_tv",
            [state("remote.living_room_apple_tv", { control: "remote" })],
          ),
          snippet(
            "state_remote_universal",
            "Universal media player with an AVR",
            "A shared setup: a `universal` media player in front of the Apple TV, and an AVR that handles the volume. `remote` points at the Apple TV media player (its device has the remote), and `audio_entity` sends the volume pill and mute to the AVR. The native Now playing view still controls the volume of the card's entity: route it to the AVR in the `universal` config (`commands` and `attributes`).",
            state("media_player.living_room_tv", {
              remote: "media_player.living_room_apple_tv",
              audio_entity: "media_player.living_room_receiver",
              remote_view: "remote",
            }),
          ),
        ],
      },
      {
        title: "Key presets and your own keys",
        text: [
          "`remote_keys` sets keys of your own over the preset: one line per key you change. Keys: `up`, `down`, `left`, `right`, `select`, `back`, `home`, `play_pause`, `volume_up`, `volume_down`, `mute`, `power` (a toggle, for IR remotes), `power_on`, `power_off`. A key takes:",
          "",
          "- a command of `remote.send_command` (`KEY_ENTER`), or a list of them sent in one call;",
          "- `false`, which leaves the key out;",
          "- `command` with an optional `device` (Harmony, Broadlink) and `hold`;",
          "- any action: `perform_action` with `data` and `target`, the same shape as a card's tap action (`action: perform-action` is accepted). Without a `target`, `remote.*` actions go to the remote, and `media_player.*` and the actions of the device's own integration (`webostv.button`, `androidtv.adb_command`…) to its media player. Other actions (scripts, buttons) set their own.",
          "",
          "`hold` is what a long press sends: `true` holds the same command (`hold_secs`; only Apple TV, Android TV Remote and Harmony can hold a key), `false` makes it a normal press, and a command or an action sends that instead. Keys of integrations without a preset come only from `remote_keys`: the remote says so while the clickpad has none.",
          "",
          "To use the same keys for every TV of one integration, set them once in a popup that matches them all (`match` with `integration`, and `entity: this`): see the last example.",
        ].join("\n"),
        examples: [
          snippet(
            "state_remote_samsung",
            "Samsung TV",
            "Nothing to set: `remote: auto` finds the remote of the Samsung Smart TV integration. To turn the TV on, add an automation on the device's *Device is requested to turn on* trigger that sends Wake-on-LAN: the power button then uses `media_player.turn_on`. Here the home key opens the source list when held, and play / pause is left out.",
            state("media_player.samsung_tv", {
              remote_view: "remote",
              remote_keys: {
                home: { command: "KEY_HOME", hold: "KEY_SOURCE" },
                play_pause: false,
              },
            }),
          ),
          snippet(
            "state_remote_apple_tv",
            "Apple TV",
            "Nothing to set. Holding the TV key opens Control Center and holding select the context menu.",
            state("media_player.living_room_apple_tv"),
          ),
          snippet(
            "state_remote_shield",
            "NVIDIA Shield (Android TV Remote)",
            "Nothing to set with the Android TV Remote integration. Its keys can be held: here home opens the settings when held, and back holds.",
            state("media_player.shield", {
              remote_keys: {
                home: { command: "HOME", hold: "SETTINGS" },
                back: { command: "BACK", hold: true },
              },
            }),
          ),
          snippet(
            "state_remote_shield_adb",
            "NVIDIA Shield or Android TV over ADB",
            "Nothing to set with the Android Debug Bridge integration: its remote takes the key names of `androidtv` and shell commands.",
            state("media_player.shield_adb"),
          ),
          snippet(
            "state_remote_fire_tv",
            "Fire TV",
            "Fire TV works with the Android Debug Bridge integration (it has no Android TV Remote service): nothing to set. ADB can't hold a key; a long press can send a shell command instead.",
            state("media_player.fire_tv", {
              remote_keys: {
                select: {
                  command: "CENTER",
                  hold: "input keyevent --longpress 23",
                },
              },
            }),
          ),
          snippet(
            "state_remote_google_tv",
            "Google TV Streamer or Chromecast with Google TV",
            "Nothing to set on the media player of the Android TV Remote integration. On the Google Cast media player (another integration and device), point `remote` at the remote.",
            state("media_player.living_room_chromecast", {
              remote: "remote.living_room_chromecast",
            }),
          ),
          snippet(
            "state_remote_roku",
            "Roku",
            "Nothing to set. With an AVR for the volume:",
            state("media_player.roku_ultra", {
              audio_entity: "media_player.receiver",
            }),
          ),
          snippet(
            "state_remote_lg",
            "LG webOS TV",
            "LG TVs have no remote entity: the keys are `webostv.button` actions on the media player, and volume, mute, play / pause and power come from it. Nothing to set; here home opens the quick settings when held and back is Exit.",
            state("media_player.lg_c3", {
              remote_keys: {
                home: {
                  perform_action: "webostv.button",
                  data: { button: "HOME" },
                  hold: {
                    perform_action: "webostv.button",
                    data: { button: "MENU" },
                  },
                },
                back: {
                  perform_action: "webostv.button",
                  data: { button: "EXIT" },
                },
              },
            }),
          ),
          snippet(
            "state_remote_bravia",
            "Sony Bravia",
            "No preset yet (its key names wait for a test on a TV): the IRCC names of `braviatv`. Volume, mute, play / pause and power come from the media player.",
            state("media_player.bravia", {
              remote_keys: {
                up: "Up",
                down: "Down",
                left: "Left",
                right: "Right",
                select: "Confirm",
                back: "Return",
                home: "Home",
              },
            }),
          ),
          snippet(
            "state_remote_broadlink",
            "Broadlink IR (a TV with no media player)",
            "The names learned with `remote.learn_command`, for the device in `remote_device`. `power` is a toggle: it shows as a key of its own when there is no media player.",
            state("remote.broadlink_living_room", {
              control: "remote",
              remote_device: "tv",
              remote_keys: {
                up: "up",
                down: "down",
                left: "left",
                right: "right",
                select: "ok",
                back: "back",
                home: "home",
                volume_up: "vol_up",
                volume_down: "vol_down",
                mute: "mute",
                power: "power",
              },
            }),
          ),
          snippet(
            "state_remote_harmony",
            "Harmony hub",
            "The command names of the hub's devices (`harmony_<id>.conf`); a key's own `device` sends the volume to the AVR. Power starts and stops an activity.",
            state("media_player.living_room", {
              remote: "remote.harmony_hub",
              remote_device: "Apple TV",
              remote_keys: {
                up: "DirectionUp",
                down: "DirectionDown",
                left: "DirectionLeft",
                right: "DirectionRight",
                select: "Select",
                back: "Menu",
                home: "Home",
                play_pause: "Play",
                volume_up: { command: "VolumeUp", device: "Denon AV Receiver" },
                volume_down: {
                  command: "VolumeDown",
                  device: "Denon AV Receiver",
                },
                mute: { command: "Mute", device: "Denon AV Receiver" },
                power_on: {
                  perform_action: "remote.turn_on",
                  data: { activity: "Watch Apple TV" },
                },
                power_off: { perform_action: "remote.turn_off" },
              },
            }),
          ),
          snippet(
            "state_remote_scripts",
            "Anything Home Assistant can drive",
            "Scripts, buttons or any action as keys, for a device with no remote entity.",
            state("media_player.projector", {
              remote_keys: {
                up: { perform_action: "script.projector_up" },
                down: { perform_action: "script.projector_down" },
                select: {
                  perform_action: "button.press",
                  target: { entity_id: "button.projector_enter" },
                },
              },
            }),
          ),
          snippet(
            "state_remote_match",
            "The same keys for every TV of an integration",
            "One popup for all the Samsung TVs, opened in place of their more-info.",
            {
              type: POPUP,
              popup_id: "samsung_tvs",
              replace_more_info: true,
              match: { integration: "samsungtv", domain: "media_player" },
              cards: [
                state("this", {
                  remote_view: "remote",
                  remote_keys: {
                    home: { command: "KEY_HOME", hold: "KEY_SOURCE" },
                  },
                }),
              ],
            },
          ),
        ],
      },
      {
        title: "Options",
        examples: [
          inPopup(
            "state_override",
            "Custom state text",
            "`state_override` replaces the state text, and the button text of the trigger, push, press and script controls.",
            "light.kitchen_lights",
            [
              state("light.kitchen_lights", {
                state_override: "Cooking light",
              }),
            ],
          ),
          inPopup(
            "state_no_time",
            "Without last changed",
            "`show_last_changed: false` keeps only the state.",
            "switch.ac",
            [state("switch.ac", { show_last_changed: false })],
          ),
          inPopup(
            "state_header_only",
            "Header only",
            "`control: none`.",
            "sensor.outside_temperature",
            [state("sensor.outside_temperature", { control: "none" })],
          ),
          inPopup(
            "state_force_toggle",
            "A different control",
            "Force `toggle` on a dimmable light.",
            "light.office_rgbw_lights",
            [state("light.office_rgbw_lights", { control: "toggle" })],
          ),
          inPopup(
            "state_no_header",
            "Control only",
            "`show_state: false`.",
            "light.bed_light",
            [state("light.bed_light", { show_state: false })],
          ),
          inPopup(
            "state_card",
            "Card appearance",
            "`appearance: card` draws a regular card (default `plain` has no frame, like more-info).",
            "fan.ceiling_fan",
            [state("fan.ceiling_fan", { appearance: "card" })],
          ),
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    file: "controls-card.md",
    title: "Controls card",
    intro:
      "`custom:more-info-controls-card` renders the row of chips at the bottom of a native more-info, and the command buttons above it. Item `type` is inferred when omitted: `select` for select entities and attributes, `number` for number entities, `toggle` for toggleable entities, `action` otherwise. A chip of an attribute that the entity doesn't have is not drawn, so a popup for many entities (`entity: this`) can have the chips of all of them.\n\nIn a popup, right after a [state card](state-card.md), the buttons go under its control and the chips at the bottom of a full-height sheet, like in the more-info of a vacuum. There is nothing to set. Cards with `appearance: card` keep their own place.",
    sections: [
      {
        title: "Select chips",
        text: "Native `ha-control-select-menu` chips calling the same service as the native control.",
        examples: [
          inPopup(
            "select_entity",
            "select / input_select entity",
            "The state is the selected option.",
            "select.speed",
            [controls([{ entity: "select.speed" }])],
          ),
          inPopup(
            "select_open",
            "The dropdown",
            "Options with their icons, current one highlighted.",
            "climate.ecobee",
            [
              controls([
                { entity: "climate.ecobee", attribute: "preset_mode" },
              ]),
            ],
            { setup: "select" },
          ),
          inPopup(
            "select_light",
            "Light effect",
            "`attribute: effect` → `light.turn_on`.",
            "light.bed_light",
            [controls([{ entity: "light.bed_light", attribute: "effect" }])],
          ),
          inPopup(
            "select_fan",
            "Fan: preset, direction, oscillation",
            "`preset_mode`, `direction` and `oscillating` (on / off as a select, like more-info).",
            "fan.living_room_fan",
            [
              controls([
                { entity: "fan.living_room_fan", attribute: "preset_mode" },
                { entity: "fan.living_room_fan", attribute: "direction" },
                { entity: "fan.living_room_fan", attribute: "oscillating" },
              ]),
            ],
          ),
          inPopup(
            "select_climate",
            "Climate modes",
            "`hvac_mode`, `preset_mode`, `fan_mode`, `swing_mode` (and `swing_horizontal_mode`).",
            "climate.ecobee",
            [
              controls([
                { entity: "climate.ecobee", attribute: "hvac_mode" },
                { entity: "climate.ecobee", attribute: "preset_mode" },
                { entity: "climate.ecobee", attribute: "fan_mode" },
                { entity: "climate.ecobee", attribute: "swing_mode" },
              ]),
            ],
          ),
          inPopup(
            "select_vacuum",
            "Vacuum fan speed and cleaning by area",
            "`fan_speed` is a select. `clean_area` opens the native view to choose the areas, for vacuums that clean by area.",
            vacuum,
            [
              controls([
                { entity: vacuum, attribute: "fan_speed" },
                { entity: vacuum, attribute: "clean_area" },
              ]),
            ],
          ),
          inPopup(
            "select_humidifier",
            "Humidifier state and mode",
            "`attribute: state` (on / off) and `mode`.",
            "humidifier.hygrostat",
            [
              controls([
                { entity: "humidifier.hygrostat", attribute: "state" },
                { entity: "humidifier.hygrostat", attribute: "mode" },
              ]),
            ],
          ),
          inPopup(
            "select_water_heater",
            "Water heater",
            "`operation_mode` and `away_mode`.",
            "water_heater.demo_water_heater",
            [
              controls([
                {
                  entity: "water_heater.demo_water_heater",
                  attribute: "operation_mode",
                },
                {
                  entity: "water_heater.demo_water_heater",
                  attribute: "away_mode",
                },
              ]),
            ],
          ),
          inPopup(
            "select_media",
            "Media player",
            "`source` and `sound_mode`.",
            "media_player.lounge_room",
            [
              controls([
                { entity: "media_player.lounge_room", attribute: "source" },
                { entity: "media_player.lounge_room", attribute: "sound_mode" },
              ]),
            ],
          ),
        ],
      },
      {
        title: "Customizing selects",
        examples: [
          inPopup(
            "select_options",
            "Filter, order, rename and re-icon",
            "`options` keeps only the listed values in that order; objects rename them and change their icons. `name` and `icon` change the chip.",
            vacuum,
            [
              controls([
                {
                  entity: vacuum,
                  attribute: "fan_speed",
                  name: "Suction",
                  icon: "mdi:weather-windy",
                  options: [
                    { value: "min", name: "Quiet", icon: "mdi:fan-speed-1" },
                    {
                      value: "medium",
                      name: "Normal",
                      icon: "mdi:fan-speed-2",
                    },
                    { value: "max", name: "Turbo", icon: "mdi:fan-speed-3" },
                  ],
                },
                {
                  entity: "climate.ecobee",
                  attribute: "hvac_mode",
                  name: "Mode",
                  options: ["off", "heat_cool", "cool"],
                },
              ]),
            ],
            { setup: "select" },
          ),
          inPopup(
            "select_custom_action",
            "Your own options and action",
            "Any list of options sent to any action: `perform_action` + `data_key` (+ `data`).",
            "light.bed_light",
            [
              controls([
                {
                  type: "select",
                  entity: "light.bed_light",
                  name: "Scene",
                  icon: "mdi:palette",
                  options: [
                    {
                      value: "orange",
                      name: "Warm",
                      icon: "mdi:white-balance-sunny",
                    },
                    { value: "white", name: "White", icon: "mdi:lightbulb" },
                    { value: "blue", name: "Blue", icon: "mdi:weather-night" },
                  ],
                  perform_action: "light.turn_on",
                  data_key: "color_name",
                },
              ]),
            ],
          ),
        ],
      },
      {
        title: "Visibility",
        text: "Each item takes `visibility`: the same conditions as a card's Visibility tab (entity state and numeric state, screen, user, time, location, and / or / not, and the other types of your Home Assistant version), edited with the same native editor below each item's form. Home Assistant evaluates them as it does for a card, so they mean the same and update the same way (an entity changes, the screen is resized, the time passes). A condition without `entity` is about the entity of the item. While the dashboard is edited every item shows, like hidden cards do. A row or the button group left without items is not drawn, nor the card when every item is hidden.",
        examples: [
          snippet(
            "controls_visibility",
            "Items with conditions",
            "The child lock only while the vacuum is docked, and Turbo only on large screens.",
            controls([
              {
                entity: "switch.child_lock",
                visibility: [
                  {
                    condition: "state",
                    entity: "vacuum.robot",
                    state: "docked",
                  },
                ],
              },
              {
                type: "button",
                entity: "vacuum.robot",
                name: "Turbo",
                icon: "mdi:fan-speed-3",
                perform_action: "vacuum.set_fan_speed",
                visibility: [
                  { condition: "screen", media_query: "(min-width: 768px)" },
                ],
              },
            ]),
          ),
        ],
      },
      {
        title: "Toggle, number, action and button",
        examples: [
          inPopup(
            "toggle_chips",
            "Toggle chips",
            "Name, state and an icon colored when active. Locks lock / unlock, covers and valves toggle. Any item takes `color` (a theme color name or any CSS color) for its icon; on a toggle it is the color while on.",
            "switch.ac",
            [
              controls([
                { entity: "switch.ac" },
                { entity: "switch.decorative_lights", name: "Decoration" },
                { entity: "lock.kitchen_door" },
                { entity: "light.kitchen_lights", icon: "mdi:ceiling-light" },
              ]),
            ],
          ),
          inPopup(
            "number_chips",
            "Number steppers",
            "`number` / `input_number` entities with their own min, max, step and unit; override them with `min`, `max`, `step`. Changes are debounced.",
            "number.volume",
            [
              controls([
                { entity: "number.volume", name: "Volume" },
                { entity: "number.temperature_setting", name: "Setpoint" },
                { entity: "number.pwm_1", name: "PWM" },
                { entity: "number.large_range", name: "Big steps", step: 50 },
              ]),
            ],
          ),
          inPopup(
            "action_chips",
            "Action chips",
            "Any `tap_action`. The chevron shows for `navigate` and `more-info` (override with `show_arrow`). Navigate to `#other_popup` to chain popups.",
            vacuum,
            [
              controls([
                {
                  type: "action",
                  name: "Cleaning",
                  value: "By room",
                  icon: "mdi:texture-box",
                  tap_action: {
                    action: "navigate",
                    navigation_path: "#select_entity",
                  },
                },
                {
                  type: "action",
                  entity: "sensor.outside_temperature",
                  name: "Outside",
                },
                {
                  type: "action",
                  name: "Locate",
                  icon: "mdi:map-marker",
                  tap_action: {
                    action: "perform-action",
                    perform_action: "vacuum.locate",
                    target: { entity_id: vacuum },
                  },
                },
              ]),
            ],
          ),
          inPopup(
            "button_row",
            "Command buttons",
            "`type: button` renders the native square buttons above the chips (like the vacuum more-info). `button`, `scene` and `script` entities work without `perform_action`.",
            vacuum,
            [
              controls([
                {
                  type: "button",
                  entity: vacuum,
                  name: "Start",
                  icon: "mdi:play",
                  perform_action: "vacuum.start",
                },
                {
                  type: "button",
                  entity: vacuum,
                  name: "Stop",
                  icon: "mdi:stop",
                  perform_action: "vacuum.stop",
                },
                {
                  type: "button",
                  entity: vacuum,
                  name: "Dock",
                  icon: "mdi:home-import-outline",
                  perform_action: "vacuum.return_to_base",
                },
                {
                  type: "button",
                  entity: "button.push",
                  name: "Push",
                  icon: "mdi:gesture-tap-button",
                },
                { entity: vacuum, attribute: "fan_speed" },
              ]),
            ],
          ),
          inPopup(
            "unavailable",
            "Missing or unavailable entities",
            "Chips of missing or unavailable entities are disabled instead of breaking the card.",
            "select.speed",
            [
              controls([
                { entity: "select.speed" },
                { entity: "input_boolean.does_not_exist", name: "Missing" },
              ]),
            ],
          ),
          inPopup(
            "many_chips",
            "Many chips",
            "The native container lays out four chips as a 2 × 2 grid and more chips in rows of three; on phones the row scrolls horizontally.",
            "climate.ecobee",
            [
              controls([
                { entity: "climate.ecobee", attribute: "hvac_mode" },
                { entity: "climate.ecobee", attribute: "preset_mode" },
                { entity: "climate.ecobee", attribute: "fan_mode" },
                { entity: "climate.ecobee", attribute: "swing_mode" },
                { entity: "switch.ac" },
                { entity: "number.temperature_setting", name: "Setpoint" },
              ]),
            ],
          ),
          inPopup(
            "wrap_mobile",
            "Wrap on phones",
            "By default the chips row scrolls sideways on phones, like Home Assistant (the last chip is cut to hint that it scrolls). `wrap: true` puts the chips in rows instead.",
            "climate.ecobee",
            [
              controls(
                [
                  { entity: "climate.ecobee", attribute: "hvac_mode" },
                  { entity: "climate.ecobee", attribute: "preset_mode" },
                  { entity: "climate.ecobee", attribute: "fan_mode" },
                  { entity: "climate.ecobee", attribute: "swing_mode" },
                  { entity: "switch.ac" },
                ],
                { wrap: true },
              ),
            ],
            { viewport: "mobile" },
          ),
          inPopup(
            "controls_card",
            "Card appearance",
            "`appearance: card` draws a regular card.",
            "fan.living_room_fan",
            [
              controls(
                [
                  { entity: "fan.living_room_fan", attribute: "preset_mode" },
                  { entity: "fan.living_room_fan", attribute: "direction" },
                ],
                { appearance: "card" },
              ),
            ],
          ),
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    file: "recipes.md",
    title: "Recipes: custom more-info popups",
    intro:
      "Complete popups that replace the native more-info of an entity (`replace_more_info: true`) with a customized one built from the state and controls cards plus any other card.",
    sections: [
      {
        title: "Recipes",
        examples: [
          popup(
            "recipe_vacuum",
            "Vacuum",
            "The native status and buttons, renamed suction levels, and a chip that opens a rooms popup in place of Cleaning by area.",
            {
              entity: vacuum,
              replace_more_info: true,
              cards: [
                state(vacuum, { show_clean_areas: false }),
                controls([
                  {
                    entity: vacuum,
                    attribute: "fan_speed",
                    name: "Suction",
                    options: [
                      { value: "min", name: "Quiet", icon: "mdi:fan-speed-1" },
                      {
                        value: "medium",
                        name: "Normal",
                        icon: "mdi:fan-speed-2",
                      },
                      { value: "max", name: "Turbo", icon: "mdi:fan-speed-3" },
                    ],
                  },
                  {
                    type: "action",
                    name: "Cleaning",
                    value: "By room",
                    icon: "mdi:texture-box",
                    tap_action: {
                      action: "navigate",
                      navigation_path: "#recipe_room",
                    },
                  },
                ]),
              ],
            },
          ),
          popup(
            "recipe_fan",
            "Fan",
            "Speed control, fan options and a related switch.",
            {
              entity: "fan.living_room_fan",
              replace_more_info: true,
              cards: [
                state("fan.living_room_fan"),
                controls([
                  { entity: "fan.living_room_fan", attribute: "preset_mode" },
                  { entity: "fan.living_room_fan", attribute: "direction" },
                  { entity: "fan.living_room_fan", attribute: "oscillating" },
                  { entity: "switch.ac", name: "Air conditioning" },
                ]),
              ],
            },
          ),
          popup(
            "recipe_thermostat",
            "Thermostat",
            "Dial, a reduced set of HVAC modes and the room sensors.",
            {
              entity: "climate.ecobee",
              replace_more_info: true,
              cards: [
                state("climate.ecobee"),
                controls([
                  {
                    entity: "climate.ecobee",
                    attribute: "hvac_mode",
                    options: ["off", "heat_cool", "cool", "auto"],
                  },
                  { entity: "climate.ecobee", attribute: "preset_mode" },
                  { entity: "climate.ecobee", attribute: "fan_mode" },
                  { entity: "climate.ecobee", attribute: "swing_mode" },
                ]),
                heading("Sensors", { heading_style: "subtitle" }),
                tile("sensor.outside_temperature"),
                tile("sensor.outside_humidity"),
              ],
            },
          ),
          popup(
            "recipe_light",
            "Light",
            "Brightness, effect, and the other lights of the room.",
            {
              entity: "light.living_room_rgbww_lights",
              replace_more_info: true,
              cards: [
                state("light.living_room_rgbww_lights"),
                controls([
                  {
                    entity: "light.bed_light",
                    attribute: "effect",
                    name: "Bed light effect",
                  },
                  { entity: "switch.decorative_lights", name: "Decoration" },
                ]),
                heading("Room", { heading_style: "subtitle" }),
                tile("light.ceiling_lights"),
                tile("light.bed_light"),
              ],
            },
          ),
          popup(
            "recipe_cover",
            "Cover",
            "The native control with two chips of its own: a position and the light of the room.",
            {
              entity: "cover.living_room_window",
              replace_more_info: true,
              cards: [
                state("cover.living_room_window"),
                controls([
                  {
                    type: "action",
                    name: "Half open",
                    icon: "mdi:window-shutter-open",
                    tap_action: {
                      action: "perform-action",
                      perform_action: "cover.set_cover_position",
                      target: { entity_id: "cover.living_room_window" },
                      data: { position: 50 },
                    },
                  },
                  { entity: "light.living_room_rgbww_lights" },
                ]),
              ],
            },
          ),
          popup(
            "recipe_water_heater",
            "Water heater",
            "Temperature, operation mode and away mode.",
            {
              entity: "water_heater.demo_water_heater",
              replace_more_info: true,
              cards: [
                state("water_heater.demo_water_heater"),
                controls([
                  {
                    entity: "water_heater.demo_water_heater",
                    attribute: "operation_mode",
                  },
                  {
                    entity: "water_heater.demo_water_heater",
                    attribute: "away_mode",
                  },
                ]),
              ],
            },
          ),
          popup(
            "recipe_security",
            "Security",
            "Alarm panel and locks in one popup.",
            {
              entity: "alarm_control_panel.security",
              replace_more_info: true,
              cards: [
                state("alarm_control_panel.security"),
                controls([
                  { entity: "lock.front_door" },
                  { entity: "lock.kitchen_door" },
                  { entity: "lock.openable_lock" },
                ]),
              ],
            },
          ),
          popup(
            "recipe_room",
            "A room",
            "A popup without entity mixing building blocks and regular cards, wide on desktop.",
            {
              name: "Living room",
              breadcrumb: "Ground floor",
              column_span: 2,
              cards: [
                heading("Climate"),
                { ...state("climate.ecobee"), grid_options: { columns: 12 } },
                {
                  ...controls([
                    { entity: "climate.ecobee", attribute: "hvac_mode" },
                    { entity: "climate.ecobee", attribute: "preset_mode" },
                  ]),
                  grid_options: { columns: 12 },
                },
                heading("Lights"),
                tile("light.ceiling_lights", {
                  features: [{ type: "light-brightness" }],
                }),
                tile("light.living_room_rgbww_lights", {
                  features: [{ type: "light-brightness" }],
                }),
                heading("Media"),
                {
                  type: "media-control",
                  entity: "media_player.living_room",
                  grid_options: { columns: 24 },
                },
              ],
            },
          ),
        ],
      },
    ],
  },
];
