/**
 * "Edit popup": goes to the view that has the card, in edit mode, and opens
 * the card's editor there.
 */
import { haNavigate } from "./ha/actions";
import { fireEvent } from "./ha/fire-event";
import { getRegistry, type PopupHost } from "./registry";
import { getActivePopup } from "./state";

const POLL_INTERVAL = 100;

/** Longest wait for the view, which may be of a dashboard not loaded yet. */
const TIMEOUT = 15000;

/** What Home Assistant draws around each card in edit mode. */
type EditWrapper = HTMLElement & { path?: unknown };

/**
 * Edit mode wrapper of a card. A card inside a stack has none of its own, so
 * the one found is that of the stack.
 */
export const editWrapper = (card: Element): EditWrapper | undefined => {
  let node: Element | undefined = card;
  while (node) {
    const wrapper = node.closest<EditWrapper>(
      "hui-card-edit-mode, hui-card-options",
    );
    if (wrapper) return wrapper;
    const root = node.getRootNode();
    node = root instanceof ShadowRoot ? root.host : undefined;
  }
  return undefined;
};

/** Opens the editor of the first of these cards that is in edit mode. */
export const openCardEditor = (cards: Iterable<PopupHost>): boolean => {
  for (const card of cards) {
    const wrapper = editWrapper(card);
    if (wrapper?.path) {
      // The same event as the "Edit" button of the wrapper.
      fireEvent(wrapper, "ll-edit-card", { path: wrapper.path });
      return true;
    }
  }
  return false;
};

let timer: ReturnType<typeof setTimeout> | undefined;

export const editPopup = (
  node: EventTarget,
  popupId: string,
  path: string,
): void => {
  clearTimeout(timer);
  const { pathname } = new URL(path, window.location.origin);
  const deadline = Date.now() + TIMEOUT;
  const attempt = () => {
    const ready = !getActivePopup() && window.location.pathname === pathname;
    if (ready && openCardEditor(getRegistry().onView(popupId))) return;
    if (Date.now() < deadline) timer = setTimeout(attempt, POLL_INTERVAL);
  };
  haNavigate(node, path);
  timer = setTimeout(attempt, POLL_INTERVAL);
};
