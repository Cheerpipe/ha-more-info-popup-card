/**
 * Popups that open and close by themselves (`open_when`). Home Assistant
 * evaluates the conditions (`ha/visibility.ts`); these are the rules of what
 * to do then. Each time they are met the popup is shown once: closing it,
 * going to another view or coming back does not bring it again.
 */
import type { ResolvedPopupConfig } from "./config";
import { isEditing } from "./ha/dashboards";
import type { VisibilityCondition } from "./ha/visibility";
import { bindThis } from "./match";
import type { PopupHost } from "./registry";
import { getActivePopup } from "./state";

/** What a popup is asked for with (`PopupDialogParams`). */
export interface PopupRequest {
  config: ResolvedPopupConfig;
  /** Its conditions asked for it: whether they still want it open. */
  isWanted?: () => boolean;
}

const GROUPS = ["and", "or", "not"];

/** It says something: it is not disabled, nor a group with nothing in it. */
const isActive = (condition: VisibilityCondition | null): boolean => {
  if (typeof condition !== "object" || !condition) return false;
  if (condition.enabled === false) return false;
  return (
    !GROUPS.includes(condition.condition as string) ||
    [condition.conditions as VisibilityCondition[]].flat().some(isActive)
  );
};

/**
 * The conditions that open a popup, with its entity for `this`. None if they
 * say nothing: Home Assistant takes those as always met.
 */
export const openConditions = ({
  open_when: conditions,
  entity,
}: Pick<
  ResolvedPopupConfig,
  "open_when" | "entity"
>): VisibilityCondition[] => {
  if (!conditions?.some(isActive)) return [];
  return entity ? bindThis(conditions, entity) : conditions;
};

/**
 * The helper that opens a popup by being on. If the popup is closed by hand it
 * stays on, and turning it on again would do nothing.
 */
export const signalOf = (
  conditions: VisibilityCondition[] | undefined,
): string | undefined =>
  conditions
    ?.filter(
      (condition) =>
        isActive(condition) &&
        condition.condition === "state" &&
        [condition.state].flat().includes("on"),
    )
    // The conditions editor of Home Assistant writes `entity_id`.
    .flatMap(({ entity, entity_id = entity }) => entity_id)
    .find(
      (id): id is string =>
        typeof id === "string" && id.startsWith("input_boolean."),
    );

/** The same popup, for the same entity. */
export const isSamePopup = (
  a: ResolvedPopupConfig | undefined,
  b: ResolvedPopupConfig,
): boolean => a?.popup_id === b.popup_id && a?.entity === b.entity;

/** What is known of the conditions of a popup. */
interface Signal {
  popupId: string;
  met: boolean;
  /** Since they are met. */
  shown: boolean;
}

/** The same for all the cards of a popup, and for what it is opened with. */
const keyOf = ({ popup_id, entity, open_when }: ResolvedPopupConfig): string =>
  JSON.stringify([popup_id, entity, open_when]);

/** Longest time from asking for a popup until it is on screen (ms). */
const OPEN_TIMEOUT = 5000;

/** How long `navigate()` of HA waits for the dialogs to close (ms). */
const NAVIGATION_TIMEOUT = 500;

export class OpenWhen {
  /** Not by card: the ones of a view are gone while another one is shown. */
  private readonly _signals = new Map<string, Signal>();

  /** The last popup asked for, and how long to wait for it. */
  private _asked?: { request: PopupRequest; until: number };

  /**
   * Resolves a while after a popup has closed. It may have closed to go to
   * another view, and that would close too what opens before it is there.
   */
  public settled: Promise<void> = Promise.resolve();

  constructor(
    /** The popup with an id that can be opened now. */
    private readonly _find: (popupId: string) => PopupHost | undefined,
  ) {}

  /** Home Assistant has said whether the conditions of a popup are met. */
  public answer(config: ResolvedPopupConfig, met: boolean): void {
    const key = keyOf(config);
    let signal = this._signals.get(key);
    if (!signal) {
      signal = { popupId: config.popup_id, met: false, shown: false };
      this._signals.set(key, signal);
    }
    if (signal.met === met) {
      // A new card: back on its view, or no longer being edited.
      this.resume();
      return;
    }
    signal.met = met;
    signal.shown = false;
    if (!met) getActivePopup()?.update?.();
    else this._open(signal);
  }

  /** Opens what could not open when its conditions were met. */
  public resume(): void {
    if (this._coming || getActivePopup()) return;
    for (const signal of this._signals.values()) {
      if (signal.met && !signal.shown && this._open(signal)) return;
    }
  }

  /** A popup is going to open, whoever asked for it. */
  public asked(request: PopupRequest): void {
    this._asked = { request, until: Date.now() + OPEN_TIMEOUT };
  }

  /**
   * Whether it can be shown, now that it has loaded. The last one asked for
   * wins: what a person asks for only gives way to a popup whose conditions
   * were met after that, if it is already open.
   */
  public isDue(request: PopupRequest): boolean {
    if (request.isWanted) {
      return request.isWanted() && this._coming === request && this._canOpen();
    }
    const last = this._asked?.request;
    const active = getActivePopup();
    const isLate =
      last?.isWanted && active?.config === last.config && !active.isClosing?.();
    return !isLate;
  }

  /** It is on screen. */
  public shown(request: PopupRequest): void {
    this.dropped(request);
    const signal = this._signals.get(keyOf(request.config));
    if (signal) signal.shown = true;
  }

  /** Another one took its place before it was seen: it waits for its turn. */
  public unseen(request: PopupRequest): void {
    const signal = this._signals.get(keyOf(request.config));
    if (signal && request.isWanted) signal.shown = false;
  }

  /** It will not be on screen. */
  public dropped(request: PopupRequest): void {
    if (this._asked?.request === request) this._asked.until = 0;
  }

  /** There is no popup on screen now. */
  public closed(): void {
    this.settled = new Promise((resolve) => {
      setTimeout(resolve, NAVIGATION_TIMEOUT);
    });
    this.settled.then(() => this.resume());
  }

  /** The one that is on its way to the screen. It may never get there. */
  private get _coming(): PopupRequest | undefined {
    return this._asked && Date.now() < this._asked.until
      ? this._asked.request
      : undefined;
  }

  /** Nothing opens by itself over what someone is editing. */
  private _canOpen(): boolean {
    return !isEditing() && !getActivePopup()?.isUnsaved?.();
  }

  /** Over the one on screen, if there is one; false if it has to wait. */
  private _open(signal: Signal): boolean {
    const host = this._find(signal.popupId);
    const config = host?.popupConfig;
    // Another popup with its id may be closer.
    if (!config || this._signals.get(keyOf(config)) !== signal) return false;
    // Its card is a new one: they may have ended while there was none.
    if (host.popupMet === undefined) return false;
    const active = getActivePopup();
    if (isSamePopup(active?.config, config) && !active!.isClosing?.()) {
      // It still belongs to who opened it.
      signal.shown = true;
      return true;
    }
    if (isSamePopup(this._coming?.config, config)) return true;
    if (!this._canOpen()) return false;
    host.openPopup({
      isWanted: () => signal.met || !config.close_when_unmet,
    });
    return true;
  }
}
