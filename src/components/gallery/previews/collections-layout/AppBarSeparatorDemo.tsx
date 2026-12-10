import React from 'react';

export const AppBarSeparatorDemo: React.FC = () => (
  <div className="flex items-center gap-1 fluent-card px-2 py-1">
    <button type="button" className="win-btn win-btn-subtle !px-2">
      <span className="ficon">{'\uE8C6'}</span>
    </button>
    <button type="button" className="win-btn win-btn-subtle !px-2">
      <span className="ficon">{'\uE8C8'}</span>
    </button>
    <span className="w-[1px] h-5 bg-[var(--stroke-divider)] mx-1" />
    <button type="button" className="win-btn win-btn-subtle !px-2">
      <span className="ficon">{'\uE77F'}</span>
    </button>
  </div>
);
