import React from 'react';
import { PanelId } from './definitions';

interface RenderPanelHeaderContext {
  dragPanelRef: React.RefObject<PanelId | null>;
  setOverPanel: React.Dispatch<React.SetStateAction<PanelId | null>>;
}

export function renderPanelHeader(
  context: RenderPanelHeaderContext,
  panel: PanelId,
  title: string,
  glyph: string,
  rightSlot?: React.ReactNode
) {
  const { dragPanelRef, setOverPanel } = context;

  return (
    <div
      draggable
      data-testid={`panel-header-${panel}`}
      onDragStart={(e) => {
        dragPanelRef.current = panel;
        e.dataTransfer.setData('application/x-winui-panel', panel);
        e.dataTransfer.setData('text/plain', `panel:${panel}`);
        e.dataTransfer.effectAllowed = 'move';
      }}
      onDragEnd={() => {
        dragPanelRef.current = null;
        setOverPanel(null);
      }}
      className="h-9 px-2.5 border-b border-[var(--stroke-divider)] bg-[var(--bg-card-secondary)] flex items-center justify-between gap-2 shrink-0 cursor-grab active:cursor-grabbing select-none"
      title="按住拖动可与其他板块互换位置"
    >
      <div className="flex items-center gap-1.5 min-w-0">
        <span className="ficon text-[11px] text-[var(--text-tertiary)]">{'\uE700'}</span>
        <span className="ficon text-[12px] text-[var(--text-secondary)]">{glyph}</span>
        <span className="text-[12px] font-semibold truncate">{title}</span>
      </div>
      {rightSlot}
    </div>
  );
}
