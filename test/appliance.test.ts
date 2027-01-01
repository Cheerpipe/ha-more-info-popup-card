// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { STATE_CARD_DEFAULTS } from "../src/controls/editor-defaults";
import { stateCardForm, stateCardOptions } from "../src/controls/forms";
import { MoreInfoStateCard } from "../src/controls/state-card";
import {
  defaultShowState,
  resolveStateControl,
  stateCardLoads,
} from "../src/controls/state-controls";
import {
  APPLIANCES,
  APPLIANCE_PHASES,
  applianceColor,
  appliancePhase,
  applianceStateText,
  applianceTimeLeft,
  configAppliance,
  cycleStart,
  detectAppliance,
  loadEnglishStates,
  phasesOf,
  type Appliance,
  type AppliancePhase,
} from "../src/controls/appliance";
import "../src/controls/appliance-control";
import type { HassEntity, HomeAssistant } from "../src/ha/types";
import { localize, type TranslationKey } from "../src/localize/localize";

const entity = (
  state: string,
  attributes: Record<string, unknown> = {},
  entity_id = "sensor.appliance",
) =>
  ({
    entity_id,
    state,
    attributes,
    last_changed: "2027-01-01T13:00:00Z",
  }) as unknown as HassEntity;

const fakeHass = (
  language = "en",
  formatted: Record<string, string> = {},
  extra: Partial<HomeAssistant> = {},
) =>
  ({
    language,
    states: {},
    entities: {},
    localize: (key: string) => key,
    formatEntityState: (stateObj: HassEntity) =>
      formatted[stateObj.state] ?? stateObj.state,
    ...extra,
  }) as unknown as HomeAssistant;

describe("appliancePhase", () => {
  it.each([
    // lg_thinq
    ["power_off", "off"],
    ["sleep", "off"],
    ["initial", "ready"],
    ["reserved", "delayed"],
    ["detecting", "detecting"],
    ["running", "washing"],
    ["rinsing", "rinsing"],
    ["spinning", "spinning"],
    ["drying", "drying"],
    ["refreshing", "steaming"],
    ["steam_softening", "steaming"],
    ["cool_down", "cooling"],
    ["pause", "paused"],
    ["rinse_hold", "paused"],
    ["end", "done"],
    ["error", "error"],
    // smartthings, home_connect, miele, whirlpool
    ["weight_sensing", "detecting"],
    ["run", "washing"],
    ["actionrequired", "error"],
    ["program_ended", "done"],
    ["cycle_spinning", "spinning"],
  ])("%s is %s", (state, phase) => {
    expect(appliancePhase(entity(state))).toBe(phase);
  });

  it("reads the same state written in another way", () => {
    expect(appliancePhase(entity("Cool down"))).toBe("cooling");
    expect(appliancePhase(entity("Rinse-Hold"))).toBe("paused");
  });

  it("a machine at rest for other states, off without one", () => {
    expect(appliancePhase(entity("2 h 16 min"))).toBe("ready");
    expect(appliancePhase(entity("unavailable"))).toBe("off");
    expect(appliancePhase(entity("unknown"))).toBe("off");
  });

  it("a binary sensor that is on is a machine that works", () => {
    const on = entity("on", {}, "binary_sensor.appliance");
    expect(appliancePhase(on)).toBe("washing");
    expect(appliancePhase(entity("on"))).toBe("ready");
  });

  it("appliance_states goes first", () => {
    const states = { Lavando: "washing", running: "spinning" } as const;
    expect(appliancePhase(entity("lavando"), "washer", states)).toBe("washing");
    expect(appliancePhase(entity("running"), "washer", states)).toBe(
      "spinning",
    );
    expect(appliancePhase(entity("rinsing"), "washer", states)).toBe("rinsing");
  });
});

