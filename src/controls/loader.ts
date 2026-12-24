import { isDefined, whenDefined } from "../ha/internals";
import { CLEAN_AREA_ATTRIBUTE } from "./attributes";

/** A native more-info chunk: the domain to import and the tags it defines. */
export type MoreInfoLoad = readonly [domain: string, tags: readonly string[]];

/**
 * Native more-info controls are lazy chunks. `importMoreInfoControl(domain)`
 * (public card helper) imports the domain's more-info control, which
 * registers its building blocks (state header, state controls, select menu,
 * chips container…). It returns nothing, so wait for the tags themselves.
 */
export const ensureMoreInfoElements = async (
  domain: string,
  tags: string[],
): Promise<boolean> => {
  if (tags.every(isDefined)) return true;
  try {
    const helpers = await window.loadCardHelpers?.();
    helpers?.importMoreInfoControl?.(domain);
  } catch (err) {
    console.warn("[more-info-popup-card] Could not load", domain, err);
  }
  const results = await Promise.all(tags.map((tag) => whenDefined(tag, 8000)));
  return results.every(Boolean);
};

/** The chips container and select menu of the controls card (light chunk). */
const CONTROLS_CARD_LOAD: MoreInfoLoad = [
  "light",
  ["ha-more-info-control-select-container", "ha-control-select-menu"],
];

/** The native chunks a controls card waits for before it draws anything. */
export const controlsCardLoads = (config: {
  controls?: { attribute?: string }[];
}): MoreInfoLoad[] => {
  const cleanArea =
    Array.isArray(config.controls) &&
    config.controls.some((item) => item?.attribute === CLEAN_AREA_ATTRIBUTE);
  return [
    CONTROLS_CARD_LOAD,
    ...(cleanArea
      ? [["vacuum", ["more-info-vacuum", "ha-icon-next"]] as const]
      : []),
  ];
};
