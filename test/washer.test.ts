// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { STATE_CARD_DEFAULTS } from "../src/controls/editor-defaults";
import { stateCardOptions } from "../src/controls/forms";
import { MoreInfoStateCard } from "../src/controls/state-card";
import {
  defaultShowState,
  resolveStateControl,
  stateCardLoads,
} from "../src/controls/state-controls";
import {
  loadEnglishStates,
  WASHER_PHASES,
  washerColor,
  washerPhase,
  washerStateText,
  washerTimeLeft,
} from "../src/controls/washer";
import "../src/controls/washer-control";
import type { HassEntity, HomeAssistant } from "../src/ha/types";
import { localize, type TranslationKey } from "../src/localize/localize";

const entity = (
  state: string,
  attributes: Record<string, unknown> = {},
  entity_id = "sensor.washer",
) => ({ entity_id, state, attributes }) as unknown as HassEntity;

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

describe("washerPhase", () => {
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
    expect(washerPhase(entity(state))).toBe(phase);
  });

  it("reads the same state written in another way", () => {
    expect(washerPhase(entity("Cool down"))).toBe("cooling");
    expect(washerPhase(entity("Rinse-Hold"))).toBe("paused");
  });

  it("a machine at rest for other states, off without one", () => {
    expect(washerPhase(entity("2 h 16 min"))).toBe("ready");
    expect(washerPhase(entity("unavailable"))).toBe("off");
    expect(washerPhase(entity("unknown"))).toBe("off");
  });

  it("a binary sensor that is on is a machine that works", () => {
    const on = entity("on", {}, "binary_sensor.washer");
    expect(washerPhase(on)).toBe("washing");
    expect(washerPhase(entity("on"))).toBe("ready");
  });

  it("washer_states goes first", () => {
    const states = { Lavando: "washing", running: "spinning" } as const;
    expect(washerPhase(entity("lavando"), states)).toBe("washing");
    expect(washerPhase(entity("running"), states)).toBe("spinning");
    expect(washerPhase(entity("rinsing"), states)).toBe("rinsing");
  });
});

describe("washerColor", () => {
  it("has a color for each phase, and the inactive one at rest", () => {
    expect(washerColor("washing")).toBe("var(--blue-color)");
    expect(washerColor("drying")).toBe("var(--orange-color)");
    expect(washerColor("off")).toBe("var(--state-inactive-color)");
  });

  it("color replaces them, but an error stays red", () => {
    expect(washerColor("drying", "pink")).toBe("pink");
    expect(washerColor("error", "pink")).toBe("var(--red-color)");
    expect(washerColor("ready", "pink")).toBe("var(--state-inactive-color)");
    expect(washerColor("ready", "pink", "black")).toBe("black");
  });
});

