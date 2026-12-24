import { describe, expect, it } from "vitest";
import { remeasureLists } from "../src/ha/lists";

describe("remeasureLists", () => {
  it("resizes the lists inside shadow roots, and puts them back", async () => {
    const root = document.createElement("div");
    const card = document.createElement("div");
    const list = document.createElement("lit-virtualizer");
    const other = document.createElement("div");
    card.attachShadow({ mode: "open" }).append(list, other);
    root.append(card);
    const done = remeasureLists(root);
    expect(list.style.width).toBe("calc(100% - 1px)");
    expect(other.style.width).toBe("");
    await done;
    expect(list.style.width).toBe("");
  });

  it("does nothing without lists", async () => {
    await expect(
      remeasureLists(document.createElement("div")),
    ).resolves.toBeUndefined();
  });
});
