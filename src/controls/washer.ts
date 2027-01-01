/**
 * What a washing machine is doing, from the sensor of its integration. Home
 * Assistant has no washer entity: each integration has an enum sensor with
 * states of its own, read here as the few phases that have a drawing
 * (`washer-control.ts`).
 */
import { computeDomain } from "../ha/entity";
import type { HassEntity, HomeAssistant } from "../ha/types";
import {
  hasLanguage,
  localize,
  type TranslationKey,
} from "../localize/localize";

/** States of each phase, in the integrations of the comments. */
const PHASE_STATES = {
  off: ["off", "power_off", "sleep", "inactive", "not_connected"],
  ready: [
    ...["initial", "initializing", "standby", "power_on", "on"], // lg_thinq
    ...["ready", "idle", "none", "stop"], // home_connect, miele, smartthings
    "system_initialize", // whirlpool
  ],
  delayed: [
    "reserved", // lg_thinq, miele
    ...["delayedstart", "delay_wash"], // home_connect, smartthings
    ...["programmed", "waiting_to_start", "waiting_for_start"], // miele
    ...["delay_countdown", "smart_delay"], // whirlpool
  ],
  detecting: [
    ...["detecting", "display_loadsize", "detergent_amount"], // lg_thinq
    ...["checking_turbidity", "dispensing"], // lg_thinq
    ...["weight_sensing", "cycle_sensing"], // smartthings, whirlpool
  ],
  washing: [
    ...["running", "prewash", "soaking", "cleaning"], // lg_thinq
    ...["run", "wash", "ai_wash", "pre_wash"], // home_connect, smartthings
    ...["in_use", "main_wash", "soak", "process_running"], // miele
    "program_running", // miele
    ...["cycle_washing", "cycle_soaking", "cycle_filling"], // whirlpool
    ...["running_maincycle", "running_postcycle"], // whirlpool
    "washing",
  ],
  rinsing: [
    ...["rinsing", "softening", "add_drain"], // lg_thinq
    ...["rinse", "ai_rinse", "cycle_rinsing"], // smartthings, whirlpool
    ...["rinses", "interim_rinse", "final_rinse", "rinse_out_lint"], // miele
  ],
  spinning: [
    ...["spinning", "spin", "ai_spin"], // lg_thinq, smartthings
    ...["thermo_spin", "cycle_spinning"], // miele, whirlpool
  ],
  drying: [
    ...["drying", "night_dry"], // lg_thinq
    ...["air_wash", "timed_drying", "hygiene_drying", "warm_air"],
  ],
  steaming: [
    ...["refreshing", "steam", "stay", "steam_softening"], // lg_thinq
    ...["presteam", "sterilize"], // lg_thinq
    ...["steam_smoothing", "steam_reduction", "disinfecting"], // miele
    "freshen_up_and_moisten", // miele
  ],
  cooling: ["cool_down", "cooling", "cooling_down", "comfort_cooling"],
  paused: [
    ...["pause", "paused", "rinse_hold"],
    ...["program_interrupted", "starch_stop"], // miele
    ...["delay_paused", "smart_grid_pause"], // whirlpool
  ],
  done: [
    ...["end", "complete", "done", "running_end", "cleaning_is_done"],
    ...["wrinkle_care", "wrinkle_prevent", "anti_crease"],
    ...["finish", "finished", "program_ended", "process_finished"],
  ],
  error: [
    ...["error", "power_fail", "as_pop_up"], // lg_thinq
    ...["actionrequired", "failure"], // home_connect, miele
    ...["exception", "hard_stop_or_error", "power_failure"], // whirlpool
  ],
} as const satisfies Record<string, readonly string[]>;

export type WasherPhase = keyof typeof PHASE_STATES;

export const WASHER_PHASES = Object.keys(PHASE_STATES) as WasherPhase[];

const PHASE_OF = new Map<string, WasherPhase>(
  WASHER_PHASES.flatMap((phase) =>
    PHASE_STATES[phase].map((state) => [state, phase] as const),
  ),
);

/** Color of each phase; the others use the inactive color. */
const PHASE_COLORS: Partial<Record<WasherPhase, string>> = {
  delayed: "blue",
  detecting: "blue",
  washing: "blue",
  rinsing: "cyan",
  spinning: "blue",
  drying: "orange",
  steaming: "teal",
  cooling: "light-blue",
  paused: "warning",
  done: "success",
  error: "red",
};

/** Phases of a cycle that is under way: the ones with a time left. */
const TIMED_PHASES: readonly WasherPhase[] = [
  "detecting",
  "washing",
  "rinsing",
  "spinning",
  "drying",
  "steaming",
  "cooling",
  "paused",
];

/** "Cool down", "cool-down" and "COOL_DOWN" are the same state. */
const stateKey = (state: string): string =>
  state
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");

/** What `washer_states` says of a state: its phase, its name, or both. */
export type WasherStateConfig =
  WasherPhase | { phase?: WasherPhase; name?: string };

export type WasherStates = Record<string, WasherStateConfig>;

