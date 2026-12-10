import React from 'react';
import type { WindowDoc } from '../../../utils/xamlEngine';
import { switchNavViewPage } from '../../../utils/xamlEngine';

interface HandleSwitchNavPageContext {
  activeWindow: WindowDoc;
  updateActiveWindow: (updater: (w: WindowDoc) => WindowDoc) => void;
  setSelectedNodeId: React.Dispatch<React.SetStateAction<string | null>>;
}

export function handleSwitchNavPage(
  context: HandleSwitchNavPageContext,
  navViewId: string,
  pageKey: string,
  pageTitle: string,
  activeItemId: string | 'settings'
) {
  const { activeWindow, updateActiveWindow, setSelectedNodeId } = context;

  if (!activeWindow) return;
  const { nextRoot, activePageId } = switchNavViewPage(activeWindow.root, navViewId, pageKey, pageTitle, activeItemId);
  updateActiveWindow((w) => ({ ...w, root: nextRoot }));
  if (activeItemId === 'settings' && activePageId) {
    setSelectedNodeId(activePageId);
  }
}
