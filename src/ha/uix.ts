/**
 * UIX (https://github.com/Lint-Free-Technology/uix), the successor of card-mod.
 *
 * It styles the cards by itself: it patches `hui-card` / `ha-card` and reads
 * `uix:` / `card_mod:` from their config. The popup is a custom element, so it
 * asks for its styles with UIX's API for custom cards:
 * `customElements.get("uix-node").applyToElement(...)`, which adds a `<style>`
 * inside an element. Its selectors reach the whole popup from any of them, so
 * the element only decides how long the styles last, where their paths with
 * `$` start and which ones win (the last ones in the tree):
 *
 * - The dialog: the theme, and the popup that was opened.
 * - `.content-wrapper`: a popup opened inside it.
 * - `.content`: a page.
 */
import type { ResolvedPopupConfig } from "../config";
import { viewTheme } from "./dashboards";

export interface UixStyled {
  uix?: unknown;
  card_mod?: unknown;
}

interface UixConfig {
  style?: unknown;
  theme?: string;
  class?: string | string[];
  prepend?: boolean;
}

interface UixNode {
  /** Looks again for the elements of its paths. */
  refresh?: () => unknown;
}

interface UixNodeClass {
  applyToElement?: (
    element: Element,
    type: string,
    config: UixConfig,
    variables: Record<string, unknown>,
    shadow: boolean,
    cls?: string,
  ) => Promise<UixNode | undefined>;
}

const UIX_TAG = "uix-node";

const uixNode = () => customElements.get(UIX_TAG) as UixNodeClass | undefined;

/** What `uix:` may have; without any of them it is the style itself. */
const UIX_KEYS = ["style", "theme", "class", "debug", "macros", "context"];

const uixConfigOf = (config: UixStyled): UixConfig => {
  const uix = config.uix ?? config.card_mod;
  if (!uix) return {};
  return typeof uix === "object" && UIX_KEYS.some((key) => key in uix)
    ? uix
    : { style: uix };
};

const classesOf = ({ class: names = [] }: UixConfig): string[] =>
  [names].flat().flatMap((name) => String(name).split(/\s+/).filter(Boolean));

/**
 * UIX draws the templates again only if the style changes, not if just their
 * variables do: with the same style, those of a popup that takes the place of
 * another would stay with the first one.
 */
const stamped = (style: unknown, stamp: string): unknown =>
  style && typeof style === "object"
    ? Object.fromEntries(
        Object.entries({ ".": "", ...style }).map(([path, own]) => [
          path,
          stamped(own, stamp),
        ]),
      )
    : `/* ${stamp} */\n${style ?? ""}`;

interface Layer {
  type: string;
  cls: string;
  config: UixConfig;
  variables: Record<string, unknown>;
}

/** The styles of one element. They go with it when it is taken away. */
class StyledElement {
  private _element?: Element;

  private _source?: UixStyled;

  private _layers: Layer[] = [];

  private _nodes: UixNode[] = [];

  /**
   * `source`: what has the `uix:` of the popup or page on screen.
   * `popup`: the one it belongs to.
   */
  public update(
    element: Element | null | undefined,
    source: UixStyled | undefined,
    popup: ResolvedPopupConfig | undefined,
    layers: () => Layer[],
  ): void {
    const next = source && element ? element : undefined;
    if (next === this._element && source === this._source) return;
    this._clear(next);
    this._element = next;
    this._source = source;
    this._layers = next ? layers() : [];
    // Its own list: what is still being applied may be for the last one.
    const nodes: UixNode[] = [];
    this._nodes = nodes;
    const stamp = [popup?.popup_id, popup?.entity].filter(Boolean).join(" ");
    for (const layer of this._layers) {
      const style = stamped(layer.config.style, stamp);
      void this._apply(next!, {
        ...layer,
        config: { ...layer.config, style },
      }).then((node) => node && nodes.push(node));
    }
  }

