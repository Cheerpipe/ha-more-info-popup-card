/**
 * Template popups: one popup that replaces the native more-info of a whole
 * set of entities (`match:`), with `entity: this` in its cards replaced by
 * the entity that was opened.
 */
import type { PopupZoneConfig, ResolvedPopupConfig } from "./config";
import { computeDomain } from "./ha/entity";
import type { HomeAssistant, LovelaceCardConfig } from "./ha/types";

export interface EntityMatch {
  /** Integration that provides the entity (entity registry `platform`). */
  integration?: string;
  domain?: string;
  /** Explicit list; always matches, whatever the other criteria say. */
  entities?: string[];
  /** Entity ID pattern; `*` matches any text and `?` one character. */
  entity_glob?: string;
  /** Label(s) of the entity or of its device (any of them). */
  label?: string | string[];
  /** Area(s) of the entity, or of its device (any of them). */
  area?: string | string[];
  /** Entity IDs or patterns that never match, whatever the rest says. */
  exclude?: string | string[];
}

export const THIS_ENTITY = "this";

/** Keys whose `this` value is replaced by the opened entity. */
const ENTITY_KEYS = new Set(["entity", "entity_id"]);
const LIST_KEYS = new Set(["entities", "entity_id"]);

const SCORE_EXACT = 100;
const SCORE_LISTED = 10;
/** A label is put on purpose: it beats all the other filters together. */
const SCORE_LABEL = 5;

const globCache = new Map<string, RegExp>();

export const globToRegExp = (glob: string): RegExp => {
  let re = globCache.get(glob);
  if (!re) {
    const source = glob
      .split("")
      .map((char) =>
        char === "*"
          ? ".*"
          : char === "?"
            ? "."
            : char.replace(/[.+^${}()|[\]\\]/g, "\\$&"),
      )
      .join("");
    re = new RegExp(`^${source}$`);
    globCache.set(glob, re);
  }
  return re;
};

export const toList = (value: string | string[] | undefined): string[] =>
  value === undefined ? [] : Array.isArray(value) ? value : [value];

const isExcluded = (match: EntityMatch, entityId: string): boolean =>
  toList(match.exclude).some((pattern) => globToRegExp(pattern).test(entityId));

/**
 * The weight of the filters that are set, all of them required: -1 as soon as
 * one is not met, or if there are none. It runs for every entity of the home,
 * so the cheapest ones go first.
 */
const filterScore = (
  match: EntityMatch,
  entityId: string,
  hass: HomeAssistant | undefined,
): number => {
  let score = 0;
  if (match.domain !== undefined) {
    if (computeDomain(entityId) !== match.domain) return -1;
    score += 1;
  }
  if (match.entity_glob !== undefined) {
    if (!globToRegExp(match.entity_glob).test(entityId)) return -1;
    score += 1;
  }
  const entry = hass?.entities?.[entityId];
  if (match.integration !== undefined) {
    if (entry?.platform !== match.integration) return -1;
    score += 1;
  }
  const areas = toList(match.area);
  const labels = toList(match.label);
  const device =
    (areas.length || labels.length) && entry?.device_id
      ? hass?.devices?.[entry.device_id]
      : undefined;
  if (areas.length) {
    const area = entry?.area_id || device?.area_id;
    if (!area || !areas.includes(area)) return -1;
    score += 1;
  }
  if (labels.length) {
    const own = [...(entry?.labels ?? []), ...(device?.labels ?? [])];
    if (!own.some((label) => labels.includes(label))) return -1;
    score += SCORE_LABEL;
  }
  return score || -1;
};

/**
 * How well a `replace_more_info` popup fits an entity: -1 when it does not
 * replace its more-info, otherwise higher is more specific. Its own `entity`
 * beats an explicit `match.entities` entry, which beats the filters (all of
 * them required): a label first, then how many are set. `match.exclude`
 * leaves entities out of the list and the filters.
 */
export const matchScore = (
  config: ResolvedPopupConfig,
  entityId: string,
  hass?: HomeAssistant,
): number => {
  if (!config.replace_more_info) return -1;
  if (config.entity === entityId) return SCORE_EXACT;
  const match = config.match;
  if (!match || isExcluded(match, entityId)) return -1;
  if (match.entities?.includes(entityId)) return SCORE_LISTED;
  return filterScore(match, entityId, hass);
};

/** Entities of `hass` that a template popup applies to (editor preview). */
export const matchingEntities = (
  config: ResolvedPopupConfig,
  hass: HomeAssistant,
): string[] =>
  Object.keys(hass.states).filter(
    (entityId) => matchScore(config, entityId, hass) > 0,
  );

