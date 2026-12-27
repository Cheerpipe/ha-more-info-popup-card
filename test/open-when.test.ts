import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  resolveConfig,
  validateConfig,
  validateStructure,
  type PopupCardConfig,
} from "../src/config";
import type { HomeAssistant } from "../src/ha/types";
import { VisibilityWatcher } from "../src/ha/visibility";
import { bindEntity } from "../src/match";
import {
  OpenWhen,
  isSamePopup,
  openConditions,
  signalOf,
  type PopupRequest,
} from "../src/open-when";
import type { OpenOptions, PopupHost } from "../src/registry";
import { getActivePopup, setActivePopup, type ActivePopup } from "../src/state";
import { editingCandidates, usesThis } from "../src/template-sample";
import { drawDashboard } from "./fake-dashboard";
import { answer, FakeHuiCard, templates } from "./fake-hui-card";

const isOn = [
  { condition: "state", entity: "input_boolean.door", state: "on" },
];
const disabled = { ...isOn[0], enabled: false };
const turnOff = {
  action: "perform-action",
  perform_action: "input_boolean.turn_off",
  target: { entity_id: "input_boolean.door" },
} as const;

const popup = (patch: object = {}) =>
  ({
    type: "custom:more-info-popup-card",
    popup_id: "door",
    cards: [],
    open_when: isOn,
    ...patch,
  }) as PopupCardConfig;

const config = (patch: object = {}) => resolveConfig(popup(patch));

