import React from 'react';
import type { WindowDoc } from '../../../utils/xamlEngine';

interface HandleNavigateToWindowContext {
  windows: WindowDoc[];
  setActiveWindowId: React.Dispatch<React.SetStateAction<string | null>>;
  setSelectedNodeId: React.Dispatch<React.SetStateAction<string | null>>;
  showToast: (msg: string) => void;
}

export function handleNavigateToWindow(context: HandleNavigateToWindowContext, windowId: string) {
  const { windows, setActiveWindowId, setSelectedNodeId, showToast } = context;

  const target = windows.find((w) => w.id === windowId);
  if (target) {
    setActiveWindowId(target.id);
    setSelectedNodeId(target.root.id);
    showToast(`已跳转到 ${target.title}.xaml`);
  }
}
