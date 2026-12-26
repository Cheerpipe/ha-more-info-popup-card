import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resolveConfig, type PopupCardConfig } from "../src/config";
import { parsePopupHash } from "../src/history";
import { PopupRegistry, type PopupHost } from "../src/registry";
import { setActivePopup } from "../src/state";
import { FakeWindow } from "./fake-window";

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

const host = () => {
  const el = document.createElement("div") as unknown as PopupHost & {
    openPopup: ReturnType<typeof vi.fn<(options?: unknown) => void>>;
  };
  document.body.appendChild(el);
  Object.defineProperty(el, "popupConfig", {
    value: resolveConfig({
      type: "custom:more-info-popup-card",
      popup_id: "boiler",
      cards: [],
    } as PopupCardConfig),
  });
  el.openPopup = vi.fn<(options?: unknown) => void>();
  return el;
};

const action = (win: FakeWindow, detail: unknown) =>
  win.dispatchEvent(
    new CustomEvent("ll-custom", { detail: { more_info_popup: detail } }),
  );

describe("parsePopupHash", () => {
  it.each([
    ["", undefined],
    ["#", undefined],
    ["#boiler", { id: "boiler" }],
    ["#boiler/", { id: "boiler" }],
    ["#boiler/usage", { id: "boiler", page: "usage" }],
    ["#boiler%2Fusage", { id: "boiler", page: "usage" }],
  ])("%s", (hash, expected) => {
    expect(parsePopupHash(hash)).toEqual(expected);
  });
});

describe("links to a page", () => {
  let win: FakeWindow;
  let registry: PopupRegistry;

  beforeEach(() => {
    document.body.innerHTML = "";
    win = new FakeWindow("/lovelace/home");
    registry = new PopupRegistry(win as unknown as Window);
  });

  afterEach(() => setActivePopup(undefined));

  it("open the popup on it and leave no extra history entry", async () => {
    const popup = host();
    registry.register(popup);
    await flush();
    win.history.pushState(
      { from: win.location.pathname },
      "",
      "#boiler/history",
    );
    win.dispatchEvent(new CustomEvent("location-changed", { detail: {} }));
    await flush();
    await flush();
    expect(popup.openPopup).toHaveBeenCalledExactlyOnceWith({
      page: "history",
    });
    expect(win.urls).toEqual(["/lovelace/home"]);
  });

  it("work with a deep link", async () => {
    win = new FakeWindow("/lovelace/home#boiler/usage");
    registry = new PopupRegistry(win as unknown as Window);
    const popup = host();
    registry.register(popup);
    await flush();
    expect(popup.openPopup).toHaveBeenCalledExactlyOnceWith({ page: "usage" });
    expect(win.location.hash).toBe("");
  });

  it("open nothing for another popup", async () => {
    const popup = host();
    registry.register(popup);
    await flush();
    win.history.pushState({}, "", "#other/usage");
    win.dispatchEvent(new CustomEvent("location-changed", { detail: {} }));
    await flush();
    expect(popup.openPopup).not.toHaveBeenCalled();
  });

  it("work with an action", async () => {
    const popup = host();
    registry.register(popup);
    await flush();
    action(win, { open: "boiler", page: "usage" });
    expect(popup.openPopup).toHaveBeenLastCalledWith({ page: "usage" });
    action(win, { toggle: "boiler", page: "usage", entity: "light.a" });
    expect(popup.openPopup).toHaveBeenLastCalledWith({
      page: "usage",
      entity: "light.a",
    });
  });

  it("change the page of a popup that is already open", async () => {
    const popup = host();
    registry.register(popup);
    await flush();
    const showPage = vi.fn((id: string) => id === "boiler");
    setActivePopup({ popupId: "boiler", close: () => undefined, showPage });
    action(win, { open: "boiler", page: "usage" });
    expect(showPage).toHaveBeenCalledWith("boiler", "usage", undefined);
    expect(popup.openPopup).not.toHaveBeenCalled();
    // Without a page it is opened, as always.
    action(win, { open: "boiler" });
    expect(popup.openPopup).toHaveBeenCalledOnce();
  });
});
