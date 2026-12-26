/**
 * Visibility conditions of something that is not a card (an item of the
 * controls card), evaluated by Home Assistant itself. The frontend keeps its
 * condition logic private (`validate-condition.ts`), but the `conditional`
 * card runs it with all its listeners (state, numeric state, screen, user,
 * time, location, and / or / not). A hidden `conditional` card around an
 * empty probe card reports the result: its `hidden` attribute, and
 * `card-visibility-changed` whenever it flips.
 */
import type { HomeAssistant, LovelaceCardConfig } from "./types";

/** Same shape as a card's `visibility` (the Visibility tab). */
export type VisibilityCondition = Record<string, unknown>;

export const VISIBILITY_PROBE_TYPE = "more-info-popup-visibility-probe";

/** Empty card shown by the probe while the conditions are met. */
class VisibilityProbeCard extends HTMLElement {
  public setConfig(): void {}

  public getCardSize(): number {
    return 0;
  }
}

if (!customElements.get(VISIBILITY_PROBE_TYPE)) {
  customElements.define(VISIBILITY_PROBE_TYPE, VisibilityProbeCard);
}

type ConditionalCard = HTMLElement & { hass?: HomeAssistant };

/** How long to wait for the `conditional` card chunk before giving up. */
const LOAD_TIMEOUT_MS = 8000;

/**
 * Watches one list of conditions. `onChange` gets the visibility each time
 * it changes. Until Home Assistant answers (or if it can't), the item counts
 * as visible, so a frontend change never hides things for good.
 */
export class VisibilityWatcher {
  private _card?: ConditionalCard;
  private _visible = true;
  private _hass?: HomeAssistant;
  private _stopped = false;

  /** Resolves with the first answer (or when there will be none). */
  public readonly ready: Promise<void>;

  public constructor(
    conditions: VisibilityCondition[],
    /** Where the hidden probe lives (must stay connected while watched). */
    container: HTMLElement,
    private readonly _onChange: (visible: boolean) => void,
  ) {
    this.ready = this._create(conditions, container);
  }

  public get visible(): boolean {
    return this._visible;
  }

  public set hass(hass: HomeAssistant | undefined) {
    this._hass = hass;
    if (this._card && hass) this._card.hass = hass;
  }

  public stop(): void {
    this._stopped = true;
    this._card?.remove();
    this._card = undefined;
  }

  private async _create(
    conditions: VisibilityCondition[],
    container: HTMLElement,
  ) {
    try {
      const helpers = await window.loadCardHelpers?.();
      if (!helpers?.createCardElement || this._stopped) return;
      const card = helpers.createCardElement({
        type: "conditional",
        conditions,
        card: { type: `custom:${VISIBILITY_PROBE_TYPE}` },
      }) as ConditionalCard;
      // Built-in cards outside the main chunk are defined once loaded.
      const loaded = await Promise.race([
        customElements.whenDefined(card.localName).then(() => true),
        new Promise<boolean>((resolve) =>
          setTimeout(() => resolve(false), LOAD_TIMEOUT_MS),
        ),
      ]);
      if (
        !loaded ||
        this._stopped ||
        card.localName !== "hui-conditional-card"
      ) {
        return;
      }
      card.addEventListener("card-visibility-changed", (ev) => {
        // Our own card's visibility is not affected.
        ev.stopPropagation();
        this._update();
      });
      this._card = card;
      if (this._hass) card.hass = this._hass;
      container.appendChild(card);
      await (card as unknown as { updateComplete?: Promise<unknown> })
        .updateComplete;
      this._update();
    } catch (err) {
      console.warn("[more-info-popup-card] Visibility not available", err);
    }
  }

  private _update() {
    const visible = !this._card?.hidden;
    if (visible === this._visible) return;
    this._visible = visible;
    this._onChange(visible);
  }
}

