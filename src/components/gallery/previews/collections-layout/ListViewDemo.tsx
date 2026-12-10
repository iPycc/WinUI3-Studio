import React, { useState } from 'react';

export const ListViewDemo: React.FC = () => {
  const [sel, setSel] = useState(0);
  const rows = [
    { name: 'Fluent Design System', sub: 'Windows 11 Design Language', glyph: '\uE790' },
    { name: 'Windows App SDK', sub: 'WinUI 3 Native Runtime', glyph: '\uE74C' },
    { name: 'Segoe UI Variable', sub: 'Optical-size Typography', glyph: '\uE8D2' },
  ];
  return (
    <div className="w-80 fluent-card p-1.5 flex flex-col gap-0.5">
      {rows.map((r, i) => {
        const active = sel === i;
        return (
          <button
            key={r.name}
            type="button"
            onClick={() => setSel(i)}
            className="relative flex items-center gap-3 px-3 py-2 rounded-md bg-transparent border-0 text-left cursor-pointer hover:bg-[var(--bg-subtle-hover)]"
            style={{ background: active ? 'var(--bg-subtle-selected)' : undefined }}
          >
            {active && (
              <span
                className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full"
                style={{ background: 'var(--accent)' }}
              />
            )}
            <span className="ficon text-[16px] text-[var(--accent-text)]">{r.glyph}</span>
            <div>
              <div className="text-[13px] font-medium text-[var(--text-primary)]">{r.name}</div>
              <div className="text-[11px] text-[var(--text-secondary)]">{r.sub}</div>
            </div>
          </button>
        );
      })}
    </div>
  );
};
