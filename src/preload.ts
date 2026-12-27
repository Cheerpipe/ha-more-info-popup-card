/**
 * Loads the lazily imported elements of a popup's cards before it opens.
 *
 * Native cards (`hui-*-card`) and the native more-info controls used by the
 * state and controls cards are lazy chunks. If they are still loading when
 * the dialog opens, the cards draw empty and the popup opens short, then
 * grows once they arrive. Preloading them lets the popup open at its final
 * size.
 */
import { CONTROLS_CARD_TYPE, STATE_CARD_TYPE } from "./controls/card-types";
import type { ControlsCardConfig } from "./controls/items";
import { controlsCardLoads, ensureMoreInfoElements } from "./controls/loader";
import type { StateCardConfig } from "./controls/state-card";
import { stateCardLoads } from "./controls/state-controls";
import { isDefined, whenDefined } from "./ha/internals";
import type { HomeAssistant, LovelaceCardConfig } from "./ha/types";
import { allCards, flattenCards, type BodyConfig } from "./zones";

/** Longest wait for the popup's cards to load before it opens anyway (ms). */
export const OPEN_PRELOAD_TIMEOUT = 1000;

const CUSTOM_PREFIX = "custom:";

/** Built-in card elements already being imported (one per type). */
const nativeImports = new Map<string, Promise<boolean>>();

const loadNativeCard = (card: LovelaceCardConfig): Promise<boolean> => {
  const tag = `hui-${card.type}-card`;
  if (isDefined(tag)) return Promise.resolve(true);
  let load = nativeImports.get(tag);
  if (!load) {
    load = (async () => {
      // Creating a card element starts the import of its chunk.
      const helpers = await window.loadCardHelpers?.();
      try {
        helpers?.createCardElement?.(card);
      } catch {
        // Only the import matters.
      }
      return whenDefined(tag);
    })();
    nativeImports.set(tag, load);
  }
  return load;
};

const loadCard = (
  card: LovelaceCardConfig,
  hass: HomeAssistant,
): Promise<boolean>[] => {
  const type = card.type;
  if (typeof type !== "string" || !type) return [];
  if (!type.startsWith(CUSTOM_PREFIX)) return [loadNativeCard(card)];
  const tag = type.slice(CUSTOM_PREFIX.length);
  if (tag === STATE_CARD_TYPE) {
    const config = card as StateCardConfig;
    if (typeof config.entity !== "string") return [];
    return stateCardLoads(config, hass.states[config.entity]).map(
      ([domain, tags]) => ensureMoreInfoElements(domain, [...tags]),
    );
  }
  if (tag === CONTROLS_CARD_TYPE) {
    return controlsCardLoads(card as ControlsCardConfig).map(([domain, tags]) =>
      ensureMoreInfoElements(domain, [...tags]),
    );
  }
  // Another custom card: its resource may still be loading. A card can
  // also load what it draws with ahead of time (WLED card).
  return [
    whenDefined(tag).then(
      (defined) => defined && preloadCustom(tag, card, hass),
    ),
  ];
};

type PreloadableCard = CustomElementConstructor & {
  preload?: (config: LovelaceCardConfig, hass: HomeAssistant) => unknown;
};

/** Optional `static preload(config, hass)` of a custom card. */
const preloadCustom = async (
  tag: string,
  card: LovelaceCardConfig,
  hass: HomeAssistant,
): Promise<boolean> => {
  const cls = customElements.get(tag) as PreloadableCard | undefined;
  if (typeof cls?.preload !== "function") return true;
  try {
    await cls.preload(card, hass);
  } catch {
    // The card loads it again when drawn.
  }
  return true;
};

/** Resolves once every card of the popup can draw (never rejects). */
export const preloadPopup = async (
  config: BodyConfig,
  hass: HomeAssistant | undefined,
): Promise<void> => {
  if (!hass) return;
  const loads = flattenCards(allCards(config)).flatMap((card) => {
    try {
      return loadCard(card, hass);
    } catch {
      return [];
    }
  });
  await Promise.allSettled(loads);
};

/** Waits for something, at most `timeout` ms. */
export const within = (
  promise: Promise<unknown>,
  timeout: number,
): Promise<void> => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return Promise.race([
    promise.then(() => undefined),
    new Promise<void>((resolve) => {
      timer = setTimeout(resolve, timeout);
    }),
  ]).finally(() => clearTimeout(timer));
};

/** `preloadPopup`, waiting at most `timeout` ms. */
export const preloadPopupWithin = (
  config: BodyConfig,
  hass: HomeAssistant | undefined,
  timeout: number,
): Promise<void> => within(preloadPopup(config, hass), timeout);
