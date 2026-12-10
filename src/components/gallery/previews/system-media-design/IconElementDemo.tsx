import React from 'react';

export const IconElementDemo: React.FC = () => (
  <div className="flex items-center gap-5">
    {[
      { g: '\uE713', l: 'FontIcon' },
      { g: '\uE734', l: 'SymbolIcon' },
      { g: '\uE70F', l: 'PathIcon' },
    ].map((i) => (
      <div key={i.l} className="flex flex-col items-center gap-1.5">
        <span className="ficon text-[22px] text-[var(--accent-text)]">{i.g}</span>
        <span className="text-[11px] text-[var(--text-secondary)]">{i.l}</span>
      </div>
    ))}
  </div>
);
