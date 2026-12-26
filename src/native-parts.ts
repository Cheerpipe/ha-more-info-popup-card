/**
 * The native more-info of an entity as separate cards: which ones make it up,
 * which of them a popup doesn't have yet, and where each one goes.
 *
 * `more_info` draws all of it as one block, always the same as Home
 * Assistant's but closed. These are copies that can be edited: removed,
 * moved, or mixed with the user's own controls.
 */
import {
  attributeLabel,
  attributeSupported,
  CLEAN_AREA_ATTRIBUTE,
  STATE_ATTRIBUTE,
  supportsCleanArea,
} from "./controls/attributes";
import { CONTROLS_CARD_TYPE, STATE_CARD_TYPE } from "./controls/card-types";
import type { ControlItemConfig, ControlsCardConfig } from "./controls/items";
import { CoverFeature, VacuumFeature } from "./controls/native-helpers";
import { remoteTarget } from "./controls/remote-profiles";
import type { StateCardConfig } from "./controls/state-card";
import {
  autoStateControl,
  hasMoreInfoContent,
  isRowControl,
  lightSupportsBrightness,
  resolveStateControl,
  supports,
} from "./controls/state-controls";
import {
  computeDomain,
  computeStateName,
  showHistoryComponent,
  showLogbookComponent,
} from "./ha/entity";
import type { HassEntity, HomeAssistant, LovelaceCardConfig } from "./ha/types";
import { localize } from "./localize/localize";
import { namesEntity, THIS_ENTITY } from "./match";
import {
  allCards,
  flattenCards,
  popupZones,
  withZoneCards,
  zoneCards,
  type BodyConfig,
} from "./zones";

/**
 * Chips under the main control, in the order of `more-info-<domain>`, with
 * the feature that `supported_features` has to have for each one (0: none).
 */
const NATIVE_CHIPS: Partial<Record<string, Readonly<Record<string, number>>>> =
  {
    climate: {
      hvac_mode: 0,
      preset_mode: 16,
      fan_mode: 8,
      swing_mode: 32,
      swing_horizontal_mode: 512,
    },
    humidifier: { [STATE_ATTRIBUTE]: 0, mode: 1 },
    water_heater: { operation_mode: 2, away_mode: 4 },
    fan: { preset_mode: 8, direction: 4, oscillating: 2 },
    light: { effect: 4 },
    vacuum: { fan_speed: 32, [CLEAN_AREA_ATTRIBUTE]: VacuumFeature.CLEAN_AREA },
  };

/** Every chip once, in native order whatever the domain. */
const CHIP_ORDER = [
  ...new Set(
    Object.values(NATIVE_CHIPS).flatMap((chips) => Object.keys(chips!)),
  ),
];

/** Chip each native card feature stands for. */
const FEATURE_CHIPS: Partial<Record<string, string>> = {
  "climate-hvac-modes": "hvac_mode",
  "climate-preset-modes": "preset_mode",
  "climate-fan-modes": "fan_mode",
  "climate-swing-modes": "swing_mode",
  "climate-swing-horizontal-modes": "swing_horizontal_mode",
  "fan-preset-modes": "preset_mode",
  "fan-direction": "direction",
  "fan-oscillate": "oscillating",
  "humidifier-toggle": STATE_ATTRIBUTE,
  "humidifier-modes": "mode",
  "water-heater-operation-modes": "operation_mode",
};

/** Cards that already are the main control of their entity. */
const MAIN_CONTROL_CARDS = [
  "thermostat",
  "humidifier",
  "light",
  "media-control",
  "alarm-panel",
  "weather-forecast",
  "picture-entity",
];

/** The WLED card has the light's control and its effects. */
const WLED_CARD = "custom:more-info-wled-state-card";

const HISTORY_CARDS = ["history-graph", "statistics-graph", "sensor"];

export type NativePart =
  | { kind: "state" }
  | { kind: "chip"; attribute: string }
  | { kind: "member"; entity: string }
  | { kind: "history" }
  | { kind: "logbook" };

/** Name of a part that stays the same, to remember the ignored ones. */
export const partId = (part: NativePart): string =>
  part.kind === "chip"
    ? `chip:${part.attribute}`
    : part.kind === "member"
      ? `member:${part.entity}`
      : part.kind;

