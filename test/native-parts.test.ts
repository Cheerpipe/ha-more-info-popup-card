import { describe, expect, it } from "vitest";
import type {
  HassEntity,
  HomeAssistant,
  LovelaceCardConfig,
} from "../src/ha/types";
import {
  addParts,
  hasClosedBlock,
  insertChips,
  missingParts,
  nativeCards,
  nativeOffer,
  nativeParts,
  partChanges,
  partId,
  pickedCard,
  splitBlock,
  stateCardEntity,
  type NativeTarget,
} from "../src/native-parts";

const STATE = "custom:more-info-state-card";
const CONTROLS = "custom:more-info-controls-card";

const entity = (
  entity_id: string,
  state: string,
  attributes: Record<string, unknown> = {},
) => ({ entity_id, state, attributes }) as unknown as HassEntity;

const CLIMATE = entity("climate.ac", "cool", {
  supported_features: 57,
  hvac_modes: ["off", "cool"],
  preset_modes: ["eco"],
  fan_modes: ["low"],
  swing_modes: ["on"],
});

const states = [
  CLIMATE,
  entity("climate.simple", "off", { hvac_modes: ["off", "heat"] }),
  entity("light.plain", "on", { supported_color_modes: ["brightness"] }),
  entity("light.effects", "on", {
    supported_color_modes: ["rgb"],
    supported_features: 4,
    effect_list: ["Rainbow"],
  }),
  entity("light.group", "on", {
    supported_color_modes: ["brightness"],
    entity_id: ["light.plain", "light.effects", "light.hidden", "light.gone"],
  }),
  entity("light.hidden", "on"),
  entity("fan.a", "on", { supported_features: 15, preset_modes: ["auto"] }),
  // It lists presets, but doesn't say it can change them.
  entity("fan.list", "on", { supported_features: 1, preset_modes: ["auto"] }),
  entity("humidifier.a", "on"),
  entity("water_heater.a", "eco", {
    supported_features: 6,
    operation_list: ["eco"],
  }),
  entity("vacuum.areas", "docked", {
    supported_features: 16384 + 32,
    fan_speed_list: ["max"],
  }),
  entity("vacuum.old", "docked", {
    supported_features: 32,
    fan_speed_list: ["max"],
  }),
  entity("media_player.tv", "on", { source_list: ["TV"] }),
  entity("media_player.apple", "on"),
  entity("remote.apple", "on"),
  entity("script.a", "off"),
  entity("automation.a", "on"),
  entity("button.a", "unknown"),
  entity("camera.a", "idle"),
  entity("sensor.temp", "21", { unit_of_measurement: "°C" }),
  entity("sensor.text", "ok"),
  entity("sensor.group", "21", {
    unit_of_measurement: "°C",
    entity_id: ["sensor.temp", "sensor.text"],
  }),
];

const hass = {
  states: Object.fromEntries(states.map((s) => [s.entity_id, s])),
  entities: {
    "light.hidden": { entity_id: "light.hidden", hidden: true },
    "light.plain": { entity_id: "light.plain", area_id: "kitchen" },
    "light.effects": {
      entity_id: "light.effects",
      area_id: "living",
      device_id: "strip",
    },
    "media_player.apple": {
      entity_id: "media_player.apple",
      device_id: "atv",
      platform: "apple_tv",
    },
    "remote.apple": {
      entity_id: "remote.apple",
      device_id: "atv",
      platform: "apple_tv",
    },
  },
  devices: { strip: { id: "strip" } },
  config: { components: ["history", "logbook"] },
  formatEntityName: (s: HassEntity) => s.entity_id,
} as unknown as HomeAssistant;

const one = (id: string): NativeTarget => ({ entity: id, entities: [id] });
const ids = (target: NativeTarget) => nativeParts(hass, target).map(partId);
const missing = (cards: LovelaceCardConfig[], target: NativeTarget) =>
  missingParts({ cards }, hass, target).map(partId);
const chip = (attribute: string, id = "climate.ac") => ({
  entity: id,
  attribute,
});