const phaseAndName = (
  value: WasherStateConfig,
): { phase?: WasherPhase; name?: string } =>
  typeof value === "string" ? { phase: value } : value;

/** The entry of `washer_states` for the state the entity has. */
const ownState = (stateObj: HassEntity, states: WasherStates | undefined) => {
  const key = stateKey(stateObj.state);
  const own = Object.entries(states ?? {}).find(
    ([state]) => stateKey(state) === key,
  );
  return own && phaseAndName(own[1]);
};

/** Throws for a `washer_states` that the card can't read. */
export const assertWasherStates = (states: WasherStates | undefined): void => {
  for (const [state, value] of Object.entries(states ?? {})) {
    const { phase, name } = (value && phaseAndName(value)) || {};
    if (phase !== undefined && !WASHER_PHASES.includes(phase)) {
      throw new Error(
        `Unknown washer phase "${phase}": use ${WASHER_PHASES.join(", ")}`,
      );
    }
    if (!phase && !name) {
      throw new Error(`washer_states: "${state}" needs a phase or a name`);
    }
  }
};

/** Phase of a state the integrations use, if it is one. */
const knownPhase = (stateObj: HassEntity): WasherPhase | undefined =>
  // A binary sensor or a switch only says that the machine is working.
  stateObj.state === "on" && computeDomain(stateObj.entity_id) !== "sensor"
    ? "washing"
    : PHASE_OF.get(stateKey(stateObj.state));

/**
 * Phase to draw: the one `washer_states` gives to the state, or the one of
 * the integrations' states. A state nobody knows is a machine at rest.
 */
export const washerPhase = (
  stateObj: HassEntity,
  states?: WasherStates,
): WasherPhase => {
  const { state } = stateObj;
  const own = ownState(stateObj, states)?.phase;
  if (own) return own;
  if (state === "unavailable" || state === "unknown") return "off";
  return knownPhase(stateObj) ?? "ready";
};

/** Entities whose only states are on and off. */
const ON_OFF_DOMAINS = ["binary_sensor", "switch", "input_boolean"];

/** The entity has, or can have, states that only `washer_states` can draw. */
export const hasUnknownStates = (stateObj: HassEntity): boolean => {
  const { options } = stateObj.attributes;
  return Array.isArray(options)
    ? options.some((state) => !PHASE_OF.has(stateKey(String(state))))
    : !ON_OFF_DOMAINS.includes(computeDomain(stateObj.entity_id));
};

/**
 * The sensor of a washing machine: it spins, which a dishwasher or a dryer
 * don't, and it washes, which tells it from any other thing that spins.
 */
export const isWasher = (stateObj: HassEntity): boolean => {
  const { options } = stateObj.attributes;
  // A select with the same options chooses a cycle.
  if (computeDomain(stateObj.entity_id) !== "sensor") return false;
  if (!Array.isArray(options)) return false;
  const phases = options.map((state) => PHASE_OF.get(stateKey(String(state))));
  return phases.includes("spinning") && phases.includes("washing");
};

/** Sensor with the end time of the same machine, when there is only one. */
export const washerTimeEntity = (
  hass: HomeAssistant,
  entityId: string,
): string | undefined => {
  const device = hass.entities[entityId]?.device_id;
  if (!device) return undefined;
  const times = Object.values(hass.entities).filter(
    (entry) =>
      entry.device_id === device &&
      !entry.hidden &&
      computeDomain(entry.entity_id) === "sensor" &&
      isEndTime(hass.states[entry.entity_id]),
  );
  return times.length === 1 ? times[0]!.entity_id : undefined;
};

/** Name of a phase in the visual editor. */
const phaseName = (phase: WasherPhase): string =>
  localize(undefined, `washer.phase.${phase}` as TranslationKey);

export const washerPhaseNames = (): string[] => WASHER_PHASES.map(phaseName);

/**
 * A row of `washer_states` in the visual editor. It has the name of the phase
 * and not its id: Home Assistant 2026.12 lists the value of each row as it is,
 * and not its label as 2027.1 does.
 */
export interface WasherStateRow {
  state?: string;
  phase?: string;
  /** Only in YAML: the row keeps it, without a field for it. */
  name?: string;
}

export const washerStateRows = (states: WasherStates): WasherStateRow[] =>
  Object.entries(states).map(([state, value]) => {
    const { phase, name } = phaseAndName(value);
    return {
      state,
      ...(phase ? { phase: phaseName(phase) } : {}),
      ...(name ? { name } : {}),
    };
  });

/** The rows as they are saved; undefined when none is complete. */
export const washerStatesOf = (
  rows: WasherStateRow[],
): WasherStates | undefined => {
  const entries = rows.flatMap(({ state, phase: label, name }) => {
    const phase = WASHER_PHASES.find((id) => phaseName(id) === label);
    if (!state || (!phase && !name)) return [];
    const value = name ? { ...(phase ? { phase } : {}), name } : phase!;
    return [[state, value] as const];
  });
  return entries.length ? Object.fromEntries(entries) : undefined;
};