/** What a popup's native parts are about. */
export interface NativeTarget {
  /** Entity of the cards: a real one, or `this` in a template popup. */
  entity: string;
  /** Entities it can be: one, or the ones of a template popup. */
  entities: string[];
  /** `this` is that entity too: the popup's own one, with no `match`. */
  isThis?: boolean;
}

/** Whether a card's entity is the one of the parts. */
const isTarget = (target: NativeTarget, entity: unknown): boolean =>
  entity === target.entity ||
  (Boolean(target.isThis) && entity === THIS_ENTITY);

const namesTarget = (target: NativeTarget, card: LovelaceCardConfig): boolean =>
  namesEntity(card, target.entity) ||
  (Boolean(target.isThis) && namesEntity(card, THIS_ENTITY));

const stateObjects = (
  hass: HomeAssistant,
  target: NativeTarget,
): HassEntity[] =>
  target.entities.flatMap((id) => (hass.states[id] ? [hass.states[id]!] : []));

/** The chips the native more-info shows for an entity, in its order. */
export const nativeChips = (stateObj: HassEntity | undefined): string[] =>
  stateObj
    ? Object.entries(NATIVE_CHIPS[computeDomain(stateObj.entity_id)] ?? {})
        .filter(
          ([attribute, feature]) =>
            (!feature || supports(stateObj, feature)) &&
            (attribute === STATE_ATTRIBUTE ||
              attributeSupported(stateObj, attribute)),
        )
        .map(([attribute]) => attribute)
    : [];

/** `control` that looks like the entity's more-info; undefined for `auto`. */
const nativeControl = (stateObj: HassEntity): StateCardConfig["control"] => {
  if (!hasMoreInfoContent(stateObj)) return "state_row";
  const domain = computeDomain(stateObj.entity_id);
  // Automatic is a button of ours.
  if (domain === "script") return "script";
  if (domain === "automation") return "more_info";
  return autoStateControl(stateObj) ? undefined : "more_info";
};

export const nativeStateCard = (
  hass: HomeAssistant,
  target: NativeTarget,
): StateCardConfig => {
  const states = stateObjects(hass, target);
  const controls = new Set(states.map(nativeControl));
  const control = controls.size === 1 ? [...controls][0] : undefined;
  const withRemote = states.some(
    ({ entity_id: id }) =>
      computeDomain(id) === "media_player" && remoteTarget(hass, id, {}),
  );
  return {
    type: `custom:${STATE_CARD_TYPE}`,
    entity: target.entity,
    ...(control ? { control } : {}),
    // The chip is next to the fan speed.
    ...(states.some(supportsCleanArea) ? { show_clean_areas: false } : {}),
    ...(withRemote ? { remote: "none" } : {}),
  };
};

/** The state card is the whole more-info: nothing goes below it. */
const isBlock = (stateObj: HassEntity): boolean =>
  resolveStateControl(nativeControl(stateObj), stateObj) === "more_info";

/** Members a group lists under its controls (`more-info-content`). */
const groupMembers = (hass: HomeAssistant, stateObj: HassEntity): string[] => {
  const { attributes } = stateObj;
  const ids = attributes.group_entities ?? attributes.entity_id;
  return Array.isArray(ids)
    ? ids.filter((id) => hass.states[id] && !hass.entities[id]?.hidden)
    : [];
};

/** All the parts of a native more-info, in its order. */
export const nativeParts = (
  hass: HomeAssistant,
  target: NativeTarget,
): NativePart[] => {
  const states = stateObjects(hass, target);
  if (!states.length) return [];
  const chips = new Set(states.flatMap(nativeChips));
  const [first] = states;
  const members =
    target.entity !== THIS_ENTITY && !isBlock(first!)
      ? groupMembers(hass, first!)
      : [];
  const plain = states.every((stateObj) => !hasMoreInfoContent(stateObj));
  const every = (test: (hass: HomeAssistant, id: string) => boolean) =>
    plain && states.every(({ entity_id: id }) => test(hass, id));
  return [
    { kind: "state" },
    ...CHIP_ORDER.filter((attribute) => chips.has(attribute)).map(
      (attribute) => ({ kind: "chip" as const, attribute }),
    ),
    ...(every(showHistoryComponent) ? [{ kind: "history" as const }] : []),
    ...(every(showLogbookComponent) ? [{ kind: "logbook" as const }] : []),
    ...members.map((entity) => ({ kind: "member" as const, entity })),
  ];
};

