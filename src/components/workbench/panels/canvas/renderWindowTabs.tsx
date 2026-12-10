import React from 'react';
import type { WindowDoc } from '../../../../utils/xamlEngine';

interface RenderWindowTabsContext {
  windows: WindowDoc[];
  activeWindow: WindowDoc;
  setActiveWindowId: React.Dispatch<React.SetStateAction<string | null>>;
  setSelectedNodeId: React.Dispatch<React.SetStateAction<string | null>>;
  handleCloseWindow: (id: string) => void;
  setShowNewDialog: React.Dispatch<React.SetStateAction<boolean>>;
}

export function renderWindowTabs(context: RenderWindowTabsContext) {
  const { windows, activeWindow, setActiveWindowId, setSelectedNodeId, handleCloseWindow, setShowNewDialog } = context;

  return (
    <div className="px-2 pt-1.5 bg-[var(--bg-mica)] border-b border-[var(--stroke-divider)] flex items-end gap-1 overflow-x-auto shrink-0">
      {windows.map((win) => {
        const active = win.id === activeWindow?.id;
        return (
          <div
            key={win.id}
            data-testid={`window-tab-${win.title}`}
            onClick={() => {
              setActiveWindowId(win.id);
              setSelectedNodeId(null);
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-t-[6px] text-[12px] cursor-pointer border border-b-0 whitespace-nowrap transition-colors"
            style={{
              background: active ? 'var(--bg-layer)' : 'transparent',
              borderColor: active ? 'var(--stroke-card)' : 'transparent',
              color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: active ? 600 : 400,
            }}
          >
            <span className="ficon text-[11px] text-[var(--text-secondary)]">{'\uE737'}</span>
            <span>{win.title}.xaml</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleCloseWindow(win.id);
              }}
              className="w-4 h-4 rounded flex items-center justify-center bg-transparent border-0 text-[var(--text-tertiary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
              title="关闭窗口"
            >
              <span className="ficon text-[8px]">{'\uE711'}</span>
            </button>
          </div>
        );
      })}
      <button
        type="button"
        onClick={() => setShowNewDialog(true)}
        className="w-7 h-7 mb-0.5 rounded-[4px] flex items-center justify-center bg-transparent border-0 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer shrink-0"
        title="新建 Windows 窗口"
      >
        <span className="ficon text-[10px]">{'\uE710'}</span>
      </button>
    </div>
  );
}
