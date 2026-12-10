import React from 'react';
import { PanelId } from '../panels/definitions';

interface HandlePanelDropContext {
  dragPanelRef: React.RefObject<PanelId | null>;
  setOverPanel: React.Dispatch<React.SetStateAction<PanelId | null>>;
  setPanelOrder: React.Dispatch<React.SetStateAction<PanelId[]>>;
}

export function handlePanelDrop(context: HandlePanelDropContext, targetPanel: PanelId, e: React.DragEvent) {
  const { dragPanelRef, setOverPanel, setPanelOrder } = context;

  const srcPanel = (e.dataTransfer.getData('application/x-winui-panel') || dragPanelRef.current) as PanelId | null;
  dragPanelRef.current = null;
  setOverPanel(null);
  if (!srcPanel || srcPanel === targetPanel) return;
  e.preventDefault();
  e.stopPropagation();
  setPanelOrder((prev) => {
    const next = [...prev];
    const i1 = next.indexOf(srcPanel);
    const i2 = next.indexOf(targetPanel);
    if (i1 === -1 || i2 === -1) return prev;
    [next[i1], next[i2]] = [next[i2], next[i1]];
    return next;
  });
}
