/**
 * Native parts the user doesn't want in a popup, so the editor stops offering
 * them. Kept in the browser: the popup's YAML has only what it shows.
 */
import type { NativeTarget } from "../native-parts";

const STORAGE_KEY = "more-info-popup-card:ignored-parts";

type Stored = Record<string, string[]>;

const read = (): Stored => {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "{}",
    );
    return value && typeof value === "object" ? (value as Stored) : {};
  } catch {
    return {};
  }
};

const keyOf = (popupId: string, target: NativeTarget): string =>
  `${popupId}|${target.entity}`;

export const ignoredParts = (
  popupId: string,
  target: NativeTarget,
): ReadonlySet<string> => {
  const parts = read()[keyOf(popupId, target)];
  return new Set(Array.isArray(parts) ? parts : []);
};

export const setIgnoredParts = (
  popupId: string,
  target: NativeTarget,
  parts: Iterable<string>,
): void => {
  // The ID was cleared to type another one: there is no popup to keep it for.
  if (!popupId) return;
  const stored = read();
  const list = [...new Set(parts)];
  if (list.length) stored[keyOf(popupId, target)] = list;
  else delete stored[keyOf(popupId, target)];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  } catch {
    // Storage unavailable (private mode): it will be offered again.
  }
};
