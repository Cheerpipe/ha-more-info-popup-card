import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resolveConfig, type PopupCardConfig } from "../src/config";
import { PopupRegistry, type PopupHost } from "../src/registry";
import type { PopupSources } from "../src/sources";
import { FakeWindow } from "./fake-window";

const open_when = [{ condition: "state", entity: "light.a", state: "on" }];

/** The library is known before the view of the page has been drawn. */
describe("open_when with the same ID in the view and in the library", () => {
  let win: FakeWindow;
  let registry: PopupRegistry;
  let defined: boolean;

  const card = (popupLevel: "view" | "library", patch: object = {}) => {
    const popupConfig = resolveConfig({
      type: "custom:more-info-popup-card",
      popup_id: "door",
      cards: [],
      open_when,
      ...patch,
    } as PopupCardConfig);
    const el = Object.assign(document.createElement("div"), {
      popupConfig,
      popupLevel,
      popupRemote: popupLevel === "library",
      popupMet: true,
      openPopup: vi.fn<PopupHost["openPopup"]>((options) =>
        registry.openWhen.asked({ config: popupConfig, ...options }),
      ),
    });
    document.body.append(el);
    registry.register(el);
    if (popupConfig.open_when) registry.openWhen.answer(popupConfig, true);
    return el;
  };

  const wait = (ms: number) => vi.advanceTimersByTimeAsync(ms);

  beforeEach(() => {
    vi.useFakeTimers();
    win = new FakeWindow("/lovelace/home");
    registry = new PopupRegistry(win as unknown as Window);
    defined = true;
    registry.useSources({
      libraryActive: true,
      libraryLoaded: true,
      syncDashboard: () => true,
      viewDefines: () => defined,
    } as unknown as PopupSources);
  });

  afterEach(() => {
    document.body.replaceChildren();
    vi.useRealTimers();
  });

  it.each([
    ["the same conditions", {}],
    ["other ones", { open_when: [...open_when, ...open_when] }],
  ])("only opens the one of the view, with %s", async (_name, patch) => {
    const library = card("library");
    await wait(1000);
    const view = card("view", patch);
    await wait(6000);
    expect(view.openPopup).toHaveBeenCalledOnce();
    expect(library.openPopup).not.toHaveBeenCalled();
  });

  it("opens nothing if the one of the view has no conditions", async () => {
    const library = card("library");
    const view = card("view", { open_when: undefined });
    await wait(6000);
    expect(view.openPopup).not.toHaveBeenCalled();
    expect(library.openPopup).not.toHaveBeenCalled();
  });

  it("opens the library as soon as the view is known not to have it", async () => {
    const library = card("library");
    await wait(300);
    expect(library.openPopup).not.toHaveBeenCalled();
    defined = false;
    await wait(100);
    expect(library.openPopup).toHaveBeenCalledOnce();
  });

  it.each(["location-changed", "popstate"])(
    "opens the library if the card of the view is never drawn (%s)",
    async (type) => {
      const library = card("library");
      await wait(4000);
      expect(library.openPopup).not.toHaveBeenCalled();
      // Another view takes its time too.
      win.dispatchEvent(new CustomEvent(type));
      await wait(4000);
      expect(library.openPopup).not.toHaveBeenCalled();
      await wait(1200);
      expect(library.openPopup).toHaveBeenCalledOnce();
    },
  );

  it("waits only once for all of them", async () => {
    card("library");
    card("library", { popup_id: "bell" });
    await wait(1000);
    expect(vi.getTimerCount()).toBe(1);
  });
});