describe("a phase in each appliance", () => {
  const phaseIn = (state: string) =>
    [...APPLIANCES, undefined].map((appliance) =>
      appliancePhase(entity(state), appliance),
    );

  it.each([
    //            washer      dryer      dishwasher  not known
    ["running", ["washing", "drying", "washing", "washing"]],
    ["rinsing", ["rinsing", "drying", "rinsing", "rinsing"]],
    ["thermo_spin", ["spinning", "drying", "washing", "spinning"]],
    ["detecting", ["detecting", "detecting", "washing", "detecting"]],
    ["steam", ["steaming", "steaming", "washing", "steaming"]],
    ["wrinkle_prevent", ["done", "wrinkle", "done", "done"]],
    ["main_dishwash", ["washing", "drying", "washing", "washing"]],
    ["sanitizing", ["steaming", "steaming", "washing", "steaming"]],
    ["error", ["error", "error", "error", "error"]],
  ])("%s", (state, phases) => {
    expect(phaseIn(state)).toEqual(phases);
  });

  it("is always one with a drawing", () => {
    for (const appliance of [...APPLIANCES, undefined]) {
      for (const phase of APPLIANCE_PHASES) {
        const states = { x: phase };
        expect(phasesOf(appliance)).toContain(
          appliancePhase(entity("x"), appliance, states),
        );
      }
    }
  });

  it("has the name of its appliance", () => {
    const text = (state: string, appliance?: Appliance) =>
      applianceStateText(fakeHass("es"), entity(state), appliance);
    expect(text("end", "washer")).toBe("Terminada");
    expect(text("end", "dishwasher")).toBe("Terminado");
    expect(text("running", "dryer")).toBe("Secando");
    expect(text("running")).toBe("Funcionando");
  });
});

describe("detectAppliance", () => {
  const detect = (
    entry: Record<string, unknown>,
    model?: string,
    siblings: Record<string, unknown>[] = [],
    states: Record<string, unknown> = {},
  ) => {
    const entries = [{ entity_id: "sensor.x", ...entry }, ...siblings].map(
      (item) => ({ device_id: "d", ...item }),
    ) as unknown as { entity_id: string }[];
    return detectAppliance(
      fakeHass("en", {}, {
        states,
        entities: Object.fromEntries(entries.map((e) => [e.entity_id, e])),
        devices: { d: { id: "d", model } },
      } as never),
      "sensor.x",
    );
  };

  it.each([
    ["F_V7 (DEVICE_WASHER)", "washer"],
    ["X (DEVICE_WASHTOWER_WASHER)", "washer"],
    ["X (DEVICE_WASHCOMBO_MAIN)", "washer"],
    ["X (DEVICE_DRYER)", "dryer"],
    ["X (DEVICE_WASHTOWER_DRYER)", "dryer"],
    ["X (DEVICE_DISH_WASHER)", "dishwasher"],
    ["Washing machine", "washer"],
    ["Washer dryer", "washer"],
    ["Tumble dryer", "dryer"],
    ["Dishwasher", "dishwasher"],
  ])("the model %s is a %s", (model, appliance) => {
    expect(detect({}, model)).toEqual({ appliance, sure: true });
  });

  it("says nothing of a model that can be two things, or none", () => {
    for (const model of ["X (DEVICE_WASHTOWER)", "X (DEVICE_STYLER)", "Oven"])
      expect(detect({}, model)).toBeUndefined();
    expect(detect({})).toBeUndefined();
    expect(detectAppliance(undefined, "sensor.x")).toBeUndefined();
  });

  it.each([
    ["washer_job_state", "washer"],
    ["dryer_state", "dryer"],
    ["dishwasher_machine_state", "dishwasher"],
  ])("the sensor %s is of a %s", (translation_key, appliance) => {
    expect(detect({ translation_key })).toEqual({ appliance, sure: true });
  });

  it("home_connect is a guess, from the rest of its device", () => {
    const entry = {
      platform: "home_connect",
      translation_key: "operation_state",
    };
    const guess = (key: string) =>
      detect(entry, undefined, [
        { entity_id: "switch.a", translation_key: "child_lock" },
        { entity_id: "switch.b", translation_key: key },
      ]);
    expect(guess("rinse_aid_lack")).toEqual({
      appliance: "dishwasher",
      sure: false,
    });
    expect(guess("spin_speed")?.appliance).toBe("washer");
    expect(guess("drying_target")?.appliance).toBe("dryer");
    expect(guess("power")).toBeUndefined();
    // A dishwasher also has `half_load`, and some washers `drying_target`.
    const program = (option: string) =>
      detect(
        entry,
        undefined,
        [{ entity_id: "select.p", translation_key: "active_program" }],
        { "select.p": { attributes: { options: [option] } } },
      )?.appliance;
    expect(program("dishcare_dishwasher_program_eco_50")).toBe("dishwasher");
    expect(program("laundry_care_washer_dryer_program_cotton")).toBe("washer");
    expect(program("laundry_care_dryer_cotton")).toBe("dryer");
    // Only its device.
    expect(
      detect(entry, undefined, [
        { entity_id: "switch.b", device_id: "e", translation_key: "salt_lack" },
      ]),
    ).toBeUndefined();
  });

  it("the appliance of the config wins", () => {
    const hass = fakeHass("en", {}, {
      entities: {
        "sensor.x": { entity_id: "sensor.x", translation_key: "dryer_state" },
      },
    } as never);
    const of = (config: Record<string, unknown>) =>
      configAppliance(hass, { entity: "sensor.x", ...config });
    expect(of({})).toBe("dryer");
    expect(of({ appliance: "auto" })).toBe("dryer");
    expect(of({ appliance: "dishwasher" })).toBe("dishwasher");
    expect(of({ control: "washer" })).toBe("washer");
  });
});

