import type { WindowDoc } from '../../../utils/xamlEngine';
import { switchSelectorBarPage } from '../../../utils/xamlEngine';

interface HandleSwitchSelectorPageContext {
  activeWindow: WindowDoc;
  updateActiveWindow: (updater: (w: WindowDoc) => WindowDoc) => void;
}

export function handleSwitchSelectorPage(
  context: HandleSwitchSelectorPageContext,
  selectorBarId: string,
  activeItemId: string
) {
  const { activeWindow, updateActiveWindow } = context;

  if (!activeWindow) return;
  const { nextRoot } = switchSelectorBarPage(activeWindow.root, selectorBarId, activeItemId);
  updateActiveWindow((w) => ({ ...w, root: nextRoot }));
}
