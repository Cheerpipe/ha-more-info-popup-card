import type { HomeAssistant } from "../src/ha/types";

type Condition = Record<string, any>;

/** Answers of the server to the templates: undefined until it has one. */
export const templates = new Map<string, boolean>();

const cards = new Set<FakeHuiCard>();

/** The server answers a template, or its answer changes. */
export const answer = (template: string, result: boolean) => {
  templates.set(template, result);
  cards.forEach((card) => card.evaluate());
};

/** How many are being watched. */
export const watched = () => cards.size;

/**
 * Stand-in for HA's `hui-card`: `hidden` while its conditions are not met or
 * the server has not said, with `entity` for the ones that don't name one.
 */
export class FakeHuiCard extends HTMLElement {
  public config?: { entity?: string; visibility: Condition[] };

  /** The entity counts from the first update on, as in `hui-card`. */
  private _entity?: string;

  private _hass?: HomeAssistant;

  public updateComplete = Promise.resolve()
    .then(() => this.evaluate())
    .then(() => {
      this._entity = this.config?.entity;
      this.evaluate();
    });

  public load() {}

  public set hass(hass: HomeAssistant) {
    this._hass = hass;
    this.evaluate();
  }

  public connectedCallback() {
    cards.add(this);
  }

  public disconnectedCallback() {
    cards.delete(this);
  }

  private _met(condition: Condition): boolean | undefined {
    if (condition.condition === "template") {
      return templates.get(condition.value_template);
    }
    if (condition.condition === "not") {
      const met = this._all(condition.conditions);
      return met === undefined ? undefined : !met;
    }
    const entity = condition.entity ?? this._entity;
    if (!entity) return false;
    const state = this._hass?.states[entity]?.state;
    return state === undefined ? undefined : state === condition.state;
  }

  private _all(conditions: Condition[]): boolean | undefined {
    const results = conditions.map((condition) => this._met(condition));
    if (results.includes(false)) return false;
    return results.includes(undefined) ? undefined : true;
  }

  public evaluate() {
    if (!this.config || !this.isConnected) return;
    const hidden = this._all(this.config.visibility) !== true;
    if (hidden === this.hidden) return;
    this.hidden = hidden;
    this.dispatchEvent(
      new CustomEvent("card-visibility-changed", {
        detail: { value: !hidden },
        bubbles: true,
        composed: true,
      }),
    );
  }
}
