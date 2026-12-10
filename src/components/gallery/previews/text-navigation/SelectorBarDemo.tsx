import React, { useState } from 'react';

export const SelectorBarDemo: React.FC = () => {
  const [sel, setSel] = useState('Recent');
  const items = [
    { id: 'Recent', glyph: '\uE823' },
    { id: 'Shared', glyph: '\uE716' },
    { id: 'Favorites', glyph: '\uE734' },
  ];
  return (
    <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)]">
      {items.map((it) => {
        const active = sel === it.id;
        return (
          <button
            key={it.id}
            type="button"
            onClick={() => setSel(it.id)}
            className="relative flex items-center gap-2 px-3 py-1.5 rounded-md bg-transparent border-0 text-[13px] cursor-pointer transition-colors hover:bg-[var(--bg-subtle-hover)]"
            style={{ color: active ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: active ? 600 : 400 }}
          >
            <span className="ficon text-[13px]">{it.glyph}</span>
            <span>{it.id}</span>
            {active && (
              <span
                className="absolute left-3 right-3 bottom-0 h-[2.5px] rounded-full"
                style={{ background: 'var(--accent)' }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
