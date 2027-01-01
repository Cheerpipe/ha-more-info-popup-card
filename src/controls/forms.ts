/**
 * Native `ha-form` schemas of the control card editors (`editors.ts`). The
 * controls list uses HA's `object` selector with `multiple`, which gives the
 * native reorderable list with an edit form per item.
 */
import { localize, type TranslationKey } from "../localize/localize";
import {
  attributeSupported,
  availableAttributes,
  STATE_ATTRIBUTE,
  supportsCleanArea,
} from "./attributes";
import {
  inferControlType,
  type ControlItemConfig,
  type ControlType,
} from "./items";
import { computeStateName } from "../ha/entity";
import type { HomeAssistant } from "../ha/types";
import { computeDomain } from "../ha/entity";
import { DEVICE_PLATFORMS, integrationName, presetFor } from "./remote-keymap";
import {
  companionMediaPlayer,
  DEFAULT_POWER_COLOR,
  platformOf,
  remoteChoices,
  remoteTarget,
  REMOTE_PROFILE_IDS,
  type RemoteTarget,
} from "./remote-profiles";
import { bindSample, entitySelector } from "../template-sample";
import type { StateCardConfig } from "./state-card";
import {
  defaultShowState,
  resolveStateControl,
  STATE_CONTROLS,
  type StateControlName,
} from "./state-controls";
import {
  appliancePhaseNames,
  APPLIANCES,
  configAppliance,
  configStates,
  detectAppliance,
  hasUnknownStates,
  isAppliance,
} from "./appliance";

const lang = () => undefined;

const label = (key: string): string =>
  localize(lang(), `controls.${key}` as TranslationKey);

const select = (values: string[], prefix: string, custom = false) => ({
  select: {
    mode: "dropdown",
    custom_value: custom,
    options: values.map((value) => ({
      value,
      label: localize(lang(), `${prefix}.${value}` as TranslationKey) || value,
    })),
  },
});

const APPEARANCE = {
  name: "appearance",
  selector: select(["plain", "card"], "controls.appearance"),
};

const computeLabel = (schema: { name: string }) =>
  label(schema.name) || schema.name;

/**
 * `remote` option: automatic, none, or one of the remotes and Apple TV media
 * players (a media player stands for the remote of its device). Typing any
 * other entity id is allowed.
 */
const remoteSelector = (hass: HomeAssistant | undefined) => ({
  select: {
    mode: "dropdown",
    custom_value: true,
    options: [
      ...["auto", "none"].map((value) => ({
        value,
        label: localize(lang(), `controls.remote.${value}` as TranslationKey),
      })),
      ...(hass ? remoteChoices(hass) : []).map((entityId) => ({
        value: entityId,
        label: `${computeStateName(hass!.states[entityId]!)} (${entityId})`,
      })),
    ],
  },
});

/** What the remote of this config drives, for the editor. */
const editorRemote = (
  config: Partial<StateCardConfig>,
  hass: HomeAssistant | undefined,
  control: StateControlName | undefined,
): RemoteTarget | undefined => {
  const entity = config.entity;
  if (!hass || !entity) return undefined;
  if (computeDomain(entity) === "remote") {
    return control === "remote"
      ? { remote: entity, device: companionMediaPlayer(hass, entity) }
      : undefined;
  }
  if (control !== "media_player" && control !== "remote") return undefined;
  return remoteTarget(hass, entity, {
    ...config,
    remote:
      control === "remote" && config.remote === "none" ? "auto" : config.remote,
  });
};

/**
 * `remote_profile` option: automatic (named after the preset it finds, or
 * the integration that has none), the presets, or none.
 */
const profileSelector = (
  hass: HomeAssistant | undefined,
  config: Partial<StateCardConfig>,
) => {
  const stateObj = config.entity ? hass?.states[config.entity] : undefined;
  const target =
    hass && stateObj
      ? editorRemote(
          config,
          hass,
          resolveStateControl(config.control, stateObj),
        )
      : undefined;
  const detected =
    hass && target
      ? presetFor(hass, {
          ...target,
          options: { remote_profile: "auto" },
        })
      : {};
  const auto = detected.profile
    ? localize(lang(), "controls.remote_profile.auto_detected", {
        preset: localize(
          lang(),
          `controls.remote_profile.${detected.profile.id}` as TranslationKey,
        ),
      })
    : hass && detected.unsupported
      ? localize(lang(), "controls.remote_profile.auto_missing", {
          integration: integrationName(hass, detected.unsupported),
        })
      : localize(lang(), "controls.remote_profile.auto");
  return {
    select: {
      mode: "dropdown",
      options: [
        { value: "auto", label: auto },
        ...REMOTE_PROFILE_IDS.map((value) => ({
          value,
          label: localize(
            lang(),
            `controls.remote_profile.${value}` as TranslationKey,
          ),
        })),
        {
          value: "none",
          label: localize(lang(), "controls.remote_profile.none"),
        },
      ],
    },
  };
};