/** Replaces an entity wherever a card config names one (`entity` keys). */
const replaceEntity = (
  value: unknown,
  key: string,
  from: string,
  to: string,
): unknown => {
  if (value === from && ENTITY_KEYS.has(key)) return to;
  if (Array.isArray(value)) {
    return value.map((item) =>
      item === from && LIST_KEYS.has(key)
        ? to
        : replaceEntity(item, "", from, to),
    );
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, replaceEntity(v, k, from, to)]),
    );
  }
  return value;
};

/** Whether a card config names an entity, where `this` would be replaced. */
export const namesEntity = (
  value: unknown,
  entityId: string,
  key = "",
): boolean => {
  if (value === entityId) return ENTITY_KEYS.has(key);
  if (Array.isArray(value)) {
    return value.some(
      (item) =>
        (item === entityId && LIST_KEYS.has(key)) ||
        namesEntity(item, entityId),
    );
  }
  return Boolean(
    value &&
    typeof value === "object" &&
    Object.entries(value).some(([k, v]) => namesEntity(v, entityId, k)),
  );
};

/** `entity: this` replaced by an entity (a card, or anything with cards). */
export const bindThis = <T>(value: T, entityId: string): T =>
  replaceEntity(value, "", THIS_ENTITY, entityId) as T;

/** The opposite of `bindThis`. */
export const unbindThis = <T>(value: T, entityId: string): T =>
  replaceEntity(value, "", entityId, THIS_ENTITY) as T;

/**
 * Replaces `entity: this` (also `entity_id`, and `this` items of `entities`
 * lists) at any depth of the card configs.
 */
export const resolveThisEntity = (
  cards: LovelaceCardConfig[],
  entityId: string | undefined,
): LovelaceCardConfig[] => (entityId ? bindThis(cards, entityId) : cards);

/**
 * The popup as opened for an entity: that entity becomes the popup's entity
 * (header, history, settings, menu) and fills the `this` placeholders.
 */
export const bindEntity = (
  config: ResolvedPopupConfig,
  entityId: string | undefined,
): ResolvedPopupConfig => {
  const entity = entityId ?? config.entity;
  const zone = (z: PopupZoneConfig | undefined) =>
    z?.cards ? { ...z, cards: resolveThisEntity(z.cards, entity) } : z;
  return {
    ...config,
    entity,
    cards: resolveThisEntity(config.cards, entity),
    header: zone(config.header),
    footer: zone(config.footer),
    ...(config.pages && entity
      ? {
          // Also in its visibility conditions.
          pages: config.pages.map((page) =>
            typeof page === "string" ? page : bindThis(page, entity),
          ),
        }
      : {}),
    // Not `open_when`: it is about the popup, whatever it was opened for.
    ...(config.on_close && entity
      ? { on_close: bindThis(config.on_close, entity) }
      : {}),
  };
};

/** `match` as the form edits it. */
export type MatchFormData = EntityMatch & {
  /** The patterns of `exclude`: an entity picker cannot show them. */
  exclude_glob?: string;
};

const isPattern = (entityId: string): boolean => /[*?]/.test(entityId);

const splitList = (text: string): string[] =>
  text
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

/**
 * Single values as lists, for the pickers of several items. `typed` is the
 * text of the patterns field once the user has changed it: it stays as it is
 * while they type, also when it is no pattern yet.
 */
export const matchFormData = (
  match: EntityMatch,
  typed?: string,
): MatchFormData => {
  const data: MatchFormData = { ...match };
  if (match.label !== undefined) data.label = toList(match.label);
  if (match.area !== undefined) data.area = toList(match.area);
  const exclude = toList(match.exclude);
  if (typed !== undefined) {
    const items = splitList(typed);
    const others = exclude.slice(0, exclude.length - items.length);
    const same = items.every((item, i) => exclude[others.length + i] === item);
    // Otherwise the config was changed somewhere else (code editor, undo).
    if (
      exclude.length >= items.length &&
      same &&
      !others.some((item) => isPattern(item))
    ) {
      return { ...data, exclude: others, exclude_glob: typed };
    }
  }
  if (match.exclude !== undefined) {
    data.exclude = exclude.filter((item) => !isPattern(item));
    const patterns = exclude.filter(isPattern);
    if (patterns.length) data.exclude_glob = patterns.join(", ");
  }
  return data;
};

/** Drops empty criteria (editor); undefined when nothing is left. */
export const cleanMatch = (match: unknown): EntityMatch | undefined => {
  if (!match || typeof match !== "object") return undefined;
  const { exclude_glob: patterns, ...criteria } = match as MatchFormData;
  if (patterns) {
    criteria.exclude = [...toList(criteria.exclude), ...splitList(patterns)];
  }
  const entries = Object.entries(criteria).filter(
    ([, value]) =>
      value !== undefined &&
      value !== null &&
      value !== "" &&
      !(Array.isArray(value) && !value.length),
  );
  return entries.length
    ? (Object.fromEntries(entries) as EntityMatch)
    : undefined;
};