describe("washerTimeLeft", () => {
  const now = Date.parse("2027-01-01T13:33:30Z");
  const end = (state: string) => entity(state, { device_class: "timestamp" });
  const left = (
    timeObj: HassEntity | undefined,
    phase: (typeof WASHER_PHASES)[number] = "drying",
    language = "en",
  ) => washerTimeLeft(fakeHass(language), phase, timeObj, now);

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

describe("washerStateText", () => {
  const lg = (language: string, formatted: Record<string, string>) =>
    fakeHass(language, formatted, {
      entities: {
        "sensor.washer": {
          entity_id: "sensor.washer",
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
    expect(washerStateText(fakeHass("en"), entity("cool_down"))).toBe(
      "Cooling down",
    );
    expect(washerStateText(fakeHass("es"), entity("rinse_hold"))).toBe(
      "Esperando para enjuagar",
    );
  });

  it("washer_states names the states of any other machine", () => {
    const states = {
      W2: "rinsing",
      W3: { phase: "rinsing", name: "Segundo enjuague" },
      running: { name: "Lavando ropa" },
      rinse_hold: "done",
    } as const;
    const text = (state: string, formatted = {}) =>
      washerStateText(fakeHass("es", formatted), entity(state), states);
    expect(text("W2")).toBe("Enjuagando");
    expect(text("w3")).toBe("Segundo enjuague");
    expect(text("running")).toBe("Lavando ropa");
    // Its drawing is the one it had.
    expect(washerPhase(entity("running"), states)).toBe("washing");
    expect(washerPhase(entity("W3"), states)).toBe("rinsing");
    // The text goes with the drawing it was given.
    expect(text("rinse_hold")).toBe("Terminada");
    expect(text("W9")).toBeUndefined();
    // A text of Home Assistant stays, unless there is a name.
    expect(text("W2", { W2: "Aclarado" })).toBeUndefined();
    expect(text("W3", { W3: "Aclarado" })).toBe("Segundo enjuague");
  });

  it("leaves the states it does not know", () => {
    expect(
      washerStateText(fakeHass("es"), entity("2 h 16 min")),
    ).toBeUndefined();
    expect(
      washerStateText(fakeHass("es"), entity("unavailable")),
    ).toBeUndefined();
  });

  it("names a state that is only in English, asking once", async () => {
    const hass = lg("es-419", { drying: "Drying" });
    const drying = entity("drying");
    expect(washerStateText(hass, drying)).toBeUndefined();
    const loads = [
      loadEnglishStates(hass, drying),
      loadEnglishStates(hass, drying),
    ];
    // Both cards have something new to draw.
    expect(await Promise.all(loads)).toEqual([true, true]);
    expect(washerStateText(hass, drying)).toBe("Secando");
    expect(await loadEnglishStates(hass, drying)).toBe(false);
    expect(hass.callWS).toHaveBeenCalledTimes(1);
  });

  it("keeps a translation of Home Assistant", async () => {
    const hass = lg("es", { drying: "Secado en curso" });
    await loadEnglishStates(hass, entity("drying"));
    expect(washerStateText(hass, entity("drying"))).toBeUndefined();
  });

  it("asks nothing in a language the card does not have", async () => {
    for (const language of ["en", "en-GB", "de"]) {
      const hass = lg(language, { drying: "Drying" });
      expect(await loadEnglishStates(hass, entity("drying"))).toBe(false);
      expect(hass.callWS).not.toHaveBeenCalled();
      expect(washerStateText(hass, entity("drying"))).toBeUndefined();
    }
  });

  it("has a name for every phase, and never the same one", () => {
    for (const language of ["en", "es"]) {
      const names = WASHER_PHASES.map((phase) =>
        localize(fakeHass(language), `washer.phase.${phase}` as TranslationKey),
      );
      expect(new Set(names).size).toBe(WASHER_PHASES.length);
      for (const phase of WASHER_PHASES) {
        const key = `washer.phase.${phase}` as TranslationKey;
        expect(localize(fakeHass(language), key)).toBeTruthy();
      }
    }
  });
});

describe("state card", () => {
  const config = {
    type: "custom:more-info-state-card",
    entity: "sensor.washer",
    control: "washer",
  } as const;

  it("is never automatic, and has the state header", () => {
    expect(resolveStateControl("auto", entity("drying"))).toBeUndefined();
    expect(defaultShowState("sensor.washer", "washer")).toBe(true);
    // Its own element, so there is nothing to wait for but the header.
    expect(stateCardLoads(config, entity("drying"))).toEqual([
      ["switch", ["more-info-popup-washer-control"]],
      ["switch", ["ha-more-info-state-header"]],
    ]);
  });

  it("refuses a phase that does not exist", () => {
    const card = new MoreInfoStateCard();
    expect(() =>
      card.setConfig({
        ...config,
        washer_states: { Lavando: "lavando" as never },
      }),
    ).toThrow('Unknown washer phase "lavando"');
    expect(() =>
      card.setConfig({
        ...config,
        washer_states: { W1: { phase: "wash" as never, name: "Lavado" } },
      }),
    ).toThrow('Unknown washer phase "wash"');
    for (const value of [null, {}]) {
      expect(() =>
        card.setConfig({ ...config, washer_states: { W1: value as never } }),
      ).toThrow('"W1" needs a phase or a name');
    }
    expect(() =>
      card.setConfig({ ...config, washer_states: { W1: { name: "Lavado" } } }),
    ).not.toThrow();
  });

  it("the editor offers its options only with it", () => {
    const hass = fakeHass("en", {}, {
      states: { "sensor.washer": entity("drying") },
    } as never);
    const options = (extra: Record<string, unknown>) =>
      stateCardOptions({ ...config, ...extra }, hass)!;
    expect(options({}).has("time_entity")).toBe(true);
    // No list of its states: any could be one that nobody knows.
    expect(options({}).has("washer_states")).toBe(true);
    expect(options({}).has("icon")).toBe(false);
    expect(options({}).has("color")).toBe(true);
    expect(options({}).has("washer_colors")).toBe(true);
    expect(options({ control: "auto" }).has("washer_colors")).toBe(false);
    expect(
      STATE_CARD_DEFAULTS.strip({ ...config, washer_colors: "accent" }, hass),
    ).toEqual(config);
    expect(options({ show_last_changed: false }).has("time_entity")).toBe(
      false,
    );
    expect(options({ show_state: false }).has("time_entity")).toBe(false);
    expect(options({ control: "auto" }).has("time_entity")).toBe(false);
    expect(
      options({ washer_states: { a: "washing" } }).has("washer_states"),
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
      )!.has("washer_states");
    const washer = entity("drying");
    const enumOf = (options: string[]) => ({
      ...washer,
      attributes: { ...washer.attributes, options },
    });
    expect(shown(enumOf(["running", "cool_down", "end"]))).toBe(false);
    expect(shown(enumOf(["running", "Lavando"]))).toBe(true);
    expect(
      shown({ ...washer, entity_id: "binary_sensor.washer", state: "on" }),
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
      { ...config, washer_states: states },
      undefined,
    );
    expect(filled.washer_states).toEqual([
      { state: "Lavando", phase: "Washing" },
      { state: "Listo", phase: "Finished" },
      // The names are only in YAML, and the editor does not lose them.
      { state: "W3", phase: "Rinsing", name: "Segundo enjuague" },
      { state: "running", name: "Lavando ropa" },
    ]);
    expect(STATE_CARD_DEFAULTS.strip(filled, undefined)).toEqual({
      ...config,
      washer_states: states,
    });
    for (const rows of [[], [{ state: "Lavando" }]]) {
      expect(
        STATE_CARD_DEFAULTS.strip(
          { ...config, washer_states: rows as never },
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
          class extends HTMLElement {},
        );
      }
    });
    afterEach(() => {
      document.body.replaceChildren();
      vi.useRealTimers();
    });

    const mount = async (state: string, extra: Record<string, unknown>) => {
      const card = new MoreInfoStateCard();
      card.setConfig({ ...config, ...extra });
      card.hass = fakeHass("es", {}, {
        states: {
          "sensor.washer": entity(state),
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
        washer: () => find("more-info-popup-washer-control"),
      };
    };

    it("the phase, its color and the time left", async () => {
      const { header, washer } = await mount("drying", {
        time_entity: "sensor.end",
      });
      expect(header().stateOverride).toBe("Secando");
      expect(header().changedTextOverride).toBe("Quedan 2 h 16 min");
      expect(washer().phase).toBe("drying");
      expect(washer().color).toBe("var(--orange-color)");
      expect(washer().label).toBe("Secando");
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

    it("without a time, the last change", async () => {
      const { header } = await mount("end", { time_entity: "sensor.end" });
      expect(header().stateOverride).toBe("Terminada");
      expect(header().changedTextOverride).toBeUndefined();
      expect(vi.getTimerCount()).toBe(0);
    });

    it("the texts and the colors of the config win", async () => {
      const { header, washer } = await mount("drying", {
        state_override: "Casi",
        color: "pink",
      });
      expect(header().stateOverride).toBe("Casi");
      expect(washer().color).toBe("var(--pink-color)");
      expect(vi.getTimerCount()).toBe(0);
    });

    it("one color for all of it, or a grey machine with an accent", async () => {
      const full = await mount("drying", { washer_colors: "full" });
      expect(full.washer().color).toBe("var(--orange-color)");
      expect(full.washer().baseColor).toBeUndefined();
      const accent = await mount("drying", {});
      expect(accent.washer().color).toBe("var(--orange-color)");
      expect(accent.washer().baseColor).toBe("var(--state-inactive-color)");
      const own = await mount("drying", {
        color: "pink",
        color_off: "#123456",
      });
      expect(own.washer().color).toBe("var(--pink-color)");
      expect(own.washer().baseColor).toBe("#123456");
    });
  });
});

describe("drawing", () => {
  it("is one drawing, with the phase as its class", async () => {
    const washer = document.createElement(
      "more-info-popup-washer-control",
    ) as HTMLElement & {
      phase: string;
      updateComplete: Promise<boolean>;
    };
    document.body.append(washer);
    await washer.updateComplete;
    const svg = washer.shadowRoot!.querySelector("svg")!;
    const parts = svg.querySelectorAll("*").length;
    washer.phase = "drying";
    await washer.updateComplete;
    expect(washer.shadowRoot!.querySelector("svg")).toBe(svg);
    expect(svg.getAttribute("class")).toBe("drying");
    expect(svg.querySelectorAll("*")).toHaveLength(parts);
    washer.remove();
  });

  it("the machine has the color of the phase, unless it has its own", async () => {
    const washer = document.createElement(
      "more-info-popup-washer-control",
    ) as HTMLElement & {
      color: string;
      baseColor?: string;
      updateComplete: Promise<boolean>;
    };
    const colors = async (phase: string, color: string, base?: string) => {
      Object.assign(washer, { phase, color, baseColor: base });
      await washer.updateComplete;
      const { style } = washer.shadowRoot!.querySelector("svg")!;
      return ["accent", "base"].map((name) =>
        style.getPropertyValue(`--washer-${name}`),
      );
    };
    document.body.append(washer);
    // Each one can be changed from outside, with the variables of its CSS.
    const drying =
      "var(--appliance-drying-color, var(--appliance-accent-color, orange))";
    expect(await colors("drying", "orange")).toEqual([drying, drying]);
    expect(await colors("drying", "orange", "grey")).toEqual([
      drying,
      "var(--appliance-base-color, grey)",
    ]);
    expect((await colors("error", "red", "grey"))[0]).toBe(
      "var(--appliance-error-color, red)",
    );
    expect((await colors("off", "grey"))[1]).toBe(
      "var(--appliance-off-color, var(--appliance-base-color, grey))",
    );
    washer.remove();
  });
});