/** `appliance` option: automatic only when the integration says what it is. */
const applianceSelector = (
  hass: HomeAssistant | undefined,
  config: Partial<StateCardConfig>,
) => {
  const name = (value: string) =>
    localize(lang(), `controls.appliance.${value}` as TranslationKey);
  const detected = detectAppliance(hass, config.entity);
  return {
    select: {
      mode: "dropdown",
      options: [
        ...(detected?.sure
          ? [
              {
                value: "auto",
                label: localize(lang(), "controls.appliance.auto", {
                  appliance: name(detected.appliance),
                }),
              },
            ]
          : []),
        ...APPLIANCES.map((value) => ({ value, label: name(value) })),
      ],
    },
  };
};

/** The one the card has: `washer_states` is the same, from an older version. */
const statesOption = (config: Partial<StateCardConfig>) =>
  config.washer_states && !config.appliance_states
    ? "washer_states"
    : "appliance_states";

/** Controls that take `icon` / `color` (the others draw their own icons). */
const ICON_CONTROLS: readonly (StateControlName | undefined)[] = [
  "toggle",
  "trigger",
  "push",
];
const NO_COLOR_CONTROLS: readonly (StateControlName | undefined)[] = [
  undefined,
  "media_player",
  "remote",
  "more_info",
];
const BUTTON_TEXT_CONTROLS: readonly (StateControlName | undefined)[] = [
  "trigger",
  "push",
  "press",
  "script",
];

/**
 * State card options that do something with this config: the editor hides
 * the others (an icon for a thermostat, the remote options for a light…).
 * Without the entity's state nothing can be told, so all of them show.
 */
export const stateCardOptions = (
  config: Partial<StateCardConfig>,
  hass: HomeAssistant | undefined,
): Set<string> | undefined => {
  const entity = config.entity;
  const stateObj = entity ? hass?.states[entity] : undefined;
  if (!entity || !stateObj) return undefined;
  const control = resolveStateControl(config.control, stateObj);
  const domain = computeDomain(entity);
  const showState = config.show_state ?? defaultShowState(entity, control);
  const mediaPlayer = domain === "media_player";
  const target = editorRemote(config, hass, control);
  const withRemote =
    control === "remote" || (control === "media_player" && Boolean(target));
  const remotePlatform = hass ? platformOf(hass, target?.remote) : undefined;
  const options: [string, boolean][] = [
    ["show_last_changed", showState],
    [
      "show_cancel",
      domain === "script" && (control === "trigger" || control === "push"),
    ],
    [
      "show_clean_areas",
      control === "vacuum_status" && supportsCleanArea(stateObj),
    ],
    [
      "time_entity",
      isAppliance(control) && showState && config.show_last_changed !== false,
    ],
    ["appliance", control === "appliance"],
    [
      statesOption(config),
      isAppliance(control) &&
        (hasUnknownStates(stateObj) ||
          Object.keys(configStates(config)).length > 0),
    ],
    ["state_override", showState || BUTTON_TEXT_CONTROLS.includes(control)],
    ["icon", ICON_CONTROLS.includes(control)],
    ["icon_off", control === "toggle"],
    ["color", !NO_COLOR_CONTROLS.includes(control)],
    ["color_off", !NO_COLOR_CONTROLS.includes(control)],
    ["button_layout", control === "push"],
    // Shown on any media player: a universal one needs it to get a remote.
    [
      "remote",
      mediaPlayer && (control === "media_player" || control === "remote"),
    ],
    ["remote_profile", Boolean(target)],
    [
      "remote_device",
      Boolean(target) &&
        (DEVICE_PLATFORMS.includes(remotePlatform ?? "") ||
          config.remote_profile === "none" ||
          Boolean(config.remote_device)),
    ],
    [
      "remote_keys",
      Boolean(target) && Object.keys(config.remote_keys ?? {}).length > 0,
    ],
    ["remote_view", control === "media_player" && withRemote],
    ["audio_entity", withRemote],
    ["haptics", withRemote],
    ["power_color", withRemote],
    ["seek_color", withRemote],
  ];
  return new Set([
    "entity",
    "control",
    "show_state",
    "appearance",
    ...options.filter(([, shown]) => shown).map(([name]) => name),
  ]);
};

