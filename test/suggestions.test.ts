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
