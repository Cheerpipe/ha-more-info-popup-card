// Contains code derived from the Home Assistant frontend, licensed under the
// Apache License 2.0. This file has been modified. See NOTICE and
// LICENSE-APACHE in https://github.com/Cheerpipe/ha-more-info-popup-card

/**
 * Selectable attributes shown as chips at the bottom of the native more-info
 * controls, with the service each one calls (see `more-info-light`, `-fan`,
 * `-climate`, `-vacuum`, `-humidifier`, `-water_heater`, `-media_player`).
 */
import {
  mdiAccount,
  mdiAccountArrowRight,
  mdiArrowOscillating,
  mdiArrowOscillatingOff,
  mdiCreation,
  mdiFan,
  mdiFire,
  mdiLoginVariant,
  mdiMusicNote,
  mdiPower,
  mdiRotateRight,
  mdiSnowflake,
  mdiSunSnowflakeVariant,
  mdiThermostat,
  mdiThermostatAuto,
  mdiTuneVariant,
  mdiWaterBoiler,
  mdiWaterPercent,
} from "@mdi/js";
import { computeDomain, computeStateName } from "../ha/entity";
import type { HassEntity, HomeAssistant } from "../ha/types";

export interface AttributeSelect {
  /** Option values, as strings (booleans are "true"/"false"). */
  options: (stateObj: HassEntity) => string[];
  value: (stateObj: HassEntity) => string | undefined;
  service: (stateObj: HassEntity) => [string, string];
  data: (value: string) => Record<string, unknown>;
  icon: string;
  /** hvac_mode / select options are states: format them as states. */
  formatAsState?: boolean;
  /** Fixed icons per option, like the native control (on/off style attributes). */
  optionIcons?: Record<string, string>;
  /**
   * Icons of the options: `true` the ones of the attribute, `false` none (the
   * native chip only has its own icon). Default: the attribute's, or the
   * state's for options that are states.
   */
  attributeIcons?: boolean;
  /** Home Assistant string of the label, where it isn't the attribute name. */
  labelKey?: string;
  /** The entity has it. Default: it lists options. */
  supported?: (stateObj: HassEntity) => boolean;
}

/** `supported_features` bits of the chips without a list of options. */
const FanFeature = { OSCILLATE: 2, DIRECTION: 4 } as const;
const WATER_HEATER_AWAY_MODE = 4;
const VACUUM_CLEAN_AREA = 16384;

const has = (domain: string, feature: number) => (stateObj: HassEntity) =>
  computeDomain(stateObj.entity_id) === domain &&
  ((stateObj.attributes.supported_features ?? 0) & feature) !== 0;

/** Native order of the options; the ones it doesn't know go last. */
const sorted =
  (order: readonly string[], options: (stateObj: HassEntity) => string[]) =>
  (stateObj: HassEntity) => {
    const index = (value: string) => {
      const found = order.indexOf(value);
      return found < 0 ? order.length : found;
    };
    return options(stateObj).sort((a, b) => index(a) - index(b));
  };

/** `HVAC_MODES` and `CLIMATE_HVAC_MODE_ICONS` (`src/data/climate.ts`). */
const HVAC_MODES = [
  "auto",
  "heat_cool",
  "heat",
  "cool",
  "dry",
  "fan_only",
  "off",
];
const HVAC_MODE_ICONS: Record<string, string> = {
  cool: mdiSnowflake,
  dry: mdiWaterPercent,
  fan_only: mdiFan,
  auto: mdiThermostatAuto,
  heat: mdiFire,
  off: mdiPower,
  heat_cool: mdiSunSnowflakeVariant,
};

/** `OPERATION_MODES` (`src/data/water_heater.ts`). */
const OPERATION_MODES = [
  "electric",
  "gas",
  "heat_pump",
  "eco",
  "performance",
  "high_demand",
  "off",
];

const list = (attribute: string) => (stateObj: HassEntity) =>
  ((stateObj.attributes[attribute] as unknown[] | undefined) ?? []).map(String);

const attr = (attribute: string) => (stateObj: HassEntity) => {
  const value = stateObj.attributes[attribute];
  return value == null ? undefined : String(value);
};

const simple = (
  listAttribute: string,
  attribute: string,
  service: string,
  icon: string,
): AttributeSelect => ({
  options: list(listAttribute),
  value: attr(attribute),
  service: (stateObj) => [computeDomain(stateObj.entity_id), service],
  data: (value) => ({ [attribute]: value }),
  icon,
});

const boolean = (
  attribute: string,
  service: string,
  icon: string,
  offIcon: string,
  supported: AttributeSelect["supported"],
): AttributeSelect => ({
  optionIcons: { true: icon, false: offIcon },
  supported,
  options: () => ["true", "false"],
  value: (stateObj) => String(Boolean(stateObj.attributes[attribute])),
  service: (stateObj) => [computeDomain(stateObj.entity_id), service],
  data: (value) => ({ [attribute]: value === "true" }),
  icon,
});

