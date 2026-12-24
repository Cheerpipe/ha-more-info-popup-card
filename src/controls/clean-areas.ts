/** "Cleaning: by area" of a vacuum (`more-info-vacuum.ts`). */
import { fireEvent } from "../ha/fire-event";
import { runNativeMethod } from "../ha/internals";
import type { HassEntity, HomeAssistant } from "../ha/types";

/**
 * Opens the area picker. The view only exists inside a more-info
 * (`show-child-view`, handled by the popup); elsewhere the native more-info
 * opens instead.
 */
export const openCleanAreas = (
  host: HTMLElement,
  hass: HomeAssistant,
  stateObj: HassEntity,
): void => {
  let unhandled = false;
  const mark = () => {
    unhandled = true;
  };
  window.addEventListener("show-child-view", mark);
  const ran = runNativeMethod(
    host.shadowRoot!,
    "more-info-vacuum",
    "_handleCleanAreas",
    { stateObj, _i18n: { localize: hass.localize } },
  );
  window.removeEventListener("show-child-view", mark);
  if (unhandled || !ran) {
    fireEvent(host, "hass-more-info", { entityId: stateObj.entity_id });
  }
};
