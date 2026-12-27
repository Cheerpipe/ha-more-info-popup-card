import { describe, expect, it } from "vitest";
import {
  resolveConfig,
  type PopupCardConfig,
  type ResolvedPopupConfig,
} from "../src/config";
import type { HomeAssistant } from "../src/ha/types";
import {
  globToRegExp,
  matchScore,
  toList,
  type EntityMatch,
} from "../src/match";

/**
 * The formula up to 0.25.0, as it was: it evaluated every filter and added
 * them up later. The scores decide which popup opens, so none can change.
 */
const previousScore = (
  config: ResolvedPopupConfig,
  entityId: string,
  hass?: HomeAssistant,
): number => {
  if (!config.replace_more_info) return -1;
  if (config.entity === entityId) return 100;
  const match = config.match;
  if (
    !match ||
    toList(match.exclude).some((pattern) =>
      globToRegExp(pattern).test(entityId),
    )
  ) {
    return -1;
  }
  if (match.entities?.includes(entityId)) return 10;
  const entry = hass?.entities?.[entityId];
  const device = entry?.device_id
    ? hass?.devices?.[entry.device_id]
    : undefined;
  const results: { passes: boolean; weight: number }[] = [];
  const add = (passes: boolean, weight = 1) => results.push({ passes, weight });
  if (match.integration !== undefined) {
    add(entry?.platform === match.integration);
  }
  if (match.domain !== undefined) {
    add(entityId.split(".")[0] === match.domain);
  }
  if (match.entity_glob !== undefined) {
    add(globToRegExp(match.entity_glob).test(entityId));
  }
  const areas = toList(match.area);
  if (areas.length) {
    const area = entry?.area_id || device?.area_id;
    add(Boolean(area) && areas.includes(area!));
  }
  const labels = toList(match.label);
  if (labels.length) {
    add(
      [...(entry?.labels ?? []), ...(device?.labels ?? [])].some((label) =>
        labels.includes(label),
      ),
      5,
    );
  }
  return results.length && results.every((filter) => filter.passes)
    ? results.reduce((total, filter) => total + filter.weight, 0)
    : -1;
};

const registry = {
  entities: {
    // Everything of its own.
    "light.sofa": {
      platform: "wled",
      area_id: "kitchen",
      labels: ["ambient"],
      device_id: "strip",
    },
    // The area and the labels of its device.
    "light.desk": { platform: "wled", labels: [], device_id: "strip" },
    "switch.desk": { platform: "hue", area_id: "", device_id: "strip" },
    // Its device is not there, or has nothing.
    "light.lost": { platform: "wled", area_id: null, device_id: "gone" },
    "light.bare": { platform: "hue", device_id: "bare" },
    "sensor.alone": { platform: "hue", area_id: "office", labels: ["work"] },
  },
  devices: {
    strip: { area_id: "office", labels: ["ambient", "work"] },
    bare: {},
  },
} as unknown as HomeAssistant;

const HOMES: [string, HomeAssistant | undefined][] = [
  ["no hass", undefined],
  ["no registry", { states: {} } as unknown as HomeAssistant],
  ["no devices", { entities: registry.entities } as unknown as HomeAssistant],
  ["a home", registry],
];

/** The last one is not in the registry. */
const ENTITIES = [...Object.keys(registry.entities), "light.unknown"];

const FILTERS: { [K in keyof EntityMatch]-?: EntityMatch[K][] } = {
  integration: [undefined, "wled", "none"],
  domain: [undefined, "light", "lig", "sensor"],
  entity_glob: [undefined, "light.*", "*.des?", "*"],
  area: [undefined, [], "office", ["kitchen", "office"], ["none"]],
  label: [undefined, [], "work", ["ambient", "other"], ["none"]],
  exclude: [undefined, [], "light.desk", ["*.sofa", "sensor.*"]],
  entities: [undefined, [], ["light.desk", "light.unknown"]],
};

/** Every combination; the ones that are undefined are not in the object. */
const combinations = (): EntityMatch[] =>
  Object.entries(FILTERS).reduce<EntityMatch[]>(
    (found, [key, values]) =>
      found.flatMap((match) =>
        values.map((value) =>
          value === undefined ? match : { ...match, [key]: value },
        ),
      ),
    [{}],
  );

const config = (patch: Partial<PopupCardConfig> = {}) =>
  resolveConfig({
    type: "custom:more-info-popup-card",
    popup_id: "a",
    replace_more_info: true,
    cards: [],
    ...patch,
  } as PopupCardConfig);

describe("matchScore gives the same as before", () => {
  const matches = combinations();

  it.each(HOMES)("with every combination of filters: %s", (_name, hass) => {
    const base = config();
    const seen = new Set<number>();
    const different: unknown[] = [];
    for (const match of matches) {
      const popup = { ...base, match };
      for (const entityId of ENTITIES) {
        const before = previousScore(popup, entityId, hass);
        const now = matchScore(popup, entityId, hass);
        seen.add(before);
        if (now !== before) different.push({ match, entityId, before, now });
      }
    }
    expect(different).toEqual([]);
    // They do say different things: with a registry, every score there is.
    expect([...seen].sort((a, b) => a - b)).toEqual(
      hass === registry
        ? [-1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
        : expect.arrayContaining([-1, 1, 2, 10]),
    );
  });

  it.each([
    ["its own entity", { entity: "light.desk" }],
    [
      "its own entity, excluded",
      { entity: "light.desk", match: { domain: "light", exclude: "light.*" } },
    ],
    ["no match", {}],
    ["a match without filters", { match: {} }],
    [
      "the more-info is not replaced",
      {
        entity: "light.desk",
        match: { domain: "light" },
        replace_more_info: false,
      },
    ],
  ])("with %s", (_name, patch) => {
    const popup = config(patch);
    for (const entityId of ENTITIES) {
      expect(matchScore(popup, entityId, registry)).toBe(
        previousScore(popup, entityId, registry),
      );
    }
  });
});