describe("nativeParts (what the more-info of each domain shows)", () => {
  it.each([
    [
      "climate.ac",
      [
        "state",
        "chip:hvac_mode",
        "chip:preset_mode",
        "chip:fan_mode",
        "chip:swing_mode",
      ],
    ],
    ["climate.simple", ["state", "chip:hvac_mode"]],
    ["light.plain", ["state"]],
    ["light.effects", ["state", "chip:effect"]],
    ["light.group", ["state", "member:light.plain", "member:light.effects"]],
    [
      "fan.a",
      ["state", "chip:preset_mode", "chip:direction", "chip:oscillating"],
    ],
    ["fan.list", ["state"]],
    ["humidifier.a", ["state", "chip:state"]],
    ["water_heater.a", ["state", "chip:operation_mode", "chip:away_mode"]],
    ["vacuum.areas", ["state", "chip:fan_speed", "chip:clean_area"]],
    ["vacuum.old", ["state", "chip:fan_speed"]],
    // The native media player content has the source and sound mode.
    ["media_player.tv", ["state"]],
    ["script.a", ["state"]],
    ["automation.a", ["state"]],
    ["camera.a", ["state"]],
    ["button.a", ["state", "history", "logbook"]],
    // Numbers have no activity: it would list every value.
    ["sensor.temp", ["state", "history"]],
    ["sensor.text", ["state", "history", "logbook"]],
    [
      "sensor.group",
      ["state", "history", "member:sensor.temp", "member:sensor.text"],
    ],
    ["light.missing", []],
  ])("%s", (id, expected) => {
    expect(ids(one(id))).toEqual(expected);
  });

  it("joins the chips of the entities of a template popup", () => {
    expect(
      ids({ entity: "this", entities: ["climate.simple", "climate.ac"] }),
    ).toEqual([
      "state",
      "chip:hvac_mode",
      "chip:preset_mode",
      "chip:fan_mode",
      "chip:swing_mode",
    ]);
    // No fixed members, nor history when only some of them show it.
    expect(
      ids({ entity: "this", entities: ["light.group", "sensor.temp"] }),
    ).toEqual(["state"]);
  });
});

describe("nativeCards", () => {
  it("is a state card and one row of chips", () => {
    expect(nativeCards(hass, one("climate.ac"))).toEqual([
      { type: STATE, entity: "climate.ac" },
      {
        type: CONTROLS,
        controls: [
          chip("hvac_mode"),
          chip("preset_mode"),
          chip("fan_mode"),
          chip("swing_mode"),
        ],
      },
    ]);
  });

  it.each([
    ["light.plain", { type: STATE, entity: "light.plain" }],
    ["script.a", { type: STATE, entity: "script.a", control: "script" }],
    [
      "automation.a",
      { type: STATE, entity: "automation.a", control: "more_info" },
    ],
    ["camera.a", { type: STATE, entity: "camera.a" }],
    [
      "media_player.apple",
      { type: STATE, entity: "media_player.apple", remote: "none" },
    ],
    ["media_player.tv", { type: STATE, entity: "media_player.tv" }],
  ])("%s", (id, card) => {
    expect(nativeCards(hass, one(id))).toEqual([card]);
  });

  it("puts the cleaning by area next to the fan speed", () => {
    expect(nativeCards(hass, one("vacuum.areas"))).toEqual([
      { type: STATE, entity: "vacuum.areas", show_clean_areas: false },
      {
        type: CONTROLS,
        controls: [
          chip("fan_speed", "vacuum.areas"),
          chip("clean_area", "vacuum.areas"),
        ],
      },
    ]);
  });

  it("shows the state row, history and activity of a sensor", () => {
    expect(nativeCards(hass, one("sensor.text"))).toEqual([
      { type: STATE, entity: "sensor.text", control: "state_row" },
      { type: STATE, entity: "sensor.text", control: "history" },
      { type: STATE, entity: "sensor.text", control: "logbook" },
    ]);
  });

  it("lists the members of a group like the native tiles", () => {
    const [, first, second] = nativeCards(hass, one("light.group"));
    expect(first).toEqual({
      type: "tile",
      entity: "light.plain",
      name: [{ type: "device" }, { type: "entity" }],
      state_content: ["state", "area_name"],
      features_position: "inline",
      features: [{ type: "light-brightness" }],
      grid_options: { columns: 12 },
    });
    expect(second!.entity).toBe("light.effects");
  });

  it("keeps `this` in a template popup", () => {
    const cards = nativeCards(hass, {
      entity: "this",
      entities: ["vacuum.old", "vacuum.areas"],
    });
    expect(cards[0]).toEqual({
      type: STATE,
      entity: "this",
      show_clean_areas: false,
    });
    expect(cards[1]!.controls).toEqual([
      chip("fan_speed", "this"),
      chip("clean_area", "this"),
    ]);
  });
});