describe("cycleStart", () => {
  const now = Date.parse("2027-01-01T14:00:00Z");
  const at = (time: string) => Date.parse(`2027-01-01T${time}Z`);
  const start = (history: [string, string][] | undefined) => {
    const callWS = vi.fn(async () => {
      if (!history) throw new Error("no recorder");
      return {
        "sensor.appliance": history.map(([s, time]) => ({
          s,
          lu: at(time) / 1000,
        })),
      };
    });
    const hass = fakeHass("en", {}, { callWS } as never);
    return cycleStart(
      hass,
      entity("drying"),
      (state): AppliancePhase => appliancePhase(entity(state), "washer"),
      now,
    );
  };

  it("is the first state of the cycle, over its phases", async () => {
    expect(
      await start([
        ["running", "08:00:00"],
        ["end", "09:00:00"],
        ["detecting", "11:30:00"],
        ["running", "11:40:00"],
        ["pause", "12:00:00"],
        ["unavailable", "12:10:00"],
        ["running", "12:11:00"],
        ["drying", "13:00:00"],
      ]),
    ).toBe(at("11:30:00"));
  });

  it("is the last change when the history does not have it yet", async () => {
    expect(await start([["initial", "08:00:00"]])).toBe(at("13:00:00"));
  });

  it("is not known without all of the cycle in the history", async () => {
    expect(await start([["running", "08:00:00"]])).toBeUndefined();
    expect(await start([])).toBeUndefined();
    expect(await start(undefined)).toBeUndefined();
  });
});

describe("applianceColor", () => {
  it("has a color for each phase, and the inactive one at rest", () => {
    expect(applianceColor("washing")).toBe("var(--blue-color)");
    expect(applianceColor("drying")).toBe("var(--orange-color)");
    expect(applianceColor("off")).toBe("var(--state-inactive-color)");
  });

  it("color replaces them, but an error stays red", () => {
    expect(applianceColor("drying", "pink")).toBe("pink");
    expect(applianceColor("error", "pink")).toBe("var(--red-color)");
    expect(applianceColor("ready", "pink")).toBe("var(--state-inactive-color)");
    expect(applianceColor("ready", "pink", "black")).toBe("black");
  });
});

describe("applianceTimeLeft", () => {
  const now = Date.parse("2027-01-01T13:33:30Z");
  const end = (state: string) => entity(state, { device_class: "timestamp" });
  const left = (
    timeObj: HassEntity | undefined,
    phase: (typeof APPLIANCE_PHASES)[number] = "drying",
    language = "en",
  ) => applianceTimeLeft(fakeHass(language), phase, timeObj, now);

  it("counts to the end time", () => {
    expect(left(end("2027-01-01T15:49:30+00:00"))).toBe("2 h 16 min left");
    expect(left(end("2027-01-01T15:33:30+00:00"))).toBe("2 h left");
    expect(left(end("2027-01-01T13:58:10+00:00"))).toBe("25 min left");
    expect(left(end("2027-01-01T13:34:00+00:00"))).toBe("1 min left");
  });

  it("in the language of the user", () => {
    const time = end("2027-01-01T15:49:30+00:00");
    expect(left(time, "drying", "es-419")).toBe("Quedan 2 h 16 min");
    const last = end("2027-01-01T13:34:00+00:00");
    expect(left(last, "drying", "es")).toBe("Queda 1 min");
  });

  it("reads a duration in its unit", () => {
    const duration = (state: string, unit_of_measurement: string) =>
      entity(state, { device_class: "duration", unit_of_measurement });
    expect(left(duration("136", "min"))).toBe("2 h 16 min left");
    expect(left(duration("0.55", "h"))).toBe("33 min left");
    expect(left(duration("90", "s"))).toBe("2 min left");
    expect(left(duration("0", "min"))).toBeUndefined();
  });

  it("shows any other state as it is", () => {
    expect(left(entity("2 h 16 min"))).toBe("2 h 16 min");
  });

  it("nothing once it is over, without a cycle or without a value", () => {
    expect(left(end("2027-01-01T13:00:00+00:00"))).toBeUndefined();
    expect(left(end("2027-01-01T15:49:30+00:00"), "done")).toBeUndefined();
    expect(left(end("2027-01-01T15:49:30+00:00"), "off")).toBeUndefined();
    expect(left(end("unknown"))).toBeUndefined();
    expect(left(end("soon"))).toBeUndefined();
    expect(left(undefined)).toBeUndefined();
  });
});

