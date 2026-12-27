import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MoreInfoControlsCard } from "../src/controls/controls-card";
import type { ControlItemConfig } from "../src/controls/items";
import { reuseEqualConditions, VisibilityWatcher } from "../src/ha/visibility";
import type { HomeAssistant } from "../src/ha/types";
import { MoreInfoPopupCard } from "../src/more-info-popup-card";
import { getRegistry } from "../src/registry";
import type { PopupOrigin } from "../src/sources";
import { answer, FakeHuiCard, templates, watched } from "./fake-hui-card";

const hass = (state: string) =>
  ({
    language: "en",
    localize: (key: string) => key,
    config: { version: "2026.12.3" },
    states: { "light.a": { entity_id: "light.a", state, attributes: {} } },
  }) as unknown as HomeAssistant;

const isOn = [{ condition: "state", entity: "light.a", state: "on" }];
/** What the editor of Home Assistant writes for "Current entity". */
const currentIsOn = [{ condition: "state", state: "on" }];
const template = [{ condition: "template", value_template: "t" }];

const flush = () => new Promise((resolve) => setTimeout(resolve));

const container = document.createElement("div");
document.body.append(container);

beforeEach(() => templates.clear());

afterEach(() => container.replaceChildren());

const watch = async (
  conditions: Record<string, unknown>[],
  entity?: string,
  state = "on",
) => {
  const changed = vi.fn<() => void>();
  const ready = vi.fn<() => void>();
  const watcher = new VisibilityWatcher(conditions, entity, container, changed);
  watcher.ready.then(ready);
  watcher.hass = hass(state);
  await flush();
  return { watcher, changed, ready };
};

/** The first ones: `hui-card` is not defined yet. */
describe("VisibilityWatcher without hui-card", () => {
  it("waits for it, and then hides nothing for good", async () => {
    vi.useFakeTimers();
    const changed = vi.fn<() => void>();
    const watcher = new VisibilityWatcher(isOn, undefined, container, changed);
    watcher.hass = hass("off");
    await vi.advanceTimersByTimeAsync(5000);
    expect(watcher.visible).toBe(false);
    await vi.advanceTimersByTimeAsync(5000);
    expect(watcher.visible).toBe(true);
    expect(changed).toHaveBeenCalledOnce();
    await watcher.ready;
    watcher.stop();
    vi.useRealTimers();
  });

  it("starts when a dashboard brings it", async () => {
    const { watcher, ready } = await watch(isOn);
    const stopped = await watch(isOn);
    stopped.watcher.stop();
    expect(ready).not.toHaveBeenCalled();
    customElements.define("hui-card", FakeHuiCard);
    await flush();
    expect(ready).toHaveBeenCalled();
    expect(watcher.visible).toBe(true);
    expect(stopped.watcher.visible).toBe(false);
    expect(watched()).toBe(1);
  });
});

describe("VisibilityWatcher", () => {
  it("follows the conditions, and tells only about changes", async () => {
    const { watcher, changed, ready } = await watch(isOn);
    expect(watcher.visible).toBe(true);
    expect(ready).toHaveBeenCalled();
    // Only one card is left once the answer is known.
    expect(container.childElementCount).toBe(1);
    watcher.hass = hass("off");
    expect(watcher.visible).toBe(false);
    watcher.hass = hass("off");
    expect(changed).toHaveBeenCalledTimes(2);
    watcher.stop();
    expect(container.childElementCount).toBe(0);
  });

  it("knows that they are not met", async () => {
    const { watcher, ready } = await watch(isOn, undefined, "off");
    expect(ready).toHaveBeenCalled();
    expect(watcher.visible).toBe(false);
  });

  it("hides nothing if the card of Home Assistant has changed", async () => {
    vi.spyOn(console, "warn").mockReturnValueOnce(undefined);
    vi.spyOn(FakeHuiCard.prototype, "load").mockImplementationOnce(() => {
      throw new TypeError("load is not a function");
    });
    const { watcher, changed, ready } = await watch(isOn, undefined, "off");
    expect(watcher.visible).toBe(true);
    expect(changed).toHaveBeenCalledOnce();
    expect(ready).toHaveBeenCalled();
    expect(container.childElementCount).toBe(0);
  });

  it("knows what the current entity is", async () => {
    expect((await watch(currentIsOn, "light.a")).watcher.visible).toBe(true);
    const other = await watch(currentIsOn, "light.a", "off");
    expect(other.watcher.visible).toBe(false);
    expect(other.ready).toHaveBeenCalled();
    expect((await watch(currentIsOn)).watcher.visible).toBe(false);
  });

  it("has no answer before the card knows its entity", async () => {
    const watcher = new VisibilityWatcher(
      currentIsOn,
      "light.a",
      container,
      () => undefined,
    );
    watcher.hass = hass("on");
    await watcher.ready;
    expect(watcher.visible).toBe(true);
  });

  it("starts with the first hass", async () => {
    const watcher = new VisibilityWatcher(
      isOn,
      undefined,
      container,
      () => undefined,
    );
    watcher.hass = undefined;
    expect(container.childElementCount).toBe(0);
    watcher.hass = hass("on");
    await watcher.ready;
    expect(watcher.visible).toBe(true);
  });

  it("knows it once the entity is there", async () => {
    const { watcher, ready } = await watch(
      [{ condition: "state", entity: "light.new", state: "on" }],
      undefined,
    );
    expect(ready).not.toHaveBeenCalled();
    const next = hass("on");
    next.states["light.new"] = { state: "off" } as never;
    watcher.hass = next;
    await Promise.resolve();
    expect(ready).toHaveBeenCalled();
    expect(watcher.visible).toBe(false);
  });

  it("waits for the server, hidden meanwhile", async () => {
    const { watcher, changed, ready } = await watch(template);
    expect(watcher.visible).toBe(false);
    expect(ready).not.toHaveBeenCalled();
    answer("t", true);
    await Promise.resolve();
    expect(ready).toHaveBeenCalled();
    expect(watcher.visible).toBe(true);
    expect(changed).toHaveBeenCalledOnce();
  });

  it("keeps the event from reaching what is around", async () => {
    const outer = vi.fn<() => void>();
    container.addEventListener("card-visibility-changed", outer);
    const { watcher } = await watch(isOn);
    watcher.hass = hass("off");
    expect(outer).not.toHaveBeenCalled();
    container.removeEventListener("card-visibility-changed", outer);
  });
});