type HuiCard = HTMLElement & {
  hass?: HomeAssistant;
  config?: LovelaceCardConfig;
  load(): void;
  updateComplete: Promise<unknown>;
};

/**
 * Watches the conditions of something that behaves like a card (a page of a
 * popup), with the element that draws every card: a hidden `hui-card` around
 * the probe. So they mean the same as in the Visibility tab of a card, also
 * "Current entity" (a condition without `entity`), and one that can't be
 * evaluated counts as not met.
 *
 * `hui-card` is hidden too while Home Assistant has not answered (templates,
 * sun). A second one with the opposite conditions tells both cases apart: the
 * answer is known once one of them is shown.
 */
export class CardVisibilityWatcher {
  private _card?: HuiCard;

  private _opposite?: HuiCard;

  private _visible = false;

  private _started = false;

  private _resolve!: () => void;

  /** Resolves with the first answer; it may never come. */
  public readonly ready = new Promise<void>((resolve) => {
    this._resolve = resolve;
  });

  public constructor(
    conditions: VisibilityCondition[],
    /** What "Current entity" is. */
    entity: string | undefined,
    hass: HomeAssistant,
    /** Where the hidden cards live (must stay connected while watched). */
    private readonly _container: HTMLElement,
    private readonly _onChange: () => void,
  ) {
    if (!customElements.get("hui-card")) {
      // A frontend change never hides things for good.
      this._visible = true;
      this._resolve();
      return;
    }
    const create = (visibility: VisibilityCondition[]) =>
      this._create(
        {
          type: `custom:${VISIBILITY_PROBE_TYPE}`,
          ...(entity ? { entity } : {}),
          visibility,
        },
        hass,
      );
    this._card = create(conditions);
    this._opposite = create([{ condition: "not", conditions }]);
    // The entity counts from their first update on.
    Promise.all([
      this._card.updateComplete,
      this._opposite.updateComplete,
    ]).then(this._update);
  }

  /** The conditions are met, as far as is known. */
  public get visible(): boolean {
    return this._visible;
  }

  public set hass(hass: HomeAssistant) {
    if (this._card) this._card.hass = hass;
    if (this._opposite) this._opposite.hass = hass;
  }

  public stop(): void {
    this._card?.remove();
    this._opposite?.remove();
    this._card = undefined;
    this._opposite = undefined;
  }

  private _create(config: LovelaceCardConfig, hass: HomeAssistant): HuiCard {
    const card = document.createElement("hui-card") as HuiCard;
    card.hass = hass;
    card.config = config;
    card.load();
    card.addEventListener("card-visibility-changed", (ev) => {
      ev.stopPropagation();
      if (this._started) this._update();
    });
    this._container.append(card);
    return card;
  }

  private _update = () => {
    if (!this._card) return;
    this._started = true;
    const visible = !this._card.hidden;
    if (this._opposite && (visible || !this._opposite.hidden)) {
      this._opposite.remove();
      this._opposite = undefined;
      this._resolve();
    }
    if (visible === this._visible) return;
    this._visible = visible;
    this._onChange();
  };
}

/**
 * `next` with the condition objects of `previous` wherever they are equal.
 * The native conditions editor keys its rows (and their expanded state) by
 * object identity; a config that comes back cloned (the popup editor clones
 * on every change) would otherwise redraw every condition collapsed.
 */
export const reuseEqualConditions = <T>(
  next: T[] | undefined,
  previous: T[] | undefined,
): T[] | undefined => {
  if (!next || !previous) return next;
  const pool = previous.map((condition) => ({
    key: JSON.stringify(condition),
    condition,
    used: false,
  }));
  const result = next.map((condition) => {
    const key = JSON.stringify(condition);
    const match = pool.find((entry) => !entry.used && entry.key === key);
    if (!match) return condition;
    match.used = true;
    return match.condition;
  });
  const unchanged =
    result.length === previous.length &&
    result.every((condition, index) => condition === previous[index]);
  return unchanged ? previous : result;
};
