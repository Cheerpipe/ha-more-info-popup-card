import { describe, expect, it } from "vitest";
import type { HassEntity, HomeAssistant } from "../src/ha/types";
import {
  suggestControlsCard,
  suggestPopup,
  suggestStateCard,
} from "../src/suggestions";

const states = [
  {
    entity_id: "climate.ac",
    state: "cool",
    attributes: {
      friendly_name: "Aire Habitación",
      supported_features: 8,
      hvac_modes: ["off", "cool"],
      fan_modes: ["low"],
    },
  },
  { entity_id: "cover.blind", state: "open", attributes: {} },
  { entity_id: "camera.door", state: "idle", attributes: {} },
  { entity_id: "sensor.text", state: "ok", attributes: {} },
] as unknown as HassEntity[];

const hass = {
  language: "en",
  states: Object.fromEntries(states.map((s) => [s.entity_id, s])),
  entities: {},
  devices: {},
  config: { components: ["history", "logbook"] },
} as unknown as HomeAssistant;

const never = () => false;

describe("suggestPopup", () => {
  it("is a popup that replaces the more-info, with all its parts", () => {
    expect(suggestPopup(hass, "climate.ac", never)).toEqual({
      label: "Native more-info, editable",
      config: {
        type: "custom:more-info-popup-card",
        popup_id: "aire_habitacion",
        entity: "climate.ac",
        replace_more_info: true,
        cards: [
          { type: "custom:more-info-state-card", entity: "climate.ac" },
          {
            type: "custom:more-info-controls-card",
            controls: [
              { entity: "climate.ac", attribute: "hvac_mode" },
              { entity: "climate.ac", attribute: "fan_mode" },
            ],
          },
        ],
      },
    });
  });

  it("never repeats an id of the view", () => {
    const taken = ["aire_habitacion", "aire_habitacion_2"];
    expect(
      suggestPopup(hass, "climate.ac", (id) => taken.includes(id))?.config
        .popup_id,
    ).toBe("aire_habitacion_3");
  });

  it("has an id for a name without letters, and none without the entity", () => {
    const odd = {
      ...hass,
      states: {
        "light.a": {
          entity_id: "light.a",
          state: "on",
          attributes: { friendly_name: "客厅" },
        },
      },
    } as unknown as HomeAssistant;
    expect(suggestPopup(odd, "light.a", never)?.config.popup_id).toBe("a");
    expect(suggestPopup(hass, "light.gone", never)).toBeNull();
  });
});

describe("suggestStateCard for an appliance", () => {
  const sensor = (id: string, attributes: Record<string, unknown>) => ({
    entity_id: id,
    state: "unknown",
    attributes,
  });
  const withSensors = (...sensors: ReturnType<typeof sensor>[]) =>
    ({
      ...hass,
      states: Object.fromEntries(sensors.map((s) => [s.entity_id, s])),
      entities: Object.fromEntries(
        sensors.map(({ entity_id: id }) => [
          id,
          { entity_id: id, device_id: "washer" },
        ]),
      ),
    }) as unknown as HomeAssistant;
  const washer = sensor("sensor.washer", {
    options: ["running", "rinsing", "spinning", "end"],
  });
  const end = (id: string) => sensor(id, { device_class: "timestamp" });

  it("draws it, with the end time of its device", () => {
    expect(
      suggestStateCard(withSensors(washer, end("sensor.end")), "sensor.washer"),
    ).toEqual({
      config: {
        type: "custom:more-info-state-card",
        entity: "sensor.washer",
        control: "appliance",
        // Nobody says it: it is told by what it does.
        appliance: "washer",
        time_entity: "sensor.end",
      },
    });
  });

  it("does not guess between two times", () => {
    const two = withSensors(washer, end("sensor.start"), end("sensor.end"));
    expect(
      suggestStateCard(two, "sensor.washer")?.config.time_entity,
    ).toBeUndefined();
  });

  it("is not for a select with the cycles", () => {
    const select = withSensors({ ...washer, entity_id: "select.washer" });
    expect(suggestStateCard(select, "select.washer")).toBeNull();
  });

  it("leaves the type out when the integration says it", () => {
    const options = ["run", "drying", "cooling", "finished"];
    const known = withSensors(sensor("sensor.dryer", { options }));
    known.entities["sensor.dryer"]!.translation_key = "dryer_job_state";
    expect(suggestStateCard(known, "sensor.dryer")?.config).toEqual({
      type: "custom:more-info-state-card",
      entity: "sensor.dryer",
      control: "appliance",
    });
  });

  it("finds the time by its name, in minutes or among others", () => {
    const named = withSensors(
      washer,
      sensor("sensor.left", {}),
      end("sensor.start"),
    );
    named.entities["sensor.left"]!.translation_key = "remaining_time";
    expect(suggestStateCard(named, "sensor.washer")?.config.time_entity).toBe(
      "sensor.left",
    );
  });

  it("is not for a dryer or a dishwasher that nobody names", () => {
    for (const options of [
      ["running", "drying", "cooling", "end"],
      ["running", "rinsing", "drying", "end"],
    ]) {
      const other = withSensors(sensor("sensor.other", { options }));
      expect(suggestStateCard(other, "sensor.other")).toBeNull();
    }
  });
});

describe("suggestStateCard and suggestControlsCard", () => {
  it.each([
    ["climate.ac", true, true],
    ["cover.blind", true, false],
    // Their more-info has no control of its own to show apart.
    ["camera.door", false, false],
    ["sensor.text", false, false],
    ["light.gone", false, false],
  ])("%s: state %s, controls %s", (id, state, controls) => {
    expect(suggestStateCard(hass, id) !== null).toBe(state);
    expect(suggestControlsCard(hass, id) !== null).toBe(controls);
  });
});
