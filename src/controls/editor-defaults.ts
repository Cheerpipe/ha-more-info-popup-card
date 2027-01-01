/**
 * Values the control cards use for unset options, as their visual editors
 * show them (`form-editor.ts`): filled in on display, left out on save.
 */
import type { HomeAssistant } from "../ha/types";
import { defaultShowArrow, type ControlsCardConfig } from "./items";
import type { StateCardConfig } from "./state-card";
import { defaultShowState, resolveStateControl } from "./state-controls";
import {
  applianceStateRows,
  applianceStatesOf,
  configAppliance,
  detectAppliance,
  type ApplianceStateRow,
} from "./appliance";

export interface EditorDefaults<C> {
  /** Config as shown: options left unset get the value the card uses. */
  fill: (config: C, hass: HomeAssistant | undefined) => C;
  /** Config as saved: options equal to that value are removed. */
  strip: (config: C, hass: HomeAssistant | undefined) => C;
}

/** `config` without the options whose value equals the one in `values`. */
export const stripDefaults = <T extends object>(
  config: T,
  values: Partial<T>,
): T => {
  const result = { ...config };
  for (const [key, value] of Object.entries(values)) {
    if (result[key as keyof T] === value) delete result[key as keyof T];
  }
  return result;
};

const stateCardValues = (
  config: StateCardConfig,
  hass: HomeAssistant | undefined,
): Partial<StateCardConfig> => ({
  ...(config.entity
    ? {
        show_state: defaultShowState(
          config.entity,
          resolveStateControl(config.control, hass?.states[config.entity]),
        ),
      }
    : {}),
  ...(config.control === "appliance" &&
  detectAppliance(hass, config.entity)?.sure
    ? { appliance: "auto" }
    : {}),
  show_last_changed: true,
  show_cancel: true,
  show_clean_areas: true,
  remote: "auto",
  remote_profile: "auto",
  remote_view: "now_playing",
  haptics: true,
  seek_color: "theme",
});

/** Lists of rows in the form (the `object` selector). */
const STATE_ROWS = ["appliance_states", "washer_states"] as const;

const withStateRows = (
  config: StateCardConfig,
  hass: HomeAssistant | undefined,
): StateCardConfig => {
  const result = { ...config };
  for (const key of STATE_ROWS) {
    const states = result[key];
    if (states && !Array.isArray(states)) {
      result[key] = applianceStateRows(
        states,
        configAppliance(hass, config),
      ) as never;
    }
  }
  return result;
};

const withoutStateRows = (config: StateCardConfig): StateCardConfig => {
  const result = { ...config };
  for (const key of STATE_ROWS) {
    const rows: unknown = result[key];
    if (!Array.isArray(rows)) continue;
    const states = applianceStatesOf(rows as ApplianceStateRow[]);
    if (states) result[key] = states;
    else delete result[key];
  }
  return result;
};

/**
 * An appliance that is only guessed is saved, because what it is guessed from
 * can change. Without a guess, the field is empty until one is chosen.
 */
const withAppliance = (
  config: StateCardConfig,
  hass: HomeAssistant | undefined,
): StateCardConfig => {
  const detected = detectAppliance(hass, config.entity);
  if (
    config.control !== "appliance" ||
    (config.appliance && config.appliance !== "auto") ||
    detected?.sure
  ) {
    return config;
  }
  const rest = { ...config };
  delete rest.appliance;
  return detected ? { ...rest, appliance: detected.appliance } : rest;
};

export const STATE_CARD_DEFAULTS: EditorDefaults<StateCardConfig> = {
  fill: (config, hass) => ({
    ...stateCardValues(config, hass),
    ...withStateRows(withAppliance(config, hass), hass),
  }),
  strip: (config, hass) =>
    stripDefaults(
      withAppliance(withoutStateRows(config), hass),
      stateCardValues(config, hass),
    ),
};

type ControlItem = ControlsCardConfig["controls"][number];

const mapItems = (
  config: ControlsCardConfig,
  hass: HomeAssistant | undefined,
  apply: (item: ControlItem, values: Partial<ControlItem>) => ControlItem,
): ControlsCardConfig => ({
  ...config,
  controls: (config.controls ?? []).map((item) =>
    apply(item, {
      show_arrow: defaultShowArrow(
        item,
        Boolean(item.entity && hass?.states[item.entity]),
      ),
    }),
  ),
});

export const CONTROLS_CARD_DEFAULTS: EditorDefaults<ControlsCardConfig> = {
  fill: (config, hass) =>
    mapItems(config, hass, (item, values) => ({ ...values, ...item })),
  strip: (config, hass) => mapItems(config, hass, stripDefaults),
};