/** Name of a part, as the native more-info has it. */
export const partLabel = (
  hass: HomeAssistant,
  target: NativeTarget,
  part: NativePart,
): string => {
  switch (part.kind) {
    case "state":
      return localize(hass, "native.state");
    case "chip": {
      const stateObj = stateObjects(hass, target).find((obj) =>
        nativeChips(obj).includes(part.attribute),
      );
      return stateObj
        ? attributeLabel(hass, stateObj, part.attribute)
        : part.attribute;
    }
    case "member": {
      const stateObj = hass.states[part.entity];
      return stateObj ? computeStateName(stateObj) : part.entity;
    }
    default:
      return hass.localize(`ui.dialogs.more_info_control.${part.kind}`);
  }
};

const isStateCard = (card: LovelaceCardConfig): card is StateCardConfig =>
  card.type === `custom:${STATE_CARD_TYPE}`;

const isControlsCard = (card: LovelaceCardConfig): card is ControlsCardConfig =>
  card.type === `custom:${CONTROLS_CARD_TYPE}` && Array.isArray(card.controls);

/** `more_info` of an entity that could be separate parts. */
const isClosedBlock = (
  card: LovelaceCardConfig,
  hass: HomeAssistant,
  target: NativeTarget,
): card is StateCardConfig =>
  isStateCard(card) &&
  isTarget(target, card.entity) &&
  card.control === "more_info" &&
  nativeParts(hass, target).some(
    ({ kind }) => kind === "chip" || kind === "member",
  ) &&
  stateObjects(hass, target).some((stateObj) => !isBlock(stateObj));

/** The popup shows the whole native more-info as one block. */
export const hasClosedBlock = (
  config: BodyConfig,
  hass: HomeAssistant,
  target: NativeTarget,
): boolean =>
  flattenCards(allCards(config)).some((card) =>
    isClosedBlock(card, hass, target),
  );

/** Whether one card already shows a part of the native more-info. */
const cardHas = (
  card: LovelaceCardConfig,
  target: NativeTarget,
  part: NativePart,
  hass: HomeAssistant,
): boolean => {
  if (part.kind === "member") {
    return (
      !Array.isArray(card.cards) && !card.card && namesEntity(card, part.entity)
    );
  }
  if (isStateCard(card)) {
    if (!isTarget(target, card.entity)) return false;
    const control = resolveStateControl(
      card.control,
      stateObjects(hass, target)[0],
    );
    if (isRowControl(control)) {
      return part.kind === (control === "state_row" ? "state" : control);
    }
    // `more_info` has everything but the history of a sensor.
    if (control === "more_info") {
      return part.kind !== "history" && part.kind !== "logbook";
    }
    if (part.kind === "chip") {
      return (
        part.attribute === CLEAN_AREA_ATTRIBUTE &&
        card.show_clean_areas !== false &&
        (control === "vacuum_status" || target.entity === THIS_ENTITY)
      );
    }
    return part.kind === "state";
  }
  if (isControlsCard(card)) {
    return (
      part.kind === "chip" &&
      card.controls.some(
        (item) =>
          isTarget(target, item?.entity) &&
          (item.attribute === part.attribute ||
            (!item.attribute && part.attribute === STATE_ATTRIBUTE)),
      )
    );
  }
  if (part.kind === "history") {
    return HISTORY_CARDS.includes(card.type) && namesTarget(target, card);
  }
  if (part.kind === "logbook") {
    return card.type === "logbook" && namesTarget(target, card);
  }
  if (!isTarget(target, card.entity)) return false;
  if (card.type === WLED_CARD) {
    return part.kind === "state" || part.attribute === "effect";
  }
  if (part.kind === "state") return MAIN_CONTROL_CARDS.includes(card.type);
  return (
    Array.isArray(card.features) &&
    card.features.some(
      (feature: { type?: string } | undefined) =>
        FEATURE_CHIPS[feature?.type ?? ""] === part.attribute,
    )
  );
};

/**
 * The native parts a popup doesn't show, wherever it could have them.
 * `elsewhere`: the cards of its other pages, when `config` is only one.
 */
export const missingParts = (
  config: BodyConfig,
  hass: HomeAssistant,
  target: NativeTarget,
  elsewhere: LovelaceCardConfig[] = [],
): NativePart[] => {
  const cards = flattenCards([...allCards(config), ...elsewhere]);
  return nativeParts(hass, target).filter(
    (part) => !cards.some((card) => cardHas(card, target, part, hass)),
  );
};