describe("applianceStateText", () => {
  const lg = (language: string, formatted: Record<string, string>) =>
    fakeHass(language, formatted, {
      entities: {
        "sensor.appliance": {
          entity_id: "sensor.appliance",
          // One per language: the English states are asked for only once.
          platform: `lg_${language}`,
          translation_key: "current_state",
        },
      },
      callWS: vi.fn(async () => ({
        resources: {
          [`component.lg_${language}.entity.sensor.current_state.state.drying`]:
            "Drying",
        },
      })) as unknown as HomeAssistant["callWS"],
    });

  it("names the states that Home Assistant shows raw", () => {
    expect(applianceStateText(fakeHass("en"), entity("cool_down"))).toBe(
      "Cooling down",
    );
    expect(applianceStateText(fakeHass("es"), entity("rinse_hold"))).toBe(
      "Esperando para enjuagar",
    );
  });

  it("appliance_states names the states of any other machine", () => {
    const states = {
      W2: "rinsing",
      W3: { phase: "rinsing", name: "Segundo enjuague" },
      running: { name: "Lavando ropa" },
      rinse_hold: "done",
    } as const;
    const text = (state: string, formatted = {}) =>
      applianceStateText(
        fakeHass("es", formatted),
        entity(state),
        "washer",
        states,
      );
    expect(text("W2")).toBe("Enjuagando");
    expect(text("w3")).toBe("Segundo enjuague");
    expect(text("running")).toBe("Lavando ropa");
    // Its drawing is the one it had.
    expect(appliancePhase(entity("running"), "washer", states)).toBe("washing");
    expect(appliancePhase(entity("W3"), "washer", states)).toBe("rinsing");
    // The text goes with the drawing it was given.
    expect(text("rinse_hold")).toBe("Terminada");
    expect(text("W9")).toBeUndefined();
    // A text of Home Assistant stays, unless there is a name.
    expect(text("W2", { W2: "Aclarado" })).toBeUndefined();
    expect(text("W3", { W3: "Aclarado" })).toBe("Segundo enjuague");
  });

  it("leaves the states it does not know", () => {
    expect(
      applianceStateText(fakeHass("es"), entity("2 h 16 min")),
    ).toBeUndefined();
    expect(
      applianceStateText(fakeHass("es"), entity("unavailable")),
    ).toBeUndefined();
  });

  it("names a state that is only in English, asking once", async () => {
    const hass = lg("es-419", { drying: "Drying" });
    const drying = entity("drying");
    expect(applianceStateText(hass, drying)).toBeUndefined();
    const loads = [
      loadEnglishStates(hass, drying),
      loadEnglishStates(hass, drying),
    ];
    // Both cards have something new to draw.
    expect(await Promise.all(loads)).toEqual([true, true]);
    expect(applianceStateText(hass, drying)).toBe("Secando");
    expect(await loadEnglishStates(hass, drying)).toBe(false);
    expect(hass.callWS).toHaveBeenCalledTimes(1);
  });

  it("keeps a translation of Home Assistant", async () => {
    const hass = lg("es", { drying: "Secado en curso" });
    await loadEnglishStates(hass, entity("drying"));
    expect(applianceStateText(hass, entity("drying"))).toBeUndefined();
  });

  it("asks nothing in a language the card does not have", async () => {
    for (const language of ["en", "en-GB", "de"]) {
      const hass = lg(language, { drying: "Drying" });
      expect(await loadEnglishStates(hass, entity("drying"))).toBe(false);
      expect(hass.callWS).not.toHaveBeenCalled();
      expect(applianceStateText(hass, entity("drying"))).toBeUndefined();
    }
  });

  it("has a name for every phase, and never the same one", () => {
    for (const language of ["en", "es"]) {
      const names = APPLIANCE_PHASES.map((phase) =>
        localize(
          fakeHass(language),
          `appliance.phase.${phase}` as TranslationKey,
        ),
      );
      expect(new Set(names).size).toBe(APPLIANCE_PHASES.length);
      for (const phase of APPLIANCE_PHASES) {
        const key = `appliance.phase.${phase}` as TranslationKey;
        expect(localize(fakeHass(language), key)).toBeTruthy();
      }
    }
  });
});

