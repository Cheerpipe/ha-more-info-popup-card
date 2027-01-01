# Visual editor

[← Documentation index](README.md)

Popups are edited in Home Assistant's own card editor, with the same tools you
use for a dashboard section. Nothing needs YAML, except renaming select options.

## In the dashboard

In edit mode every popup shows as a placeholder with its id, its number of
cards and an eye icon (it is invisible when you leave edit mode). A section that
only holds popups disappears completely outside edit mode.

![Placeholders in edit mode](images/editor_placeholders.png)

## Popup options

Click a placeholder to open the editor. The popup options are grouped like the
tile card editor: **General** (id, entity, title, icon, where it works),
**Appearance**, **Behavior**, **Open and close automatically** and **Pages**. The preview on the right shows the popup
surface itself, with the buttons of its header.

![Editor: general options](images/editor_form.png)

![Editor: appearance options](images/editor_appearance.png)

**Where it works** decides if the popup is for the view, the whole dashboard or
every dashboard: [Where a popup works](scopes.md) explains each one.

### A popup for many entities

With **Replace the entity's more-info** on, **Behavior → Also for these
entities** chooses them: integration, domain, area, label, an entity ID pattern, a
list, and the exceptions.

![Editor: entities of a template popup](images/scope_match.png)

The cards of such a popup show the entity you open. While you edit, they use an
**example entity**, which you can change above the cards. In the entity picker of
a card, choose **The entity that is opened** (`entity: this` in YAML). If a card
has a fixed entity, a notice says so, and has a button to change it.

## Open and close automatically

The conditions that open the popup by itself, with the same editor as in the
**Visibility** tab of a card. The mark on each one says whether it is met now.
Without conditions, the popup only opens by hand.

![Editor: open and close automatically](images/editor_open_when.png)

- **Close it when they are no longer met** is there once there are conditions.
- **Close automatically after inactivity** also works in a popup that you open.
- **When it closes** performs an action when someone closes the popup. It should
  turn off what opens it: with a toggle helper, **Turn off on close** writes that
  action for you.
- **Test popup** opens the popup without its conditions, and does not perform the
  action.

