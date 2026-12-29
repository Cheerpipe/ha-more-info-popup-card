import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MoreInfoStateCard } from "../src/controls/state-card";
import { runNativeMethod } from "../src/ha/internals";
import type { HomeAssistant } from "../src/ha/types";

class NativeSiren extends HTMLElement {}
customElements.define("more-info-siren", NativeSiren);
// What the state card waits for before it draws.
for (const tag of [
  "ha-button",
  "ha-more-info-state-header",
  "ha-state-control-toggle",
]) {
  customElements.define(tag, class extends HTMLElement {});
}
const native = NativeSiren.prototype as unknown as Record<string, unknown>;
const METHOD = "_showAdvancedControlsDialog";

const stateObj = {
  entity_id: "siren.a",
  state: "off",
  attributes: { supported_features: 28, available_tones: ["a"] },
};

describe("private methods of the native controls", () => {
  let host: ShadowRoot;

  beforeEach(() => {
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    host = document.createElement("div").attachShadow({ mode: "open" });
  });

  afterEach(() => {
    delete native[METHOD];
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  const run = () =>
    runNativeMethod(host, "more-info-siren", METHOD, { stateObj });

  it("run on a stand-in that is taken away", () => {
    let seen: unknown;
    native[METHOD] = function (this: { stateObj: unknown }) {
      seen = this.stateObj;
    };
    expect(run()).toBe(true);
    expect(seen).toBe(stateObj);
    expect(host.childElementCount).toBe(0);
  });

  it("say when they are gone or fail", () => {
    expect(run()).toBe(false);
    native[METHOD] = () => {
      throw new Error("changed");
    };
    expect(run()).toBe(false);
    expect(host.childElementCount).toBe(0);
  });

  /** Entities whose more-info opens with "More controls" of a siren. */
  const moreControls = async (): Promise<string[]> => {
    const card = new MoreInfoStateCard();
    card.setConfig({ type: "custom:more-info-state-card", entity: "siren.a" });
    card.hass = {
      states: { "siren.a": stateObj },
      entities: {},
      devices: {},
      areas: {},
      localize: (key: string) => key,
      callWS: () => Promise.reject(new Error("not here")),
      config: { components: [] },
    } as unknown as HomeAssistant;
    const opened: string[] = [];
    card.addEventListener("hass-more-info", (ev) =>
      opened.push((ev as CustomEvent<{ entityId: string }>).detail.entityId),
    );
    document.body.append(card);
    const button = await vi.waitFor(() => {
      const found = [...card.shadowRoot!.querySelectorAll("ha-button")].find(
        (el) => el.textContent?.includes("ui.components.siren.more_controls"),
      );
      if (!found) throw new Error("not drawn");
      return found;
    });
    button.dispatchEvent(new Event("click", { bubbles: true }));
    return opened;
  };

  it("open the siren controls, without the more-info", async () => {
    const show = vi.fn();
    native[METHOD] = show;
    expect(await moreControls()).toEqual([]);
    expect(show).toHaveBeenCalledOnce();
  });

  it("open the more-info of the siren when there is no method", async () => {
    expect(await moreControls()).toEqual(["siren.a"]);
  });
});