describe("state card", () => {
  const config = {
    type: "custom:more-info-state-card",
    entity: "sensor.appliance",
    control: "appliance",
    appliance: "washer",
  } as const;

  it("is never automatic, and has the state header", () => {
    expect(resolveStateControl("auto", entity("drying"))).toBeUndefined();
    expect(defaultShowState("sensor.appliance", "appliance")).toBe(true);
    // Its own element, so there is nothing to wait for but the header.
    expect(stateCardLoads(config, entity("drying"))).toEqual([
      ["switch", ["more-info-popup-appliance-control"]],
      ["switch", ["ha-more-info-state-header"]],
    ]);
  });

  it("refuses a phase that does not exist", () => {
    const card = new MoreInfoStateCard();
    expect(() =>
      card.setConfig({
        ...config,
        appliance_states: { Lavando: "lavando" as never },
      }),
    ).toThrow('Unknown appliance phase "lavando"');
    expect(() =>
      card.setConfig({
        ...config,
        appliance_states: { W1: { phase: "wash" as never, name: "Lavado" } },
      }),
    ).toThrow('Unknown appliance phase "wash"');
    for (const value of [null, {}]) {
      expect(() =>
        card.setConfig({ ...config, appliance_states: { W1: value as never } }),
      ).toThrow('"W1" needs a phase or a name');
    }
    expect(() =>
      card.setConfig({
        ...config,
        appliance_states: { W1: { name: "Lavado" } },
      }),
    ).not.toThrow();
  });

  it("refuses an appliance that does not exist", () => {
    const card = new MoreInfoStateCard();
    expect(() =>
      card.setConfig({ ...config, appliance: "oven" as never }),
    ).toThrow('Unknown appliance "oven"');
  });

  describe("the type in the editor", () => {
    const { type, entity: entityId, control } = config;
    const untyped = { type, entity: entityId, control } as const;
    const hassOf = (model?: string, platform = "x", key = "state") =>
      fakeHass("en", {}, {
        states: { "sensor.appliance": entity("drying") },
        entities: {
          "sensor.appliance": {
            entity_id: "sensor.appliance",
            device_id: "d",
            platform,
          },
          "switch.y": {
            entity_id: "switch.y",
            device_id: "d",
            translation_key: key,
          },
        },
        devices: { d: { id: "d", model } },
      } as never);
    const field = (hass: HomeAssistant, extra = {}) =>
      (
        stateCardForm().schema(hass, { ...untyped, ...extra }) as {
          name: string;
          helper?: string;
          selector: { select: { options: { label: string }[] } };
        }[]
      ).find(({ name }) => name === "appliance");
    const labels = (hass: HomeAssistant) =>
      field(hass)!.selector.select.options.map(({ label }) => label);

    it("is automatic when the integration says it", () => {
      const hass = hassOf("Tumble dryer");
      expect(labels(hass)).toEqual([
        "Automatic (Dryer)",
        "Washer",
        "Dryer",
        "Dishwasher",
      ]);
      expect(field(hass)!.helper).toBeUndefined();
      const shown = STATE_CARD_DEFAULTS.fill(untyped, hass);
      expect(shown.appliance).toBe("auto");
      expect(STATE_CARD_DEFAULTS.strip(shown, hass)).toEqual(untyped);
      const chosen = { ...shown, appliance: "washer" } as const;
      expect(STATE_CARD_DEFAULTS.strip(chosen, hass)).toEqual(config);
    });

    it("is saved when it is a guess", () => {
      const hass = hassOf(undefined, "home_connect", "salt_lack");
      expect(labels(hass)).toEqual(["Washer", "Dryer", "Dishwasher"]);
      expect(STATE_CARD_DEFAULTS.fill(untyped, hass).appliance).toBe(
        "dishwasher",
      );
      expect(STATE_CARD_DEFAULTS.strip(untyped, hass).appliance).toBe(
        "dishwasher",
      );
    });

    it("is asked for when nobody knows", () => {
      const hass = hassOf();
      expect(field(hass)!.helper).toContain("does not say");
      const auto = { ...untyped, appliance: "auto" } as const;
      for (const value of [untyped, auto]) {
        expect("appliance" in STATE_CARD_DEFAULTS.fill(value, hass)).toBe(
          false,
        );
      }
      expect(STATE_CARD_DEFAULTS.strip(untyped, hass)).toEqual(untyped);
    });

    it("is only there for an appliance", () => {
      const hass = hassOf("Tumble dryer");
      for (const control of ["auto", "washer", "toggle", "history"]) {
        expect(field(hass, { control })).toBeUndefined();
        const other = { ...untyped, control } as never;
        expect("appliance" in STATE_CARD_DEFAULTS.fill(other, hass)).toBe(
          false,
        );
      }
    });

    it("the old control is only offered to who has it", () => {
      const controls = (control: string) =>
        (
          stateCardForm().schema(hassOf(), {
            ...untyped,
            control,
          } as never) as {
            name: string;
            selector: { select: { options: { value: string }[] } };
          }[]
        )
          .find(({ name }) => name === "control")!
          .selector.select.options.map(({ value }) => value);
      expect(controls("appliance")).toContain("appliance");
      expect(controls("appliance")).not.toContain("washer");
      expect(controls("washer")).toContain("washer");
    });
  });

  it("the rows of the states survive a change of appliance", () => {
    const states = { A: "done", B: "off" } as const;
    const shown = STATE_CARD_DEFAULTS.fill(
      { ...config, appliance_states: states },
      undefined,
    );
    expect(
      STATE_CARD_DEFAULTS.strip({ ...shown, appliance: "dryer" }, undefined)
        .appliance_states,
    ).toEqual(states);
  });

  it("washer_states is still read, and the editor keeps it", () => {
    const old = {
      type: config.type,
      entity: config.entity,
      control: "washer",
      washer_states: { W1: "washing" },
    } as const;
    const hass = fakeHass("en", {}, {
      states: { "sensor.appliance": entity("W1") },
    } as never);
    const options = stateCardOptions(old, hass)!;
    expect(options.has("washer_states")).toBe(true);
    expect(options.has("appliance_states")).toBe(false);
    expect(
      STATE_CARD_DEFAULTS.strip(STATE_CARD_DEFAULTS.fill(old, hass), hass),
    ).toEqual(old);
  });

  it("the editor offers its options only with it", () => {
    const hass = fakeHass("en", {}, {
      states: { "sensor.appliance": entity("drying") },
    } as never);
    const options = (extra: Record<string, unknown>) =>
      stateCardOptions({ ...config, ...extra }, hass)!;
    expect(options({}).has("time_entity")).toBe(true);
    // No list of its states: any could be one that nobody knows.
    expect(options({}).has("appliance_states")).toBe(true);
    expect(options({}).has("icon")).toBe(false);
    expect(options({}).has("color")).toBe(true);
    expect(options({ show_last_changed: false }).has("time_entity")).toBe(
      false,
    );
    expect(options({ show_state: false }).has("time_entity")).toBe(false);
    expect(options({ control: "auto" }).has("time_entity")).toBe(false);
    expect(
      options({ appliance_states: { a: "washing" } }).has("appliance_states"),
    ).toBe(true);
    expect(STATE_CARD_DEFAULTS.strip(config, hass)).toEqual(config);
  });

  it("the editor offers the drawing of states only if it can be needed", () => {
    const shown = (stateObj: HassEntity) =>
      stateCardOptions(
        { ...config, entity: stateObj.entity_id },
        fakeHass("en", {}, {
          states: { [stateObj.entity_id]: stateObj },
        } as never),
      )!.has("appliance_states");
    const appliance = entity("drying");
    const enumOf = (options: string[]) => ({
      ...appliance,
      attributes: { ...appliance.attributes, options },
    });
    expect(shown(enumOf(["running", "cool_down", "end"]))).toBe(false);
    expect(shown(enumOf(["running", "Lavando"]))).toBe(true);
    expect(
      shown({
        ...appliance,
        entity_id: "binary_sensor.appliance",
        state: "on",
      }),
    ).toBe(false);
  });

  it("the editor shows the states as rows and saves them as they were", () => {
    const states = {
      Lavando: "washing",
      Listo: "done",
      W3: { phase: "rinsing", name: "Segundo enjuague" },
      running: { name: "Lavando ropa" },
    } as const;
    const filled = STATE_CARD_DEFAULTS.fill(
      { ...config, appliance_states: states },
      undefined,
    );
    expect(filled.appliance_states).toEqual([
      { state: "Lavando", phase: "Washing" },
      { state: "Listo", phase: "Finished" },
      // The names are only in YAML, and the editor does not lose them.
      { state: "W3", phase: "Rinsing", name: "Segundo enjuague" },
      { state: "running", name: "Lavando ropa" },
    ]);
    expect(STATE_CARD_DEFAULTS.strip(filled, undefined)).toEqual({
      ...config,
      appliance_states: states,
    });
    for (const rows of [[], [{ state: "Lavando" }]]) {
      expect(
        STATE_CARD_DEFAULTS.strip(
          { ...config, appliance_states: rows as never },
          undefined,
        ),
      ).toEqual(config);
    }
  });

  describe("drawn", () => {
    beforeEach(() => {
      vi.useFakeTimers({ now: Date.parse("2027-01-01T13:33:30Z") });
      if (!customElements.get("ha-more-info-state-header")) {
        customElements.define(
          "ha-more-info-state-header",
          class extends HTMLElement {
            constructor() {
              super();
              this.attachShadow({ mode: "open" }).innerHTML =
                '<p class="last-changed secondary"></p>';
            }
          },
        );
      }
    });
    afterEach(() => {
      document.body.replaceChildren();
      vi.useRealTimers();
    });

    let history: { s: string; lu: number }[] = [];
    const mount = async (state: string, extra: Record<string, unknown>) => {
      const card = new MoreInfoStateCard();
      card.setConfig({ ...config, ...extra });
      card.hass = fakeHass("es", {}, {
        callWS: vi.fn(async () => ({ "sensor.appliance": history })),
        states: {
          "sensor.appliance": entity(state),
          "sensor.end": entity("2027-01-01T15:49:30+00:00", {
            device_class: "timestamp",
          }),
        },
      } as never);
      document.body.append(card);
      await card.updateComplete;
      await card.updateComplete;
      const find = (tag: string) =>
        card.shadowRoot!.querySelector(tag) as unknown as Record<
          string,
          unknown
        >;
      return {
        card,
        header: () => find("ha-more-info-state-header"),
        appliance: () => find("more-info-popup-appliance-control"),
      };
    };

    it("the phase, its color and the time left", async () => {
      const { header, appliance } = await mount("drying", {
        time_entity: "sensor.end",
      });
      expect(header().stateOverride).toBe("Secando");
      expect(header().changedTextOverride).toBe("Quedan 2 h 16 min");
      expect(appliance().phase).toBe("drying");
      expect(appliance().color).toBe("var(--orange-color)");
      expect(appliance().label).toBe("Secando");
    });

    it("the time goes down by itself, until the card is removed", async () => {
      const { card, header } = await mount("drying", {
        time_entity: "sensor.end",
      });
      vi.advanceTimersByTime(60_000);
      await card.updateComplete;
      vi.advanceTimersByTime(30_000);
      await card.updateComplete;
      expect(header().changedTextOverride).toBe("Quedan 2 h 15 min");
      card.remove();
      expect(vi.getTimerCount()).toBe(0);
    });

    it("a tap changes the time left for the time running, and back", async () => {
      const start = Date.parse("2027-01-01T12:13:00Z") / 1000;
      history = [
        { s: "initial", lu: start - 600 },
        { s: "running", lu: start },
      ];
      const { card, header } = await mount("drying", {
        time_entity: "sensor.end",
      });
      await vi.advanceTimersByTimeAsync(0);
      await card.updateComplete;
      const text = (
        header() as unknown as HTMLElement
      ).shadowRoot!.querySelector<HTMLElement>("p")!;
      expect(text.style.cursor).toBe("pointer");
      const tap = async (target: HTMLElement) => {
        target.dispatchEvent(
          new MouseEvent("click", { bubbles: true, composed: true }),
        );
        await card.updateComplete;
        return header().changedTextOverride;
      };
      expect(await tap(text)).toBe("Lleva 1 h 20 min");
      expect(await tap(header() as unknown as HTMLElement)).toBe(
        "Lleva 1 h 20 min",
      );
      expect(await tap(text)).toBe("Quedan 2 h 16 min");
      // Asked only once.
      expect(card.hass!.callWS).toHaveBeenCalledTimes(1);
    });

    it("a tap does nothing when the start is not known", async () => {
      history = [];
      const { card, header } = await mount("drying", {
        time_entity: "sensor.end",
      });
      await vi.advanceTimersByTimeAsync(0);
      const text = (
        header() as unknown as HTMLElement
      ).shadowRoot!.querySelector<HTMLElement>("p")!;
      expect(text.style.cursor).toBe("");
      text.dispatchEvent(
        new MouseEvent("click", { bubbles: true, composed: true }),
      );
      await card.updateComplete;
      expect(header().changedTextOverride).toBe("Quedan 2 h 16 min");
    });

    it("without a time, the last change", async () => {
      const { header } = await mount("end", { time_entity: "sensor.end" });
      expect(header().stateOverride).toBe("Terminada");
      expect(header().changedTextOverride).toBeUndefined();
      expect(vi.getTimerCount()).toBe(0);
    });

    it("the texts and the colors of the config win", async () => {
      const { header, appliance } = await mount("drying", {
        state_override: "Casi",
        color: "pink",
      });
      expect(header().stateOverride).toBe("Casi");
      expect(appliance().color).toBe("var(--pink-color)");
      expect(vi.getTimerCount()).toBe(0);
    });

    it("a grey machine, with the color of the phase as an accent", async () => {
      // `appliance_colors` was an option of 0.30.0 only: it does nothing now.
      const accent = await mount("drying", { appliance_colors: "full" });
      expect(accent.appliance().color).toBe("var(--orange-color)");
      expect(accent.appliance().baseColor).toBe("var(--state-inactive-color)");
      const own = await mount("drying", {
        color: "pink",
        color_off: "#123456",
      });
      expect(own.appliance().color).toBe("var(--pink-color)");
      expect(own.appliance().baseColor).toBe("#123456");
    });
  });
});

