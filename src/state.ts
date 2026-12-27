import type { ResolvedPopupConfig } from "./config";

/** Shared runtime state between the registry and the singleton dialog. */
export interface ActivePopup {
  popupId: string;
  config?: ResolvedPopupConfig;
  close: () => void;
  /** Goes to a page of that popup, if it is the one on screen. */
  showPage?: (popupId: string, page: string, entity?: string) => boolean;
  /** On its way out: another one can already be asked for. */
  isClosing?: () => boolean;
  /** It has settings that are not saved. */
  isUnsaved?: () => boolean;
  /** Its conditions may no longer want it open (`open-when.ts`). */
  update?: () => void;
}

let active: ActivePopup | undefined;

export const getActivePopup = (): ActivePopup | undefined => active;

export const setActivePopup = (popup: ActivePopup | undefined): void => {
  active = popup;
};