describe("missingParts (nothing twice)", () => {
  const ac = one("climate.ac");
  const all = nativeCards(hass, ac);

  it("finds nothing missing in its own cards", () => {
    for (const { entity_id: id } of states) {
      const cards = nativeCards(hass, one(id));
      expect(missing(cards, one(id))).toEqual([]);
    }
  });

  it("finds the controls the state card alone doesn't have", () => {
    expect(missing([{ type: STATE, entity: "climate.ac" }], ac)).toEqual([
      "chip:hvac_mode",
      "chip:preset_mode",
      "chip:fan_mode",
      "chip:swing_mode",
    ]);
  });

  it("looks inside stacks, conditional cards and every zone", () => {
    const nested = [
      { type: "vertical-stack", cards: [all[0]!] },
      { type: "conditional", conditions: [], card: all[1]! },
    ];
    expect(missing(nested, ac)).toEqual([]);
    expect(
      missingParts(
        { layout: "zones", cards: [all[0]!], footer: { cards: [all[1]!] } },
        hass,
        ac,
      ),
    ).toEqual([]);
  });

  it("ignores the same control of another entity", () => {
    expect(missing(nativeCards(hass, one("climate.simple")), ac)).toContain(
      "chip:hvac_mode",
    );
  });

  it("counts Home Assistant's own cards and their features", () => {
    expect(
      missing(
        [
          {
            type: "thermostat",
            entity: "climate.ac",
            features: [
              { type: "climate-hvac-modes" },
              { type: "climate-fan-modes" },
            ],
          },
        ],
        ac,
      ),
    ).toEqual(["chip:preset_mode", "chip:swing_mode"]);
    expect(
      missing(
        [
          { type: STATE, entity: "sensor.temp", control: "state_row" },
          { type: "history-graph", entities: [{ entity: "sensor.temp" }] },
        ],
        one("sensor.temp"),
      ),
    ).toEqual([]);
  });

  it("has nothing missing with the native block", () => {
    const block = [{ type: STATE, entity: "climate.ac", control: "more_info" }];
    expect(missing(block, ac)).toEqual([]);
    expect(hasClosedBlock({ cards: block }, hass, ac)).toBe(true);
    expect(hasClosedBlock({ cards: all }, hass, ac)).toBe(false);
    // The automatic control of a camera is its block; nothing to separate.
    expect(
      hasClosedBlock(
        { cards: [{ type: STATE, entity: "camera.a", control: "more_info" }] },
        hass,
        one("camera.a"),
      ),
    ).toBe(false);
  });

  it("knows the state card draws the cleaning by area itself", () => {
    const vacuum = one("vacuum.areas");
    expect(missing([{ type: STATE, entity: "vacuum.areas" }], vacuum)).toEqual([
      "chip:fan_speed",
    ]);
  });
});