describe("drawing", () => {
  const draw = async (props: Record<string, unknown>) => {
    const element = document.createElement(
      "more-info-popup-appliance-control",
    ) as HTMLElement & { updateComplete: Promise<boolean> };
    Object.assign(element, props);
    document.body.append(element);
    await element.updateComplete;
    const find = (selector: string) =>
      element.shadowRoot!.querySelector<HTMLElement>(selector);
    return { element, find, drawing: () => find(".drawing")! };
  };
  afterEach(() => document.body.replaceChildren());

  it("is one drawing, with the appliance and the phase as its classes", async () => {
    const { element, find, drawing } = await draw({ appliance: "washer" });
    const svg = find("svg")!;
    const parts = svg.querySelectorAll("*").length;
    Object.assign(element, { phase: "drying" });
    await element.updateComplete;
    expect(find("svg")).toBe(svg);
    expect([...drawing().classList]).toEqual(["drawing", "washer", "drying"]);
    expect(svg.querySelectorAll("*")).toHaveLength(parts);
  });

  it("each appliance has its own parts, and shares the others", async () => {
    const has = async (
      appliance: Appliance | undefined,
      ...names: string[]
    ) => {
      const { find } = await draw({ appliance });
      return names.map((name) => Boolean(find(`.${name}`)));
    };
    const parts = ["sun", "check", "drum", "plates", "shirt", "water"];
    const yes = true;
    const no = false;
    expect(await has("washer", ...parts)).toEqual([yes, yes, yes, no, no, yes]);
    expect(await has("dryer", ...parts)).toEqual([yes, yes, yes, no, yes, no]);
    expect(await has("dishwasher", ...parts)).toEqual([
      ...[yes, yes, no, yes, no, yes],
    ]);
    expect(await has(undefined, ...parts)).toEqual([yes, yes, no, no, no, no]);
  });

  it("the colors and the images can be changed from outside", async () => {
    const style = async (phase: string, color: string, baseColor = "grey") => {
      const { drawing } = await draw({ phase, color, baseColor });
      return ["accent", "base", "image"].map((name) =>
        drawing().style.getPropertyValue(`--${name}`),
      );
    };
    expect(await style("drying", "orange")).toEqual([
      "var(--appliance-drying-color, var(--appliance-accent-color, orange))",
      "var(--appliance-base-color, grey)",
      "var(--appliance-drying-image, var(--appliance-image))",
    ]);
    expect((await style("error", "red"))[0]).toBe(
      "var(--appliance-error-color, red)",
    );
  });
});
