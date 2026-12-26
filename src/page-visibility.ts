/**
 * The pages of a popup that are not there right now, because their visibility
 * conditions are not met: neither their button nor what opens them. Only for
 * comfort, as in Home Assistant: it does not take permissions away.
 */
import type { ResolvedPopupConfig } from "./config";
import type { HomeAssistant } from "./ha/types";
import { CardVisibilityWatcher } from "./ha/visibility";
import { nativePageIndex, pageConditions } from "./pages";
import type { Frame } from "./popup-header";

/**
 * Longest wait for the answer of Home Assistant before a popup opens (ms).
 * Only the conditions it has to ask the server about (templates, sun) need
 * one; the other ones are known at once.
 */
export const CONDITIONS_TIMEOUT = 500;

export class PagesVisibility {
  /** By position in `pages`. */
  private readonly _watchers = new Map<number, CardVisibilityWatcher>();

  /** Resolves once it is known which pages there are. */
  public readonly ready: Promise<unknown>;

  /** Undefined for a popup whose pages are always there. */
  public static of(
    config: ResolvedPopupConfig,
    hass: HomeAssistant,
    container: HTMLElement,
    onChange: () => void,
  ): PagesVisibility | undefined {
    return config.pages?.some(pageConditions)
      ? new PagesVisibility(config, hass, container, onChange)
      : undefined;
  }

  private constructor(
    config: ResolvedPopupConfig,
    hass: HomeAssistant,
    container: HTMLElement,
    onChange: () => void,
  ) {
    config.pages!.forEach((page, index) => {
      const conditions = pageConditions(page);
      if (!conditions) return;
      this._watchers.set(
        index,
        new CardVisibilityWatcher(
          conditions,
          config.entity,
          hass,
          container,
          onChange,
        ),
      );
    });
    this.ready = Promise.all(
      [...this._watchers.values()].map(({ ready }) => ready),
    );
  }

  public isHidden(index: number): boolean {
    return this._watchers.get(index)?.visible === false;
  }

  public set hass(hass: HomeAssistant) {
    for (const watcher of this._watchers.values()) watcher.hass = hass;
  }

  public stop(): void {
    for (const watcher of this._watchers.values()) watcher.stop();
  }
}

/**
 * Position in `pages` of the page on screen. The history and settings of
 * the popup's entity are its pages, whatever opened them; but not the ones
 * opened from Home Assistant's own controls (`info`), which have its buttons.
 */
export const pageOfFrame = (stack: readonly Frame[]): number | undefined => {
  const frame = stack.at(-1);
  if (!frame) return undefined;
  if (frame.view === "page") return frame.page?.index;
  const root = stack.findLastIndex(({ popup }) => popup);
  const config = stack[root]?.popup?.config;
  if (!config || frame.popup || frame.entityId !== config.entity) {
    return undefined;
  }
  const opensFromPages = stack
    .slice(root + 1, -1)
    .every(({ view }) => ["page", "history", "settings"].includes(view));
  const index = nativePageIndex(config, frame.view);
  return opensFromPages && index >= 0 ? index : undefined;
};
