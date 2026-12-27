# Where a popup works

[← Documentation index](README.md)

A popup can replace the more-info of one entity, or of many, in one of these
places. They all use the same card and the same editor:

| Level                                     | What you do                                                   | Where it works               |
| ----------------------------------------- | ------------------------------------------------------------- | ---------------------------- |
| [One entity](#1-one-entity)               | Set the card's **Entity**                                     | Where the card works (below) |
| [One view](#2-one-view)                   | Add the card to the view. Nothing else: it is the default     | That view                    |
| [A whole dashboard](#3-a-whole-dashboard) | The same, with **Where it works → On this whole dashboard**   | Every view of that dashboard |
| [Every dashboard](#4-every-dashboard)     | Add the card to a dashboard whose URL is **more-info-popups** | All your dashboards          |

Start with the closest level that solves your problem. You can add more later:
[the closest popup always wins](#which-popup-opens).

> [!IMPORTANT]
>
> ## The dashboard for every dashboard must have this exact URL: `more-info-popups`
>
> Popups only work on every dashboard when their card is in a dashboard whose
> **URL** is, letter by letter:
>
> ```text
> more-info-popups
> ```
>
> - ✅ `more-info-popups`
> - ❌ `more_info_popups`, `more-info-popup`, `more-info`, `my-popups`, `more-info-popups-2`
>
> Home Assistant fills in the URL from the title when you **create** the
> dashboard, so type the title `More info popups` and check that the URL field
> says `more-info-popups`. **The URL cannot be changed later**: if it is wrong,
> create the dashboard again. The title is free, and you can rename it whenever
> you want.
>
> **Admin-only** and **Add to sidebar** are up to you. If you hide the dashboard
> from the other users, its popups still work for them.
>
> The easiest way is to let the card do it: [**Add to library**](#the-easy-way-add-to-library)
> creates the dashboard with the right URL.

## The basics

Two options make a popup replace the native more-info:

- **Replace the entity's more-info** (`replace_more_info: true`), in
  _Behavior_: opening the entity from any card opens this popup.
- **Also for these entities** (`match`), below it: which other entities use the
  same popup. See [Choosing the entities](#choosing-the-entities).

When a popup is for many entities, its cards must show the one you opened. In
the entity picker of each card, choose **The entity that is opened**
(`entity: this` in YAML). The editor shows the cards with an example entity, so
you see real values while you edit.

## 1. One entity

_“When I open the bedroom lamp, I want its controls and today's history.”_

1. Edit the dashboard, and add the **More-info popup** card to the view.
2. **General**: Popup ID `bedroom_lamp`, and choose the lamp in **Entity**.
3. **Behavior**: turn on **Replace the entity's more-info**.
4. **Cards**: add the ones you want. Save.

```yaml
type: custom:more-info-popup-card
popup_id: bedroom_lamp
entity: light.bed_light
replace_more_info: true
cards:
  - type: custom:more-info-state-card
    entity: light.bed_light
  - type: history-graph
    hours_to_show: 24
    entities:
      - light.bed_light
```

Now any card of the view that opens `light.bed_light` opens this popup. The
other lights keep the native more-info.

To have it on more than this view, set **Where it works** (levels 3 and 4): one
entity works at any level.

## 2. One view

_“On my Covers view, every cover should have big open and close buttons.”_

1. Add the **More-info popup** card to the view. Popup ID: `covers`. Leave
   **Entity** empty.
2. **Behavior**: turn on **Replace the entity's more-info**, and in **Also for
   these entities** set **Domain** to _Cover_.
3. **Cards**: in each card choose **The entity that is opened**.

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

One card is enough for all the covers of the view, also for the ones you add
later. The same covers on another view keep the native more-info.

## 3. A whole dashboard

_“My lights are on four views of this dashboard. I don't want four copies.”_

1. Add the **More-info popup** card to **any** view of the dashboard.
2. **General → Where it works**: **On this whole dashboard**.
3. The rest is the same as for one view.

```yaml
type: custom:more-info-popup-card
popup_id: dashboard_lights
scope: dashboard
replace_more_info: true
match:
  domain: light
cards:
  - type: custom:more-info-state-card
    entity: this
  - type: history-graph
    hours_to_show: 24
    entities:
      - this
```

![Where it works](images/scope_dashboard.png)

Every light, on every view of this dashboard, opens this popup. Edit it in one
place: the view you added it to.

Without `match` or `entity` it is a popup you open yourself, now from any view
of the dashboard:

```yaml
type: custom:more-info-popup-card
popup_id: scenes
scope: dashboard
name: Scenes
cards:
  - type: tile
    entity: scene.movie_night
```

```yaml
type: button
name: Scenes
tap_action:
  action: navigate
  navigation_path: "#scenes"
```

## 4. Every dashboard

_“I want my light popup everywhere, also on the dashboards I make next year.”_

Popups for every dashboard live in their own dashboard, the **library**. It is a
normal dashboard: you add, edit, sort and delete its popups like any other card.
What makes it the library is its URL, [`more-info-popups`](#the-dashboard-for-every-dashboard-must-have-this-exact-url-more-info-popups).

### The easy way: Add to library

1. Add the **More-info popup** card to any dashboard and set it up.
2. **General → Where it works**: **On every dashboard**.
3. Press **Add to library**. The first time, this also creates the dashboard
   with the right URL.
4. Press **Cancel**: the popup is in the library now, and the card you were
   editing is not needed.

![Add to library](images/scope_library.png)

If the card was already saved on the view, delete it there. While it stays, it
replaces the one of the library on that view (it is closer).

### By hand

1. **Settings → Dashboards → Add dashboard → New dashboard from scratch**.
2. Title: `More info popups`. Check that **URL** says exactly
   **`more-info-popups`**.

   ![The URL must be more-info-popups](images/library_create.png)

3. **Admin-only** and **Add to sidebar**: as you like. The popups work for
   everyone either way.
4. Open the dashboard, edit it, and add **More-info popup** cards, as many as
   you want. **Where it works** says _On every dashboard_ by itself.

![The library](images/library_dashboard.png)

The cards don't need `scope`. This is a complete library, for the raw
configuration editor of that dashboard: one popup for all the lights, a
different one for the WLED lights, and one for a single thermostat.

```yaml
views:
  - title: Lights
    type: sections
    sections:
      - type: grid
        cards:
          - type: custom:more-info-popup-card
            popup_id: all_lights
            replace_more_info: true
            match:
              domain: light
            cards:
              - type: custom:more-info-state-card
                entity: this
              - type: history-graph
                hours_to_show: 24
                entities:
                  - this
          - type: custom:more-info-popup-card
            popup_id: wled_lights
            replace_more_info: true
            match:
              integration: wled
              domain: light
            cards:
              - type: custom:more-info-wled-state-card
                entity: this
  - title: Climate
    type: sections
    sections:
      - type: grid
        cards:
          - type: custom:more-info-popup-card
            popup_id: heat_pump
            entity: climate.heatpump
            replace_more_info: true
            cards:
              - type: custom:more-info-state-card
                entity: climate.heatpump
              - type: custom:more-info-controls-card
                controls:
                  - entity: climate.heatpump
                    attribute: hvac_mode
```

Views and sections of the library are only for you, to keep it tidy. They don't
change where a popup works. In the library the popups are always on screen, also
when you are not editing: tap one to try it. A popup for many entities opens with
one of them as an example.

### Dashboards in YAML

The library can be a YAML dashboard too. The key is the URL, so it must be
exactly `more-info-popups`:

```yaml
# configuration.yaml
lovelace:
  dashboards:
    more-info-popups: # exactly this
      mode: yaml
      title: More info popups # free
      filename: more-info-popups.yaml
      show_in_sidebar: false
```

`more-info-popups.yaml` has the same `views:` as above. Home Assistant cannot
edit YAML dashboards, so **Add to library** and **Edit popup** are not available
for it.

### Opening a library popup yourself

A popup of the library has its link on every dashboard: `#all_scenes` works from
any card of any view.

```yaml
tap_action:
  action: navigate
  navigation_path: "#all_scenes"
```

## 5. Different popups at different levels

_“All my lights use my popup. The bedroom view has a simpler one, and the desk
lamp has its own.”_ Three cards:

**In the library** (`more-info-popups`), for all the lights:

```yaml
type: custom:more-info-popup-card
popup_id: all_lights
replace_more_info: true
match:
  domain: light
cards:
  - type: custom:more-info-state-card
    entity: this
  - type: history-graph
    entities:
      - this
```

**On the Bedroom view**, for the lights you open there:

```yaml
type: custom:more-info-popup-card
popup_id: bedroom_lights
replace_more_info: true
match:
  domain: light
cards:
  - type: custom:more-info-state-card
    entity: this
```

**In the library too**, only for the desk lamp:

```yaml
type: custom:more-info-popup-card
popup_id: desk_lamp
entity: light.office_rgbw_lights
replace_more_info: true
cards:
  - type: custom:more-info-state-card
    entity: light.office_rgbw_lights
  - type: custom:more-info-controls-card
    controls:
      - entity: light.office_rgbw_lights
        attribute: effect
```

| You open…                          | Opens                                                 |
| ---------------------------------- | ----------------------------------------------------- |
| Any light, on any dashboard        | `all_lights`                                          |
| The desk lamp, on any dashboard    | `desk_lamp`: same level, but it names the entity      |
| Any light, on the Bedroom view     | `bedroom_lights`: the view is closer than the library |
| The desk lamp, on the Bedroom view | `bedroom_lights`: the level goes first                |
| A switch                           | The native more-info: no popup is for switches        |

To keep the desk lamp's popup on the Bedroom view too, leave it out of the
view's popup, with `exclude: light.office_rgbw_lights` in its `match`.

### Which popup opens

1. **The closest level**: the view, then the dashboard, then the library.
2. In the same level, **the most specific**: its **Entity** is the one you
   opened, then the entity is in **Entities**, then the popup with more filters.
   A label counts more than the other filters.
3. If they are still equal, the last one that was added to the page.

If no popup fits, the native more-info opens, as always.

## Choosing the entities

Everything is in **Also for these entities**, in _Behavior_. An entity must pass
**all** the filters you set:

| Field                 | `match` key   | Matches                                                          |
| --------------------- | ------------- | ---------------------------------------------------------------- |
| Integration           | `integration` | Entities of this integration (`hue`, `wled`…)                    |
| Domain                | `domain`      | Entities of this domain (`light`, `cover`…)                      |
| Area                  | `area`        | Entities in any of these areas (their own, or their device's)    |
| Label                 | `label`       | Entities with any of these labels (their own, or their device's) |
| Entity ID pattern     | `entity_glob` | `light.kitchen_*`: `*` is any text                               |
| Entities              | `entities`    | These entities, **always**, whatever the filters say             |
| Except these entities | `exclude`     | Never these. IDs, or patterns in YAML                            |

![Choosing the entities](images/scope_match.png)

**By label.** Create a label in Home Assistant (for example _Ambient_), put it on
the entities you want, and choose it in the popup. To add an entity to the popup
later, give it the label: there is no need to edit the dashboard.

```yaml
type: custom:more-info-popup-card
popup_id: ambient
replace_more_info: true
match:
  label: ambient
cards:
  - type: custom:more-info-state-card
    entity: this
```

**By area, with exceptions.** The lights of two areas, except one lamp and
everything that starts with `light.kitchen_status_`:

```yaml
type: custom:more-info-popup-card
popup_id: downstairs
replace_more_info: true
match:
  domain: light
  area:
    - kitchen
    - living_room
  exclude:
    - light.ceiling_lights
    - light.kitchen_status_*
cards:
  - type: custom:more-info-state-card
    entity: this
```

`label` and `area` use their IDs in YAML; the editor writes them for you.

## Only for some people or screens

The card's own **Visibility** tab decides when a **dashboard** or **library**
popup is used. When the conditions are not met, the next popup that fits opens,
or the native more-info.

For example, a library popup for the locks that only one user gets:

```yaml
type: custom:more-info-popup-card
popup_id: locks_admin
replace_more_info: true
match:
  domain: lock
visibility:
  - condition: user
    users:
      - 1234567890abcdef1234567890abcdef
cards:
  - type: custom:more-info-state-card
    entity: this
  - type: logbook
    target:
      entity_id: this
```

Or one for phones only:

```yaml
visibility:
  - condition: screen
    media_query: "(max-width: 767px)"
```

The visibility of the section it is in counts too, and the conditions of a
conditional card around it. On its **own view** (the default level) a popup
always opens, whatever its visibility says.

> Visibility is for comfort, not for security: it does not take permissions away.

## Entities opened from inside a popup

A popup can have cards of other entities. **Entities opened from inside the
popup**, in _Behavior_, says what happens when you tap one:

| Option                                                   | `nested_more_info` | What opens                                                                                  |
| -------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------- |
| Inside this popup, with their own popup if they have one | `inline` (default) | The popup for that entity, or its native controls if it has none, with a ← arrow to go back |
| Inside this popup, always with Home Assistant's controls | `native`           | The native controls, with a ← arrow to go back                                              |
| Open a separate dialog                                   | `dialog`           | The native more-info, on top                                                                |

> **Changed in this version:** `inline` used to open the native controls always.
> Use `native` to have it as before.

## Editing the popup you are looking at

Administrators have **Edit popup** in the ⋮ menu of the popup. It goes to the
view that has the card, in edit mode, and opens the editor of the card, also when
it is in the library or in another view. If the card is inside a stack, the editor
of the stack opens.

![Edit popup](images/edit_popup.png)

It is not shown for YAML dashboards, or with `show_menu: false`.

## Good to know

- **Where library popups are used**: on your dashboards and on the ones Home
  Assistant generates (Home, Energy, Lights, Climate, Security, Maintenance). In
  Settings, History, Activity and the other pages, the native more-info opens.
- **If you reload the browser on a generated page** (Home, Energy…), Home
  Assistant has not loaded your custom cards yet, so the native more-info opens
  until you visit one of your dashboards.
- **On this whole dashboard** is for your own dashboards. A generated one has no
  place for the card: use the library.
- **Links from outside** need the view in the address:
  `/lovelace/home#all_scenes`. With `/lovelace#all_scenes`, Home Assistant goes
  to the first view and the ID is lost.
- **IDs**: use a different ID for each popup of a dashboard and of the library.
  In edit mode the card says **Repeated ID** if two have the same one. A popup
  with the ID of one in the library replaces it there, which is useful on
  purpose: the same `#id`, a different popup on one dashboard.
- **Popups that open by themselves** (`open_when`) do it where they work. One for
  a view is only watched while that view is on screen: see
  [Where and when it opens](popup-card.md#where-and-when-it-opens).
- **Changes are immediate**: when you save the library, the other open
  dashboards use the new version without a reload.

## It doesn't open on my other dashboards

1. Open the library and look at the address: it must be
   `…/more-info-popups/…`. If it has any other name, it is a normal dashboard.
   [Create it again](#by-hand) with the right URL; you can move the popups with
   **Cut** and **Paste**.
2. The popup has **Replace the entity's more-info** on, and an **Entity** or a
   filter that the entity passes.
3. There is no closer popup for that entity, on the view or on the dashboard.
4. Its **Visibility** tab has no condition that is not met.
5. You are on a dashboard, not in Settings, History or Activity.
