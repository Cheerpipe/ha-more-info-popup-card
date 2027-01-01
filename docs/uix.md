# UIX theming

[← Documentation index](README.md)

[UIX](https://github.com/Lint-Free-Technology/uix) (the successor of card-mod)
styles every piece of this project with its usual keys. They have been checked
with UIX 10. `card_mod:` works wherever `uix:` does, and without UIX neither of
them does anything.

| To style                                      | Write `uix:` in        |
| --------------------------------------------- | ---------------------- |
| A card, on any page of the popup              | The card               |
| The popup: its window, its title, its buttons | The popup              |
| The popup while one of its pages is open      | The page               |
| All the popups                                | A [theme](#theme-keys) |

> These examples are not captured: the images of this documentation are of Home
> Assistant without UIX styles.

## Cards

All the cards (the ones in the popup, the state card and the controls card) take
the usual `uix:` key, applied by UIX like on any native card.

```yaml
type: custom:more-info-controls-card
controls:
  - entity: switch.ac
  - entity: fan.living_room_fan
    attribute: preset_mode
uix:
  style: |
    ha-control-select-menu, .chip {
      --control-select-menu-background-color: var(--primary-color);
      --control-select-menu-background-opacity: 0.15;
      --control-select-menu-border-radius: 24px;
    }
```

The state and controls cards are made of native controls, with their variables.
Home Assistant sets them on each control, so they have to be set there too, not
on `ha-card`:

| Piece                       | Selector                              | Variables                                                                                                         |
| --------------------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Selects and the other chips | `ha-control-select-menu, .chip`       | `--control-select-menu-background-color`, `-background-opacity`, `-border-radius`, `-height`, `-padding`          |
| Command buttons             | `ha-control-button`                   | `--control-button-background-color`, `-background-opacity`, `-icon-color`, and `-border-radius` with `!important` |
| Big slider of a light       | `ha-state-control-light-brightness $` | In `ha-control-slider`, with `!important`: `--control-slider-thickness`, `-border-radius`, `-color`               |
| Big switch                  | `ha-state-control-toggle $`           | In `ha-control-switch`, with `!important`: `--control-switch-thickness`, `-border-radius`, `-on-color`            |
| Appliance                   | `:host`                               | See [Appliances](#appliances)                                                                                     |

To style only one chip, use its place: `.chip:nth-child(2)`, or
`ha-control-select-menu:nth-child(2)` for a select, is the second one. Command
buttons and hidden items don't count.

The big slider and the big switch are inside another element, which takes a path with `$`:

```yaml
type: custom:more-info-state-card
entity: light.bed_light
uix:
  style:
    ha-state-control-light-brightness $: |
      ha-control-slider {
        --control-slider-thickness: 80px !important;
        --control-slider-border-radius: 16px !important;
      }
```

## Appliances

The [washing machine, the dryer and the dishwasher](state-card.md#appliance) of the
state card can be changed in three ways, from the simplest to the one that reaches
everything: with variables, with images of your own, or with CSS for any of their
parts and animations. Your styles win over the ones of the card, without
`!important`.

### Colors

They are variables, so they also work in a theme, without UIX. They go over `color`
and `color_off`:

| Variable                      | Color of                                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------- |
| `--appliance-accent-color`    | What tells the state, in every drawing but the error                                  |
| `--appliance-<drawing>-color` | The same in one drawing, like `--appliance-drying-color` or `--appliance-error-color` |
| `--appliance-base-color`      | The grey of the machine                                                               |
| `--appliance-body-color`      | The inside of the machine, white in a light theme                                     |

`<drawing>` is one of [this list](state-card.md#appliances-with-other-states).

```yaml
type: custom:more-info-state-card
entity: sensor.washer
control: appliance
appliance: washer
uix:
  style: |
    :host {
      --appliance-washing-color: gold;
      --appliance-base-color: slategray;
    }
```

In a theme they are for all the appliances, and have no `--`:

```yaml
my_theme:
  appliance-accent-color: "#00897b"
  appliance-body-color: "#fafafa"
```

### Your own images

An image takes the place of the whole drawing: an SVG, a PNG, a WebP or an animated
GIF. Put the files in the `www` folder of Home Assistant, which is `/local/` here:

| Variable                      | Image for                                                             |
| ----------------------------- | --------------------------------------------------------------------- |
| `--appliance-image`           | Every state                                                           |
| `--appliance-<drawing>-image` | One drawing, like `--appliance-washing-image`. It wins over the other |

```yaml
type: custom:more-info-state-card
entity: sensor.washer
control: appliance
appliance: washer
uix:
  style: |
    :host {
      --appliance-image: url("/local/washer.svg");
      --appliance-washing-image: url("/local/washer-washing.gif");
    }
```

Without `--appliance-image`, the states that have no image of their own keep the
drawing of the card. An image fits in a square of 200 pixels, and has its own colors.
These variables work in a theme too.

### Your own icon, in the color of the state

An SVG of one color, like an icon, can be painted by the card. Hide the drawing and use
the image as a mask. `--accent` is the color of the state:

```yaml
type: custom:more-info-state-card
entity: sensor.washer
control: appliance
appliance: washer
uix:
  style:
    more-info-popup-appliance-control $: |
      svg {
        visibility: hidden;
      }
      .image {
        background: var(--accent);
        mask: url("/local/washer.svg") center / 60% no-repeat;
      }
      .washing .image {
        animation: beat 2s ease-in-out infinite;
      }
      @keyframes beat {
        50% {
          opacity: 0.4;
        }
      }
```

### Parts and animations

The drawing is inside `more-info-popup-appliance-control $`. Around it there is a
`.drawing` with two more classes: the appliance (`.washer`, `.dryer`, `.dishwasher`, or
`.unknown`) and the drawing of now (`.washing`, `.drying`…). Every part is always
there, and its drawing shows it and moves it.

| Selector                                        | Part                                                                       |
| ----------------------------------------------- | -------------------------------------------------------------------------- |
| `.machine`                                      | The whole machine                                                          |
| `.glow`                                         | The circle behind                                                          |
| `.led`                                          | The light of the panel                                                     |
| `.drum`, `.clothes`, `.spun`                    | The drum, the clothes, and the drum when it spins (washer and dryer)       |
| `.plates`                                       | The plates (dishwasher)                                                    |
| `.water`, `.level`, `.wave`                     | The water, its height and its surface                                      |
| `.bubbles circle`, `.drops path`                | The bubbles and the drops                                                  |
| `.sun`, `.rays`, `.core`                        | Drying: the sun, its rays and its center                                   |
| `.steam`, `.threads`, `.fog`                    | Steam: its lines and the fog behind                                        |
| `.cool`, `.flake`, `.snow path`                 | Cooling: the big snowflake and the small ones                              |
| `.shirt`, `.arrows`                             | `wrinkle`: the shirt and the arrows around it (dryer)                      |
| `.scan`                                         | The arc that turns around the door while it weighs the load                |
| `.clock`, `.hand`, `.pause`, `.check`, `.alert` | Delayed start, paused, finished and error                                  |
| `.shake`                                        | The lines at the sides while it spins                                      |
| `.line`, `.body`, `.fill`                       | Inside all of them: what is a line, a filled shape or a color without line |
| `.image`                                        | Your own image                                                             |

The colors of the moment are `--accent` (the state) and `--base` (the machine). To
stop all the animations:

```yaml
type: custom:more-info-state-card
entity: sensor.washer
control: appliance
appliance: washer
uix:
  style:
    more-info-popup-appliance-control $: |
      svg * {
        animation: none;
      }
```

To change some, write the appliance or the drawing before the part, and only what is
different. Here the sun is slower, there are no bubbles, and the plates turn with an
animation that the card does not have:

```yaml
type: custom:more-info-state-card
entity: sensor.dishwasher
control: appliance
appliance: dishwasher
uix:
  style:
    more-info-popup-appliance-control $: |
      .drying .rays {
        animation-duration: 60s;
      }
      .washing .bubbles {
        display: none;
      }
      .washing .plates {
        transform-origin: 120px 134px;
        animation: my-plates 6s linear infinite;
      }
      @keyframes my-plates {
        to {
          transform: rotate(360deg);
        }
      }
```

The drawing measures 240 × 240, and 120, 134 is the center of the door. For someone who
asks their device for less motion, nothing in the drawing moves, not even your
animations; an animated image does.

To style the control in a popup for all its cards, see [Inside the cards](#inside-the-cards).

## The popup

`uix:` on the popup card styles the popup it opens, on any of its pages. `:host`
is the popup, so the variables of the native dialog work directly:

```yaml
type: custom:more-info-popup-card
popup_id: living_room
uix:
  style: |
    :host {
      --ha-dialog-surface-background: rgba(20, 20, 30, 0.85);
      --ha-dialog-surface-backdrop-filter: blur(12px);
      --ha-dialog-border-radius: 32px;
    }
    .title .main {
      color: var(--primary-color) !important;
    }
cards:
  - type: tile
    entity: light.bed_light
```

The selectors can count on these parts:

| Selector                                             | Part                                                      |
| ---------------------------------------------------- | --------------------------------------------------------- |
| `:host`                                              | The popup                                                 |
| `:host([data-page="…"])`                             | The popup while that page is open                         |
| `ha-adaptive-dialog`, `ha-dialog`, `ha-bottom-sheet` | Its window: `mode: auto`, `dialog` and the two sheets     |
| `.title .main`, `.title .breadcrumb`                 | The texts of the header                                   |
| `ha-icon-button[data-page="…"]`                      | The button of a page                                      |
| `ha-dropdown-item[data-page="…"]`                    | The same button when it does not fit and is in the ⋮ menu |
| `ha-icon-button[slot$="avigationIcon"]`              | The button that closes the popup                          |
| `ha-icon-button-prev`                                | The ← button                                              |
| `ha-dropdown > ha-icon-button`                       | The button of the ⋮ menu                                  |
| `.content`                                           | What is under the header                                  |
| `.body`                                              | The cards, with the margin around them                    |
| `.zone-header`, `.zone-main`, `.zone-footer`         | The zones of `layout: zones`                              |

`data-page` is the `id` of the page, `history` or `settings`. Give an `id` to the
pages that you style: it is empty for a page without it.

The popup's own rules come after the ones of UIX: if one of yours does nothing,
add `!important`, as in the title above.

### Inside the cards

Paths with `$` start at the window of the popup. They are looked for again each
time the popup shows something else. UIX only goes on from the first element that
matches each step; `$$` looks for all of them:

```yaml
type: custom:more-info-popup-card
popup_id: tiles
uix:
  style:
    .body $$ hui-tile-card $: |
      ha-card {
        --ha-card-border-radius: 24px;
      }
cards:
  - type: tile
    entity: light.bed_light
  - type: tile
    entity: light.ceiling_lights
```

The corners of a sheet are also inside: `ha-bottom-sheet` has its own variable,
and with `mode: auto` it is in `ha-adaptive-dialog`.

```yaml
type: custom:more-info-popup-card
popup_id: corners
uix:
  style:
    .: |
      ha-bottom-sheet {
        --ha-bottom-sheet-border-radius: 40px !important;
      }
    $: |
      ha-bottom-sheet {
        --ha-bottom-sheet-border-radius: 40px !important;
      }
cards:
  - type: tile
    entity: light.bed_light
```

### Templates

Besides the variables of UIX (`user`, `browser`, `hash`, `panel`), the templates
of a popup have:

| Variable          | Value                                                                                                                       |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `config`          | The popup. `config.entity` is its entity, also in a popup for [several entities](popup-card.md#one-popup-for-many-entities) |
| `params.popup_id` | Its `popup_id`                                                                                                              |
| `page`            | Only for a page, in its `uix:` and in its theme key: its config, like `page.id`. `page.name` is there even if it has none   |

## The pages

A [page](popup-card.md#pages) has its own `uix:`, applied while it is open. Its
selectors reach the whole popup, like the ones of the popup, and win over them.
The button that opens the page is only on screen while it is closed, so its style
goes in the popup:

```yaml
type: custom:more-info-popup-card
popup_id: ecobee
entity: climate.ecobee
cards:
  - type: custom:more-info-state-card
    entity: climate.ecobee
pages:
  - id: air
    name: Air
    icon: mdi:air-filter
    cards:
      - type: tile
        entity: fan.living_room_fan
      - type: tile
        entity: sensor.outside_humidity
    uix:
      style: |
        :host {
          --ha-dialog-surface-background: #e0f7fa;
        }
        .title .main {
          color: teal !important;
        }
        .body {
          padding: 8px !important;
        }
  - history
  - settings
uix:
  style: |
    ha-icon-button[data-page="air"] {
      position: relative;
      color: {{ 'teal' if is_state('fan.living_room_fan', 'on') else 'inherit' }};
    }
    ha-icon-button[data-page="air"]::after {
      content: "{{ states('sensor.outside_humidity') | round(0) }}";
      position: absolute;
      top: 4px;
      inset-inline-end: 0;
      padding: 0 4px;
      border-radius: 8px;
      font-size: 10px;
      color: white;
      background: teal;
    }
    :host([data-page="history"]) .title .main {
      color: var(--secondary-text-color);
    }
```

- `history` and `settings` have no `uix:` of their own. Style them from the popup,
  with `:host([data-page="history"])`.
- Paths with `$` start at the content of the page (`.content`), so they don't reach
  the inside of the header.
- The `theme` of a page is for its content. The window keeps the popup's.
- To show a button only when something happens, a page has its own
  [conditions](popup-card.md#pages), without UIX. To never show it, use
  [`show_button: false`](popup-card.md#a-page-without-a-button).

## Popups opened inside another

A popup opened inside another is shown in the window of the first one, which keeps
its styles. Its own `uix:` is added to them while it is on screen, and so is the
one of its pages. There, the paths with `$` start under the header
(`.content-wrapper`), and the `theme` is only for what is there.

## Theme keys

In a theme with `uix-theme: <theme name>`:

| Key                                                          | Applies to                                                                                                                     |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `uix-more-info-popup` / `uix-more-info-popup-yaml`           | Every popup of this card                                                                                                       |
| `uix-more-info-popup-page` / `uix-more-info-popup-page-yaml` | The pages of your own of every popup, while they are open                                                                      |
| `uix-more-info` / `uix-more-info-yaml`                       | The native more-info **and** every popup, so both match                                                                        |
| `uix-dialog` / `uix-dialog-yaml`                             | The dialogs of Home Assistant, but not the native more-info, **and** every popup, with the class `type-more-info-popup-dialog` |
| `uix-card` / `uix-card-yaml`                                 | Every card, including the state and controls cards                                                                             |

```yaml
my_theme:
  uix-theme: my_theme
  uix-more-info-popup-yaml: |
    .: |
      :host {
        --ha-dialog-surface-background: var(--primary-background-color);
      }
  uix-more-info-popup-page-yaml: |
    .: |
      .title .main {
        color: var(--primary-color) !important;
      }
```

They work in all the modes, on a phone and on a computer. The most specific one
wins: the `uix:` of the page, the one of the popup, `uix-more-info-popup`,
`uix-more-info` and `uix-dialog`. `config.entityId`, the name of the entity in the
native more-info, also works in the templates of `uix-more-info`.

If the view has a theme of its own, the popups opened there have it, and these keys
are read from that theme. UIX does the same with the native more-info.

## In the editor

`uix:` is written in the code editor. The visual one keeps it in the popup, the
pages and the cards, whatever is changed there. The preview has the styles of the
popup and of the page being edited, but not the ones of the theme keys of the
popup, and in a popup for several entities `config.entity` is empty in the popup's
own templates. **Test popup** has them all.
