import { html, render } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { beforeEach, describe, expect, it } from "vitest";
import type { PopupCardConfig } from "../src/config";
import { MoreInfoPopupCardEditor } from "../src/editor/popup-card-editor";
import { cardPath, VIRTUAL_VIEW_INDEX } from "../src/editor/virtual-lovelace";
import type {
  HomeAssistant,
  Lovelace,
  LovelaceCardConfig,
  LovelaceSectionConfig,
} from "../src/ha/types";

/** The clipboard of Home Assistant, as its `@storage` decorator keeps it. */
let clipboard: LovelaceCardConfig | undefined;

/** `hui-view`, never drawn: what it does with the card actions. */
class FakeView extends HTMLElement {
  public lovelace?: Lovelace;

  public __initialized?: boolean;

  constructor() {
    super();
    const at = (ev: Event) => {
      const { path } = (ev as CustomEvent<{ path: unknown[] }>).detail;
      const config = structuredClone(this.lovelace!.config);
      const cards = config.views[VIRTUAL_VIEW_INDEX]!.sections![
        path[3] as number
      ]!.cards as LovelaceCardConfig[];
      return { config, cards, index: path[5] as number };
    };
    this.addEventListener("ll-copy-card", (ev) => {
      const { cards, index } = at(ev);
      if (this.__initialized || clipboard === undefined) {
        clipboard = cards[index];
      }
    });
    this.addEventListener("ll-paste-card", (ev) => {
      const { config, cards, index } = at(ev);
      cards.splice(index + 1, 0, clipboard!);
      void this.lovelace!.saveConfig(config);
    });
  }
}

/** `hui-section` with its grid: a card is known by its object. */
class FakeSection extends HTMLElement {
  public static elementProperties = new Map([["path", {}]]);

  public lovelace?: Lovelace;

  public index = 0;

  private _keys = new WeakMap<object, number>();

  private _next = 0;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  public set config(config: LovelaceSectionConfig) {
    const key = (card: LovelaceCardConfig) => {
      if (!this._keys.has(card)) this._keys.set(card, this._next++);
      return this._keys.get(card);
    };
    // Drawn later, as Lit elements are.
    queueMicrotask(() =>
      render(
        html`<ha-sortable .rollback=${false}>
          <div>
            ${repeat(
              config.cards ?? [],
              key,
              (card) => html`<p class="card">${card.heading}</p>`,
            )}
            ${html`<button></button>`}
          </div>
        </ha-sortable>`,
        this.shadowRoot!,
      ),
    );
  }

  public get cards() {
    return [...this.shadowRoot!.querySelectorAll(".card")];
  }

  public get shown() {
    return this.cards.map((card) => card.textContent);
  }
}

const sortableOf = (section: FakeSection) =>
  section.shadowRoot!.querySelector("ha-sortable") as HTMLElement & {
    rollback: boolean;
  };

/** Drops a card in the last place of a section, like `ha-sortable`. */
const dragToEnd = async (from: FakeSection, index: number, to = from) => {
  const card = from.cards[index]!;
  card.dispatchEvent(
    new Event("pointerdown", { bubbles: true, composed: true }),
  );
  const placeholder = document.createComment("");
  if (sortableOf(from).rollback) card.after(placeholder);
  to.shadowRoot!.querySelector("button")!.before(card);

  const sections = from.lovelace!.config.views[0]!.sections!.map((section) => ({
    ...section,
    cards: [...section.cards!],
  }));
  const [moved] = sections[from.index]!.cards.splice(index, 1);
  sections[to.index]!.cards.push(moved!);
  void from.lovelace!.saveConfig({ views: [{ sections }] });

  if (placeholder.parentNode) placeholder.replaceWith(card);
  await Promise.resolve();
};

const headings = (...names: string[]) =>
  names.map((heading) => ({ type: "heading", heading }));

const open = async (patch: Partial<PopupCardConfig>) => {
  const editor = new MoreInfoPopupCardEditor();
  editor.hass = {
    language: "en",
    localize: (key: string) => key,
    states: {},
    entities: {},
    devices: {},
    areas: {},
  } as unknown as HomeAssistant;
  editor.setConfig({
    type: "custom:more-info-popup-card",
    popup_id: "popup",
    ...patch,
  } as PopupCardConfig);
  const inner = editor as unknown as Record<string, any>;
  // What the edit dialog does, and then the next update of the editor.
  editor.addEventListener("config-changed", (ev) => {
    editor.setConfig((ev as CustomEvent).detail.config);
    inner._syncSections();
  });
  inner._syncSections();
  const section = (zone: string): FakeSection => inner._sections.get(zone);
  for (const { id } of inner._zones) {
    const host = document.createElement("div");
    document.body.append(host);
    render(inner._renderGrid(id), host);
  }
  await Promise.resolve();
  const saved = () =>
    (inner._config.cards as LovelaceCardConfig[]).map((card) => card.heading);
  return { inner, section, saved };
};

describe("cards grid of the editor", () => {
  beforeEach(() => {
    clipboard = undefined;
    document.body.replaceChildren();
    if (customElements.get("hui-section")) return;
    customElements.define("hui-section", FakeSection);
    customElements.define("hui-view", FakeView);
  });

  it("pastes the last card that was copied", async () => {
    const { section, saved } = await open({ cards: headings("A", "B") });
    const run = (type: string, card: number) =>
      section("main").dispatchEvent(
        new CustomEvent(type, {
          bubbles: true,
          composed: true,
          detail: { path: cardPath(0, card) },
        }),
      );
    run("ll-copy-card", 0);
    run("ll-copy-card", 1);
    run("ll-paste-card", 1);
    expect(saved()).toEqual(["A", "B", "B"]);
  });

  it("leaves no ghost of a card dropped in the last place", async () => {
    const { inner, section, saved } = await open({
      cards: headings("A", "B", "C"),
    });
    const main = section("main");
    await dragToEnd(main, 0);
    expect(saved()).toEqual(["B", "C", "A"]);
    expect(main.shown).toEqual(saved());
    await dragToEnd(main, 1);
    expect(main.shown).toEqual(["B", "A", "C"]);
    inner._undoLast();
    await Promise.resolve();
    expect(main.shown).toEqual(["B", "C", "A"]);
  });

  it("leaves no ghost in another zone", async () => {
    const { section, saved } = await open({
      layout: "zones",
      header: { cards: headings("H1", "H2") },
      cards: headings("A"),
    } as Partial<PopupCardConfig>);
    await dragToEnd(section("header"), 0, section("main"));
    expect(saved()).toEqual(["A", "H1"]);
    expect(section("main").shown).toEqual(["A", "H1"]);
    expect(section("header").shown).toEqual(["H2"]);
    await dragToEnd(section("main"), 1);
    expect(section("main").shown).toEqual(["A", "H1"]);
  });
});
