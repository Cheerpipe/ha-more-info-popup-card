import { afterEach, describe, expect, it, vi } from "vitest";
import type { PopupCardConfig } from "../src/config";
import { MoreInfoPopupCardEditor } from "../src/editor/popup-card-editor";
import { closeSchema, computeHelper, computeLabel } from "../src/editor/schema";
import type { HomeAssistant } from "../src/ha/types";
import type { VisibilityCondition } from "../src/ha/visibility";
import type { PopupDialogParams } from "../src/popup-dialog";

const state = (entity_id: string) => ({
  entity_id,
  state: "on",
  attributes: { friendly_name: entity_id },
});

const hass = {
  language: "en",
  localize: (key: string) => key.split(".").pop(),
  user: { is_admin: true },
  config: { version: "2026.12.3", components: [] },
  states: Object.fromEntries(
    ["light.a", "light.b", "input_boolean.door"].map((id) => [id, state(id)]),
  ),
  entities: {},
  devices: {},
  areas: {},
} as unknown as HomeAssistant;

const isOn = { condition: "state", entity: "input_boolean.door", state: "on" };
const isLate = { condition: "time", after: "22:00" };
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
    ...patch,
  }) as PopupCardConfig;

const template = {
  replace_more_info: true,
  match: { entities: ["light.a", "light.b"] },
};