/** Entity of the popup's state cards, when they are all of the same one. */
export const stateCardEntity = (config: BodyConfig): string | undefined => {
  const entities = new Set(
    flattenCards(allCards(config))
      .filter(isStateCard)
      .map((card) => card.entity)
      .filter((entity) => typeof entity === "string"),
  );
  return entities.size === 1 ? [...entities][0] : undefined;
};

const chipIndex = (item: ControlItemConfig): number =>
  CHIP_ORDER.indexOf(item.attribute ?? STATE_ATTRIBUTE);

/**
 * `controls` with the chips added where the native more-info has them: after
 * the closest one that goes before. The user's own controls don't move.
 */
export const insertChips = (
  controls: ControlItemConfig[],
  target: NativeTarget,
  attributes: string[],
): ControlItemConfig[] => {
  const { entity } = target;
  const result = [...controls];
  const wanted = [...attributes].sort(
    (a, b) => CHIP_ORDER.indexOf(a) - CHIP_ORDER.indexOf(b),
  );
  for (const attribute of wanted) {
    const own = CHIP_ORDER.indexOf(attribute);
    let after = -1;
    let before = -1;
    result.forEach((item, index) => {
      if (!isTarget(target, item?.entity)) return;
      const other = chipIndex(item);
      if (other < 0) return;
      if (other < own) after = index;
      else if (before < 0) before = index;
    });
    result.splice(after >= 0 ? after + 1 : Math.max(before, 0), 0, {
      entity,
      attribute,
    });
  }
  return result;
};

/** Tile of a group member, as `more-info-content` builds it. */
const memberTiles = (
  hass: HomeAssistant,
  shown: string[],
  members: string[],
): LovelaceCardConfig[] => {
  const info = members.map((id) => {
    const entry = hass.entities[id];
    const device = entry?.device_id ? hass.devices[entry.device_id] : undefined;
    return {
      name: hass.formatEntityName?.(hass.states[id]!, { type: "entity" }),
      device: entry?.device_id ?? undefined,
      area: entry?.area_id || device?.area_id || undefined,
    };
  });
  const same = (key: "name" | "device" | "area") =>
    new Set(info.map((member) => member[key])).size === 1;
  const name = [
    ...(same("device") ? [] : [{ type: "device" }]),
    ...(!same("name") || same("device") ? [{ type: "entity" }] : []),
  ];
  return shown.map((id) => {
    const stateObj = hass.states[id]!;
    const domain = computeDomain(id);
    const feature =
      domain === "cover" && supports(stateObj, CoverFeature.SET_POSITION)
        ? "cover-position"
        : domain === "light" && lightSupportsBrightness(stateObj)
          ? "light-brightness"
          : undefined;
    return {
      type: "tile",
      entity: id,
      name,
      state_content: same("area") ? "state" : ["state", "area_name"],
      ...(feature
        ? { features_position: "inline", features: [{ type: feature }] }
        : {}),
      grid_options: { columns: 12 },
    };
  });
};

/** Replaces one card, at any depth. */
const replaceCard = (
  cards: LovelaceCardConfig[],
  from: LovelaceCardConfig,
  to: LovelaceCardConfig,
): LovelaceCardConfig[] =>
  cards.map((card) => {
    if (card === from) return to;
    if (!card || typeof card !== "object") return card;
    let next = card;
    if (Array.isArray(card.cards)) {
      const nested = replaceCard(card.cards, from, to);
      if (nested.some((item, i) => item !== card.cards[i])) {
        next = { ...next, cards: nested };
      }
    }
    if (card.card && typeof card.card === "object") {
      const [nested] = replaceCard([card.card], from, to);
      if (nested !== card.card) next = { ...next, card: nested };
    }
    return next;
  });

