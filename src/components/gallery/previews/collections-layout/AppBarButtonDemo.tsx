import React, { useState } from 'react';

export const AppBarButtonDemo: React.FC = () => {
  const [last, setLast] = useState('');
  const btns = [
    { label: 'Like', glyph: '\uE8E1' },
    { label: 'Share', glyph: '\uE72D' },
    { label: 'Save', glyph: '\uE74E' },
  ];
  return (
    <div className="flex items-center gap-2">
      {btns.map((b) => (
        <button
          key={b.label}
          type="button"
          onClick={() => setLast(b.label)}
          className="win-btn win-btn-subtle !h-12 !px-3 flex-col !gap-1"
        >
          <span className="ficon text-[16px]">{b.glyph}</span>
          <span className="text-[11px]">{b.label}</span>
        </button>
      ))}
      {last && <span className="text-[12px] text-[var(--text-secondary)] ml-2">{last} clicked</span>}
    </div>
  );
};
