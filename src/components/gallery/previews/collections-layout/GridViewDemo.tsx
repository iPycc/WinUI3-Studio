import React, { useState } from 'react';

export const GridViewDemo: React.FC = () => {
  const [sel, setSel] = useState(0);
  const tiles = [
    { name: 'Photos', glyph: '\uEB9F' },
    { name: 'Music', glyph: '\uE8D6' },
    { name: 'Videos', glyph: '\uE714' },
    { name: 'Docs', glyph: '\uE8A5' },
    { name: 'Code', glyph: '\uE943' },
    { name: 'Cloud', glyph: '\uE753' },
  ];
  return (
    <div className="grid grid-cols-3 gap-2.5 w-80">
      {tiles.map((t, i) => (
        <button
          key={t.name}
          type="button"
          onClick={() => setSel(i)}
          className="h-20 rounded-lg flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all bg-[var(--bg-card)] text-[var(--text-primary)]"
          style={{ border: sel === i ? '2px solid var(--accent)' : '1px solid var(--stroke-card)' }}
        >
          <span className="ficon text-[20px] text-[var(--accent-text)]">{t.glyph}</span>
          <span className="text-[12px]">{t.name}</span>
        </button>
      ))}
    </div>
  );
};