/** CSS color of a phase. `color` replaces all but the one of an error. */
export const washerColor = (
  phase: WasherPhase,
  color?: string,
  colorOff?: string,
): string => {
  const name = PHASE_COLORS[phase];
  if (!name) return colorOff ?? "var(--state-inactive-color)";
  return color && phase !== "error" ? color : `var(--${name}-color)`;
};

const MINUTES: Record<string, number> = {
  ms: 1 / 60000,
  s: 1 / 60,
  min: 1,
  h: 60,
  d: 1440,
};

/** The time left changes by itself: it is the time at which the cycle ends. */
export const isEndTime = (timeObj: HassEntity | undefined): boolean =>
  timeObj?.attributes.device_class === "timestamp";

/**
 * "2 h 16 min left", from a sensor with the end time or the duration that is
 * left. The state of any other entity is shown as it is. Undefined when there
 * is no cycle or no time left, so the header says when it changed.
 */
export const washerTimeLeft = (
  hass: HomeAssistant,
  phase: WasherPhase,
  timeObj: HassEntity | undefined,
  now = Date.now(),
): string | undefined => {
  if (!timeObj || !TIMED_PHASES.includes(phase)) return undefined;
  const { state, attributes } = timeObj;
  if (["unavailable", "unknown", ""].includes(state)) return undefined;
  const unit = MINUTES[attributes.unit_of_measurement as string];
  if (!isEndTime(timeObj) && !unit) return hass.formatEntityState(timeObj);
  const left = Math.ceil(
    isEndTime(timeObj)
      ? (Date.parse(state) - now) / 60000
      : // Not 31 minutes for 0.5 h, which is not exact in every unit.
        Number((Number(state) * unit!).toFixed(3)),
  );
  if (!(left > 0)) return undefined;
  if (left === 1) return localize(hass, "washer.minute_left");
  const [hours, minutes] = [Math.floor(left / 60), left % 60];
  const time = [hours && `${hours} h`, minutes && `${minutes} min`]
    .filter(Boolean)
    .join(" ");
  return localize(hass, "washer.time_left", { time });
};

/** English states of the integrations that were asked for, by platform. */
const english = new Map<
  string,
  Record<string, string> | Promise<Record<string, string>>
>();

/** Platform and translation key of the state, for an entity that has one. */
const stateTranslation = (hass: HomeAssistant, stateObj: HassEntity) => {
  const entry = hass.entities?.[stateObj.entity_id];
  if (!entry?.platform || !entry.translation_key) return undefined;
  const { platform, translation_key: key } = entry;
  const domain = computeDomain(stateObj.entity_id);
  return {
    platform,
    key: `component.${platform}.entity.${domain}.${key}.state.${stateObj.state}`,
  };
};

/**
 * Integrations are often not translated to the user's language, and Home
 * Assistant gives the English state. To know it, ask once for the English
 * ones. Resolves to true when there is something new to draw.
 */
export const loadEnglishStates = async (
  hass: HomeAssistant,
  stateObj: HassEntity,
): Promise<boolean> => {
  const platform = stateTranslation(hass, stateObj)?.platform;
  if (!platform || !hasLanguage(hass)) return false;
  let states = english.get(platform);
  if (states && !(states instanceof Promise)) return false;
  if (!states) {
    states = hass
      .callWS<{ resources: Record<string, string> }>({
        type: "frontend/get_translations",
        language: "en",
        category: "entity",
        integration: [platform],
      })
      .then(
        ({ resources }) => resources,
        () => ({}),
      );
    english.set(platform, states);
  }
  english.set(platform, await states);
  return true;
};

/** Name the card gives to a state of the integrations, or to its phase. */
const knownName = (
  hass: HomeAssistant,
  stateObj: HassEntity,
  phase: WasherPhase,
): string =>
  localize(
    hass,
    `washer.state.${stateKey(stateObj.state)}` as TranslationKey,
  ) || localize(hass, `washer.phase.${phase}` as TranslationKey);

/**
 * Text of the state: the name `washer_states` gives it, or the card's one when
 * Home Assistant has none in the user's language (it would show `cool_down`,
 * or the English text). Undefined to leave its text.
 */
export const washerStateText = (
  hass: HomeAssistant,
  stateObj: HassEntity,
  states?: WasherStates,
): string | undefined => {
  const own = ownState(stateObj, states);
  if (own?.name) return own.name;
  const phase = own?.phase ?? knownPhase(stateObj);
  if (!phase) return undefined;
  const name = own?.phase
    ? localize(hass, `washer.phase.${phase}` as TranslationKey)
    : knownName(hass, stateObj, phase);
  const text = hass.formatEntityState(stateObj);
  if (text === stateObj.state) return name;
  if (!hasLanguage(hass)) return undefined;
  const translation = stateTranslation(hass, stateObj);
  const texts = translation && english.get(translation.platform);
  return texts && !(texts instanceof Promise)
    ? texts[translation.key] === text
      ? name
      : undefined
    : undefined;
};
