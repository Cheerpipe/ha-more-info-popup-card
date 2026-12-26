/**
 * Example entity of a template popup, for its editor and preview.
 *
 * `entity: this` is not a real entity: cards draw "entity not found" and
 * native editors offer nothing for it. The editor shows them with a real
 * entity instead and writes `this` back on save. The example is never an
 * entity the popup's cards name themselves, so both can be told apart.
 */
import type { ResolvedPopupConfig } from "./config";
import { computeDomain, computeStateName } from "./ha/entity";
import type { HomeAssistant, LovelaceCardConfig } from "./ha/types";
import { localize } from "./localize/localize";
import { ownPages } from "./pages";
import {
  bindThis,
  matchingEntities,
  namesEntity,
  THIS_ENTITY,
  unbindThis,
} from "./match";

/** What names entities in a popup: its cards and its own pages. */
const popupContents = (config: ResolvedPopupConfig): unknown[] => [
  ...config.cards,
  ...(config.header?.cards ?? []),
  ...(config.footer?.cards ?? []),
  ...ownPages(config).map(({ page }) => page),
];

export const usesThis = (config: ResolvedPopupConfig): boolean =>
  namesEntity(popupContents(config), THIS_ENTITY);

const isAvailable = (hass: HomeAssistant, entityId: string): boolean => {
  const state = hass.states[entityId]?.state;
  return state !== undefined && state !== "unavailable";
};

/** Entities a popup can be shown with: its own first, then its matches. */
export const sampleCandidates = (
  config: ResolvedPopupConfig,
  hass: HomeAssistant,
): string[] => {
  const own =
    config.entity && hass.states[config.entity] ? [config.entity] : [];
  const matches = config.match
    ? matchingEntities(config, hass).filter((id) => id !== config.entity)
    : [];
  return [
    ...own,
    ...matches.filter((id) => isAvailable(hass, id)),
    ...matches.filter((id) => !isAvailable(hass, id)),
  ];
};

/** The entity to preview or test a popup with. */
export const previewEntity = (
  config: ResolvedPopupConfig,
  hass: HomeAssistant,
  preferred?: string,
): string | undefined => {
  const candidates = sampleCandidates(config, hass);
  return preferred && candidates.includes(preferred)
    ? preferred
    : (candidates[0] ?? config.entity);
};

/** Entities that can stand for `this`: the ones no card names itself. */
export const editingCandidates = (
  config: ResolvedPopupConfig,
  hass: HomeAssistant,
): string[] => {
  const contents = popupContents(config);
  return sampleCandidates(config, hass).filter(
    (id) => !namesEntity(contents, id),
  );
};

/** The entity that stands for `this` in the editor; undefined for none. */
export const editingSample = (
  config: ResolvedPopupConfig,
  hass: HomeAssistant,
  preferred?: string,
): string | undefined => {
  if (!config.match && !usesThis(config)) return undefined;
  const candidates = editingCandidates(config, hass);
  return preferred && candidates.includes(preferred)
    ? preferred
    : candidates[0];
};

/** Cards that work with an entity of any domain. */
const ANY_DOMAIN_CARDS = [
  "tile",
  "button",
  "entity",
  "custom:more-info-state-card",
];

/**
 * A card just picked for a template popup, on the opened entity. New cards
 * come with an arbitrary entity; the ones for another domain keep theirs.
 */
export const asTemplateCard = (
  card: LovelaceCardConfig,
  sample: string,
): LovelaceCardConfig =>
  typeof card.entity === "string" &&
  (ANY_DOMAIN_CARDS.includes(card.type) ||
    computeDomain(card.entity) === computeDomain(sample))
    ? { ...card, entity: THIS_ENTITY }
    : card;

let active: string | undefined;

const listeners = new Set<() => void>();

/**
 * Sample of the popup being edited, for the editors of this repository's own
 * cards (one popup editor is open at a time) and the popup preview.
 */
export const activeSample = (): string | undefined => active;

export const setActiveSample = (entityId: string | undefined): void => {
  if (active === entityId) return;
  active = entityId;
  listeners.forEach((listener) => listener());
};

let page: number | undefined;

/** Position in `pages` of the page being edited, for the popup preview. */
export const activePage = (): number | undefined => page;

export const setActivePage = (index: number | undefined): void => {
  if (page === index) return;
  page = index;
  listeners.forEach((listener) => listener());
};

/**
 * Calls back when the sample or the page changes; returns the unsubscribe
 * function.
 */
export const onSampleChange = (listener: () => void): (() => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** `this` of a card config replaced by the sample of the popup being edited. */
export const bindSample = <T>(value: T): T =>
  active ? bindThis(value, active) : value;

/** Runs `apply` on a config bound to the sample; the result has `this` back. */
export const withSample = <T>(value: T, apply: (bound: T) => T): T =>
  active && namesEntity(value, THIS_ENTITY)
    ? unbindThis(apply(bindThis(value, active)), active)
    : apply(value);

/** Entity selector of our editors: in a template popup it offers `this`. */
export const entitySelector = (hass: HomeAssistant | undefined) => {
  if (!active) return { entity: {} };
  const stateObj = hass?.states[active];
  return {
    entity: {
      extra_options: [
        {
          id: THIS_ENTITY,
          primary: localize(hass, "editor.this_entity"),
          secondary: localize(hass, "editor.this_entity_example", {
            name: stateObj ? computeStateName(stateObj) : active,
          }),
          entity_id: active,
        },
      ],
    },
  };
};