/** Rows of a state of the entity and its drawing (`editor-defaults.ts`). */
const applianceStatesSelector = (
  hass: HomeAssistant | undefined,
  config: Partial<StateCardConfig>,
) => ({
  object: {
    multiple: true,
    reorder: false,
    label_field: "state",
    description_field: "phase",
    fields: {
      state: {
        label: label("appliance_state"),
        required: true,
        selector: {
          state: {
            entity_id: config.entity,
            hide_states: ["unavailable", "unknown"],
          },
        },
      },
      phase: {
        label: label("appliance_phase"),
        required: true,
        selector: {
          select: {
            mode: "dropdown",
            options: appliancePhaseNames(configAppliance(hass, config)),
          },
        },
      },
    },
  },
});

interface FormField {
  name: string;
  type?: string;
  schema?: FormField[];
  [key: string]: unknown;
}

/** `schema` without the fields not in `shown` (and grids left empty). */
export const filterSchema = <T extends FormField>(
  schema: T[],
  shown: Set<string> | undefined,
): T[] =>
  !shown
    ? schema
    : schema.flatMap((field) => {
        if (field.type === "grid" && field.schema) {
          const inner = filterSchema(field.schema, shown);
          return inner.length ? [{ ...field, schema: inner }] : [];
        }
        return shown.has(field.name) ? [field] : [];
      });

export const stateCardForm = () => ({
  schema: (
    hass: HomeAssistant | undefined,
    config: Partial<StateCardConfig> = {},
  ) =>
    filterSchema(stateCardSchema(hass, config), stateCardOptions(config, hass)),
  computeLabel,
  computeHelper: (schema: { name: string; helper?: string }) =>
    schema.helper ||
    localize(lang(), `controls.${schema.name}_helper` as TranslationKey) ||
    undefined,
});

/** The same as "position" and "appliance" now: only for the cards with them. */
const OLD_CONTROLS = ["cover_toggle", "washer"];

const stateCardSchema = (
  hass: HomeAssistant | undefined,
  config: Partial<StateCardConfig>,
): FormField[] => [
  { name: "entity", required: true, selector: entitySelector(hass) },
  {
    name: "control",
    selector: select(
      [
        "auto",
        "none",
        ...Object.keys(STATE_CONTROLS).filter(
          (name) => !OLD_CONTROLS.includes(name) || config.control === name,
        ),
      ],
      "controls.control",
    ),
  },
  {
    name: "appliance",
    required: true,
    helper: configAppliance(hass, config)
      ? undefined
      : label("appliance_unknown"),
    selector: applianceSelector(hass, config),
  },
  {
    name: "",
    type: "grid",
    schema: [
      { name: "show_state", selector: { boolean: {} } },
      { name: "show_last_changed", selector: { boolean: {} } },
      { name: "show_cancel", selector: { boolean: {} } },
      { name: "show_clean_areas", selector: { boolean: {} } },
    ],
  },
  { name: "time_entity", selector: { entity: { domain: "sensor" } } },
  {
    name: statesOption(config),
    selector: applianceStatesSelector(hass, config),
  },
  { name: "state_override", selector: { text: {} } },
  {
    name: "",
    type: "grid",
    schema: [
      { name: "icon", selector: { icon: {} } },
      { name: "icon_off", selector: { icon: {} } },
      { name: "color", selector: { ui_color: {} } },
      { name: "color_off", selector: { ui_color: {} } },
    ],
  },
  {
    name: "button_layout",
    selector: select(
      ["vertical", "horizontal", "square", "circle"],
      "controls.button_layout",
    ),
  },
  { name: "remote", selector: remoteSelector(hass) },
  { name: "remote_profile", selector: profileSelector(hass, config) },
  { name: "remote_device", selector: { text: {} } },
  {
    name: "remote_keys",
    type: "constant",
    value: Object.keys(config.remote_keys ?? {}).join(", "),
  },
  { name: "audio_entity", selector: { entity: { domain: "media_player" } } },
  {
    name: "",
    type: "grid",
    schema: [
      {
        name: "remote_view",
        selector: select(["now_playing", "remote"], "controls.remote_view"),
      },
      { name: "haptics", selector: { boolean: {} } },
    ],
  },
  {
    name: "",
    type: "grid",
    schema: [
      // The picker shows the default and leaves the option out when chosen.
      {
        name: "power_color",
        selector: { ui_color: { default_color: DEFAULT_POWER_COLOR } },
      },
      {
        name: "seek_color",
        selector: select(["theme", "art"], "controls.seek_color", true),
      },
    ],
  },
  APPEARANCE,
];

const field = (key: string, selector: unknown, required = false) => ({
  label: label(key),
  description:
    localize(lang(), `controls.${key}_helper` as TranslationKey) || undefined,
  required,
  selector,
});

/**
 * Attributes offered for an item: the ones its entity has, and the one it
 * already uses. Any other can be typed.
 */
