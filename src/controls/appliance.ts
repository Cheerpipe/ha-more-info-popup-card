/**
 * What a washing machine, a dryer or a dishwasher is doing, from the sensor of
 * its integration. Home Assistant has no entity for them: each integration has
 * an enum sensor with states of its own, read here as the few phases that have
 * a drawing (`appliance-control.ts`).
 */
import { computeDomain } from "../ha/entity";
import type { HassEntity, HomeAssistant } from "../ha/types";
import {
  hasLanguage,
  localize,
  type TranslationKey,
} from "../localize/localize";

export const APPLIANCES = ["washer", "dryer", "dishwasher"] as const;

export type Appliance = (typeof APPLIANCES)[number];

/** States of each phase, in the integrations of the comments. */
const PHASE_STATES = {
  off: ["off", "power_off", "sleep", "inactive", "not_connected"],
  ready: [
    ...["initial", "initializing", "standby", "power_on", "on"], // lg_thinq
    ...["ready", "idle", "none", "stop"], // home_connect, miele, smartthings
    ...["not_running", "cancelled", "aborting", "cancel"], // miele, others
    "system_initialize", // whirlpool
  ],
  delayed: [
    ...["reserved", "reservation"], // lg_thinq, miele
    ...["delayedstart", "delay_wash"], // home_connect, smartthings
    ...["programmed", "waiting_to_start", "waiting_for_start"], // miele
    ...["delay_countdown", "smart_delay"], // whirlpool
  ],
  detecting: [
    ...["detecting", "display_loadsize", "detergent_amount"], // lg_thinq
    ...["checking_turbidity", "dispensing"], // lg_thinq
    ...["weight_sensing", "cycle_sensing"], // smartthings, whirlpool
    ...["flex_load_active", "automatic_start"], // miele
  ],
  washing: [
    ...["running", "prewash", "soaking", "cleaning"], // lg_thinq
    ...["run", "wash", "ai_wash", "pre_wash"], // home_connect, smartthings
    ...["in_use", "main_wash", "soak", "process_running"], // miele
    ...["program_running", "hygiene", "reactivating"], // miele
    ...["pre_dishwash", "main_dishwash"], // miele
    ...["pre_drain", "freeze_protection"], // smartthings
    "smart_grid_run", // lg_thinq
    ...["cycle_washing", "cycle_soaking", "cycle_filling"], // whirlpool
    ...["running_maincycle", "running_postcycle"], // whirlpool
    "washing",
  ],
  rinsing: [
    ...["rinsing", "softening", "add_drain"], // lg_thinq
    ...["rinse", "ai_rinse", "cycle_rinsing"], // smartthings, whirlpool
    ...["rinses", "interim_rinse", "final_rinse", "rinse_out_lint"], // miele
    "drain", // miele
  ],
  spinning: [
    ...["spinning", "spin", "ai_spin"], // lg_thinq, smartthings
    ...["thermo_spin", "cycle_spinning"], // miele, whirlpool
  ],
  drying: [
    ...["drying", "night_dry"], // lg_thinq
    ...["air_wash", "timed_drying", "hygiene_drying", "warm_air"],
    ...["ai_drying", "dehumidifying", "continuous_dehumidifying"], // smartthings
    ...["internal_care", "thawing_frozen_inside"], // smartthings
    ...["extra_dry", "normal", "normal_plus", "slightly_dry"], // miele
    ...["hand_iron", "hand_iron_1", "hand_iron_2", "machine_iron"], // miele
    ...["moisten", "smoothing", "perfect_dry_active"], // miele
  ],
  steaming: [
    ...["refreshing", "steam", "stay", "steam_softening"], // lg_thinq
    ...["presteam", "sterilize"], // lg_thinq
    ...["steam_smoothing", "steam_reduction", "disinfecting"], // miele
    "freshen_up_and_moisten", // miele
    "sanitizing", // smartthings
  ],
  cooling: [
    ...["cool_down", "cooling", "cooling_down", "comfort_cooling"],
    ...["safety_cooling", "venting"], // miele
  ],
  wrinkle: ["wrinkle_care", "wrinkle_prevent", "anti_crease"],
  paused: [
    ...["pause", "paused", "rinse_hold"],
    ...["program_interrupted", "starch_stop"], // miele
    ...["delay_paused", "smart_grid_pause"], // whirlpool
  ],
  done: [
    ...["end", "complete", "done", "running_end", "cleaning_is_done"],
    ...["finish", "finished", "program_ended", "process_finished"],
  ],
  error: [
    ...["error", "power_fail", "as_pop_up"], // lg_thinq
    ...["actionrequired", "failure"], // home_connect, miele
    ...["exception", "hard_stop_or_error", "power_failure"], // whirlpool
  ],
} as const satisfies Record<string, readonly string[]>;

