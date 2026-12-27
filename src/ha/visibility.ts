/**
 * Visibility conditions of something that is not a card (a page of a popup, an
 * item of the controls card, a popup of another view), evaluated by Home
 * Assistant itself. The frontend keeps its condition logic private
 * (`validate-condition.ts`), but `hui-card`, which draws every card, runs it
 * with all its listeners: its `hidden` attribute is the result, and
 * `card-visibility-changed` tells whenever it flips.
 */
import { isDefined } from "./internals";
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

const CARD = "hui-card";

type HuiCard = HTMLElement & {
  hass?: HomeAssistant;
  config?: LovelaceCardConfig;
  load(): void;
  updateComplete: Promise<unknown>;
};

/** How long to wait for `hui-card` before giving up (ms). */
const LOAD_TIMEOUT = 8000;

/**
 * Watches one list of conditions with a hidden `hui-card` around the probe. So
 * they mean the same as in the Visibility tab of a card, also "Current entity"
 * (a condition without `entity`), and what can't be evaluated is not met.
 *
 * `hui-card` is hidden too while Home Assistant has not answered (templates,
 * sun). A second one with the opposite conditions tells both cases apart: the
 * answer is known once one of them is shown.
 */
export class VisibilityWatcher {
  private _card?: HuiCard;

  private _opposite?: HuiCard;

  private _hass?: HomeAssistant;

  private _visible = false;

  private _started = false;

  private _stopped = false;

  private _resolve!: () => void;

  /** Resolves with the first answer; it may never come. */
  public readonly ready = new Promise<void>((resolve) => {
    this._resolve = resolve;
  });

  public constructor(
    private readonly _conditions: VisibilityCondition[],
    /** What "Current entity" is. */
    private readonly _entity: string | undefined,
    /** Where the hidden cards live (must stay connected while watched). */
    private readonly _container: HTMLElement,
    private readonly _onChange?: () => void,
    /** `met`, right when Home Assistant says it: also a first "no". */
    private readonly _onAnswer?: (met: boolean) => void,
  ) {
    if (isDefined(CARD)) return;
    // The popups of the library are mounted before any dashboard is drawn.
    customElements.whenDefined(CARD).then(() => this._start());
    setTimeout(() => {
      if (!isDefined(CARD) && !this._stopped) this._giveUp();
    }, LOAD_TIMEOUT);
  }

  /** The conditions are met, as far as is known. */
  public get visible(): boolean {
    return this._visible;
  }

  /** What Home Assistant has said: undefined for lack of an answer. */
  public get met(): boolean | undefined {
    return this._started && this._card && !this._opposite
      ? this._visible
      : undefined;
  }

  public set hass(hass: HomeAssistant | undefined) {
    this._hass = hass;
    if (!hass) return;
    if (this._card) this._card.hass = hass;
    else this._start();
    if (this._opposite) this._opposite.hass = hass;
  }

  public stop(): void {
    this._stopped = true;
    this._card?.remove();
    this._opposite?.remove();
    this._card = undefined;
    this._opposite = undefined;
  }

  private _start() {
    if (this._stopped || this._card || !this._hass || !isDefined(CARD)) return;
    try {
      this._card = this._create(this._conditions);
      this._opposite = this._create([
        { condition: "not", conditions: this._conditions },
      ]);
    } catch (err) {
      console.warn("[more-info-popup-card] Visibility not available", err);
      this.stop();
      this._giveUp();
      return;
    }
    // The entity counts from their first update on.
    Promise.all([
      this._card.updateComplete,
      this._opposite.updateComplete,
    ]).then(this._update);
  }

  /** A frontend change never hides things for good. */
  private _giveUp() {
    this._setVisible(true);
    this._resolve();
  }

  private _create(visibility: VisibilityCondition[]): HuiCard {
    const card = document.createElement(CARD) as HuiCard;
    card.hass = this._hass;
    card.config = {
      type: `custom:${VISIBILITY_PROBE_TYPE}`,
      ...(this._entity ? { entity: this._entity } : {}),
      visibility,
    };
    card.load();
    card.addEventListener("card-visibility-changed", (ev) => {
      // Not about the card that holds them.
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
    this._setVisible(visible);
    if (!this._opposite) this._onAnswer?.(visible);
  };

  private _setVisible(visible: boolean) {
    if (visible === this._visible) return;
    this._visible = visible;
    this._onChange?.();
  }
}

/** Its key is the string itself (`editor/conditions/context.ts`). */
const ENTITY_CONTEXT = "conditions-entity-context";

/**
 * Listener of `context-request` for the native conditions editor: what its
 * "Current entity" is. `hui-card-visibility-editor` tells it for a card, but
 * it says too whether that card is visible. It is only asked for once.
 */
export const provideCurrentEntity =
  (entityId: string | undefined) =>
  (ev: Event): void => {
    const { context, callback } = ev as Event & {
      context?: unknown;
      callback?: (value: unknown, unsubscribe: () => void) => void;
    };
    if (context !== ENTITY_CONTEXT) return;
    ev.stopPropagation();
    callback?.(
      entityId ? { mode: "current", entityId } : undefined,
      () => undefined,
    );
  };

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
