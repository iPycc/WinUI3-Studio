import React from 'react';
import type { WindowDoc } from '../../../utils/xamlEngine';

interface HandleCloseWindowContext {
  windows: WindowDoc[];
  commitWindows: (update: (docs: WindowDoc[]) => WindowDoc[]) => void;
  activeWindowId: string | null;
  setActiveWindowId: React.Dispatch<React.SetStateAction<string | null>>;
  setSelectedNodeId: React.Dispatch<React.SetStateAction<string | null>>;
}

export function handleCloseWindow(context: HandleCloseWindowContext, id: string) {
  const { windows, commitWindows, activeWindowId, setActiveWindowId, setSelectedNodeId } = context;

  const next = windows.filter((w) => w.id !== id);
  commitWindows(() => next);
  if (activeWindowId === id) {
    setActiveWindowId(next[0]?.id ?? null);
    setSelectedNodeId(next[0]?.root.id ?? null);
  }
}
