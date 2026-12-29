// Contains code derived from the Home Assistant frontend, licensed under the
// Apache License 2.0. This file has been modified. See NOTICE and
// LICENSE-APACHE in https://github.com/Cheerpipe/ha-more-info-popup-card

/**
 * Layout of the grid of a popup zone. `hui-grid-section` lays its cards on a
 * fixed 12-column grid inside its shadow root:
 *
 * - `horizontal_align`: a row that does not fill every column always starts on
 *   the left. The grid becomes a wrapping flex row with the same column widths
 *   and gaps, which can be centered or right-aligned.
 * - `layout: panel`: its card is as tall as its rows. It takes the whole popup
 *   instead, without border, like in `hui-panel-view`. That view is not used,
 *   nor its `layout` of the cards: there the map card has a list over it and
 *   changes the URL of the page.
 *
 * It also tells the state card when it is the last one on screen: the native
 * more-info has another space there than before the next block.
 */
import type { HorizontalAlign } from "./config";

const ATTR = "popup-align";
const PANEL = "popup-panel";

const SHEET_CSS = `
  .card:not(:has(~ .card:not(.hidden) > :not([hidden]))) {
    --more-info-last-card: 1;
  }
  :host([${ATTR}]) .container {
    display: flex;
    flex-wrap: wrap;
  }
  :host([${ATTR}="center"]) .container {
    justify-content: center;
  }
  :host([${ATTR}="right"]) .container {
    justify-content: flex-end;
  }
  :host([${ATTR}]) .card {
    flex: 0 0 auto;
    box-sizing: border-box;
    width: calc(
      (100% + var(--column-gap)) *
        min(var(--column-size, 1), var(--grid-column-count)) /
        var(--grid-column-count) - var(--column-gap)
    );
  }
  :host([${ATTR}]) .card.full-width {
    width: 100%;
  }
  /* "Add card" button of the editor preview (3 columns wide) */
  :host([${ATTR}]) .add {
    flex: 0 0 auto;
    width: calc(
      (100% + var(--column-gap)) * 3 / var(--grid-column-count) -
        var(--column-gap)
    );
  }
  /* layout: panel. The card is at least as tall as the popup: with a number of
     rows it scrolls inside, and with rows: auto it can grow. */
  :host([${PANEL}]) {
    flex: 1 1 auto;
    min-height: 0;
    /* hui-panel-view.ts */
    --restore-card-border-radius: var(
      --ha-card-border-radius,
      var(--ha-border-radius-lg)
    );
    --restore-card-border-width: var(--ha-card-border-width, 1px);
    --restore-card-box-shadow: var(--ha-card-box-shadow, none);
  }
  :host([${PANEL}]) ha-sortable {
    display: contents;
  }
  :host([${PANEL}]) .container {
    width: 100%;
    margin: 0;
  }
  :host([${PANEL}]) .container:not(.edit-mode) {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-height: 0;
  }
  :host([${PANEL}]) .container:not(.edit-mode) > .card {
    flex: 1 0 auto;
    --ha-card-border-radius: var(--ha-border-radius-square);
    --ha-card-border-width: 0;
    --ha-card-box-shadow: none;
  }
  :host([${PANEL}])
    .container:not(.edit-mode)
    > .card:not(.fit-rows, .hidden) {
    display: flex;
    flex-direction: column;
  }
  :host([${PANEL}])
    .container:not(.edit-mode)
    > .card:not(.fit-rows)
    > hui-card {
    flex: 1 0 auto;
  }
  /* A card with a max-width of its own is centered. As a flex item, that limit
     also applies to the native cards that are inline. */
  :host([${PANEL}])
    .container:not(.edit-mode)
    > .card
    > hui-card:not([hidden]) {
    display: flex;
    justify-content: center;
  }
  :host([${PANEL}]) .container:not(.edit-mode) > .card > hui-card > * {
    flex: 1 1 0;
    min-width: 0;
  }
  /* Its rows are the height it has in a dialog that fits its content. */
  :host([${PANEL}]) .container:not(.edit-mode) > .card.fit-rows {
    flex: 1 1
      calc(
        var(--row-size, 1) * (var(--row-height) + var(--row-gap)) -
          var(--row-gap)
      );
    height: auto;
    min-height: 0;
  }
  /* A definite height, for the "height: 100%" of the cards. */
  :host([${PANEL}]) .container:not(.edit-mode) > .card.fit-rows > hui-card {
    position: absolute;
    inset: 0;
  }
  /* hui-stack-card.ts: the cards of a stack keep their border. */
  :host([${PANEL}])
    :is(hui-vertical-stack-card, hui-horizontal-stack-card, hui-grid-card) {
    --ha-card-border-radius: var(--restore-card-border-radius);
    --ha-card-border-width: var(--restore-card-border-width);
    --ha-card-box-shadow: var(--restore-card-box-shadow);
  }
  /* Editor: a panel has one card, as in hui-panel-view. */
  :host([${PANEL}]) .card ~ .add {
    display: none;
  }
`;

let sheet: CSSStyleSheet | undefined;

interface SectionLayout {
  align: HorizontalAlign;
  panel: boolean;
}

const layOutGrid = (grid: Element, { align, panel }: SectionLayout) => {
  const root = grid.shadowRoot;
  if (!root) return false;
  sheet ??= new CSSStyleSheet();
  if (!sheet.cssRules.length) sheet.replaceSync(SHEET_CSS);
  if (!root.adoptedStyleSheets.includes(sheet)) {
    root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
  }
  if (align === "left" || panel) grid.removeAttribute(ATTR);
  else grid.setAttribute(ATTR, align);
  grid.toggleAttribute(PANEL, panel);
  return true;
};

type UpdatingElement = HTMLElement & { updateComplete?: Promise<unknown> };

const gridOf = (section: HTMLElement) =>
  section.querySelector<UpdatingElement>("hui-grid-section");

const observers = new WeakMap<HTMLElement, MutationObserver>();
const layouts = new WeakMap<HTMLElement, SectionLayout>();

/**
 * Applies `align` or `panel` to the grid rendered by `section` (`hui-section`
 * renders in its light DOM and replaces the grid when its config changes).
 */
export const setSectionLayout = (
  section: HTMLElement,
  align: HorizontalAlign,
  panel = false,
): void => {
  layouts.set(section, { align, panel });
  const apply = () => {
    const grid = gridOf(section);
    if (!grid) return;
    if (!layOutGrid(grid, layouts.get(section)!)) {
      // Not rendered yet: its shadow root appears on the first update.
      void grid.updateComplete?.then(() =>
        layOutGrid(grid, layouts.get(section)!),
      );
    }
  };
  if (!observers.has(section)) {
    const observer = new MutationObserver(apply);
    observer.observe(section, { childList: true });
    observers.set(section, observer);
  }
  apply();
};

/** The box of the panel's card, once `section` has drawn it. */
export const panelCardBox = async (
  section: UpdatingElement,
): Promise<Element | null> => {
  await section.updateComplete;
  const grid = gridOf(section);
  await grid?.updateComplete;
  return grid?.shadowRoot?.querySelector(".card") ?? null;
};
