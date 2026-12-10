import React from 'react';

export const ColorTokensDemo: React.FC = () => (
  <div className="grid grid-cols-4 gap-2 w-80">
    {[
      { name: 'Accent', bg: 'var(--accent)' },
      { name: 'Card', bg: 'var(--bg-card)' },
      { name: 'Layer', bg: 'var(--bg-layer)' },
      { name: 'Mica', bg: 'var(--bg-mica)' },
    ].map((c) => (
      <div key={c.name} className="flex flex-col items-center gap-1">
        <div className="w-full h-11 rounded-md border border-[var(--stroke-card)]" style={{ background: c.bg }} />
        <span className="text-[11px] text-[var(--text-secondary)]">{c.name}</span>
      </div>
    ))}
  </div>
);
