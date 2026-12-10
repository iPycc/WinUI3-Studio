import React from 'react';
import type { WindowDoc } from '../../../utils/xamlEngine';

interface StartWindowResizeContext {
  activeWindow: WindowDoc;
  frameRef: React.RefObject<HTMLDivElement | null>;
  resizeCleanup: React.RefObject<(() => void) | null>;
  setResizePreview: React.Dispatch<React.SetStateAction<{ id: string; width: number; height: number } | null>>;
  commitWindows: (update: (docs: WindowDoc[]) => WindowDoc[]) => void;
}

export function startWindowResize(context: StartWindowResizeContext, e: React.MouseEvent) {
  const { activeWindow, frameRef, resizeCleanup, setResizePreview, commitWindows } = context;

  if (!activeWindow || activeWindow.fixedSize) return;
  e.preventDefault();
  e.stopPropagation();
  const rect = frameRef.current?.getBoundingClientRect();
  const startW = activeWindow.width ?? Math.round(rect?.width || 800);
  const startH = activeWindow.height ?? Math.round(rect?.height || 600);
  const startX = e.clientX;
  const startY = e.clientY;
  const targetWinId = activeWindow.id;
  resizeCleanup.current?.();
  let finalSize: { id: string; width: number; height: number } | undefined;
  const onMove = (ev: MouseEvent) => {
    const nextW = Math.max(360, Math.min(1920, Math.round(startW + (ev.clientX - startX))));
    const nextH = Math.max(280, Math.min(1200, Math.round(startH + (ev.clientY - startY))));
    finalSize = { id: targetWinId, width: nextW, height: nextH };
    setResizePreview(finalSize);
  };
  const cleanup = () => {
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('mouseup', onUp);
    window.removeEventListener('blur', onUp);
    resizeCleanup.current = null;
  };
  const onUp = () => {
    cleanup();
    setResizePreview(null);
    if (finalSize) {
      const { width, height } = finalSize;
      commitWindows((prev) =>
        prev.map((w) =>
          w.id === targetWinId && !w.fixedSize && (w.width !== width || w.height !== height)
            ? { ...w, width, height }
            : w
        )
      );
    }
  };
  resizeCleanup.current = cleanup;
  window.addEventListener('blur', onUp);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onUp);
}