export type AppliancePhase = keyof typeof PHASE_STATES;

export const APPLIANCE_PHASES = Object.keys(PHASE_STATES) as AppliancePhase[];

const PHASE_OF = new Map<string, AppliancePhase>(
  APPLIANCE_PHASES.flatMap((phase) =>
    PHASE_STATES[phase].map((state) => [state, phase] as const),
  ),
);

/**
 * Phases that an appliance does not have, and the one it draws for them. The
 * same word is not the same work everywhere: a dryer that is `running` dries.
 */
const OTHER_PHASE: Record<
  Appliance | "unknown",
  Partial<Record<AppliancePhase, AppliancePhase>>
> = {
  washer: { wrinkle: "done" },
  dryer: { washing: "drying", rinsing: "drying", spinning: "drying" },
  dishwasher: {
    detecting: "washing",
    spinning: "washing",
    steaming: "washing",
    wrinkle: "done",
  },
  unknown: { wrinkle: "done" },
};

/** Phases with a drawing of their own. */
export const phasesOf = (appliance: Appliance | undefined): AppliancePhase[] =>
  APPLIANCE_PHASES.filter(
    (phase) => !OTHER_PHASE[appliance ?? "unknown"][phase],
  );

/** Color of each phase; the others use the inactive color. */
const PHASE_COLORS: Partial<Record<AppliancePhase, string>> = {
  delayed: "blue",
  detecting: "blue",
  washing: "blue",
  rinsing: "cyan",
  spinning: "blue",
  drying: "orange",
  steaming: "teal",
  cooling: "light-blue",
  paused: "warning",
  wrinkle: "success",
  done: "success",
  error: "red",
};