const itemAttributes = (
  item: ControlItemConfig,
  hass: HomeAssistant | undefined,
): string[] => {
  const { entity } = bindSample(item);
  const stateObj = entity ? hass?.states[entity] : undefined;
  const names = [
    ...(!entity || !stateObj || computeDomain(entity) === "humidifier"
      ? [STATE_ATTRIBUTE]
      : []),
    ...availableAttributes(stateObj),
  ];
  return item.attribute && !names.includes(item.attribute)
    ? [...names, item.attribute]
    : names;
};

/** The item shows an attribute its entity doesn't have (so, nothing). */
export const itemUnsupported = (
  item: ControlItemConfig,
  hass: HomeAssistant | undefined,
): boolean => {
  const { entity } = bindSample(item);
  const stateObj = entity ? hass?.states[entity] : undefined;
  return Boolean(
    stateObj &&
    item.attribute &&
    item.attribute !== STATE_ATTRIBUTE &&
    !item.options &&
    inferControlType(item) === "select" &&
    !attributeSupported(stateObj, item.attribute),
  );
};

/** Every field of a controls card item, in form order. */
const CONTROL_ITEM_FIELDS = (
  hass?: HomeAssistant,
  item: ControlItemConfig = {},
) => ({
  type: field(
    "type",
    select(["select", "toggle", "number", "action", "button"], "controls.type"),
  ),
  entity: field("entity", entitySelector(hass)),
  attribute: field(
    "attribute",
    select(itemAttributes(item, hass), "controls.attribute", true),
  ),
  name: field("name", { text: {} }),
  icon: field("icon", { icon: {} }),
  color: field("color", { ui_color: {} }),
  options: field("options", {
    select: { multiple: true, custom_value: true, options: [] },
  }),
  value: field("value", { text: {} }),
  tap_action: field("tap_action", { ui_action: {} }),
  show_arrow: field("show_arrow", { boolean: {} }),
  perform_action: field("perform_action", { text: {} }),
  data_key: field("data_key", { text: {} }),
  min: field("min", { number: { mode: "box", step: "any" } }),
  max: field("max", { number: { mode: "box", step: "any" } }),
  step: field("step", { number: { mode: "box", step: "any" } }),
  visibility: field("visibility", { object: {} }),
});

/** Fields each item type reads (`controls-card.ts`), besides the common ones. */
const TYPE_FIELDS: Record<ControlType, readonly string[]> = {
  select: ["attribute", "options", "perform_action", "data_key"],
  toggle: ["perform_action"],
  number: ["attribute", "min", "max", "step", "perform_action", "data_key"],
  action: ["value", "tap_action", "show_arrow"],
  button: ["tap_action", "perform_action"],
};

/**
 * Fields of the item form for this item: its type's own ones. The value
 * field only matters with a custom action.
 */
export const controlItemFields = (item: ControlItemConfig): string[] => {
  const own = TYPE_FIELDS[inferControlType(item)].filter(
    (name) => name !== "data_key" || Boolean(item.perform_action),
  );
  return [
    ...Object.keys(CONTROL_ITEM_FIELDS()).filter(
      (name) =>
        ["type", "entity", "name", "icon", "color", "visibility"].includes(
          name,
        ) || own.includes(name),
    ),
  ];
};

/**
 * `ha-form` schema of one item, with only the fields of its type.
 * `visibility: false` leaves the conditions to the native editor.
 */
export const controlItemSchema = (
  item: ControlItemConfig,
  {
    visibility = true,
    hass,
  }: { visibility?: boolean; hass?: HomeAssistant } = {},
) => {
  const fields = CONTROL_ITEM_FIELDS(hass, item);
  const names = controlItemFields(item).filter(
    (name) => visibility || name !== "visibility",
  );
  return names.map((name) => {
    const spec = fields[name as keyof typeof fields];
    return {
      name,
      required: spec.required,
      selector: spec.selector,
    };
  });
};

export const controlItemLabel = (name: string): string => label(name) || name;

/** Item helpers: the item's own text where the state card's would mislead. */
export const controlItemHelper = (name: string): string | undefined =>
  localize(lang(), `controls.item_${name}_helper` as TranslationKey) ||
  localize(lang(), `controls.${name}_helper` as TranslationKey) ||
  undefined;

/** Card options below the items list. */
export const controlsCardOptionsSchema = () => [
  {
    name: "",
    type: "grid",
    schema: [APPEARANCE, { name: "wrap", selector: { boolean: {} } }],
  },
];

/** Renamed options ({value, name, icon}) are YAML only. */
export const assertControlsCardConfig = (config: {
  controls?: { options?: unknown[] }[];
}) => {
  if (
    config.controls?.some((item) =>
      item.options?.some((option) => typeof option !== "string"),
    )
  ) {
    throw new Error("Options with names or icons can only be edited in YAML");
  }
};