  /** What was applied, before something else goes on screen. */
  private _clear(next: Element | undefined) {
    const element = this._element;
    // UIX adds the classes, but never takes them away.
    element?.classList.remove(
      ...this._layers.flatMap(({ config }) => classesOf(config)),
    );
    if (element === next || !element?.isConnected) return;
    for (const layer of this._layers) {
      void this._apply(element, { ...layer, config: { style: "" } });
    }
  }

  private async _apply(
    element: Element,
    { type, config, variables, cls }: Layer,
  ): Promise<UixNode | undefined> {
    try {
      return await uixNode()?.applyToElement?.(
        element,
        type,
        config,
        variables,
        false,
        cls,
      );
    } catch (err) {
      console.warn("[more-info-popup-card] UIX styling failed", err);
      return undefined;
    }
  }

  public refresh(): void {
    for (const node of this._nodes) node.refresh?.();
  }
}

const popupVariables = (config: ResolvedPopupConfig) => ({
  config,
  params: { popup_id: config.popup_id },
});

/** UIX puts each one before the previous ones, so the first one wins. */
const dialogLayers = (
  dialog: Element,
  params: { config: ResolvedPopupConfig },
): Layer[] => {
  const { config } = params;
  const uix = uixConfigOf(config);
  // UIX gives the theme of the view to the native more-info.
  const theme = uix.theme ?? viewTheme();
  const variables = popupVariables(config);
  const layers: Layer[] = [
    {
      type: "more-info-popup",
      cls: "type-more-info-popup",
      config: { ...uix, theme, prepend: true },
      variables,
    },
    {
      type: "more-info",
      cls: "type-more-info-popup",
      config: { theme, prepend: true },
      // `entityId`: its name in the native more-info, which always has one.
      variables: {
        ...variables,
        config: { ...config, entityId: config.entity ?? "" },
      },
    },
  ];
  // UIX does it for the other dialogs, but it does not look for a sheet.
  if (dialog.localName === "ha-bottom-sheet") {
    layers.push({
      type: "dialog",
      cls: "type-more-info-popup-dialog",
      config: { prepend: true },
      variables: { params },
    });
  }
  return layers;
};

/** What is on screen. */
export interface StyledPopup {
  dialog: Element | null;
  wrapper: Element | null;
  content: Element | null;
  /** Parameters of the dialog, with the popup that was opened. */
  params: { config: ResolvedPopupConfig };
  /** The popup opened inside it. */
  nested?: ResolvedPopupConfig;
  page?: { name: string; config: UixStyled };
}

/** The styles of the popup dialog; nothing without UIX. */
export class PopupStyles {
  private readonly _dialog = new StyledElement();

  private readonly _wrapper = new StyledElement();

  private readonly _content = new StyledElement();

  /** `shown`: undefined once the popup is closed. */
  public update(shown: StyledPopup | undefined): void {
    if (!uixNode()) return;
    const { params, nested, page } = shown ?? {};
    const opened = params?.config;
    this._dialog.update(shown?.dialog, opened, opened, () =>
      dialogLayers(shown!.dialog!, params!),
    );
    this._wrapper.update(shown?.wrapper, nested, nested, () => [
      {
        type: "more-info-popup-nested",
        cls: "type-more-info-popup-nested",
        config: { ...uixConfigOf(nested!), prepend: true },
        variables: popupVariables(nested!),
      },
    ]);
    const popup = nested ?? opened;
    this._content.update(shown?.content, page?.config, popup, () => [
      {
        type: "more-info-popup-page",
        cls: "type-more-info-popup-page",
        config: uixConfigOf(page!.config),
        variables: {
          ...popupVariables(popup!),
          page: { ...page!.config, name: page!.name },
        },
      },
    ]);
  }

  /** The popup shows other things: the paths may lead to new elements. */
  public refresh(): void {
    this._dialog.refresh();
    this._wrapper.refresh();
    this._content.refresh();
  }
}
