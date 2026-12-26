import { describe, expect, it, vi } from "vitest";
import { DirtyStateProvider, sameData } from "../src/ha/dirty-state";

interface Value {
  isDirty: boolean;
  isEffectiveDirty: boolean;
  setState: (state: unknown, key: string) => void;
  markClean: () => void;
}

/** What `@consume({ context, subscribe })` does in the frontend. */
const consume = (
  from: HTMLElement,
  { context = "dirtyState", subscribe = true } = {},
) => {
  const consumer = {
    value: undefined as Value | undefined,
    updates: 0,
    disconnect: undefined as (() => void) | undefined,
  };
  const callback = (value: Value, unsubscribe?: () => void) => {
    // As the frontend does: another function means another provider.
    if (consumer.disconnect && consumer.disconnect !== unsubscribe) {
      consumer.disconnect();
    }
    consumer.disconnect = unsubscribe;
    consumer.value = value;
    consumer.updates += 1;
  };
  const request = () =>
    from.dispatchEvent(
      Object.assign(
        new Event("context-request", { bubbles: true, composed: true }),
        { context, callback, subscribe },
      ),
    );
  request();
  return Object.assign(consumer, { request });
};

const setup = () => {
  const host = document.createElement("div");
  const form = document.createElement("div");
  host.attachShadow({ mode: "open" }).append(form);
  const onChange = vi.fn<() => void>();
  const provider = new DirtyStateProvider(host, onChange);
  return { host, form, provider, onChange };
};

describe("unsaved changes of the native settings", () => {
  it("answers the forms, and says when something changes and is undone", () => {
    const { form, provider, onChange } = setup();
    const consumer = consume(form);
    expect(consumer.value).toMatchObject({ isDirty: false });

    consumer.value!.setState({ name: "Lamp", labels: ["a"] }, "registry");
    expect(consumer.value!.isDirty).toBe(false);
    consumer.value!.setState({ name: "Light", labels: ["a"] }, "registry");
    expect(consumer.value).toMatchObject({
      isDirty: true,
      isEffectiveDirty: true,
    });
    expect(provider.isDirty).toBe(true);
    expect(onChange).toHaveBeenCalled();

    consumer.value!.setState({ labels: ["a"], name: "Lamp" }, "registry");
    expect(consumer.value!.isDirty).toBe(false);
  });

  it("does not answer again when the values are the same", () => {
    const { form } = setup();
    const consumer = consume(form);
    consumer.value!.setState({ name: "Lamp" }, "registry");
    const { updates } = consumer;
    // The form sends them after each render, which an answer causes.
    consumer.value!.setState({ name: "Lamp" }, "registry");
    expect(consumer.updates).toBe(updates);
  });

  it("keeps the values of each form apart", () => {
    const { form, provider } = setup();
    const consumer = consume(form);
    consumer.value!.setState({ name: "Lamp" }, "registry");
    consumer.value!.setState({ min: 0 }, "helper");
    consumer.value!.setState({ min: 1 }, "helper");
    consumer.value!.setState({ name: "Lamp" }, "registry");
    expect(provider.isDirty).toBe(true);
    consumer.value!.setState({ min: 0 }, "helper");
    expect(provider.isDirty).toBe(false);
  });

  it("compares with the saved values after saving", () => {
    const { form, provider } = setup();
    const consumer = consume(form);
    consumer.value!.setState({ name: "Lamp" }, "registry");
    consumer.value!.setState({ name: "Light" }, "registry");
    consumer.value!.markClean();
    expect(consumer.value!.isDirty).toBe(false);
    consumer.value!.setState({ name: "Lamp" }, "registry");
    expect(provider.isDirty).toBe(true);
  });

  it("starts again with the settings of another entity", () => {
    const { form, provider } = setup();
    const consumer = consume(form);
    consumer.value!.setState({ name: "Lamp" }, "registry");
    consumer.value!.setState({ name: "Light" }, "registry");
    provider.reset();
    expect(consumer.value!.isDirty).toBe(false);
    consumer.value!.setState({ name: "Fan" }, "registry");
    expect(provider.isDirty).toBe(false);
  });

  it("notices a value that the form changes in place", () => {
    const { form, provider } = setup();
    const consumer = consume(form);
    const state = { labels: ["a"] };
    consumer.value!.setState(state, "registry");
    state.labels.push("b");
    consumer.value!.setState({ labels: ["a", "b"] }, "helper");
    expect(provider.isDirty).toBe(true);
  });

  it("stops telling a form that is gone", () => {
    const { form } = setup();
    const gone = consume(form);
    const stays = consume(form);
    gone.disconnect!();
    const { updates } = gone;
    stays.value!.setState({ name: "Lamp" }, "registry");
    stays.value!.setState({ name: "Light" }, "registry");
    expect(gone.updates).toBe(updates);
    expect(stays.value!.isDirty).toBe(true);
  });

  it("keeps telling a form that asks again (moved in the page)", () => {
    const { form } = setup();
    const consumer = consume(form);
    consumer.request();
    consumer.value!.setState({ name: "Lamp" }, "registry");
    consumer.value!.setState({ name: "Light" }, "registry");
    expect(consumer.value!.isDirty).toBe(true);
  });

  it("answers once without a subscription", () => {
    const { form } = setup();
    const once = consume(form, { subscribe: false });
    expect(once.disconnect).toBeUndefined();
    once.value!.setState({ name: "Lamp" }, "registry");
    once.value!.setState({ name: "Light" }, "registry");
    expect(once.updates).toBe(1);
  });

  it("lets the other contexts through to Home Assistant", () => {
    const { host, form } = setup();
    const outside = vi.fn<() => void>();
    const parent = document.createElement("div");
    parent.append(host);
    parent.addEventListener("context-request", outside);
    expect(consume(form, { context: "states" }).updates).toBe(0);
    expect(outside).toHaveBeenCalledTimes(1);
    consume(form);
    expect(outside).toHaveBeenCalledTimes(1);
  });
});

describe("sameData", () => {
  it.each([
    [1, 1, true],
    [null, undefined, false],
    [NaN, NaN, true],
    [["a", "b"], ["b", "a"], false],
    [[], {}, false],
    [{ a: undefined }, {}, false],
    [{ a: undefined }, { b: undefined }, false],
    [{ a: { b: [1] } }, { a: { b: [1] } }, true],
    [{ a: { b: [1] } }, { a: { b: [2] } }, false],
  ])("%j and %j: %s", (a, b, same) => {
    expect(sameData(a, b)).toBe(same);
  });
});
