import { beforeEach, describe, expect, it } from "vitest";
import { buttonsUnder, shareFill, type FillCard } from "../src/popup-fill";

const TALL = 800;
/** What the native spaces add. */
const SPACES = 28;

let content: number;
let cards: FillCard[];

const wrap = (card: HTMLElement) => {
  const cell = document.createElement("div");
  cell.className = "card";
  const hui = document.createElement("hui-card");
  hui.append(card);
  cell.append(hui);
  return cell;
};

const make = (tag: string, values: Partial<FillCard> = {}) => {
  const card = Object.assign(document.createElement(tag), {
    popupFill: -1,
    popupJoined: undefined,
    ...values,
  }) as unknown as FillCard;
  cards.push(card);
  return card;
};

const state = (
  popupTakesButtons: FillCard["popupTakesButtons"] = "center",
  popupFills = true,
) => make("more-info-state-card", { popupFills, popupTakesButtons } as never);

const controls = (popupHasButtons = true) =>
  make("more-info-controls-card", { popupHasButtons } as never);

const section = (...items: HTMLElement[]) => {
  const grid = document.createElement("div");
  grid.append(...items.map(wrap));
  document.body.append(grid);
  return grid;
};

/** Free height, with the native spaces counted when they are there. */
const measure = () =>
  TALL - content - (cards.some((card) => card.popupJoined) ? SPACES : 0);

const share = () => shareFill(cards, measure);

beforeEach(() => {
  document.body.innerHTML = "";
  cards = [];
  content = 400;
});

describe("shareFill", () => {
  it("gives it all to a state card alone or with chips", () => {
    const card = state();
    const chips = controls(false);
    section(card, chips);
    share();
    expect(card).toMatchObject({ popupFill: 400, popupJoined: false });
    expect(chips).toMatchObject({ popupFill: 0, popupJoined: false });
  });

  it("centers the control and its buttons as one block", () => {
    const card = state();
    const buttons = controls();
    section(card, buttons);
    share();
    expect(card).toMatchObject({ popupFill: 186, popupJoined: true });
    expect(buttons).toMatchObject({ popupFill: 186, popupJoined: true });
  });

  it("leaves the buttons next to a control that stays at the top", () => {
    const card = state("top");
    const buttons = controls();
    section(card, buttons);
    share();
    expect(card.popupFill).toBe(0);
    expect(buttons.popupFill).toBe(372);
  });

  it("doesn't scroll just for the native spaces", () => {
    content = TALL - 10;
    const card = state();
    const buttons = controls();
    section(card, buttons);
    share();
    expect(card).toMatchObject({ popupFill: 0, popupJoined: false });
    expect(buttons).toMatchObject({ popupFill: 10, popupJoined: false });
  });

  it("keeps the spaces in a popup as tall as its content", () => {
    const card = state();
    const buttons = controls();
    section(card, buttons);
    shareFill(cards, () => 0);
    expect(card).toMatchObject({ popupFill: 0, popupJoined: true });
    expect(buttons).toMatchObject({ popupFill: 0, popupJoined: true });
  });

  it("gives it to the first card that takes it", () => {
    const row = state(undefined, false);
    const card = state();
    const other = state();
    section(row, card, other);
    share();
    expect(cards.map((item) => item.popupFill)).toEqual([0, 400, 0]);
  });

  it("forgets what it gave before", () => {
    const card = state();
    const buttons = controls();
    const grid = section(card, buttons);
    share();
    grid.lastElementChild!.remove();
    share();
    expect(card).toMatchObject({ popupFill: 400, popupJoined: false });
    expect(buttons).toMatchObject({ popupFill: 0, popupJoined: false });
  });
});

describe("buttonsUnder", () => {
  it("finds them in a section and in a stack", () => {
    const card = state();
    const buttons = controls();
    section(card, buttons);
    expect(buttonsUnder(card)).toBe(buttons);
    const stack = document.createElement("div");
    stack.append(card.parentElement!, buttons.parentElement!);
    document.body.append(stack);
    expect(buttonsUnder(card)).toBe(buttons);
  });

  it("skips hidden cards, but not the ones on screen", () => {
    const card = state();
    const other = document.createElement("hui-entities-card");
    const buttons = controls();
    const grid = section(card, other, buttons);
    expect(buttonsUnder(card)).toBeUndefined();
    other.parentElement!.setAttribute("hidden", "");
    expect(buttonsUnder(card)).toBe(buttons);
    other.parentElement!.removeAttribute("hidden");
    grid.children[1].classList.add("hidden");
    expect(buttonsUnder(card)).toBe(buttons);
  });

  it("leaves alone a card at its side", () => {
    const card = state();
    const buttons = controls();
    const grid = section(card, buttons);
    const rect = { top: 0, bottom: 300 } as DOMRect;
    for (const cell of grid.children) cell.getBoundingClientRect = () => rect;
    expect(buttonsUnder(card)).toBeUndefined();
  });

  it("needs a state card that takes them and buttons on screen", () => {
    const fixed = make("more-info-state-card", { popupFills: true } as never);
    section(fixed, controls());
    expect(buttonsUnder(fixed)).toBeUndefined();
    const card = state();
    section(card, controls(false));
    expect(buttonsUnder(card)).toBeUndefined();
  });
});