export const ATTRIBUTE_SELECTS: Record<string, AttributeSelect> = {
  effect: {
    ...simple("effect_list", "effect", "turn_on", mdiCreation),
  },
  preset_mode: simple(
    "preset_modes",
    "preset_mode",
    "set_preset_mode",
    mdiTuneVariant,
  ),
  fan_mode: simple("fan_modes", "fan_mode", "set_fan_mode", mdiFan),
  swing_mode: simple(
    "swing_modes",
    "swing_mode",
    "set_swing_mode",
    mdiArrowOscillating,
  ),
  swing_horizontal_mode: simple(
    "swing_horizontal_modes",
    "swing_horizontal_mode",
    "set_swing_horizontal_mode",
    mdiArrowOscillating,
  ),
  hvac_mode: {
    options: sorted(HVAC_MODES, list("hvac_modes")),
    value: (stateObj) => stateObj.state,
    service: () => ["climate", "set_hvac_mode"],
    data: (value) => ({ hvac_mode: value }),
    icon: mdiThermostat,
    optionIcons: HVAC_MODE_ICONS,
    formatAsState: true,
    labelKey: "ui.card.climate.mode",
  },
  fan_speed: {
    ...simple("fan_speed_list", "fan_speed", "set_fan_speed", mdiFan),
    attributeIcons: false,
  },
  mode: {
    ...simple("available_modes", "mode", "set_mode", mdiTuneVariant),
    labelKey: "ui.card.humidifier.mode",
  },
  direction: {
    options: () => ["forward", "reverse"],
    value: attr("direction"),
    service: () => ["fan", "set_direction"],
    data: (value) => ({ direction: value }),
    icon: mdiRotateRight,
    supported: has("fan", FanFeature.DIRECTION),
  },
  oscillating: boolean(
    "oscillating",
    "oscillate",
    mdiArrowOscillating,
    mdiArrowOscillatingOff,
    has("fan", FanFeature.OSCILLATE),
  ),
  // The state is the operation mode.
  operation_mode: {
    options: sorted(OPERATION_MODES, list("operation_list")),
    value: (stateObj) => stateObj.state,
    service: () => ["water_heater", "set_operation_mode"],
    data: (value) => ({ operation_mode: value }),
    icon: mdiWaterBoiler,
    formatAsState: true,
    attributeIcons: true,
    labelKey: "ui.card.water_heater.mode",
  },
  away_mode: {
    options: () => ["on", "off"],
    value: attr("away_mode"),
    service: () => ["water_heater", "set_away_mode"],
    data: (value) => ({ away_mode: value === "on" }),
    icon: mdiAccount,
    optionIcons: { on: mdiAccountArrowRight, off: mdiAccount },
    supported: has("water_heater", WATER_HEATER_AWAY_MODE),
  },
  source: {
    ...simple("source_list", "source", "select_source", mdiLoginVariant),
    attributeIcons: false,
  },
  sound_mode: {
    ...simple(
      "sound_mode_list",
      "sound_mode",
      "select_sound_mode",
      mdiMusicNote,
    ),
    attributeIcons: false,
  },
};

/** Label of a chip, the same as in the native more-info. */
export const attributeLabel = (
  hass: HomeAssistant,
  stateObj: HassEntity,
  attribute: string,
): string => {
  if (attribute === STATE_ATTRIBUTE) {
    return computeDomain(stateObj.entity_id) === "humidifier"
      ? hass.localize("ui.card.humidifier.state")
      : computeStateName(stateObj);
  }
  if (attribute === CLEAN_AREA_ATTRIBUTE) {
    return hass.localize("ui.dialogs.more_info_control.vacuum.cleaning");
  }
  const key = ATTRIBUTE_SELECTS[attribute]?.labelKey;
  return (
    (key && hass.localize(key)) ||
    hass.formatEntityAttributeName(stateObj, attribute)
  );
};

/** `select` / `input_select` entities: the state is the selected option. */
export const ENTITY_SELECT: AttributeSelect = {
  options: list("options"),
  value: (stateObj) => stateObj.state,
  service: (stateObj) => [computeDomain(stateObj.entity_id), "select_option"],
  data: (value) => ({ option: value }),
  icon: mdiTuneVariant,
  formatAsState: true,
};

/** `humidifier` on/off is a select chip natively ("State"). */
export const STATE_ATTRIBUTE = "state";
export const STATE_SELECT: AttributeSelect = {
  options: () => ["off", "on"],
  value: (stateObj) => stateObj.state,
  service: (stateObj) => [computeDomain(stateObj.entity_id), "toggle"],
  data: () => ({}),
  icon: mdiPower,
  formatAsState: true,
  attributeIcons: false,
};

/**
 * "Cleaning: by area" of a vacuum (`more-info-vacuum`): it opens a view
 * instead of listing options, but sits in the same row of chips.
 */
export const CLEAN_AREA_ATTRIBUTE = "clean_area";
export const supportsCleanArea = has("vacuum", VACUUM_CLEAN_AREA);

/**
 * The entity has what this chip changes. Unknown attributes (with their own
 * options and action) are up to the user.
 */
export const attributeSupported = (
  stateObj: HassEntity,
  attribute: string,
): boolean => {
  if (attribute === CLEAN_AREA_ATTRIBUTE) return supportsCleanArea(stateObj);
  const spec = ATTRIBUTE_SELECTS[attribute];
  if (!spec) return true;
  return spec.supported
    ? spec.supported(stateObj)
    : spec.options(stateObj).length > 0;
};

export const SELECT_DOMAINS = ["select", "input_select"];
export const NUMBER_DOMAINS = ["number", "input_number"];
export const TOGGLE_DOMAINS = [
  "switch",
  "input_boolean",
  "light",
  "fan",
  "siren",
  "automation",
  "script",
  "group",
  "media_player",
  "humidifier",
  "climate",
  "water_heater",
  "remote",
  "valve",
  "cover",
  "lock",
];

/** Attributes the editor offers for an entity (the ones it actually has). */
export const availableAttributes = (
  stateObj: HassEntity | undefined,
): string[] => {
  const names = [...Object.keys(ATTRIBUTE_SELECTS), CLEAN_AREA_ATTRIBUTE];
  return stateObj
    ? names.filter((name) => attributeSupported(stateObj, name))
    : names;
};
