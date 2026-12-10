import React from 'react';

export const WebView2Demo: React.FC = () => (
  <div className="w-80 fluent-card overflow-hidden">
    <div className="px-2.5 py-1.5 bg-[var(--bg-layer-alt)] border-b border-[var(--stroke-divider)] flex items-center gap-2 text-[11px] font-mono text-[var(--text-secondary)]">
      <span className="ficon text-[11px]">{'\uE774'}</span>
      <span className="truncate">https://learn.microsoft.com/windows/apps/winui/</span>
    </div>
    <div className="p-4 text-[13px] text-[var(--text-secondary)]">Edge Chromium WebView2 Host</div>
  </div>
);
