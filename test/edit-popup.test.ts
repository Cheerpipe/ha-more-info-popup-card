import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { editWrapper, openCardEditor } from "../src/edit-popup";
import type { PopupHost } from "../src/registry";

const wrapped = (tag: string, path?: unknown) => {
  const wrapper = Object.assign(document.createElement(tag), { path });
  const card = document.createElement("div") as unknown as PopupHost;
  wrapper.append(card);
  document.body.append(wrapper);
  return { wrapper, card };
};

describe("edit popup", () => {
  const onEdit = vi.fn<(ev: Event) => void>();

  beforeEach(() => {
    document.body.innerHTML = "";
    onEdit.mockReset();
    document.addEventListener("ll-edit-card", onEdit);
  });

  afterEach(() => document.removeEventListener("ll-edit-card", onEdit));

  it.each(["hui-card-edit-mode", "hui-card-options"])(
    "asks %s for the editor of its card",
    (tag) => {
      const { wrapper, card } = wrapped(tag, [0, 2]);
      expect(openCardEditor([card])).toBe(true);
      const event = onEdit.mock.calls[0]![0] as CustomEvent;
      expect(event.target).toBe(wrapper);
      expect(event.detail).toEqual({ path: [0, 2] });
    },
  );

  it("finds the wrapper of a stack from inside its shadow root", () => {
    const { wrapper, card: stack } = wrapped("hui-card-edit-mode", [1]);
    const inner = document.createElement("div");
    stack.attachShadow({ mode: "open" }).append(inner);
    expect(editWrapper(inner)).toBe(wrapper);
  });

  it("does nothing until the view is in edit mode", () => {
    const card = document.createElement("div") as unknown as PopupHost;
    document.body.append(card);
    expect(openCardEditor([card])).toBe(false);
    expect(onEdit).not.toHaveBeenCalled();
  });
});
