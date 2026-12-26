import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type Internals = typeof import("../src/ha/internals");

const define = (tag: string) =>
  customElements.define(tag, class extends HTMLElement {});

describe("elements of Home Assistant that load late", () => {
  let internals: Internals;

  beforeEach(async () => {
    vi.resetModules();
    vi.useFakeTimers();
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    internals = await import("../src/ha/internals");
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  const wait = async <T>(promise: Promise<T>): Promise<T> => {
    await vi.advanceTimersByTimeAsync(60_000);
    return promise;
  };

  it("are looked for again by the next editor", async () => {
    const parent = document.createElement("div");
    expect(await wait(internals.ensureDisplayList({}, parent))).toBe(false);
    expect(parent.childElementCount).toBe(0);
    const second = internals.ensureDisplayList({}, parent);
    expect(parent.querySelector("ha-selector")).not.toBeNull();
    define("ha-items-display-editor");
    expect(await wait(second)).toBe(true);
    expect(parent.childElementCount).toBe(0);
  });

  it("are looked for again by the next popup", async () => {
    const missing = await wait(internals.ensureDialogElements());
    expect(missing).toEqual([...internals.DIALOG_ELEMENTS]);
    define("ha-more-info-dialog");
    internals.DIALOG_ELEMENTS.forEach(define);
    expect(await wait(internals.ensureDialogElements())).toEqual([]);
  });

  it("are only looked for once when they are there", () => {
    expect(internals.ensureDialogElements()).toBe(
      internals.ensureDialogElements(),
    );
  });
});
