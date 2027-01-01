/**
 * What our cards suggest for an entity in Home Assistant's card picker
 * ("By entity" tab, `getEntitySuggestion` of `window.customCards`).
 */
import { CARD_TYPE, slugify, type PopupCardConfig } from "./config";
import { CONTROLS_CARD_TYPE, STATE_CARD_TYPE } from "./controls/card-types";
import { autoStateControl } from "./controls/state-controls";
import { applianceOf, applianceTimeEntity } from "./controls/appliance";
import { computeStateName } from "./ha/entity";
import type { CustomCardSuggestion, HomeAssistant } from "./ha/types";
import { localize } from "./localize/localize";
import {
  insertChips,
  nativeCards,
  nativeChips,
  nativeStateCard,
  type NativeTarget,
} from "./native-parts";

const targetOf = (entity: string): NativeTarget => ({
  entity,
  entities: [entity],
});

/** `base`, or `base_2`… when a popup already has it. */
const freeId = (base: string, taken: (id: string) => boolean): string => {
  let id = base;
  for (let n = 2; taken(id); n += 1) id = `${base}_${n}`;
  return id;
};

/** A popup like the entity's more-info, that opens in its place. */
export const suggestPopup = (
  hass: HomeAssistant,
  entityId: string,
  isTaken: (popupId: string) => boolean,
): CustomCardSuggestion | null => {
  const stateObj = hass.states[entityId];
  if (!stateObj) return null;
  const base =
    slugify(computeStateName(stateObj)) || slugify(entityId.split(".")[1]!);
  const config: PopupCardConfig = {
    type: `custom:${CARD_TYPE}`,
    popup_id: freeId(base || "popup", isTaken),
    entity: entityId,
    replace_more_info: true,
    cards: nativeCards(hass, targetOf(entityId)),
  };
  return { label: localize(hass, "native.suggestion"), config };
};

/** Only for appliances, and the entities whose more-info has its own control. */
export const suggestStateCard = (
  hass: HomeAssistant,
  entityId: string,
): CustomCardSuggestion | null => {
  const stateObj = hass.states[entityId];
  const detected = stateObj && applianceOf(hass, stateObj);
  if (detected) {
    const timeEntity = applianceTimeEntity(hass, entityId);
    return {
      config: {
        type: `custom:${STATE_CARD_TYPE}`,
        entity: entityId,
        control: "appliance",
        ...(detected.sure ? {} : { appliance: detected.appliance }),
        ...(timeEntity ? { time_entity: timeEntity } : {}),
      },
    };
  }
  const control = stateObj && autoStateControl(stateObj);
  return control && control !== "more_info"
    ? { config: nativeStateCard(hass, targetOf(entityId)) }
    : null;
};

/** Only for the entities with controls under the main one. */
export const suggestControlsCard = (
  hass: HomeAssistant,
  entityId: string,
): CustomCardSuggestion | null => {
  const chips = nativeChips(hass.states[entityId]);
  return chips.length
    ? {
        config: {
          type: `custom:${CONTROLS_CARD_TYPE}`,
          controls: insertChips([], targetOf(entityId), chips),
        },
      }
    : null;
};
