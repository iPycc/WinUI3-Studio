import React from 'react';

export const JumpListDemo: React.FC = () => (
  <div className="w-56 p-1.5 rounded-xl fluent-acrylic" style={{ boxShadow: 'var(--shadow-flyout)' }}>
    <div className="px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)]">Tasks</div>
    {[
      { l: 'New Window', g: '\uE710' },
      { l: 'Open Project', g: '\uE8E5' },
    ].map((it) => (
      <div
        key={it.l}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-[var(--bg-subtle-hover)] text-[12px]"
      >
        <span className="ficon text-[12px]">{it.g}</span>
        <span>{it.l}</span>
      </div>
    ))}
  </div>
);