describe("items of the controls card with conditions", () => {
  const draw = async (controls: ControlItemConfig[], state = "on") => {
    const card = new MoreInfoControlsCard();
    card.setConfig({ type: "", controls });
    card.hass = hass(state);
    container.append(card);
    await flush();
    return card;
  };
  const item = (
    visibility: ControlItemConfig["visibility"],
    entity = "light.a",
  ): ControlItemConfig => ({ type: "action", entity, visibility });

  it("are about the entity of the item, as in a card", async () => {
    const card = await draw([
      item(currentIsOn),
      item(isOn, "light.b"),
      item(currentIsOn, "light.b"),
      { type: "action", name: "No entity", visibility: currentIsOn },
      item(undefined),
    ]);
    expect([...card._hiddenItems]).toEqual([2, 3]);
    card.hass = hass("off");
    await flush();
    expect([...card._hiddenItems]).toEqual([0, 1, 2, 3]);
  });

  it("are still followed after all of them were hidden", async () => {
    const card = await draw([item(template)]);
    expect(card._hiddenItems.size).toBe(1);
    for (const met of [true, false, true]) {
      answer("t", met);
      await flush();
      expect(card._hiddenItems.size).toBe(met ? 0 : 1);
      expect(watched()).toBe(1);
    }
  });

  it("follow a change of the entity only", async () => {
    const card = await draw([item(currentIsOn, "light.b")]);
    expect(card._hiddenItems.size).toBe(1);
    card.setConfig({ type: "", controls: [item(currentIsOn)] });
    await flush();
    expect(card._hiddenItems.size).toBe(0);
    expect(watched()).toBe(1);
  });
});

describe("conditions of a popup of another view", () => {
  const mount = async (visibility: Record<string, unknown>[], state = "on") => {
    const card = new MoreInfoPopupCard();
    card.setConfig({
      type: "custom:more-info-popup-card",
      popup_id: "a",
      entity: "light.a",
      cards: [],
    });
    card.popupOrigin = {
      level: "library",
      urlPath: "more-info-popups",
      viewPath: "0",
      visibility,
    } satisfies PopupOrigin;
    card.hass = hass(state);
    container.append(card);
    await flush();
    return card;
  };

  it("are about its entity, as in a card", async () => {
    expect((await mount([])).popupEnabled).toBe(true);
    expect((await mount(currentIsOn, "off")).popupEnabled).toBe(false);
    const card = await mount(currentIsOn);
    expect(card.popupEnabled).toBe(true);
    card.hass = hass("off");
    await card.updateComplete;
    expect(card.popupEnabled).toBe(false);
  });

  it("does not apply before the server answers", async () => {
    const card = await mount(template);
    expect(card.popupEnabled).toBe(false);
    // A link with its hash may be waiting for it.
    const check = vi.spyOn(getRegistry(), "checkLocation");
    answer("t", true);
    await card.popupReady;
    expect(card.popupEnabled).toBe(true);
    expect(check).toHaveBeenCalledOnce();
  });
});

describe("reuseEqualConditions", () => {
  const a = { condition: "state", entity: "light.a", state: "on" };
  const b = { condition: "screen", media_query: "(min-width: 768px)" };

  it("gives back the previous objects for an equal, cloned list", () => {
    const previous = [a, b];
    expect(reuseEqualConditions(structuredClone(previous), previous)).toBe(
      previous,
    );
  });

  it("keeps the unchanged conditions when one changes", () => {
    const changed = { ...a, state: "off" };
    const result = reuseEqualConditions([changed, structuredClone(b)], [a, b])!;
    expect(result[0]).toBe(changed);
    expect(result[1]).toBe(b);
  });

  it("follows reordering and new conditions", () => {
    const added = { condition: "user", users: ["x"] };
    const result = reuseEqualConditions(
      [structuredClone(b), added, structuredClone(a)],
      [a, b],
    )!;
    expect(result).toEqual([b, added, a]);
    expect(result[0]).toBe(b);
    expect(result[2]).toBe(a);
  });

  it("passes through without a previous list", () => {
    const next = [a];
    expect(reuseEqualConditions(next, undefined)).toBe(next);
    expect(reuseEqualConditions(undefined, [a])).toBeUndefined();
  });
});