/** Adds native parts to a popup, each one where it goes. */
export const addParts = <T extends BodyConfig>(
  config: T,
  hass: HomeAssistant,
  target: NativeTarget,
  parts: NativePart[],
): T => {
  const { entity } = target;
  let result = config;
  const zones = popupZones(config)
    .map(({ id }) => id)
    .sort((a, b) => Number(b === "main") - Number(a === "main"));

  const replace = (from: LovelaceCardConfig, to: LovelaceCardConfig) => {
    for (const zone of zones) {
      const cards = zoneCards(result, zone);
      if (flattenCards(cards).includes(from)) {
        result = withZoneCards(result, zone, replaceCard(cards, from, to));
        return;
      }
    }
  };
  /** After the last card (or the stack it is in) that passes the test. */
  const insertAfter = (
    test: (card: LovelaceCardConfig) => boolean,
    added: LovelaceCardConfig[],
  ) => {
    for (const zone of zones) {
      const cards = zoneCards(result, zone);
      const index = cards.findLastIndex((card) =>
        flattenCards([card]).some(test),
      );
      if (index < 0) continue;
      result = withZoneCards(
        result,
        zone,
        cards.toSpliced(index + 1, 0, ...added),
      );
      return true;
    }
    return false;
  };

  const isMain = (card: LovelaceCardConfig) =>
    cardHas(card, target, { kind: "state" }, hass);
  const isHistory = (card: LovelaceCardConfig) =>
    cardHas(card, target, { kind: "history" }, hass) ||
    cardHas(card, target, { kind: "logbook" }, hass);
  const isOwnControls = (card: LovelaceCardConfig) =>
    isControlsCard(card) &&
    card.controls.some((item) => isTarget(target, item?.entity));

  if (parts.some(({ kind }) => kind === "state")) {
    // On top, above the controls and the user's cards.
    const card = nativeStateCard(hass, target);
    result = withZoneCards(result, "main", [
      card,
      ...zoneCards(result, "main"),
    ]);
  }

  const chips = parts.flatMap((part) =>
    part.kind === "chip" ? [part.attribute] : [],
  );
  if (chips.length) {
    const cards = flattenCards(allCards(result));
    const main = zoneCards(result, "main");
    const next = main[main.findIndex(isMain) + 1];
    const existing =
      cards.find(isOwnControls) ??
      // A row of the user's own right under the main control: one row.
      (main.some(isMain) &&
      next &&
      isControlsCard(next) &&
      (next.appearance ?? "plain") === "plain"
        ? next
        : undefined);
    if (existing && isControlsCard(existing)) {
      replace(existing, {
        ...existing,
        controls: insertChips(existing.controls, target, chips),
      });
    } else {
      const card: ControlsCardConfig = {
        type: `custom:${CONTROLS_CARD_TYPE}`,
        controls: insertChips([], target, chips),
      };
      if (!insertAfter(isMain, [card])) {
        result = withZoneCards(result, "main", [
          card,
          ...zoneCards(result, "main"),
        ]);
      }
    }
    // The state card has this chip on its own otherwise.
    if (chips.includes(CLEAN_AREA_ATTRIBUTE)) {
      const state = flattenCards(allCards(result)).find(
        (card) => isStateCard(card) && isMain(card),
      );
      if (state && state.show_clean_areas !== false) {
        replace(state, { ...state, show_clean_areas: false });
      }
    }
  }

  const members = parts.flatMap((part) =>
    part.kind === "member" ? [part.entity] : [],
  );
  const append = (
    test: (card: LovelaceCardConfig) => boolean,
    added: LovelaceCardConfig[],
  ) => {
    if (insertAfter(test, added)) return;
    result = withZoneCards(result, "main", [
      ...zoneCards(result, "main"),
      ...added,
    ]);
  };
  for (const kind of ["history", "logbook"] as const) {
    if (!parts.some((part) => part.kind === kind)) continue;
    append(
      (card) => isMain(card) || (kind === "logbook" && isHistory(card)),
      [{ type: `custom:${STATE_CARD_TYPE}`, entity, control: kind }],
    );
  }
  if (members.length) {
    const all = groupMembers(hass, hass.states[target.entities[0]!]!);
    append(
      (card) =>
        isMain(card) ||
        isOwnControls(card) ||
        isHistory(card) ||
        (card.type === "tile" && all.includes(card.entity)),
      memberTiles(hass, members, all),
    );
  }
  return result;
};

/** `more_info` replaced by its parts, so each one can be edited. */
export const splitBlock = <T extends BodyConfig>(
  config: T,
  hass: HomeAssistant,
  target: NativeTarget,
  elsewhere: LovelaceCardConfig[] = [],
): T => {
  let result = config;
  const block = flattenCards(allCards(config)).find((card) =>
    isClosedBlock(card, hass, target),
  );
  if (!block) return config;
  const rest: LovelaceCardConfig = { ...block };
  delete rest.control;
  for (const { id: zone } of popupZones(config)) {
    const cards = zoneCards(result, zone);
    if (!flattenCards(cards).includes(block)) continue;
    result = withZoneCards(
      result,
      zone,
      replaceCard(cards, block, { ...rest, ...nativeStateCard(hass, target) }),
    );
  }
  return addParts(
    result,
    hass,
    target,
    missingParts(result, hass, target, elsewhere),
  );
};

