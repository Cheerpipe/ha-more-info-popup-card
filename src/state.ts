/** Shared runtime state between the registry and the singleton dialog. */
export interface ActivePopup {
  popupId: string;
  close: () => void;
  /** Goes to a page of that popup, if it is the one on screen. */
  showPage?: (popupId: string, page: string, entity?: string) => boolean;
}

let active: ActivePopup | undefined;

export const getActivePopup = (): ActivePopup | undefined => active;

export const setActivePopup = (popup: ActivePopup | undefined): void => {
  active = popup;
};
