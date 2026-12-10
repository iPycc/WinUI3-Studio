import React from 'react';

export const TitleBarWindowDemo: React.FC = () => (
  <div className="w-full max-w-md fluent-card overflow-hidden">
    <div className="h-9 px-3 bg-[var(--bg-layer-alt)] border-b border-[var(--stroke-divider)] flex items-center justify-between">
      <div className="flex items-center gap-2 text-[12px]">
        <span className="ficon text-[13px] text-[var(--accent-text)]">{'\uE71D'}</span>
        <span className="font-semibold">WinUI 3 AppWindow</span>
      </div>
      <div className="flex items-center gap-3 text-[10px] text-[var(--text-secondary)]">
        <span className="ficon">{'\uE921'}</span>
        <span className="ficon">{'\uE922'}</span>
        <span className="ficon">{'\uE8BB'}</span>
      </div>
    </div>
    <div className="p-4 text-[13px] text-[var(--text-secondary)]">ExtendsContentIntoTitleBar = True</div>
  </div>
);