describe("addParts (each part in its place)", () => {
  const ac = one("climate.ac");
  const own = { entity: "switch.lamp" };
  const add = (cards: LovelaceCardConfig[], target = ac) =>
    addParts({ cards }, hass, target, missingParts({ cards }, hass, target))
      .cards;

  it("adds twice without changes", () => {
    const once = add([]);
    expect(add(once)).toEqual(once);
  });

  it("completes the row that is there, own controls where they were", () => {
    const cards = add([
      { type: STATE, entity: "climate.ac" },
      { type: CONTROLS, controls: [chip("preset_mode"), own] },
    ]);
    expect(cards).toHaveLength(2);
    expect(cards[1]!.controls).toEqual([
      chip("hvac_mode"),
      chip("preset_mode"),
      chip("fan_mode"),
      chip("swing_mode"),
      own,
    ]);
  });

  it("joins the user's own row under the main control", () => {
    const cards = add([
      { type: STATE, entity: "climate.ac" },
      { type: CONTROLS, controls: [own] },
    ]);
    expect(cards).toHaveLength(2);
    expect(cards[1]!.controls.at(-1)).toEqual(own);
    // A row framed as a card is another thing.
    expect(
      add([
        { type: STATE, entity: "climate.ac" },
        { type: CONTROLS, appearance: "card", controls: [own] },
      ]),
    ).toHaveLength(3);
  });

  it("puts the native parts above the user's cards", () => {
    const note = { type: "markdown", content: "Hi" };
    expect(add([note]).map((card) => card.type)).toEqual([
      STATE,
      CONTROLS,
      "markdown",
    ]);
  });

  it("adds the row after the stack with the main control", () => {
    const stack = {
      type: "horizontal-stack",
      cards: [{ type: STATE, entity: "climate.ac" }, { type: "clock" }],
    };
    const cards = add([stack, { type: "markdown" }]);
    expect(cards.map((card) => card.type)).toEqual([
      "horizontal-stack",
      CONTROLS,
      "markdown",
    ]);
    expect(cards[0]).toBe(stack);
  });

  it("completes a row inside a stack without touching the rest", () => {
    const cards = add([
      { type: STATE, entity: "climate.ac" },
      {
        type: "vertical-stack",
        cards: [
          { type: "clock" },
          { type: CONTROLS, wrap: true, controls: [chip("hvac_mode")] },
        ],
      },
    ]);
    expect(cards).toHaveLength(2);
    expect(cards[1]!.cards[0]).toEqual({ type: "clock" });
    expect(cards[1]!.cards[1]).toMatchObject({ wrap: true });
    expect(cards[1]!.cards[1].controls).toHaveLength(4);
  });

  it("works in the zone of the main control", () => {
    const config = addParts(
      {
        layout: "zones" as const,
        header: { cards: [{ type: STATE, entity: "climate.ac" }] },
        cards: [{ type: "markdown" }],
      },
      hass,
      ac,
      [{ kind: "chip", attribute: "hvac_mode" }],
    );
    expect(config.header!.cards!.map((card) => card.type)).toEqual([
      STATE,
      CONTROLS,
    ]);
    expect(config.cards).toEqual([{ type: "markdown" }]);
  });

  it("does not write in a zone that isn't shown", () => {
    const config = addParts(
      { header: { cards: [{ type: STATE, entity: "climate.ac" }] }, cards: [] },
      hass,
      ac,
      [{ kind: "chip", attribute: "hvac_mode" }],
    );
    expect(config.cards).toHaveLength(1);
    expect(config.header!.cards).toHaveLength(1);
  });

  it("adds a missing member after the others", () => {
    const group = one("light.group");
    const cards = nativeCards(hass, group);
    const without = [...cards.slice(0, 2), { type: "markdown" }];
    expect(add(without, group).map((card) => card.entity ?? card.type)).toEqual(
      ["light.group", "light.plain", "light.effects", "markdown"],
    );
  });
});

describe("insertChips", () => {
  it("goes before the first one that comes after it", () => {
    const own = { entity: "switch.lamp" };
    expect(
      insertChips([own, chip("fan_mode")], one("climate.ac"), ["hvac_mode"]),
    ).toEqual([own, chip("hvac_mode"), chip("fan_mode")]);
  });
});

describe("splitBlock", () => {
  it("replaces the block by its parts and keeps its options", () => {
    const { cards } = splitBlock(
      {
        cards: [
          {
            type: STATE,
            entity: "climate.ac",
            control: "more_info",
            appearance: "card",
          },
          { type: "markdown" },
        ],
      },
      hass,
      one("climate.ac"),
    );
    expect(cards.map((card) => card.type)).toEqual([
      STATE,
      CONTROLS,
      "markdown",
    ]);
    expect(cards[0]).toEqual({
      type: STATE,
      entity: "climate.ac",
      appearance: "card",
    });
  });
});

describe("stateCardEntity", () => {
  it("is the entity of the state cards when there is only one", () => {
    const card = (id: string) => ({ type: STATE, entity: id });
    expect(stateCardEntity({ cards: [card("light.a")] })).toBe("light.a");
    expect(
      stateCardEntity({ cards: [card("light.a"), card("light.b")] }),
    ).toBeUndefined();
    expect(stateCardEntity({ cards: [] })).toBeUndefined();
  });
});

