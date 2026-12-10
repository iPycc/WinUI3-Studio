import React from 'react';

interface StartPanelResizeContext {
  panelResizeCleanup: React.RefObject<(() => void) | null>;
  toolboxWidth: number;
  inspectorWidth: number;
  resizingRef: React.RefObject<{ panel: 'toolbox' | 'inspector'; startX: number; startW: number; dir: 1 | -1 } | null>;
  setToolboxWidth: React.Dispatch<React.SetStateAction<number>>;
  setInspectorWidth: React.Dispatch<React.SetStateAction<number>>;
}

export function startPanelResize(
  context: StartPanelResizeContext,
  panel: 'toolbox' | 'inspector',
  dir: 1 | -1,
  e: React.MouseEvent
) {
  const { panelResizeCleanup, toolboxWidth, inspectorWidth, resizingRef, setToolboxWidth, setInspectorWidth } = context;

  e.preventDefault();
  panelResizeCleanup.current?.();
  const startW = panel === 'toolbox' ? toolboxWidth : inspectorWidth;
  resizingRef.current = { panel, startX: e.clientX, startW, dir };
  const onMove = (ev: MouseEvent) => {
    if (!resizingRef.current) return;
    const delta = (ev.clientX - resizingRef.current.startX) * resizingRef.current.dir;
    const nextW = Math.max(220, Math.min(460, resizingRef.current.startW + delta));
    if (resizingRef.current.panel === 'toolbox') setToolboxWidth(nextW);
    else setInspectorWidth(nextW);
  };
  const onUp = () => {
    resizingRef.current = null;
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('mouseup', onUp);
    window.removeEventListener('blur', onUp);
    panelResizeCleanup.current = null;
  };
  panelResizeCleanup.current = onUp;
  window.addEventListener('blur', onUp);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onUp);
}
