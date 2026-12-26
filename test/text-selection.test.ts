import type { CSSResultGroup } from "lit";
import { describe, expect, it } from "vitest";
import { MoreInfoControlsCard } from "../src/controls/controls-card";
import { MoreInfoStateCard } from "../src/controls/state-card";
import { contentStyles } from "../src/ha/styles";

const text = (styles: CSSResultGroup): string =>
  Array.isArray(styles) ? styles.map(text).join("\n") : String(styles);

/** Declarations of the rules with exactly this selector. */
const rule = (styles: CSSResultGroup, selector: string): string[] => {
  const css = text(styles).replace(/\/\*[\s\S]*?\*\//g, "");
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, name]) => name!.trim() === selector)
    .flatMap(([, , body]) => body!.split(";"))
    .map((line) => line.trim().replace(/\s+/g, " "))
    .filter(Boolean);
};

/** Safari only knows the prefixed one. */
const PROPERTIES = ["-webkit-user-select", "user-select"];
const VARIABLE = "--more-info-popup-user-select";

// The browser part (what is inherited, and what a double click selects) is
// in docs/testing.md: happy-dom has no selection by pointer.
describe("text selection in a popup", () => {
  it("is off for its cards, as in a dashboard", () => {
    const body = rule(contentStyles, ".body");
    for (const property of PROPERTIES) {
      expect(body).toContain(`${property}: none`);
    }
  });

  it("is not touched in the native views, which are not in the body", () => {
    const content = rule(contentStyles, ".content");
    expect(content.filter((line) => line.includes("user-select"))).toEqual([]);
  });

  it("is on for the state card, but only in a popup", () => {
    expect(rule(contentStyles, ".body")).toContain(`${VARIABLE}: text`);
    const host = rule(MoreInfoStateCard.styles, ":host");
    for (const property of PROPERTIES) {
      expect(host).toContain(`${property}: var(${VARIABLE}, inherit)`);
    }
  });

  it("stays off for the chips, as in the native more-info", () => {
    expect(text(MoreInfoControlsCard.styles)).not.toContain("user-select");
  });
});
