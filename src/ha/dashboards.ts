/**
 * Access to Home Assistant's dashboards: the one on screen, read from the
 * panel that shows it, and others by URL over the WebSocket connection.
 */
import type { HomeAssistant, LovelaceConfig, PanelInfo } from "./types";

/** The parts of `home-assistant-js-websocket`'s connection used here. */
export interface HassConnection {
  sendMessagePromise<T>(message: {
    type: string;
    [key: string]: unknown;
  }): Promise<T>;
  subscribeEvents<T>(
    callback: (event: { data: T }) => void,
    eventType: string,
  ): Promise<() => void>;
  addEventListener(type: "ready", callback: () => void): void;
}

export type HomeAssistantRoot = HTMLElement & {
  hass?: HomeAssistant;
  /** Keeps `element.hass` up to date for good (dialogs use it). */
  provideHass?: (element: HTMLElement) => void;
};

export const homeAssistantRoot = (
  doc: Document | undefined = document,
): HomeAssistantRoot | undefined =>
  doc?.querySelector<HomeAssistantRoot>("home-assistant") ?? undefined;

/** Element of the panel on screen (`partial-panel-resolver`'s child). */
const panelElement = (root: HomeAssistantRoot | undefined) =>
  root?.shadowRoot
    ?.querySelector("home-assistant-main")
    ?.shadowRoot?.querySelector("partial-panel-resolver")?.lastElementChild ??
  undefined;

export interface OpenDashboard {
  urlPath: string;
  /** Frozen; a new object each time the dashboard changes. */
  config: LovelaceConfig;
}

type LovelacePanelElement = Element & {
  panel?: PanelInfo;
  lovelace?: {
    config?: LovelaceConfig;
    urlPath?: string | null;
    editMode?: boolean;
  };
};

/** The dashboard on screen, once it has loaded. */
export const openDashboard = (
  root = homeAssistantRoot(),
): OpenDashboard | undefined => {
  const panel = panelElement(root) as LovelacePanelElement | undefined;
  if (panel?.localName !== "ha-panel-lovelace") return undefined;
  const config = panel.lovelace?.config;
  const urlPath = panel.lovelace?.urlPath ?? panel.panel?.url_path;
  return config && urlPath ? { urlPath, config } : undefined;
};

/** Whether the dashboard on screen is being edited. */
export const isEditing = (root = homeAssistantRoot()): boolean =>
  Boolean(
    (panelElement(root) as LovelacePanelElement | undefined)?.lovelace
      ?.editMode,
  );

/** Theme of the view on screen, if it has its own. */
export const viewTheme = (root = homeAssistantRoot()): string | undefined => {
  const theme = panelElement(root)
    ?.shadowRoot?.querySelector("hui-root")
    ?.shadowRoot?.querySelector<Element & { theme?: string }>(
      "hui-view-container",
    )?.theme;
  // `default` is what UIX leaves as it is.
  return theme === "default" ? undefined : theme;
};

/** Panels made of cards, besides the user's dashboards (`lovelace`). */
const DASHBOARD_PANELS = [
  "lovelace",
  "home",
  "light",
  "climate",
  "security",
  "energy",
  "maintenance",
];

const openPanelComponent = (root: HomeAssistantRoot | undefined) => {
  const hass = root?.hass;
  return hass?.panels?.[hass.panelUrl ?? ""]?.component_name;
};

/** Whether the panel on screen is one of the user's dashboards. */
export const onLovelace = (root = homeAssistantRoot()): boolean =>
  openPanelComponent(root) === "lovelace";

/** Whether the panel on screen is a dashboard (not Settings, History…). */
export const onDashboard = (root = homeAssistantRoot()): boolean => {
  const component = openPanelComponent(root);
  return component !== undefined && DASHBOARD_PANELS.includes(component);
};

/** Whether a dashboard can be edited from the UI. */
export const isEditableDashboard = (
  hass: HomeAssistant | undefined,
  urlPath: string,
): boolean => {
  const panel = hass?.panels?.[urlPath];
  return (
    panel?.component_name === "lovelace" && panel.config?.mode === "storage"
  );
};

/** Whether the dashboard exists for this user. */
export const dashboardPanel = (
  hass: HomeAssistant | undefined,
  urlPath: string,
): PanelInfo | undefined => hass?.panels?.[urlPath];

export const fetchDashboardConfig = (
  connection: HassConnection,
  urlPath: string,
): Promise<LovelaceConfig> =>
  connection.sendMessagePromise<LovelaceConfig>({
    type: "lovelace/config",
    url_path: urlPath,
    force: false,
  });

/** Calls back each time a dashboard is saved or deleted. */
export const subscribeDashboard = (
  connection: HassConnection,
  urlPath: string,
  onChange: () => void,
): Promise<() => void> =>
  connection.subscribeEvents<{ url_path: string | null }>((event) => {
    if (event.data.url_path === urlPath) onChange();
  }, "lovelace_updated");

/** Creates a dashboard, out of the sidebar (admins only). */
export const createDashboard = async (
  hass: HomeAssistant,
  urlPath: string,
  title: string,
  icon: string,
): Promise<void> => {
  await hass.callWS({
    type: "lovelace/dashboards/create",
    url_path: urlPath,
    title,
    icon,
    mode: "storage",
    show_in_sidebar: false,
    require_admin: false,
  });
};

export const saveDashboardConfig = async (
  hass: HomeAssistant,
  urlPath: string,
  config: LovelaceConfig,
): Promise<void> => {
  await hass.callWS({
    type: "lovelace/config/save",
    url_path: urlPath,
    config,
  });
};

/** A dashboard as saved; undefined if it has never been edited. */
export const savedDashboardConfig = async (
  hass: HomeAssistant,
  urlPath: string,
): Promise<LovelaceConfig | undefined> => {
  try {
    return await hass.callWS<LovelaceConfig>({
      type: "lovelace/config",
      url_path: urlPath,
      force: false,
    });
  } catch (err) {
    if ((err as { code?: unknown } | undefined)?.code === "config_not_found") {
      return undefined;
    }
    throw err;
  }
};
