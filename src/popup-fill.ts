/**
 * Free height of a full-height sheet. The native more-info centers the main
 * control in it, with its command buttons right under it, and leaves the chips
 * at the bottom (`.controls { flex: 1 }`). In a popup those are the cards of a
 * grid, which size to their content, so the popup shares out the height.
 */
import { CONTROLS_CARD_TYPE } from "./controls/card-types";

/** Fired by the cards that take part, when they are attached or change. */
export const POPUP_FILL_EVENT = "more-info-popup-fill";

/** A card that can take free height. */
export type FillCard = HTMLElement & {
  /** Extra height in px, set synchronously: it is measured right after. */
  popupFill: number;
  /** State card: its control takes the free height. */
  readonly popupFills?: boolean;
  /**
   * State card: the buttons of the next card go right under its control, which
   * is centered with them or stays at the top.
   */
  readonly popupTakesButtons?: "center" | "top";
  /** Controls card: it starts with command buttons. */
  readonly popupHasButtons?: boolean;
  /** Both: control and buttons are one block, with the native spaces. */
  popupJoined?: boolean;
};

const isHidden = (el: Element) =>
  el.classList.contains("hidden") ||
  el.hasAttribute("hidden") ||
  Boolean(el.querySelector(":scope > hui-card[hidden]"));

/**
 * The controls card whose buttons are under a state card: the next card on
 * screen, in a section (`.card > hui-card`) or in a stack (`hui-card`). Not one
 * at its side.
 */
export const buttonsUnder = (card: FillCard): FillCard | undefined => {
  if (!card.popupTakesButtons) return undefined;
  const wrapper = card.parentElement;
  const cell = wrapper?.parentElement?.classList.contains("card")
    ? wrapper.parentElement
    : wrapper;
  let next = cell?.nextElementSibling;
  while (next && isHidden(next)) next = next.nextElementSibling;
  const controls = next?.querySelector<FillCard>(
    `:scope > ${CONTROLS_CARD_TYPE}, :scope > hui-card > ${CONTROLS_CARD_TYPE}`,
  );
  if (!cell || !next || !controls?.popupHasButtons) return undefined;
  const bottom = cell.getBoundingClientRect().bottom;
  return next.getBoundingClientRect().top >= bottom - 1 ? controls : undefined;
};

/**
 * Gives the free height to the first state card that takes it. `measure` tells
 * how much there is once nothing has any (less than 0 when it scrolls), so a
 * popup as tall as its content never keeps an old one.
 */
export const shareFill = (
  cards: Iterable<FillCard>,
  measure: () => number,
): void => {
  const all = [...cards];
  for (const card of all) {
    card.popupFill = 0;
    card.popupJoined = false;
  }
  const pairs = new Map<FillCard, FillCard>();
  for (const card of all) {
    const buttons = buttonsUnder(card);
    if (buttons) pairs.set(card, buttons);
  }
  const join = (joined: boolean) =>
    pairs.forEach((buttons, card) => {
      card.popupJoined = joined;
      buttons.popupJoined = joined;
    });
  join(true);
  let free = Math.floor(measure());
  if (free < 0 && pairs.size) {
    // The native spaces don't fit: without them it may not have to scroll.
    join(false);
    free = Math.floor(measure());
  }
  const target = all.find((card) => card.popupFills);
  if (!target || free <= 0) return;
  const buttons = pairs.get(target);
  if (!buttons) {
    target.popupFill = free;
    return;
  }
  // Half over the control and half under its buttons: both stay centered.
  const centered = target.popupJoined && target.popupTakesButtons === "center";
  const over = centered ? free / 2 : 0;
  target.popupFill = over;
  buttons.popupFill = free - over;
};
