/**
 * The native activity list (`lit-virtualizer`) draws the rows that fit on
 * screen, at the height it measures. When it loads while the popup is still
 * opening it measures the animation: rows on top of each other in a dialog
 * (scaled down) and none in a sheet (off screen). Nothing resizes when the
 * animation ends, so it stays like that until it is scrolled.
 */
const LIST = "lit-virtualizer";

const findLists = (root: ParentNode, found: HTMLElement[] = []) => {
  for (const el of root.querySelectorAll<HTMLElement>("*")) {
    if (el.localName === LIST) found.push(el);
    if (el.shadowRoot) findLists(el.shadowRoot, found);
  }
  return found;
};

const nextFrame = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/** Makes the lists inside `root` measure again, by resizing them 1px. */
export const remeasureLists = async (root: ParentNode): Promise<void> => {
  const lists = findLists(root);
  if (!lists.length) return;
  for (const list of lists) list.style.width = "calc(100% - 1px)";
  // The observers of the list run at the end of the first frame.
  await nextFrame();
  await nextFrame();
  for (const list of lists) list.style.width = "";
};
