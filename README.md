# More-Info Popup Card

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/docs/faq/custom_repositories)
[![Validate](https://github.com/Cheerpipe/ha-more-info-popup-card/actions/workflows/validate.yml/badge.svg)](https://github.com/Cheerpipe/ha-more-info-popup-card/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A Home Assistant container card that opens as a popup **indistinguishable from the
native more-info dialog**: same dialog, header, animations, bottom sheet on
mobile and back-button behavior. Its body is a **sections grid** of any cards,
edited with the **native visual editor** (drag & drop, resize, copy / cut /
paste, duplicate, delete with undo, per-card visibility).

Optionally bind it to an entity to get the native history, settings and ⋮ menu
in the header, and to **replace that entity's more-info**, or the one of many
entities: on a view, on a whole dashboard or **on every dashboard**.

It also ships the native **building blocks of a more-info dialog** as cards (the
state header with its big control, and the row of chips with selects, toggles,
numbers, actions and command buttons) so a popup can be a fully **customized
more-info**. A **light more-info for WLED** (secondary color, palette previews,
effects and presets) lives in its own integration,
**[WLED More-Info](https://github.com/Cheerpipe/ha-wled-more-info)**.

Requires Home Assistant **2026.12** or newer. 📖 **[Documentation with ~70
captured examples](docs/README.md)**.

| Popup bound to an entity              | Custom vacuum more-info                            | On a phone                                   |
| ------------------------------------- | -------------------------------------------------- | -------------------------------------------- |
| ![Popup](docs/images/with_entity.png) | ![Custom more-info](docs/images/recipe_vacuum.png) | ![Bottom sheet](docs/images/auto_mobile.png) |

## Installation

**HACS:** search for _More-Info Popup Card_, install it and reload the browser.
If it does not show up, add `https://github.com/Cheerpipe/ha-more-info-popup-card`
as a custom repository (type _Dashboard_) first. To try the latest changes before
a release, open the card in HACS, choose _Redownload_ and pick `main` in the
version list (`dist/` is always built on `main`).

**Manual:** copy `dist/ha-more-info-popup-card.js` to `config/www/` and add it as a
dashboard resource (`/local/ha-more-info-popup-card.js`, type _JavaScript module_).

> Load it as a **dashboard resource** (HACS does this), not with
> `frontend: extra_module_url`. Home Assistant loads a scoped custom element
> registry polyfill, and a module that runs before it can register its cards
> outside the registry dashboards look them up in ("Custom element doesn't exist").

## Usage

1. Edit a dashboard and add the **More-info popup** card anywhere on the view.
   It is invisible on the dashboard and shows as a placeholder in edit mode.
2. Give it a **popup ID** (for example `living_room`) and add cards to it.
3. Open it from any card with a **Navigate** action to `#living_room`.

To customize the more-info of an entity instead of starting from zero, use
[Start from the native more-info](#start-from-the-native-more-info).

```yaml
type: custom:more-info-popup-card
popup_id: living_room
entity: light.living_room # optional
replace_more_info: true # optional: opening the entity shows this popup
cards:
  - type: heading
    heading: Lights
  - type: tile
    entity: light.living_room
    features:
      - type: light-brightness
  - type: tile
    entity: light.reading_lamp
```

### Start from the native more-info

Give the popup an entity and the editor offers **Add native controls**: one click
adds the cards that make up the dialog of Home Assistant for it, so the popup
starts looking the same. They are normal cards, so you can remove the controls
you don't use, change their order and put yours next to them.

![Start from the native more-info](docs/images/editor_native_start.png)

- **Nothing is added twice.** If the popup already has some of them, the editor
  only offers the ones that are missing, and puts each one in its native place.
- **Nothing is added by itself.** It is always a click, with **Undo**.
- What you remove or ignore is not offered again. You can still get it back with
  **Add native controls**, next to **Test popup**.
- It also works in a [popup for many entities](#one-popup-for-many-entities):
  each entity shows the controls it has.

In a dashboard, **Add card → By entity** also suggests the popup already filled,
and the state and controls cards of that entity. More in
[docs/editor.md](docs/editor.md#start-from-the-native-more-info).

### Ways to open a popup

| Trigger                                | How                                                                              |
| -------------------------------------- | -------------------------------------------------------------------------------- |
| Navigate action                        | `tap_action: { action: navigate, navigation_path: "#living_room" }`              |
| Entity more-info (`replace_more_info`) | Any card that opens the entity's more-info opens the popup instead               |
| `fire-dom-event`                       | `tap_action: { action: fire-dom-event, more_info_popup: { open: living_room } }` |
| Link / bookmark                        | `/dashboard/view#living_room`                                                    |
| By itself (`open_when`)                | When its [conditions](#open-and-close-by-itself) are met                         |

`fire-dom-event` also accepts `close` (optionally with an ID) and `toggle`;
`open` and `toggle` take an optional `entity` for popups that use `entity: this`,
and an optional `page` to open one of its [pages](docs/popup-card.md#pages), like
`#living_room/climate` in a link.

### Open and close by itself

With `open_when`, a popup opens each time its conditions are met, for example
from a script or when someone rings the doorbell. They are the same conditions as
the ones of a card's visibility, and Home Assistant evaluates them.

```yaml
type: custom:more-info-popup-card
popup_id: doorbell
name: Doorbell
open_when:
  - condition: state
    entity: input_boolean.popup_doorbell
    state: "on"
on_close: # someone closed it
  action: perform-action
  perform_action: input_boolean.turn_off
  target:
    entity_id: input_boolean.popup_doorbell
cards:
  - type: picture-entity
    entity: camera.doorbell
```

It opens on every screen where the popup works, and closes when the conditions
are no longer met. How to use it from a script, with an `event` entity or on one
screen only: [docs/popup-card.md](docs/popup-card.md#opening-and-closing-by-itself).

### Where a popup works

By default, on the view its card is on. **Where it works**, in the editor, takes
it further, so one card is enough:

| Where it works              | How                                                                          |
| --------------------------- | ---------------------------------------------------------------------------- |
| **On this view**            | The default                                                                  |
| **On this whole dashboard** | `scope: dashboard`                                                           |
| **On every dashboard**      | The card is in the dashboard with the URL `more-info-popups` (the _library_) |

If several popups fit an entity, the closest one wins: the view, then the
dashboard, then every dashboard. So you can have one popup for all your lights
everywhere, and a different one for a view or for a single lamp.

> [!IMPORTANT]
> For **every dashboard**, the URL of the dashboard that has the popups must be
> **exactly `more-info-popups`**, letter by letter. Any other name is a normal
> dashboard, and its popups only work there. The title is free. The
> **Add to library** button of the editor creates it for you with the right URL.

📖 **[Examples of every level, step by step](docs/scopes.md)**: one entity, a view,
a dashboard, every dashboard, exceptions, labels and areas.

### Options

More examples for every option: [docs/popup-card.md](docs/popup-card.md).

| Option                | Default               | Description                                                                                                                                                                                                                                                                                                                                                                  |
| --------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `popup_id`            | required              | Lowercase letters, digits, `_` and `-`. Used as `#popup_id`.                                                                                                                                                                                                                                                                                                                 |
| `entity`              |                       | Enables history, settings and the ⋮ menu (device info, related, details, add to…).                                                                                                                                                                                                                                                                                           |
| `name`                | entity                | Title of the popup.                                                                                                                                                                                                                                                                                                                                                          |
| `icon`                |                       | Icon of the placeholder shown in edit mode.                                                                                                                                                                                                                                                                                                                                  |
| `breadcrumb`          | `auto`                | Text above the title: `auto` (area ▸ device), `none` or any text.                                                                                                                                                                                                                                                                                                            |
| `mode`                | `auto`                | `auto` (dialog on desktop, bottom sheet on mobile, like HA), `dialog`, `bottom_sheet` or `top_sheet` (drops from the top; swipe up to close).                                                                                                                                                                                                                                |
| `width`               | `medium`              | `small`, `medium`, `large`, `full` or `custom` (+ `custom_width`, e.g. `720px`).                                                                                                                                                                                                                                                                                             |
| `height`              | `native`              | `native` (like HA's more-info: full-height bottom sheet, content-sized dialog), `auto` (always fit the content) or `custom` (+ `min_height` / `max_height`, e.g. `60vh`).                                                                                                                                                                                                    |
| `column_span`         | `1`                   | Grid width in sections: `1` = 12 columns, `2` = 24 columns (opens a large dialog).                                                                                                                                                                                                                                                                                           |
| `layout`              | `single`              | `single` (one grid), `zones`: a pinned `header`, the main `cards` taking the free height (they scroll) and a pinned `footer` ([example](docs/popup-card.md#header-main-and-footer)), or `panel`: a single card, edge to edge, that takes the whole popup ([example](docs/popup-card.md#one-card-in-the-whole-popup)). With more than one card, `panel` is shown as `single`. |
| `header` / `footer`   |                       | With `layout: zones`: `cards`, `vertical_align`, `horizontal_align` and `min_height` of that zone.                                                                                                                                                                                                                                                                           |
| `vertical_align`      | `top`                 | Cards (the main zone) in a popup taller than its content: `top`, `center` or `bottom`.                                                                                                                                                                                                                                                                                       |
| `horizontal_align`    | `left`                | Rows narrower than the grid (cards with fewer `grid_options.columns`): `left`, `center` or `right`.                                                                                                                                                                                                                                                                          |
| `card_borders`        | `true`                | `false` removes the border and shadow of the cards inside the popup.                                                                                                                                                                                                                                                                                                         |
| `pages`               | `[history, settings]` | Buttons of the header, in order: `history`, `settings` and pages of your own, each with a `name`, an `icon` and its `cards`. Any of them can have conditions, and your own can go without a button (`show_button: false`) and open only with a link. See [Pages](docs/popup-card.md#pages).                                                                                  |
| `show_menu`           | `true`                | `false` removes the ⋮ menu.                                                                                                                                                                                                                                                                                                                                                  |
| `show_header_actions` | `true`                | `false` hides history, settings and the menu. From before `pages` and `show_menu`; it still works.                                                                                                                                                                                                                                                                           |
| `scope`               | `view`                | `view` or `dashboard`: where it works. For every dashboard, see [Where a popup works](#where-a-popup-works).                                                                                                                                                                                                                                                                 |
| `replace_more_info`   | `false`               | Show this popup instead of the entity's native more-info.                                                                                                                                                                                                                                                                                                                    |
| `match`               |                       | With `replace_more_info`: also replace the more-info of these entities. See [One popup for many entities](#one-popup-for-many-entities).                                                                                                                                                                                                                                     |
| `nested_more_info`    | `inline`              | Entities opened from inside the popup: `inline` (inside, with their own popup if they have one), `native` (inside, always with Home Assistant's controls) or `dialog`.                                                                                                                                                                                                       |
| `dismissable`         | `true`                | Close with Esc, clicking outside or swiping down.                                                                                                                                                                                                                                                                                                                            |
| `auto_close`          | `0`                   | Seconds of inactivity before closing (`0` = never).                                                                                                                                                                                                                                                                                                                          |
| `open_when`           |                       | Conditions that open the popup by itself, the same as in the `visibility` of a card. See [Open and close by itself](#open-and-close-by-itself).                                                                                                                                                                                                                              |
| `close_when_unmet`    | `true`                | With `open_when`: close it when the conditions are no longer met.                                                                                                                                                                                                                                                                                                            |
| `on_close`            |                       | Action (`perform-action`) when the popup closes, unless its conditions are what closes it.                                                                                                                                                                                                                                                                                   |
| `keep_alive`          | `false`               | Keep the cards loaded while closed for a faster reopen.                                                                                                                                                                                                                                                                                                                      |

### One popup for many entities

In the editor: **Behavior → Also for these entities**. A popup with `match`
replaces the more-info of every entity it matches, so a
dashboard full of WLED lights needs a single popup. In its cards, `entity: this`
is the entity that was opened, which also becomes the popup's entity (title,
area ▸ device breadcrumb, history, settings and ⋮ menu, like the native header).

Add this one card to a view and every WLED light on it (each segment and the
main light) opens the WLED card of the
[WLED More-Info](https://github.com/Cheerpipe/ha-wled-more-info)
integration instead of the native more-info:

```yaml
type: custom:more-info-popup-card
popup_id: wled_lights
replace_more_info: true
match:
  integration: wled # lights provided by the WLED integration
  domain: light
cards:
  - type: custom:more-info-wled-state-card
    entity: this
```

It works for any integration or domain. Every cover on the view, with the
native state header and controls plus open/close buttons:

```yaml
type: custom:more-info-popup-card
popup_id: covers
replace_more_info: true
match:
  domain: cover
cards:
  - type: custom:more-info-state-card
    entity: this
  - type: tile
    entity: this
    features:
      - type: cover-open-close
```

Or only some lights, by entity ID: `match: { entity_glob: light.living_room_* }`.

| `match` key   | Matches                                                |
| ------------- | ------------------------------------------------------ |
| `integration` | Entities provided by this integration (`wled`, `hue`…) |
| `domain`      | Entities of this domain (`light`, `switch`…)           |
| `area`        | Entities in this area, or in any of a list             |
| `label`       | Entities with this label, or with any of a list        |
| `entity_glob` | Entity IDs matching the pattern; `*` matches any text  |
| `entities`    | These entities, always (whatever the filters say)      |
| `exclude`     | Never these: entity IDs or patterns                    |

`integration`, `domain`, `area`, `label` and `entity_glob` must all match. `this`
is replaced in `entity`, `entity_id` and `entities` lists at any depth of the
cards. When several popups of the same level apply to an entity, the one with
that `entity` wins, then an `entities` entry, then the one with more criteria (a
label counts more), then the last one on the view.

### Notes

- A popup is available on the view where its card is placed, unless
  [Where it works](#where-a-popup-works) says otherwise.
- Administrators have **Edit popup** in the ⋮ menu of the popup: it goes to
  the view that has the card, in edit mode, and opens its editor.
- Child cards support the usual `grid_options` and `visibility` options.
- As on a dashboard, the text of the cards can't be selected, except in the ones
  that allow it (like Markdown). The state card is the exception: in a popup its
  text can be copied, as in more-info.
- In the editor, **Test popup** opens the real popup with the unsaved configuration.

## Building blocks for custom more-info popups

Two extra cards reproduce the native pieces of a more-info dialog, so a popup
can be a fully customized more-info. Each piece looks native by default; every
option you set is applied on top.

### `custom:more-info-state-card`

The state header ("Off · 3 hours ago", "66 %") and the big native control. The
modes, presets and effects that more-info has below it are chips of the
[controls card](#custommore-info-controls-card).
Every control with a screenshot: [docs/state-card.md](docs/state-card.md).

Media players of Apple TV, Samsung, Android TV (NVIDIA Shield, Google TV
Streamer, Chromecast with Google TV), Fire TV, Roku and LG TVs also get a
**remote**: a Now playing / Remote switch over the native player, with a Siri
Remote clickpad (swipes become arrows, tap is select), back / home / play / mute
keys, a volume pill you can tap or swipe, and a seek slider that can take the
color of the cover. Each integration has a key preset; `remote_keys` changes any
key, or maps every key of an IR blaster, a Harmony hub or scripts. It also works
with `universal` media players and a separate AVR for the volume:
[docs/state-card.md#remote](docs/state-card.md#remote).

<img src="docs/images/state_remote.png" alt="Remote view" width="360">

```yaml
type: custom:more-info-state-card
entity: fan.living_room
control: auto # auto | none | toggle | brightness | fan_speed | position | tilt | cover_buttons | valve_position | valve_toggle | valve_buttons | lock | alarm_modes | temperature | climate_humidity | humidity | water_heater | vacuum_status | lawn_mower_status | washer | media_player | remote | more_info | state_row | history | logbook | script | press | trigger | push
show_state: true # default: like more-info (climate, humidifier and water heater have none)
show_last_changed: true
state_override: "" # replaces the state text (and the button text)
icon: mdi:string-lights # replaces the entity icon (toggle "on" icon, trigger, push)
icon_off: mdi:string-lights-off # toggle "off" icon
color: purple # active color of the control: theme color name or any CSS color
color_off: "#9e9e9e" # inactive color
button_layout: vertical # push only: vertical | horizontal | square | circle
show_cancel: true # Cancel button under a running script (trigger, push)
show_clean_areas: true # vacuums: "Cleaning by area" under the commands
time_entity: sensor.washer_end # washer: sensor with the time the cycle ends, or how long is left
washer_colors: accent # washer: accent (grey, color only in the drum) | full (all of it in the color of the phase)
washer_states: # washer, optional: what the states of other machines mean
  W1: washing # value of the sensor: drawing (and its name as the text)
  W3: { phase: rinsing, name: Second rinse } # drawing and your own text
remote: auto # media players: auto | none | remote.<id> | media_player.<id> (its device's remote, for universal players) — adds a Now playing / Remote switch
remote_profile: auto # key preset: auto | apple_tv | samsungtv | androidtv_remote | androidtv | roku | webostv | none
remote_keys: # optional (YAML): keys of your own, e.g. home: { command: KEY_HOME, hold: KEY_SOURCE }
remote_device: tv # optional: device of every command (Harmony, Broadlink)
remote_view: now_playing # view a media player with a remote opens on: now_playing | remote
audio_entity: media_player.receiver # remote volume and mute go to this media player (AVR)
haptics: true # haptic feedback of the remote
power_color: primary # power button of the remote while the device is on: theme color name or any CSS color
seek_color: theme # seek slider of the remote: theme | art (cover color) | any color
appearance: plain # plain (like more-info) | card
```

### `custom:more-info-controls-card`

The row of chips at the bottom of more-info, plus the command buttons above it.
Every item type and attribute with a screenshot:
[docs/controls-card.md](docs/controls-card.md); complete popups:
[docs/recipes.md](docs/recipes.md).

![Controls card](docs/images/many_chips.png)
Mix any of these item types:

| `type`   | Looks like                   | Does                                                                                            |
| -------- | ---------------------------- | ----------------------------------------------------------------------------------------------- |
| `select` | native select menu chip      | `select` / `input_select` entities, or an attribute with options (see below)                    |
| `toggle` | chip with name and state     | turns the entity on / off                                                                       |
| `number` | chip with − value +          | `number` / `input_number` (`min`, `max`, `step` optional)                                       |
| `action` | chip with optional chevron   | any `tap_action`: open another popup (`navigate` to `#id`), more-info, perform an action…       |
| `button` | native square command button | `perform_action` (e.g. `vacuum.start`) or `tap_action`; `button`/`scene`/`script` work directly |

On phones the chips row scrolls sideways, like Home Assistant; `wrap: true` puts the chips in rows instead.

The type is inferred when omitted. Select attributes: `effect`, `preset_mode`,
`fan_mode`, `hvac_mode`, `swing_mode`, `swing_horizontal_mode`, `fan_speed`, `mode`,
`direction`, `oscillating`, `operation_mode`, `away_mode`, `source`, `sound_mode`
(each calls the same service as the native control), `clean_area` (vacuums), or
any attribute with your own `options` + `perform_action` + `data_key`. A chip of
an attribute that the entity doesn't have is not drawn.

```yaml
type: custom:more-info-controls-card
controls:
  - type: button
    entity: vacuum.robot
    icon: mdi:play
    perform_action: vacuum.start
  - entity: vacuum.robot
    attribute: fan_speed
    name: Suction
    options: # filter, order, rename and re-icon (renaming is YAML only)
      - { value: min, name: Quiet, icon: mdi:fan-speed-1 }
      - { value: max, name: Turbo, icon: mdi:fan-speed-3 }
  - entity: switch.child_lock
    color: red # icon color (toggles: only while on)
    visibility: # same conditions as a card's Visibility tab
      - condition: state
        entity: vacuum.robot
        state: docked
  - entity: number.volume
  - type: action
    name: Cleaning
    value: By room
    icon: mdi:texture-box
    tap_action: { action: navigate, navigation_path: "#rooms" }
```

### WLED lights

The WLED card (`custom:more-info-wled-state-card`) moved to its own
integration, **[WLED More-Info](https://github.com/Cheerpipe/ha-wled-more-info)**:
Home Assistant talks to the device for it, so the secondary color, palette
previews, effect details and presets also work over https, in the app and away
from home. Install it from HACS (type _Integration_); existing cards keep
working with the same `type`.

## Visual editor

Popups and their cards are edited in Home Assistant's own editor: a native
sections grid with drag & drop, the card menu (edit, duplicate, copy, cut,
delete with undo), the shared clipboard and per-card Visibility / Layout tabs.
See [docs/editor.md](docs/editor.md).

![Editor](docs/images/editor_grid.png)

## UIX theming

Details and theme keys: [docs/uix.md](docs/uix.md).

Everything can be styled with [UIX](https://github.com/Lint-Free-Technology/uix)
(and with the older `card_mod:`):

- **Cards** (the ones in the popup, the state and controls cards): the usual `uix:`
  key on each card, applied by UIX like on any native card.
- **The popup:** `uix:` on the popup card styles its window, its title and its
  buttons. `ha-icon-button[data-page="…"]` is the button of a page.
- **A page:** its own `uix:` is applied while it is open.
- **Themes:** `uix-more-info-popup` for all the popups and
  `uix-more-info-popup-page` for their pages. Your `uix-more-info` and `uix-dialog`
  also apply, so popups match the native more-info.

```yaml
type: custom:more-info-popup-card
popup_id: living_room
uix:
  style: |
    :host {
      --ha-dialog-surface-background: rgba(20, 20, 30, 0.85);
      --ha-dialog-surface-backdrop-filter: blur(12px);
    }
    ha-icon-button[data-page="climate"] {
      color: {{ 'orange' if is_state('climate.ecobee', 'heat') else 'inherit' }};
    }
cards: []
pages:
  - id: climate
    name: Climate
    cards: []
    uix:
      style: |
        .title .main {
          color: orange !important;
        }
```

## Documentation

| Page                                   | Content                                         |
| -------------------------------------- | ----------------------------------------------- |
| [Where a popup works](docs/scopes.md)  | One entity, a view, a dashboard or all of them  |
| [Popup card](docs/popup-card.md)       | 17 examples: basics, sizes, presentation, views |
| [State card](docs/state-card.md)       | 26 examples: every native control and option    |
| [Controls card](docs/controls-card.md) | 19 examples: every chip type and attribute      |
| [Recipes](docs/recipes.md)             | 8 complete custom more-info popups              |
| [Visual editor](docs/editor.md)        | The editing workflow                            |
| [UIX theming](docs/uix.md)             | Styling cards and popups                        |
| [Test plan](docs/testing.md)           | What was verified and how                       |

## Development

```bash
npm install
npm run watch          # rebuilds dist/ on change
npm run dev:ha         # local Home Assistant 2026.12 on http://localhost:8123
node dev/onboard.mjs   # creates a test user, the "Popup lab" dashboard and stand-in Apple TV, Samsung, LG and Broadlink devices
node dev/docs.mjs dashboard   # installs the documentation examples ("Popup docs")
node dev/perf.mjs             # what many popup cards cost: compare two builds before a change
npm run typecheck && npm run lint && npm test
```

The card reuses Home Assistant's own frontend elements (`ha-adaptive-dialog`,
`hui-section`, `hui-card-element-editor`, `hui-card-picker`, the `ha-more-info-*`
views). All of them are accessed through `src/ha/`, which feature-detects them so
a frontend change is easy to spot. See [PLAN.md](PLAN.md) for the design.

## License

[MIT](LICENSE), except for the code derived from the Home Assistant frontend,
which is licensed under the [Apache License 2.0](LICENSE-APACHE). See
[NOTICE](NOTICE) for the list of files.