const freeze = <T>(value: T): T => {
  if (value && typeof value === "object") {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
};

type Field = HTMLElement & Record<string, any>;

/** The editor as Home Assistant uses it: it gets back what it sends. */
const open = async (config: PopupCardConfig) => {
  const editor = new MoreInfoPopupCardEditor();
  editor.hass = hass;
  editor.setConfig(freeze(config));
  const changed = vi.fn<(config: PopupCardConfig) => void>();
  editor.addEventListener("config-changed", (ev) => {
    const next = (ev as CustomEvent<{ config: PopupCardConfig }>).detail.config;
    changed(next);
    editor.setConfig(freeze(structuredClone(next)));
  });
  editor._ready = true;
  document.body.append(editor);
  await editor.updateComplete;
  const find = (selector: string) =>
    editor.renderRoot.querySelector<Field>(`.open-when ${selector}`)!;
  const send = async (target: Field, value: unknown) => {
    target.dispatchEvent(
      new CustomEvent("value-changed", { detail: { value } }),
    );
    await editor.updateComplete;
  };
  return {
    editor,
    changed,
    panel: () => editor.renderRoot.querySelector<Field>(".open-when")!,
    conditions: () => find("hui-card-visibility-editor"),
    form: () => find("ha-form"),
    find,
    /** As `hui-card-visibility-editor` tells it. */
    setConditions: (visibility?: VisibilityCondition[]) =>
      send(
        find("hui-card-visibility-editor"),
        visibility ? { visibility } : {},
      ),
    /** As `ha-form` does: with all of its values. */
    setClose: (patch: object) => {
      const form = find("ha-form");
      return send(form, { ...form.data, ...patch });
    },
  };
};

const fields = (form: Field) =>
  form.schema.map(({ name }: { name: string }) => name);

afterEach(() => document.body.replaceChildren());

/** The first one: the native editor is not defined yet. */
it("says to use YAML without the native editor, and deletes nothing", async () => {
  const config = popup({ open_when: [isOn], close_when_unmet: false });
  const { find, form, changed, setClose } = await open(config);
  expect(find("ha-alert").textContent).toContain("open_when");
  expect(form().data.close_when_unmet).toBe(false);
  await setClose({ on_close: turnOff });
  expect(changed.mock.lastCall![0]).toEqual({ ...config, on_close: turnOff });
  customElements.define(
    "hui-card-visibility-editor",
    class extends HTMLElement {},
  );
});

describe("open and close automatically, in the editor", () => {
  it("is folded when it is not used", async () => {
    const { panel, conditions, form } = await open(popup());
    expect(panel().expanded).toBe(false);
    expect(conditions().config).toEqual({ visibility: undefined });
    // Without conditions there is nothing that closes it.
    expect(fields(form())).toEqual(["on_close"]);
    expect((await open(popup({ open_when: [isOn] }))).panel().expanded).toBe(
      true,
    );
    expect((await open(popup({ on_close: turnOff }))).panel().expanded).toBe(
      true,
    );
  });

  it("only offers to perform an action when it closes", () => {
    const [field] = closeSchema(false) as [
      { name: string; selector: { ui_action: unknown } },
    ];
    expect(field.selector.ui_action).toEqual({
      actions: ["perform-action"],
      default_action: "none",
    });
    for (const { name } of closeSchema(true) as { name: string }[]) {
      expect(computeLabel(hass)({ name })).not.toBe(name);
    }
    expect(computeHelper(hass, popup())({ name: "on_close" })).toBeTruthy();
  });

  it.each([
    popup({ open_when: [isOn], close_when_unmet: true, on_close: turnOff }),
    popup({ open_when: [], close_when_unmet: false }),
    popup({ open_when: [{ ...isOn, entity: "this" }], ...template }),
    popup({ on_close: { ...turnOff, target: { entity_id: "this" } } }),
  ])("changes nothing by being open (%#)", async (config) => {
    const before = JSON.stringify(config);
    const { editor, changed, conditions } = await open(config);
    editor.hass = { ...hass } as HomeAssistant;
    await editor.updateComplete;
    // The form of the other options gives back everything.
    const [general] = editor.renderRoot.querySelectorAll<Field>("ha-form");
    expect(conditions().config.visibility).toEqual(config.open_when);
    expect(changed).not.toHaveBeenCalled();
    general!.dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: { ...general!.data, name: "A" } },
      }),
    );
    const next = { ...changed.mock.lastCall![0] };
    delete next.name;
    const expected = JSON.parse(before) as PopupCardConfig;
    // What is a default is not written.
    if (expected.close_when_unmet) delete expected.close_when_unmet;
    expect(next).toEqual(expected);
  });

  it("writes the conditions, and nothing when there are none left", async () => {
    const { changed, panel, form, setConditions, setClose } =
      await open(popup());
    await setConditions([isOn]);
    expect(changed).toHaveBeenLastCalledWith(popup({ open_when: [isOn] }));
    expect(fields(form())).toEqual(["close_when_unmet", "on_close"]);
    expect(form().data.close_when_unmet).toBe(true);
    await setClose({ close_when_unmet: false });
    expect(changed).toHaveBeenLastCalledWith(
      popup({ open_when: [isOn], close_when_unmet: false }),
    );
    await setClose({ close_when_unmet: true });
    expect(changed).toHaveBeenLastCalledWith(popup({ open_when: [isOn] }));
    await setClose({ close_when_unmet: false });
    await setConditions();
    expect(changed).toHaveBeenLastCalledWith(popup());
    // It does not fold while it is being used.
    expect(panel().expanded).toBe(true);
  });

  it("keeps the conditions that do not change open", async () => {
    const { conditions, setConditions, setClose } = await open(
      popup({ open_when: [isOn] }),
    );
    const [first] = conditions().config.visibility;
    await setClose({ on_close: turnOff });
    // Its rows go by identity.
    expect(conditions().config.visibility[0]).toBe(first);
    const second = { ...isLate };
    await setConditions([first, second]);
    expect(conditions().config.visibility[0]).toBe(first);
    expect(conditions().config.visibility[1]).toBe(second);
  });

  it("writes and removes the action", async () => {
    const { changed, form, setClose } = await open(popup());
    // Half written: Home Assistant would leave the visual editor otherwise.
    const empty = { action: "perform-action", perform_action: "" };
    await setClose({ on_close: empty });
    expect(changed).toHaveBeenLastCalledWith(popup({ on_close: empty }));
    await setClose({ on_close: turnOff });
    expect(changed).toHaveBeenLastCalledWith(popup({ on_close: turnOff }));
    expect(form().data.on_close).toEqual(turnOff);
    await setClose({ on_close: undefined });
    expect(changed).toHaveBeenLastCalledWith(popup());
  });

  it("is about the entity of the popup in the conditions", async () => {
    const own = await open(popup({ entity: "light.a", open_when: [isOn] }));
    expect(own.conditions().entityId).toBe("light.a");
    // With several there is none yet: the example is not one.
    const { editor, changed, conditions, setConditions } = await open(
      popup(template),
    );
    expect(editor._sample).toBe("light.a");
    expect(conditions().entityId).toBeUndefined();
    const open_when = [{ ...isOn, entity: "light.a" }];
    await setConditions(open_when);
    expect(changed.mock.lastCall![0].open_when).toEqual(open_when);
    expect(conditions().config.visibility).toEqual(open_when);
  });

  it("is about the opened entity in the action", async () => {
    const { changed, form, setClose } = await open(popup(template));
    const target = (entity_id: string) => ({
      ...turnOff,
      target: { entity_id },
    });
    await setClose({ on_close: target("light.a") });
    expect(changed.mock.lastCall![0].on_close).toEqual(target("this"));
    expect(form().data.on_close).toEqual(target("light.a"));
    await setClose({ on_close: target("light.b") });
    expect(changed.mock.lastCall![0].on_close).toEqual(target("light.b"));
  });

  it("does nothing in the house when the popup is tested", async () => {
    const { editor } = await open(
      popup({ open_when: [isOn], on_close: turnOff, name: "Door" }),
    );
    const shown = vi.fn<(ev: Event) => void>();
    editor.addEventListener("show-dialog", shown);
    (editor as unknown as { _testPopup(): void })._testPopup();
    const { config } = (
      shown.mock.calls[0]![0] as CustomEvent<{
        dialogParams: PopupDialogParams;
      }>
    ).detail.dialogParams;
    expect(config.name).toBe("Door");
    expect(config.on_close).toBeUndefined();
    expect(config.open_when).toBeUndefined();
  });
});