/** Cards of a popup that looks like the entity's native more-info. */
export const nativeCards = (
  hass: HomeAssistant,
  target: NativeTarget,
): LovelaceCardConfig[] =>
  addParts({ cards: [] } as BodyConfig, hass, target, nativeParts(hass, target))
    .cards ?? [];

/**
 * Cards of a page that looks like the entity's native history, to change it.
 * With several entities, what any of them has.
 */
export const historyCards = (
  hass: HomeAssistant,
  target: NativeTarget,
): LovelaceCardConfig[] =>
  [
    { control: "history", shown: showHistoryComponent },
    { control: "logbook", shown: showLogbookComponent },
  ]
    .filter(({ shown }) => target.entities.some((id) => shown(hass, id)))
    .map(({ control }) => ({
      type: `custom:${STATE_CARD_TYPE}`,
      entity: target.entity,
      control,
    }));

/** What the editor offers about the native more-info. */
export interface NativeOffer {
  /** `start`: nothing in the popup yet; `block`: `more_info` to separate. */
  kind: "start" | "block" | "missing";
  parts: NativePart[];
  /** Only behind a button: it was ignored, or the popup is the user's own. */
  hidden: boolean;
}

/** Name of the `block` offer in the ignored ones. */
export const BLOCK_ID = "block";

export const nativeOffer = (
  config: BodyConfig,
  hass: HomeAssistant,
  target: NativeTarget,
  ignored: ReadonlySet<string>,
  elsewhere: LovelaceCardConfig[] = [],
): NativeOffer | undefined => {
  const cards = flattenCards(allCards(config));
  if (!cards.length) {
    const parts = missingParts(config, hass, target, elsewhere);
    return parts.length ? { kind: "start", parts, hidden: false } : undefined;
  }
  if (hasClosedBlock(config, hass, target)) {
    return { kind: "block", parts: [], hidden: ignored.has(BLOCK_ID) };
  }
  const missing = missingParts(config, hass, target, elsewhere);
  if (!missing.length) return undefined;
  // Our state card looks like the more-info, so what it lacks is a surprise.
  // With other cards nobody expects these controls.
  const expected = cards.some(
    (card) =>
      isStateCard(card) && cardHas(card, target, { kind: "state" }, hass),
  );
  const chips = expected
    ? missing.filter(
        (part) => part.kind === "chip" && !ignored.has(partId(part)),
      )
    : [];
  return chips.length
    ? { kind: "missing", parts: chips, hidden: false }
    : { kind: "missing", parts: missing, hidden: true };
};

/**
 * Parts that a change of the cards took away and brought back. What the user
 * removes is not offered again.
 */
export const partChanges = (
  before: BodyConfig,
  after: BodyConfig,
  hass: HomeAssistant,
  target: NativeTarget,
): { removed: string[]; added: string[] } => {
  // A block that is not a block any more loses its controls: worth a notice.
  if (hasClosedBlock(before, hass, target)) return { removed: [], added: [] };
  const was = new Set(missingParts(before, hass, target).map(partId));
  const is = new Set(missingParts(after, hass, target).map(partId));
  return {
    removed: [...is].filter((id) => !was.has(id)),
    added: [...was].filter((id) => !is.has(id)),
  };
};

/**
 * A card of ours just picked in the list, on the popup's entity: what the
 * popup lacks of the native more-info, instead of an example.
 */
export const pickedCard = (
  card: LovelaceCardConfig,
  config: BodyConfig,
  hass: HomeAssistant,
  target: NativeTarget,
  elsewhere: LovelaceCardConfig[] = [],
): LovelaceCardConfig => {
  const missing = missingParts(config, hass, target, elsewhere);
  if (isStateCard(card)) {
    return missing.some(({ kind }) => kind === "state")
      ? nativeStateCard(hass, target)
      : { ...card, entity: target.entity };
  }
  const chips = missing.flatMap((part) =>
    part.kind === "chip" ? [part.attribute] : [],
  );
  return isControlsCard(card) && chips.length
    ? { ...card, controls: insertChips([], target, chips) }
    : card;
};