While you edit the dashboard no popup opens by itself. Examples, and what to know
with several screens:
[Opening and closing by itself](popup-card.md#opening-and-closing-by-itself).

## Pages

**Pages** has the buttons at the top of the popup: History and Settings of the
entity, and pages of your own. It is the same list as in **Edit sidebar**:

- drag a page to change the order of its button;
- the eye hides History or Settings, and brings them back;
- **Add page** creates one of your own and opens it. The pencil edits it, and the
  bin deletes it, with **Undo**;
- the pencil of History and Settings has the conditions to show them. Below the
  name of each page, **Visibility** says that it has conditions;
- **Show the ⋮ menu** is below the list.

![Editor: pages](images/editor_pages.png)

A page is edited in the same place as the popup, with a ← back arrow. It has a
name and an icon, and for its cards the same options and the same grid as the
popup. The preview shows that page, and **Test popup** opens the popup on it.

![Editor: one page](images/editor_page.png)

- An empty page offers **Start from the entity's history**: it adds the history
  and the activity as cards that you can change, and hides the original page.
- **Link** has the ID to open the popup on that page: `#popup_id/page_id`. Turn off
  **Show its button in the popup** for a page that is only opened with that link; the
  list of pages then says **No button**.
- To move a card to another page, cut it and paste it there.
- The size and the behavior are the same for all the pages, so the popup doesn't
  change its shape when you go from one to another.

The **Visibility** tab is the one of any card, with its current visibility and the
native conditions editor. While the conditions are not met, the page is not there:
neither its button nor its link. The preview always shows the page you edit; **Test
popup** uses the real conditions and, if the page is hidden, opens the main one and
says why.

![Editor: visibility of a page](images/editor_page_visibility.png)

A popup without an entity has no History, Settings or ⋮ menu to show, only its own
pages.

## Start from the native more-info

An empty popup with an entity offers the cards that make up the dialog of Home
Assistant for that entity. **Add native controls** adds them all:

![Start from the native more-info](images/editor_native_start.png)

The popup now looks the same as the native dialog. What you get are copies made
of normal cards: a state card with the main control and a **single** controls
card with the chips, in the native order (plus history, activity and the members
of a group, where the dialog has them). Remove, move or edit any of them, and add
your own chips to the same controls card so they sit together.

| Your popup                                | What the editor offers                                                                                          |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Empty, with an entity                     | Everything, highlighted                                                                                         |
| Empty, without entity                     | A field to choose the entity to start from                                                                      |
| Has the state card, but not all the chips | Only the missing chips, one by one or all at once. They go to the controls card you have, in their native place |
| Has `control: more_info`                  | **Split into parts**: the same controls, as cards that you can edit                                             |
| Only has cards of your own                | Nothing on its own. **Add native controls** is next to **Test popup**                                           |

![Missing native controls](images/editor_native_missing.png)

- Nothing is added without a click, and every click has **Undo**.
- A control is never offered twice: the editor looks at all the cards of the
  popup, also inside stacks, in the header and footer and on its pages, and at the
  features of tile cards.
- **Ignore** hides the offer, and what you remove is not offered again. This is
  remembered in your browser, not in the YAML. **Add native controls**, next to
  **Test popup**, brings it back.
- In a popup for many entities, the cards are saved with `entity: this` and have
  the chips of all of them. Each entity shows the ones it has.

The same suggestions are at the top of **+** (add card) and in the editor of the
state and controls cards.

### Suggestions of Home Assistant

In a dashboard, **Add card → By entity** suggests three cards of this project for
the entity you choose: the popup with the native controls already in it (it
replaces the more-info of that entity), the state card and the controls card. For
the state sensor of a washing machine, a dryer or a dishwasher, the state card has
its [drawing](state-card.md#appliance), with the sensor of the time left when its
device has one.

![Suggestions of Home Assistant](images/suggestions.png)

## Cards of the popup

Below the options, the popup's cards are a real sections grid in edit mode:

- drag a card to reorder it;
- click a card to edit it (inline, with a ← back arrow);
- **+** adds a card with the native card picker;
- **Test popup** opens the real popup with the unsaved configuration.

![Editor: popup cards](images/editor_grid.png)

The ⋮ menu of each card has the native entries. **Copy** and **Cut** use the same
clipboard as the dashboard, so cards can move between the dashboard and any popup.
**Delete** and **Cut** show an undo notice inside the editor.

![Editor: card menu](images/editor_card_menu.png)

After **Copy**, the card picker offers **Paste from clipboard** first:

![Editor: paste from clipboard](images/editor_picker.png)

### Header, main and footer

With **Layout → Header, main and footer** (`layout: zones`), the cards area
becomes a frame with the three zones. Each zone shows its own vertical and
horizontal alignment (and minimum height for the header and footer) next to
its grid, its own **+**, and cards can be dragged from one zone to another.

### Panel

**Layout → Panel (single card)** (`layout: panel`) gives the whole popup to one
card. It can only be chosen with one card at most; with more it is disabled, and
the text below says how many the popup has.

![Editor: panel disabled with several cards](images/editor_panel_disabled.png)

- The options without effect on a panel (grid width, alignment and borders) are
  hidden. Their values come back with another layout.
- With its card in place there is no **+**, like in the panel view of a
  dashboard. To add more cards, choose another layout first.
- If the popup ends up with more cards (duplicated, pasted or in YAML), nothing
  is lost: they are shown as **One zone**, and a warning says so. With one card
  again, it is a panel again.

## Editing a card inside the popup

Every child card gets the native **Config / Visibility / Layout** tabs. The
Layout tab sizes the card on the popup grid (12 columns, or 24 with
`column_span: 2`). The toolbar has the code editor toggle, duplicate, copy, cut
and delete.

The controls card is edited as a native reorderable list. Each row says the
item's type, its attribute and whether it has visibility conditions:

![Editor: controls list](images/editor_controls_list.png)

An item opens in place, with a back arrow like the rows of the entities card
editor, and its form only has the fields its type uses: options and a custom
action for a select; minimum, maximum and step for a number; secondary text,
tap action and chevron for an action. The value field shows once a custom
action is set:

![Editor: control item](images/editor_control_item.png)

Below the form, every item has the same **Visibility** editor as a card's
Visibility tab: its current visibility, and the native conditions editor with
every condition type of your Home Assistant version:

![Editor: control visibility](images/editor_control_visibility.png)

The state card form also follows the config: icons for the toggle, trigger and
push controls; Cancel for scripts; the push button shape for `push`; the remote
options for media players (the remote picker on every media player, the rest
once there is a remote: Key preset names the preset it found, the remote device
shows for Harmony and Broadlink, and keys set in YAML are listed).

> Options with their own names or icons (`{value, name, icon}`) can only be
> edited in YAML; the form switches to the code editor for them.