describe("nativeOffer (what the editor shows)", () => {
  const ac = one("climate.ac");
  const state = { type: STATE, entity: "climate.ac" };
  const offer = (cards: LovelaceCardConfig[], ignored: string[] = []) => {
    const result = nativeOffer({ cards }, hass, ac, new Set(ignored));
    return (
      result && {
        kind: result.kind,
        hidden: result.hidden,
        parts: result.parts.map(partId),
      }
    );
  };

  it("offers everything in an empty popup, whatever was ignored", () => {
    expect(offer([], ["chip:hvac_mode"])).toEqual({
      kind: "start",
      hidden: false,
      parts: ids(ac),
    });
  });

  it("tells what the state card lacks, except the ignored ones", () => {
    expect(offer([state], ["chip:hvac_mode", "chip:swing_mode"])).toEqual({
      kind: "missing",
      hidden: false,
      parts: ["chip:preset_mode", "chip:fan_mode"],
    });
  });

  it("only has a button with everything ignored, or the user's own cards", () => {
    const chips = ids(ac).slice(1);
    expect(offer([state], chips)).toEqual({
      kind: "missing",
      hidden: true,
      parts: chips,
    });
    expect(offer([{ type: "markdown" }])).toMatchObject({ hidden: true });
    expect(offer([{ type: "thermostat", entity: "climate.ac" }])).toMatchObject(
      { hidden: true },
    );
  });

  it("offers to separate a block, and nothing when it is complete", () => {
    const block = { ...state, control: "more_info" };
    expect(offer([block])).toMatchObject({ kind: "block", hidden: false });
    expect(offer([block], ["block"])).toMatchObject({ hidden: true });
    expect(offer(nativeCards(hass, ac))).toBeUndefined();
  });
});

describe("partChanges (what the user removes)", () => {
  const ac = one("climate.ac");
  const cards = nativeCards(hass, ac);
  const fewer = [
    cards[0]!,
    { ...cards[1]!, controls: cards[1]!.controls.slice(0, 3) },
  ];

  it("tells the removed and the added parts", () => {
    expect(partChanges({ cards }, { cards: fewer }, hass, ac)).toEqual({
      removed: ["chip:swing_mode"],
      added: [],
    });
    expect(partChanges({ cards: fewer }, { cards }, hass, ac)).toEqual({
      removed: [],
      added: ["chip:swing_mode"],
    });
  });

  it("does not take a block turned into its main control for a removal", () => {
    const state = { type: STATE, entity: "climate.ac" };
    expect(
      partChanges(
        { cards: [{ ...state, control: "more_info" }] },
        { cards: [state] },
        hass,
        ac,
      ),
    ).toEqual({ removed: [], added: [] });
  });
});

describe("pickedCard (our cards start with the popup's entity)", () => {
  const ac = one("climate.ac");
  const state = { type: STATE, entity: "light.plain" };
  const controls = { type: CONTROLS, controls: [{ entity: "switch.a" }] };

  it("starts with what the popup lacks", () => {
    expect(pickedCard(state, { cards: [] }, hass, ac)).toEqual({
      type: STATE,
      entity: "climate.ac",
    });
    expect(
      pickedCard(controls, { cards: [] }, hass, ac).controls.map(
        (item: { attribute: string }) => item.attribute,
      ),
    ).toEqual(["hvac_mode", "preset_mode", "fan_mode", "swing_mode"]);
  });

  it("does not repeat the controls that are there", () => {
    expect(
      pickedCard(controls, { cards: nativeCards(hass, ac) }, hass, ac),
    ).toBe(controls);
  });
});

describe("a popup with its own entity and `this` cards", () => {
  const own = { ...one("climate.ac"), isThis: true };
  const cards = [{ type: STATE, entity: "this" }];

  it("takes `this` for its entity", () => {
    expect(missing(cards, own)).not.toContain("state");
    expect(missing(cards, one("climate.ac"))).toContain("state");
    expect(
      addParts({ cards }, hass, own, missingParts({ cards }, hass, own)).cards,
    ).toHaveLength(2);
  });
});
