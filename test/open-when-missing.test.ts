import { expect, it, vi } from "vitest";
import type { PopupCardConfig } from "../src/config";
import type { HomeAssistant } from "../src/ha/types";
import { MoreInfoPopupCard } from "../src/more-info-popup-card";
import { FakeHuiCard } from "./fake-hui-card";

/** Nothing of the dialogs of Home Assistant is defined here. */
it("tells once that the popup can't open", async () => {
  vi.useFakeTimers();
  vi.spyOn(console, "warn").mockReturnValue(undefined);
  customElements.define("hui-card", FakeHuiCard);
  const told = vi.fn<() => void>();
  window.addEventListener("hass-notification", told);
  const card = new MoreInfoPopupCard();
  card.setConfig({
    type: "custom:more-info-popup-card",
    popup_id: "door",
    cards: [],
    open_when: [{ condition: "state", entity: "light.a", state: "on" }],
  } as unknown as PopupCardConfig);
  document.body.append(card);
  for (let i = 0; i < 60; i += 1) {
    card.hass = {
      language: "en",
      localize: (key: string) => key,
      config: { version: "2026.12.3" },
      states: { "light.a": { entity_id: "light.a", state: "on" } },
    } as unknown as HomeAssistant;
    await vi.advanceTimersByTimeAsync(1000);
  }
  expect(told).toHaveBeenCalledOnce();
  card.remove();
  vi.useRealTimers();
});