describe("config of open_when", () => {
  it("accepts the options, and closes by default", () => {
    const value = popup({ close_when_unmet: false, on_close: turnOff });
    expect(validateConfig(value)).toBe(value);
    expect(config().close_when_unmet).toBe(true);
    expect(config({ close_when_unmet: false }).close_when_unmet).toBe(false);
  });

  it.each([
    [{ open_when: isOn[0] }, /"open_when" must be a list/],
    [{ open_when: null }, /"open_when" must be a list/],
    [{ close_when_unmet: "no" }, /"close_when_unmet" must be true or false/],
    [{ on_close: "input_boolean.turn_off" }, /"on_close" must be an action/],
    [{ on_close: [turnOff] }, /"on_close" must be an action/],
  ])("rejects %j, also in the visual editor", (patch, message) => {
    expect(() => validateStructure(popup(patch))).toThrow(message);
    expect(() => validateConfig(popup(patch))).toThrow(message);
  });

  it.each([
    [{ action: "navigate", navigation_path: "/" }, /on_close.action"/],
    [{ action: "more-info" }, /on_close.action"/],
    [{ ...turnOff, perform_action: "turn_off" }, /on_close.perform_action"/],
  ])("lets %j be half written in the editor", (action, message) => {
    const value = popup({ on_close: action });
    expect(() => validateStructure(value)).not.toThrow();
    expect(() => validateConfig(value)).toThrow(message);
  });

  it.each([{ action: "perform-action" }, { ...turnOff, perform_action: "" }])(
    "takes %j as nothing to do, as Home Assistant does",
    (action) => {
      expect(() => validateConfig(popup({ on_close: action }))).not.toThrow();
    },
  );
});

describe("signalOf", () => {
  const on = (patch: object) => ({ condition: "state", state: "on", ...patch });

  it.each([
    ["entity", [on({ entity: "input_boolean.door" })]],
    ["entity_id", [on({ entity_id: "input_boolean.door" })]],
    ["lists", [on({ entity_id: ["input_boolean.door"], state: ["on"] })]],
    [
      "one of several",
      [
        { condition: "screen", media_query: "(min-width: 768px)" },
        on({ entity: "binary_sensor.motion" }),
        on({ entity: "input_boolean.door" }),
      ],
    ],
  ])("is the helper that is on: %s", (_name, conditions) => {
    expect(signalOf(conditions)).toBe("input_boolean.door");
  });

  it.each([
    ["no conditions", undefined],
    ["something that is not a helper", [on({ entity: "light.door" })]],
    ["a helper that is off", [on({ entity: "input_boolean.a", state: "off" })]],
    ["a disabled one", [on({ entity: "input_boolean.a", enabled: false })]],
    ["the current entity", [on({})]],
    ["half written", [{ condition: "state" }, null as never]],
  ])("is none with %s", (_name, conditions) => {
    expect(signalOf(conditions)).toBeUndefined();
  });
});

describe("openConditions", () => {
  it.each([
    ["none", undefined],
    ["an empty list", []],
    ["all disabled", [disabled, disabled]],
    ["an empty group", [{ condition: "or", conditions: [] }]],
    ["a group without a list", [{ condition: "and" }]],
    ["a group with nothing on", [{ condition: "not", conditions: [disabled] }]],
    [
      "a disabled group",
      [{ condition: "and", conditions: isOn, enabled: false }],
    ],
    ["an empty item", [null]],
  ])("is as without them: %s", (_name, open_when) => {
    expect(openConditions(config({ open_when }))).toEqual([]);
  });

  it("gives them to Home Assistant as they are", () => {
    const open_when = [disabled, { condition: "or", conditions: isOn }];
    expect(openConditions(config({ open_when }))).toBe(open_when);
  });

  it("puts the entity of the popup in `this`", () => {
    const open_when = [{ condition: "state", entity: "this", state: "on" }];
    expect(openConditions(config({ open_when, entity: "light.a" }))).toEqual([
      { condition: "state", entity: "light.a", state: "on" },
    ]);
    expect(openConditions(config({ open_when }))).toBe(open_when);
  });
});

describe("the opened entity", () => {
  const onThis = { ...turnOff, target: { entity_id: "this" } };
  const open_when = [{ condition: "state", entity: "this", state: "on" }];

  it("is `this` in on_close, but not in open_when", () => {
    const template = config({ open_when, on_close: onThis });
    const bound = bindEntity(template, "light.b");
    expect(bound.on_close?.target).toEqual({ entity_id: "light.b" });
    expect(bound.open_when).toBe(open_when);
    expect(bindEntity(template, undefined).on_close).toBe(onThis);
    expect(bindEntity(config(), "light.b")).not.toHaveProperty("on_close");
  });

  it("is not an example that on_close names", () => {
    const hass = {
      states: {
        "light.a": { entity_id: "light.a", state: "on", attributes: {} },
        "light.b": { entity_id: "light.b", state: "on", attributes: {} },
      },
    } as unknown as HomeAssistant;
    const match = { domain: "light" };
    const patch = { replace_more_info: true, match };
    expect(editingCandidates(config(patch), hass)).toEqual([
      "light.a",
      "light.b",
    ]);
    const on_close = { ...turnOff, target: { entity_id: "light.a" } };
    expect(editingCandidates(config({ ...patch, on_close }), hass)).toEqual([
      "light.b",
    ]);
    expect(usesThis(config({ on_close: onThis }))).toBe(true);
    expect(usesThis(config({ open_when }))).toBe(false);
  });
});

describe("what VisibilityWatcher says of the conditions", () => {
  const template = [{ condition: "template", value_template: "t" }];
  const hass = (state?: string) =>
    ({
      states: state
        ? {
            "input_boolean.door": {
              entity_id: "input_boolean.door",
              state,
              attributes: {},
            },
          }
        : {},
    }) as unknown as HomeAssistant;
  const flush = () => vi.advanceTimersByTimeAsync(0);
  let watcher: VisibilityWatcher;

  const watch = async (conditions: Record<string, unknown>[]) => {
    const answered = vi.fn<(met: boolean) => void>();
    watcher = new VisibilityWatcher(
      conditions,
      undefined,
      document.body,
      undefined,
      answered,
    );
    watcher.hass = hass("off");
    await flush();
    return answered;
  };

  beforeEach(() => {
    vi.useFakeTimers();
    templates.clear();
  });

  afterEach(() => {
    watcher.stop();
    vi.useRealTimers();
  });

  /** The first one: `hui-card` is not defined yet. */
  it("is nothing for lack of an answer, and comes when it can", async () => {
    const answered = await watch(isOn);
    await vi.advanceTimersByTimeAsync(10000);
    // It has given up, to hide nothing for good.
    expect(watcher.visible).toBe(true);
    expect(watcher.met).toBeUndefined();
    expect(answered).not.toHaveBeenCalled();
    customElements.define("hui-card", FakeHuiCard);
    await flush();
    expect(answered.mock.calls).toEqual([[false]]);
    watcher.hass = hass("on");
    expect(answered.mock.calls).toEqual([[false], [true]]);
  });

  it("is told right then, also a first no", async () => {
    const answered = await watch(isOn);
    expect(answered.mock.calls).toEqual([[false]]);
    watcher.hass = hass("on");
    watcher.hass = hass("on");
    watcher.hass = hass("off");
    expect(answered.mock.calls).toEqual([[false], [true], [false]]);
    watcher.hass = hass();
    expect(answered).toHaveBeenCalledTimes(3);
  });

  it("waits for the server", async () => {
    const answered = await watch(template);
    expect(answered).not.toHaveBeenCalled();
    expect(watcher.met).toBeUndefined();
    answer("t", false);
    expect(answered.mock.calls).toEqual([[false]]);
    expect(watcher.met).toBe(false);
    answer("t", true);
    expect(answered.mock.calls).toEqual([[false], [true]]);
    expect(watcher.met).toBe(true);
  });
});

describe("OpenWhen", () => {
  type Host = PopupHost & {
    openPopup: ReturnType<typeof vi.fn<(options?: OpenOptions) => void>>;
  };
  let hosts: Host[];
  let openWhen: OpenWhen;

  const host = (patch: object = {}) => {
    const popupConfig = config(patch);
    const card = {
      popupConfig,
      openPopup: vi.fn<(options?: OpenOptions) => void>((options) =>
        openWhen.asked(asked(card, options)),
      ),
    } as unknown as Host;
    hosts.push(card);
    return card;
  };

  const requests = new Map<Host, PopupRequest>();
  /** What the card gives to the dialog. */
  const asked = (card: Host, options?: OpenOptions) => {
    const request = {
      config: bindEntity(card.popupConfig!, options?.entity),
      isWanted: options?.isWanted,
    };
    requests.set(card, request);
    return request;
  };

  /** The dialog shows what was asked for. */
  const show = (card: Host, patch: Partial<ActivePopup> = {}) => {
    const request = requests.get(card)!;
    if (!openWhen.isDue(request)) {
      openWhen.dropped(request);
      return false;
    }
    setActivePopup({
      popupId: request.config.popup_id,
      config: request.config,
      close: () => undefined,
      ...patch,
    });
    openWhen.shown(request);
    return true;
  };

  const close = async () => {
    setActivePopup(undefined);
    openWhen.closed();
    await vi.advanceTimersByTimeAsync(1000);
  };

  const says = (card: Host, met: boolean) => {
    Object.assign(card, { popupMet: met });
    openWhen.answer(card.popupConfig!, met);
  };

  const times = (card: Host) => card.openPopup.mock.calls.length;

  beforeEach(() => {
    vi.useFakeTimers();
    hosts = [];
    requests.clear();
    openWhen = new OpenWhen((id) =>
      hosts.findLast(({ popupConfig }) => popupConfig?.popup_id === id),
    );
  });

  afterEach(() => {
    setActivePopup(undefined);
    document.querySelector("home-assistant")?.remove();
    vi.useRealTimers();
  });

  it("opens once each time they are met", async () => {
    const card = host();
    says(card, false);
    expect(times(card)).toBe(0);
    says(card, true);
    expect(times(card)).toBe(1);
    expect(show(card)).toBe(true);
    // Closed by hand: neither what comes later nor a new card of it count.
    await close();
    openWhen.resume();
    says(card, true);
    says(host(), true);
    expect(times(card)).toBe(1);
    expect(times(hosts[1]!)).toBe(0);
    says(card, false);
    says(card, true);
    expect(times(hosts[1]!)).toBe(1);
  });

  it("does not take the entity it was opened for as its own", () => {
    const card = host({ entity: "light.a" });
    card.openPopup({ entity: "light.b" });
    show(card);
    says(card, true);
    expect(times(card)).toBe(2);
    expect(card.openPopup.mock.lastCall![0]!.entity).toBeUndefined();
  });

  it("still wants it open only while they are met", () => {
    const card = host();
    says(card, true);
    const { isWanted } = card.openPopup.mock.lastCall![0]!;
    expect(isWanted!()).toBe(true);
    says(card, false);
    expect(isWanted!()).toBe(false);
    expect(show(card)).toBe(false);
    expect(getActivePopup()).toBeUndefined();
  });

  it("opens for a pulse with close_when_unmet: false", () => {
    const card = host({ close_when_unmet: false });
    says(card, true);
    says(card, false);
    expect(show(card)).toBe(true);
  });

  it("tells the popup on screen when they are no longer met", () => {
    const card = host();
    says(card, true);
    const update = vi.fn<() => void>();
    show(card, { update });
    expect(update).not.toHaveBeenCalled();
    says(card, false);
    expect(update).toHaveBeenCalledOnce();
  });

  it("leaves the popup that a person opened as it is", async () => {
    const card = host();
    card.openPopup();
    // While it loads too.
    says(card, true);
    expect(times(card)).toBe(1);
    expect(show(card)).toBe(true);
    says(card, false);
    says(card, true);
    expect(times(card)).toBe(1);
    // It has been seen.
    await close();
    expect(times(card)).toBe(1);
  });

  it("asks for it again while it is closing", () => {
    const card = host();
    card.openPopup();
    show(card, { isClosing: () => true });
    says(card, true);
    expect(times(card)).toBe(2);
  });

  it("shows the last one to answer, and then the ones still to be seen", async () => {
    const [a, b] = [host(), host({ popup_id: "b" })];
    says(a, true);
    says(b, true);
    expect(show(a)).toBe(false);
    expect(show(b)).toBe(true);
    openWhen.resume();
    expect(times(a)).toBe(1);
    setActivePopup(undefined);
    openWhen.closed();
    // The navigation that closed it would close this one too.
    await vi.advanceTimersByTimeAsync(400);
    expect(times(a)).toBe(1);
    await vi.advanceTimersByTimeAsync(200);
    expect(times(a)).toBe(2);
    expect(show(a)).toBe(true);
    await close();
    expect([times(a), times(b)]).toEqual([2, 1]);
  });

  it("replaces the one on screen", () => {
    const [a, b] = [host({ open_when: undefined }), host({ popup_id: "b" })];
    a.openPopup();
    show(a);
    says(b, true);
    expect(show(b)).toBe(true);
  });

  it("lets a person open another one meanwhile, and waits", async () => {
    const [a, b] = [host(), host({ popup_id: "b", open_when: undefined })];
    says(a, true);
    b.openPopup();
    openWhen.resume();
    expect(show(a)).toBe(false);
    expect(show(b)).toBe(true);
    await close();
    expect(times(a)).toBe(2);
  });

  it("does not ask for it again while it loads, unless it never comes", async () => {
    const card = host();
    says(card, true);
    await vi.advanceTimersByTimeAsync(3000);
    openWhen.resume();
    expect(times(card)).toBe(1);
    await vi.advanceTimersByTimeAsync(3000);
    // Too late: it could be over anything.
    expect(openWhen.isDue(requests.get(card)!)).toBe(false);
    openWhen.resume();
    expect(times(card)).toBe(2);
  });

  it("neither replaces nor covers settings that are not saved", async () => {
    const [a, b] = [host({ open_when: undefined }), host({ popup_id: "b" })];
    a.openPopup();
    let unsaved = false;
    show(a, { isUnsaved: () => unsaved });
    says(b, true);
    // Edited while the other one was loading.
    unsaved = true;
    expect(show(b)).toBe(false);
    says(b, false);
    says(b, true);
    expect(times(b)).toBe(1);
    await close();
    expect(times(b)).toBe(2);
  });

  it("opens nothing while the dashboard is edited", () => {
    const card = host();
    says(card, true);
    const panel = drawDashboard({ editMode: true });
    expect(show(card)).toBe(false);
    panel.lovelace.editMode = false;
    openWhen.resume();
    expect(show(card)).toBe(true);
    setActivePopup(undefined);
    panel.lovelace.editMode = true;
    says(card, false);
    says(card, true);
    openWhen.resume();
    expect(times(card)).toBe(2);
    panel.lovelace.editMode = false;
    openWhen.resume();
    expect(times(card)).toBe(3);
  });

  it("waits for a new card of it to know", () => {
    const old = host();
    hosts = [];
    says(old, true);
    // Back on its view: they may have ended meanwhile.
    const card = host();
    openWhen.resume();
    expect(times(card)).toBe(0);
    says(card, true);
    expect(times(card)).toBe(1);
  });

  it("only opens the closest popup with that ID", () => {
    const far = host({
      close_when_unmet: false,
      open_when: [...isOn, ...isOn],
    });
    const close = host();
    says(close, false);
    says(far, true);
    expect([times(far), times(close)]).toEqual([0, 0]);
    says(close, true);
    expect([times(far), times(close)]).toEqual([0, 1]);
    says(close, false);
    // Now on a view without the closest one.
    hosts.pop();
    openWhen.dropped(requests.get(close)!);
    openWhen.resume();
    expect(times(far)).toBe(1);
  });

  it("waits for a popup that can't be opened now", () => {
    const card = host();
    hosts = [];
    says(card, true);
    openWhen.resume();
    expect(times(card)).toBe(0);
    hosts = [card];
    openWhen.resume();
    expect(times(card)).toBe(1);
  });
});

describe("isSamePopup", () => {
  it("is the same ID and entity", () => {
    const a = config({ entity: "light.a" });
    expect(isSamePopup(a, config({ entity: "light.a", name: "A" }))).toBe(true);
    expect(isSamePopup(a, config({ entity: "light.b" }))).toBe(false);
    expect(isSamePopup(a, config({ popup_id: "b", entity: "light.a" }))).toBe(
      false,
    );
    expect(isSamePopup(undefined, a)).toBe(false);
  });
});
