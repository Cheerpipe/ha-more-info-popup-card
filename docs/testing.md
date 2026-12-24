# Test plan

[← Documentation index](README.md)

How each case was checked. The card needs Home Assistant 2026.12 or newer. The
cases of [Start from the native more-info](#start-from-the-native-more-info),
[Where a popup works](#where-a-popup-works), the remote key presets and
right-to-left languages were checked on Home Assistant 2026.12.3 (`demo`
integration), where all the documentation examples were opened again without
errors. The other captures were taken on 2026.10:

- **Unit**: automated test in `test/`, run with `npm test`.
- **HA**: checked by hand in the development instance (`dev/`).
- **Shot**: captured for these docs; the screenshot is linked.
- **Not verified**: the case has not been checked yet.

## Popup card

| Case                                                                                                                     | How            | Evidence                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | -------------- | ----------------------------------------------------------------------------------------------------- |
| Opens with a Navigate action to `#id` (push)                                                                             | Unit, HA       | `registry.test.ts`, history keeps one entry                                                           |
| Opens with `navigation_replace` and with a deep link                                                                     | Unit, HA       | `registry.test.ts`                                                                                    |
| Ignores unknown hashes and hashes of other pages                                                                         | Unit           | `registry.test.ts`                                                                                    |
| Back button, Esc and ✕ close it; history stays clean                                                                     | HA             | `history.state` checked after each close                                                              |
| `fire-dom-event` open / toggle / close                                                                                   | Unit, HA       | `registry.test.ts`                                                                                    |
| `replace_more_info` (including requested views)                                                                          | Unit, HA, Shot | [history](images/view_history.png), [settings](images/view_settings.png)                              |
| `match` template popup: integration / domain / glob / list, exact entity and most specific match win                     | Unit, HA       | `registry.test.ts`, `match.test.ts`; real WLED lights open the WLED popup, other lights stay native   |
| `entity: this` replaced in nested cards, lists and `entity_id`; opened entity drives header, history and menu            | Unit, HA       | `match.test.ts`; history of `light.wled_segment_1` inside the popup                                   |
| Template popup opened without an entity (`fire-dom-event` without `entity`) shows the cards' "entity not available"      | HA             | dev instance                                                                                          |
| `keep_alive` keeps one body per opened entity                                                                            | HA             | dev instance                                                                                          |
| Events from inside a popup are not intercepted                                                                           | Unit           | `registry.test.ts`                                                                                    |
| Header identical to the native more-info                                                                                 | HA             | compared side by side with the native dialog                                                          |
| Entity views: history, settings, related, details, menu                                                                  | HA, Shot       | [related](images/view_related.png), [details](images/view_details.png), [menu](images/view_menu.png)  |
| Nested more-info inline with back arrow                                                                                  | HA, Shot       | [nested](images/nested_inline.png)                                                                    |
| Widths small / medium / large / full / custom                                                                            | Shot           | [small](images/width_small.png), [large](images/width_large.png), [custom](images/width_custom.png)   |
| Custom height                                                                                                            | Shot           | [height](images/height_custom.png)                                                                    |
| `mode: bottom_sheet`, `auto` on a phone, `dialog` on a phone                                                             | HA, Shot       | [sheet](images/sheet_desktop.png), [auto](images/auto_mobile.png), [dialog](images/dialog_mobile.png) |
| `mode: top_sheet`: drops from the top, handle at the bottom, swipe up to close; a later bottom sheet stays at the bottom | HA             | dev instance, touch gesture simulated                                                                 |
| Hidden on the dashboard, placeholder in edit mode                                                                        | HA, Shot       | [placeholders](images/editor_placeholders.png)                                                        |
| Card registered after the HA registry polyfill                                                                           | HA             | must be loaded as a dashboard resource (see README)                                                   |
| `dismissable: false`, `auto_close`, `keep_alive`                                                                         | Not verified   |                                                                                                       |
| Right-to-left languages (Hebrew): breadcrumb, chip and clean areas arrows, Run / Cancel / Press icons                    | HA             | positions compared before and after in Hebrew; English unchanged                                      |
| Config validation errors                                                                                                 | Unit           | `config.test.ts`                                                                                      |

## Start from the native more-info

Each popup was made with **Add native controls** and compared with the native
dialog of the same entity at the same window size: the list of controls, their
order, label, value and icon, and the position and size of every element, with a
tolerance of 1 px.

| Case                                                                                                                           | How          | Evidence                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------ | ----------------------------------------------------------------------------------------------------- |
| Same as the native dialog on a computer (1280 × 900, dark, English)                                                            | HA           | 71 entities; the differences are listed below                                                         |
| Same as the native dialog on a phone (375 × 812), bottom sheet                                                                 | HA           | 39 entities                                                                                           |
| Same on a phone with the light theme, in Spanish and in Hebrew                                                                 | HA           | 16, 11 and 9 entities                                                                                 |
| Which controls each entity has, in the native order; functions the entity does not have are left out                           | Unit         | `native-parts.test.ts`                                                                                |
| Empty popup: the panel lists what it adds; without an entity it asks for one; popup without an entity uses its state card      | Unit, HA     | [start](images/editor_native_start.png), saved config read back over WebSocket                        |
| Missing controls: they go in the native order, the chips of the user stay in place; adding again adds nothing                  | Unit, HA     | [missing](images/editor_native_missing.png), saved config read back over WebSocket                    |
| A `more_info` block is split in parts; popup with only own cards has a button; popup for many entities saves `entity: this`    | Unit, HA     | saved config read back over WebSocket                                                                 |
| Undo leaves the config as it was                                                                                               | HA           | same config, Save disabled again                                                                      |
| Ignore is remembered after closing the editor; a removed control is not offered again                                          | HA           | dev instance                                                                                          |
| Zones: the controls go to the state card of the header zone                                                                    | Unit, HA     | saved config read back over WebSocket                                                                 |
| Suggestions in **Add to dashboard → By entity** and in **Add card** of the popup                                               | Unit, HA     | [suggestions](images/suggestions.png), `suggestions.test.ts`; the suggested popup was added and saved |
| Editor on a phone, light theme, Spanish, Hebrew, and with the keyboard (Tab, Enter)                                            | HA           | dev instance                                                                                          |
| Opening the editor of a popup made before does not change it                                                                   | HA           | the 8 recipes: Save stays disabled                                                                    |
| Controls change the entity: temperature, humidity and tilt switches, fan mode chip, cover buttons, drag and favorite positions | HA           | entity states read before and after                                                                   |
| Home Assistant companion apps                                                                                                  | Not verified |                                                                                                       |

Known differences with the native dialog: the camera dialog is wider in Home
Assistant, and on a phone the members of a light group without chips are 16 px
higher.

## Where a popup works

The examples of [scopes.md](scopes.md) were installed as they are written there.

| Case                                                                                                                    | How          | Evidence                                                                             |
| ----------------------------------------------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------ |
| Level order: view, dashboard, library, native; in a level: entity, list, label, more filters                            | Unit, HA     | `registry.test.ts`; 7 entities opened on 4 views, plus the mixed levels of example 5 |
| `scope: dashboard` works on every view, also after changing views and when it is edited                                 | Unit, HA     | `sources.test.ts`, dev instance                                                      |
| Library popups on other dashboards; native more-info in History and Settings                                            | Unit, HA     | `sources.test.ts`, dev instance                                                      |
| Only the exact URL `more-info-popups` is the library                                                                    | Unit         | `sources.test.ts`                                                                    |
| `match` by area and label (of the entity and of its device) and `exclude` (IDs and patterns)                            | Unit, HA     | `match.test.ts`, dev instance                                                        |
| `visibility` of a dashboard or library popup: the next one that fits opens when it is not met                           | Unit, HA     | dev instance, `user` condition with this user and with another one                   |
| Links by ID: view popup, dashboard, library, the same ID in two levels, on a page that is still loading                 | Unit, HA     | `registry.test.ts`; repeated cold loads                                              |
| `nested_more_info`: `inline`, `native`, `dialog`; back arrow                                                            | HA           | dev instance, dialog, bottom sheet and top sheet                                     |
| **Edit popup**: administrators, storage dashboards, `show_header_actions: false`, not from **Test popup**               | HA, Shot     | [menu](images/edit_popup.png)                                                        |
| **Where it works** and its notice; **Add to library** creates the dashboard, adds the popup, repeated ID, errors        | HA, Shot     | [scope](images/scope_dashboard.png), [library](images/scope_library.png)             |
| Example entity in the editor: `this` is kept after editing, adding, pasting, cutting, duplicating, dragging and undoing | Unit, HA     | saved config read back over WebSocket                                                |
| Exclusion patterns have their own field; typing, clearing and typing again                                              | Unit, HA     | `match.test.ts`, dev instance                                                        |
| YAML library and YAML dashboards: they work, without **Edit popup** or **Add to library**                               | HA           | separate instance, 2026.12.3                                                         |
| A user who is not an administrator: same popups, no **Edit popup**; also when the library is **Admin-only**             | HA           | separate instance, 2026.12.3                                                         |
| Editor in dark and light theme, Spanish, phone width and right to left                                                  | HA           | dev instance                                                                         |
| Home Assistant companion apps                                                                                           | Not verified |                                                                                      |

## Editor

| Case                                                     | How      | Evidence                                                                        |
| -------------------------------------------------------- | -------- | ------------------------------------------------------------------------------- |
| Popup options form (General / Appearance / Behavior)     | HA, Shot | [form](images/editor_form.png), [appearance](images/editor_appearance.png)      |
| Native grid: drag & drop reorder, saved to the dashboard | HA       | dashboard config read back over WebSocket                                       |
| Card menu: edit, duplicate, copy, cut, delete            | HA, Shot | [menu](images/editor_card_menu.png)                                             |
| Copy in popup → paste from the card picker               | HA, Shot | [paste](images/editor_picker.png)                                               |
| Delete + Undo (inside the editor)                        | HA       | restored config, Save disabled again                                            |
| Child card Config / Visibility / Layout tabs             | HA       | Layout shows a 24-column grid with `column_span: 2`                             |
| Controls card list editor and item form                  | HA, Shot | [list](images/editor_controls_list.png), [item](images/editor_control_item.png) |
| Test popup (stacked over the editor; Esc closes only it) | HA       |                                                                                 |
| Virtual Lovelace adapter                                 | Unit     | `editor-helpers.test.ts`                                                        |

## State card

| Case                                                                                                                                           | How          | Evidence                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Automatic control per domain (same rules as more-info)                                                                                         | Unit         | `controls.test.ts`                                                                                                                                                                          |
| Every control renders (toggle … vacuum status)                                                                                                 | Shot         | [state card page](state-card.md)                                                                                                                                                            |
| Header text like more-info (brightness, speed, state · position)                                                                               | Shot         | [brightness](images/state_brightness.png), [position](images/state_position.png)                                                                                                            |
| `state_override`, `show_last_changed`, `show_state`, `control: none`                                                                           | Shot         | [state card page](state-card.md#options)                                                                                                                                                    |
| Climate / humidifier / water heater: current values above the dial, temperature / humidity switch; `control: temperature` keeps the dial alone | HA, Shot     | [temperature](images/state_temperature.png); positions equal to the native dialog                                                                                                           |
| `state_row`, `history` and `logbook` controls                                                                                                  | HA, Shot     | [history](images/state_history.png), positions equal to the native dialog                                                                                                                   |
| Climate / humidifier / water heater controls appear immediately on first load                                                                  | HA           | regression fixed: no wait for the state header                                                                                                                                              |
| Control centered in the free height of a full-height sheet, like more-info                                                                     | HA           | compared side by side with the native dialog on a phone; no change on desktop                                                                                                               |
| Light: lightbulb toggle, button bar, color / color temp pickers, favorite colors                                                               | HA           | compared side by side with the native dialog                                                                                                                                                |
| `more_info` control: camera, conversation, date, datetime, number, person, remote, select, sun, text, time, update, weather                    | HA           | rendered in the dev instance; sun compared with the native dialog                                                                                                                           |
| `trigger` control: script (run, running, cancel, required fields), button, automation (trigger, on/off)                                        | HA           | `dev/config/configuration.yaml` test entities; check / error feedback and states read from the DOM                                                                                          |
| `push` control (vertical, horizontal, square, circle), `icon` / `icon_off`, `color` / `color_off`                                              | HA           | dev instance: shapes, lit while running, toggle icons and colors read from the DOM                                                                                                          |
| Cover (Home Assistant 2026.12 controls) / valve: position, tilt, mode switch, buttons, toggle, favorite positions                              | Unit, HA     | `cover-control.test.ts`; every demo cover and valve, element positions equal to the native dialog (desktop and phone width); open, stop, drag, tilt and favorite positions change the cover |
| Lock: Open button (confirm → done), jammed status with Unlock / Lock                                                                           | HA           | positions equal to the native dialog; `lock.openable_lock` opened, `lock.poorly_installed_door` jammed then unlocked                                                                        |
| Alarm: pulsing status and Disarm while arming / triggered, native code dialog                                                                  | HA           | positions equal to the native dialog; disarmed with the demo code                                                                                                                           |
| Siren: volume icons, More controls opens the native dialog                                                                                     | HA           | `siren.siren_with_all_features`                                                                                                                                                             |
| Vacuum: command buttons, Cleaning by area (child view in the popup and in more-info; native more-info on a dashboard)                          | HA           | positions equal to the native dialog, with the fan speed and Cleaning chips in the controls card (`show_clean_areas: false`)                                                                |
| Lawn mower: start / pause, stop, dock; battery in the header                                                                                   | Not verified | no lawn mower or battery sensor in the demo                                                                                                                                                 |
| Pure helpers (cover / valve controls, favorites, position text, lock, colors, battery)                                                         | Unit         | `native-helpers.test.ts`                                                                                                                                                                    |
| Interaction: fan speed, vacuum start / return to base                                                                                          | HA           | entity state changed                                                                                                                                                                        |
| Remote: Apple TV media player gets the Now playing / Remote switch (`remote: auto`); other media players unchanged                             | HA           | dev-only fake `apple_tv` integration (media player + remote on one device) and the demo media players                                                                                       |
| Remote: key presets (Apple TV, Samsung, Android TV Remote, ADB, Roku, LG), `remote_keys`, `remote_device`, media player fallbacks              | Unit, HA     | `remote-keymap.test.ts`; fake `samsungtv`, `webostv` and `broadlink` integrations record what they receive                                                                                  |
| Remote: no preset notice, missing device warning, keys left out, power key with no media player, error toast                                   | HA           | dev instance: Broadlink stand-in and the demo remotes                                                                                                                                       |
| Remote: tap, long press, ring, slow drag, flick, still-after-drag repeat, held volume, held TV, keyboard → `send_command`                      | Unit, HA     | `remote.test.ts`; commands recorded by the fake remote                                                                                                                                      |
| Remote: universal media player with `remote: media_player.<apple_tv>`; editor lists remotes and Apple TV media players                         | Unit, HA     | `remote.test.ts`; universal over the fake Apple TV in the dev instance                                                                                                                      |
| Remote: mute (`media_player.volume_mute`), editor options, light / dark, phone width                                                           | HA           | dev instance                                                                                                                                                                                |
| Remote: seek slider follows playback, drag → `media_seek`; `seek_color` theme / art / color                                                    | Unit, HA     | `seek.test.ts`; fake Apple TV with a local cover, dominant color read from the slider                                                                                                       |
| Remote: volume pill tap, hold, swipe up / down, still-after-swipe repeat, elastic stretch                                                      | Unit, HA     | `remote.test.ts`; commands recorded by the fake remote, stretch read from the computed style                                                                                                |
| Remote: `audio_entity` takes the volume pill (tap, swipe) and mute; the remote gets no volume commands                                         | HA           | demo media player as the AVR, volume level and mute read back                                                                                                                               |
| Remote fits the bottom sheet of a phone (375 × 812) without scrolling                                                                          | HA, Shot     | [phone](images/state_remote_phone.png)                                                                                                                                                      |
| Remote in Hebrew: keys and seek bar keep the Siri Remote layout, media titles follow their own direction (short and long)                      | HA           | dev-only fake `apple_tv` integration; English screenshots identical before and after                                                                                                        |
| Remote on a real Apple TV, haptics in the companion apps                                                                                       | Not verified | no Apple TV in the dev instance                                                                                                                                                             |

## Controls card

| Case                                                                                                                               | How            | Evidence                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------- | -------------- | ----------------------------------------------------------------------------------------------------------- |
| Attribute → service mapping (preset, oscillating, hvac, select…)                                                                   | Unit           | `controls.test.ts`                                                                                          |
| Type inference                                                                                                                     | Unit           | `controls.test.ts`                                                                                          |
| Every select attribute renders with native labels and icons                                                                        | Shot           | [controls card page](controls-card.md)                                                                      |
| Filtered / renamed / re-iconed options                                                                                             | HA, Shot       | [options](images/select_options.png)                                                                        |
| Custom options + `perform_action` + `data_key`                                                                                     | Shot           | [custom](images/select_custom_action.png)                                                                   |
| Select changes the entity (vacuum suction → Turbo)                                                                                 | HA             | entity attribute changed                                                                                    |
| Chips of the user next to native ones: same size, text and tone; `clean_area` chip opens the native view                           | HA, Shot       | [many](images/many_chips.png), [vacuum](images/select_vacuum.png); measured against the native chip         |
| Chips of functions the entity does not have are not drawn                                                                          | Unit, HA       | `controls.test.ts`; popup for many entities                                                                 |
| Toggle chip changes the entity (AC)                                                                                                | HA             | entity state changed                                                                                        |
| Number steppers render with min / max / step / unit                                                                                | Shot           | [numbers](images/number_chips.png)                                                                          |
| Number stepper changes the entity                                                                                                  | Not verified   |                                                                                                             |
| Action chip navigates to another popup                                                                                             | HA             | `#ajustes` opened from the vacuum popup                                                                     |
| Action chip `perform-action` / `more-info`                                                                                         | Not verified   |                                                                                                             |
| Command buttons above the chips                                                                                                    | HA, Shot       | [buttons](images/button_row.png)                                                                            |
| Missing / unavailable entity                                                                                                       | Shot           | [unavailable](images/unavailable.png)                                                                       |
| `wrap: true` on a phone (rows instead of horizontal scroll)                                                                        | HA, Shot       | [wrap](images/wrap_mobile.png)                                                                              |
| Native layout with 2, 4 and 6 chips                                                                                                | Shot           | [many](images/many_chips.png)                                                                               |
| Item `visibility`: hidden / shown as the condition flips (native `conditional` card), empty rows not drawn, all shown in edit mode | Unit, HA       | `visibility.test.ts`; `media_player` playing / paused in the dev instance                                   |
| Controls editor: item Visibility with the native editor (status, conditions, add condition)                                        | HA, Shot       | condition added and saved in `visibility`; [visibility](images/editor_control_visibility.png)               |
| Controls editor: open conditions stay open while edited, also when the config comes back cloned (popup editor)                     | Unit, HA       | `visibility.test.ts` (`reuseEqualConditions`); numeric state condition in a popup, config re-set as a clone |
| Controls editor: native list, item opens in place, fields of its type only (select, toggle, number, action, button)                | Unit, HA, Shot | `editor-options.test.ts`; [list](images/editor_controls_list.png), [item](images/editor_control_item.png)   |
| State card editor: only the options the config uses (icons, Cancel, push shape, remote options)                                    | Unit, HA       | `editor-options.test.ts`; schema read for a switch, thermostat, script, media players                       |

## UIX

| Case                                              | How                              |
| ------------------------------------------------- | -------------------------------- |
| Card styling through `uix:` / `card_mod:`         | Not verified (UIX not installed) |
| Popup `uix:` and `uix-more-info-popup` theme keys | Not verified (UIX not installed) |

## Running the checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
```