/** Phases of a cycle that is under way: the ones with a time left. */
const TIMED_PHASES: readonly AppliancePhase[] = [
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

/** The options of the state card for an appliance. */
export interface ApplianceConfig {
  entity?: string;
  control?: string;
  appliance?: Appliance | "auto";
  appliance_states?: ApplianceStates;
  /** As it was called when there were only washers. */
  washer_states?: ApplianceStates;
}

/** What `appliance_states` says of a state: its phase, its name, or both. */
export type ApplianceStateConfig =
  AppliancePhase | { phase?: AppliancePhase; name?: string };

export type ApplianceStates = Record<string, ApplianceStateConfig>;

const phaseAndName = (
  value: ApplianceStateConfig,
): { phase?: AppliancePhase; name?: string } =>
  typeof value === "string" ? { phase: value } : value;

/** The entry of `appliance_states` for the state the entity has. */
const ownState = (
  stateObj: HassEntity,
  states: ApplianceStates | undefined,
) => {
  const key = stateKey(stateObj.state);
  const own = Object.entries(states ?? {}).find(
    ([state]) => stateKey(state) === key,
  );
  return own && phaseAndName(own[1]);
};

/** Throws for a `appliance_states` that the card can't read. */
export const assertApplianceStates = (
  states: ApplianceStates | undefined,
): void => {
  for (const [state, value] of Object.entries(states ?? {})) {
    const { phase, name } = (value && phaseAndName(value)) || {};
    if (phase !== undefined && !APPLIANCE_PHASES.includes(phase)) {
      throw new Error(
        `Unknown appliance phase "${phase}": use ${APPLIANCE_PHASES.join(", ")}`,
      );
    }
    if (!phase && !name) {
      throw new Error(`appliance_states: "${state}" needs a phase or a name`);
    }
  }
};

/** Phase of a state the integrations use, if it is one. */
const knownPhase = (stateObj: HassEntity): AppliancePhase | undefined =>
  // A binary sensor or a switch only says that the machine is working.
  stateObj.state === "on" && computeDomain(stateObj.entity_id) !== "sensor"
    ? "washing"
    : PHASE_OF.get(stateKey(stateObj.state));

/**
 * Phase to draw: the one `appliance_states` gives to the state, or the one of
 * the integrations' states. A state nobody knows is a machine at rest.
 */
export const appliancePhase = (
  stateObj: HassEntity,
  appliance?: Appliance,
  states?: ApplianceStates,
): AppliancePhase => {
  const { state } = stateObj;
  const phase =
    ownState(stateObj, states)?.phase ??
    (["unavailable", "unknown"].includes(state)
      ? "off"
      : (knownPhase(stateObj) ?? "ready"));
  return OTHER_PHASE[appliance ?? "unknown"][phase] ?? phase;
};

/** Entities whose only states are on and off. */
const ON_OFF_DOMAINS = ["binary_sensor", "switch", "input_boolean"];

/** The entity has, or can have, states that only `appliance_states` can draw. */
export const hasUnknownStates = (stateObj: HassEntity): boolean => {
  const { options } = stateObj.attributes;
  return Array.isArray(options)
    ? options.some((state) => !PHASE_OF.has(stateKey(String(state))))
    : !ON_OFF_DOMAINS.includes(computeDomain(stateObj.entity_id));
};

/** What the model of the device says, in lg_thinq and in miele. */
const MODELS: [RegExp, Appliance][] = [
  [/\(DEVICE_(WASHTOWER_|WASHCOMBO_)?(WASHER|MAIN|MINI)\)$/, "washer"],
  [/\(DEVICE_(WASHTOWER_)?DRYER\)$/, "dryer"],
  [/\(DEVICE_DISH_WASHER\)$/, "dishwasher"],
  [/^(Washing machine|Washer dryer)$/, "washer"],
  [/^Tumble dryer$/, "dryer"],
  [/^Dishwasher$/, "dishwasher"],
];

/**
 * home_connect never says it. Its programs do (`laundry_care_dryer_cotton`),
 * and so do the other entities of the device.
 */
const HINTS: [RegExp, Appliance][] = [
  [
    /^dishcare_dishwasher_|^(salt|rinse_aid)_|^(brilliance|zeolite)_dry$/,
    "dishwasher",
  ],
  [/^laundry_care_washer_|^(spin_speed|washer_temperature)$|i_dos/, "washer"],
  [/^laundry_care_dryer_|^(drying_target|drying_process_finished)$/, "dryer"],
];

const siblings = (hass: HomeAssistant, entityId: string) => {
  const device = hass.entities?.[entityId]?.device_id;
  return device
    ? Object.values(hass.entities).filter((entry) => entry.device_id === device)
    : [];
};

export interface DetectedAppliance {
  appliance: Appliance;
  /**
   * The integration says it. Otherwise it is a guess from the other entities
   * of the device, which the editor saves: they can be disabled later.
   */
  sure: boolean;
}

/** The controls that draw an appliance. */
export const isAppliance = (control: string | undefined): boolean =>
  control === "appliance" || control === "washer";

/** Throws for an `appliance` that the card does not know. */
export const assertAppliance = (appliance: string | undefined): void => {
  const known: readonly string[] = ["auto", ...APPLIANCES];
  if (appliance && !known.includes(appliance)) {
    throw new Error(
      `Unknown appliance "${appliance}": use ${known.join(", ")}`,
    );
  }
};

/** The appliance a sensor is of, for the integrations that let it be known. */
export const detectAppliance = (
  hass: HomeAssistant | undefined,
  entityId: string | undefined,
): DetectedAppliance | undefined => {
  const entry = entityId ? hass?.entities?.[entityId] : undefined;
  if (!hass || !entry) return undefined;
  // smartthings and whirlpool: `dryer_job_state`.
  const named = APPLIANCES.find((id) =>
    entry.translation_key?.startsWith(`${id}_`),
  );
  const model = hass.devices?.[entry.device_id ?? ""]?.model ?? "";
  const known = named ?? MODELS.find(([pattern]) => pattern.test(model))?.[1];
  if (known) return { appliance: known, sure: true };
  if (entry.platform !== "home_connect") return undefined;
  const hints = siblings(hass, entry.entity_id).flatMap(
    ({ entity_id: id, translation_key: key }) => [
      ...((hass.states[id]?.attributes.options as string[] | undefined) ?? []),
      key ?? "",
    ],
  );
  const guess = HINTS.find(([pattern]) =>
    hints.some((hint) => pattern.test(hint)),
  )?.[1];
  return guess && { appliance: guess, sure: false };
};

/** The appliance to draw: the chosen one always wins over the detected one. */
export const configAppliance = (
  hass: HomeAssistant | undefined,
  { entity, control, appliance }: ApplianceConfig,
): Appliance | undefined => {
  if (control === "washer") return "washer";
  return appliance && appliance !== "auto"
    ? appliance
    : detectAppliance(hass, entity)?.appliance;
};

export const configStates = (config: ApplianceConfig): ApplianceStates => ({
  ...config.washer_states,
  ...config.appliance_states,
});

/**
 * The appliance of a sensor with the state of one, to suggest the card for it.
 * Without an integration that tells, only a machine that washes and spins.
 */
export const applianceOf = (
  hass: HomeAssistant,
  stateObj: HassEntity,
): DetectedAppliance | undefined => {
  const { options } = stateObj.attributes;
  // A select with the same options chooses a cycle.
  if (computeDomain(stateObj.entity_id) !== "sensor") return undefined;
  if (!Array.isArray(options)) return undefined;
  const phases = options.map((state) => PHASE_OF.get(stateKey(String(state))));
  const works = phases.includes("washing") || phases.includes("drying");
  if (!works || !(phases.includes("done") || phases.includes("paused")))
    return undefined;
  return (
    detectAppliance(hass, stateObj.entity_id) ??
    (phases.includes("washing") && phases.includes("spinning")
      ? { appliance: "washer", sure: false }
      : undefined)
  );
};

/** Sensors with the time left: lg_thinq, miele, home_connect, others. */
const TIME_KEYS = [
  ...["remain", "remaining_time", "program_finish_time"],
  ...["completion_time", "end_time"],
];

/** Sensor with the time left of the same machine, when there is only one. */
export const applianceTimeEntity = (
  hass: HomeAssistant,
  entityId: string,
): string | undefined => {
  const sensors = siblings(hass, entityId).filter(
    (entry) => !entry.hidden && computeDomain(entry.entity_id) === "sensor",
  );
  const named = sensors.filter((entry) =>
    TIME_KEYS.includes(entry.translation_key ?? ""),
  );
  const times = sensors.filter((entry) =>
    isEndTime(hass.states[entry.entity_id]),
  );
  const found = named.length === 1 ? named : times;
  return found.length === 1 ? found[0]!.entity_id : undefined;
};

/** Name of a phase. Some languages have another one for some appliance. */
const phaseName = (
  hass: HomeAssistant | undefined,
  phase: AppliancePhase,
  appliance?: Appliance,
): string =>
  localize(
    hass,
    `appliance.phase.${phase}.${appliance ?? "unknown"}` as TranslationKey,
  ) || localize(hass, `appliance.phase.${phase}` as TranslationKey);

/** Names of the drawings of an appliance, for the visual editor. */
export const appliancePhaseNames = (appliance?: Appliance): string[] =>
  phasesOf(appliance).map((phase) => phaseName(undefined, phase, appliance));

/**
 * A row of `appliance_states` in the visual editor. It has the name of the phase
 * and not its id: Home Assistant 2026.12 lists the value of each row as it is,
 * and not its label as 2027.1 does.
 */
export interface ApplianceStateRow {
  state?: string;
  phase?: string;
  /** Only in YAML: the row keeps it, without a field for it. */
  name?: string;
}

export const applianceStateRows = (
  states: ApplianceStates,
  appliance?: Appliance,
): ApplianceStateRow[] =>
  Object.entries(states).map(([state, value]) => {
    const { phase, name } = phaseAndName(value);
    return {
      state,
      ...(phase ? { phase: phaseName(undefined, phase, appliance) } : {}),
      ...(name ? { name } : {}),
    };
  });

/**
 * The rows as they are saved; undefined when none is complete. A name of any
 * appliance is good: the rows still have the ones of the appliance before.
 */
export const applianceStatesOf = (
  rows: ApplianceStateRow[],
): ApplianceStates | undefined => {
  const entries = rows.flatMap(({ state, phase: label, name }) => {
    const phase = APPLIANCE_PHASES.find((id) =>
      [undefined, ...APPLIANCES].some(
        (appliance) => phaseName(undefined, id, appliance) === label,
      ),
    );
    if (!state || (!phase && !name)) return [];
    const value = name ? { ...(phase ? { phase } : {}), name } : phase!;
    return [[state, value] as const];
  });
  return entries.length ? Object.fromEntries(entries) : undefined;
};

/** CSS color of a phase. `color` replaces all but the one of an error. */
export const applianceColor = (
  phase: AppliancePhase,
  color?: string,
  colorOff?: string,
): string => {
  const name = PHASE_COLORS[phase];
  if (!name) return colorOff ?? "var(--state-inactive-color)";
  return color && phase !== "error" ? color : `var(--${name}-color)`;
};

/** A cycle is under way: it has a time left, and it started. */
export const isTimed = (phase: AppliancePhase): boolean =>
  TIMED_PHASES.includes(phase);

const duration = (total: number): string =>
  [
    total >= 60 && `${Math.floor(total / 60)} h`,
    total % 60 && `${total % 60} min`,
  ]
    .filter(Boolean)
    .join(" ");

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
export const applianceTimeLeft = (
  hass: HomeAssistant,
  phase: AppliancePhase,
  timeObj: HassEntity | undefined,
  now = Date.now(),
): string | undefined => {
  if (!timeObj || !isTimed(phase)) return undefined;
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
  if (left === 1) return localize(hass, "appliance.minute_left");
  return localize(hass, "appliance.time_left", { time: duration(left) });
};

/** "Running for 1 h 20 min", under the state in the place of the time left. */
export const applianceTimeRunning = (
  hass: HomeAssistant,
  start: number,
  now = Date.now(),
): string =>
  localize(hass, "appliance.time_running", {
    time: duration(Math.max(1, Math.floor((now - start) / 60000))),
  });

/** A cycle that started before this is not looked for. */
const LONGEST_CYCLE = 24 * 60 * 60 * 1000;

/**
 * When the cycle under way started, from the history of the sensor: no
 * integration says it, and the last change is only the one of the phase.
 * Undefined when the history does not have the start.
 */
export const cycleStart = async (
  hass: HomeAssistant,
  stateObj: HassEntity,
  phaseOf: (state: string) => AppliancePhase,
  now = Date.now(),
): Promise<number | undefined> => {
  const entityId = stateObj.entity_id;
  const history = await hass
    .callWS<Record<string, { s: string; lu: number; lc?: number }[]>>({
      type: "history/history_during_period",
      start_time: new Date(now - LONGEST_CYCLE).toISOString(),
      end_time: new Date(now).toISOString(),
      entity_ids: [entityId],
      minimal_response: true,
      no_attributes: true,
      significant_changes_only: false,
    })
    .catch(() => undefined);
  // The recorder takes some seconds to have the state of now.
  let start = Date.parse(stateObj.last_changed);
  for (const entry of [...(history?.[entityId] ?? [])].reverse()) {
    // The connection of a machine drops now and then in the middle of a cycle.
    if (["unavailable", "unknown"].includes(entry.s)) continue;
    if (!isTimed(phaseOf(entry.s))) return start;
    start = Math.min(start, (entry.lc ?? entry.lu) * 1000);
  }
  return undefined;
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
  phase: AppliancePhase,
  appliance?: Appliance,
): string =>
  localize(
    hass,
    `appliance.state.${stateKey(stateObj.state)}` as TranslationKey,
  ) || phaseName(hass, phase, appliance);

/**
 * Text of the state: the name `appliance_states` gives it, or the card's one when
 * Home Assistant has none in the user's language (it would show `cool_down`,
 * or the English text). Undefined to leave its text.
 */
export const applianceStateText = (
  hass: HomeAssistant,
  stateObj: HassEntity,
  appliance?: Appliance,
  states?: ApplianceStates,
): string | undefined => {
  const own = ownState(stateObj, states);
  if (own?.name) return own.name;
  if (!own?.phase && !knownPhase(stateObj)) return undefined;
  const phase = appliancePhase(stateObj, appliance, states);
  const name = own?.phase
    ? phaseName(hass, phase, appliance)
    : knownName(hass, stateObj, phase, appliance);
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
