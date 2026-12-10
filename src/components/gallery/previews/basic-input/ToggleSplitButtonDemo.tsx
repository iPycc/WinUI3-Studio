import React, { useState } from 'react';

export const ToggleSplitButtonDemo: React.FC = () => {
  const [checked, setChecked] = useState(true);
  const [mode, setMode] = useState<'Bullets' | 'Numbered'>('Bullets');
  const [open, setOpen] = useState(false);
  return (
    <div className="relative inline-flex">
      <button
        type="button"
        onClick={() => setChecked((c) => !c)}
        className={`win-btn !rounded-r-none !border-r-0 ${checked ? 'win-btn-accent' : ''}`}
      >
        <span className="ficon text-[14px]">{mode === 'Bullets' ? '\uE8FD' : '\uE8C4'}</span>
        <span>{mode}</span>
      </button>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`win-btn !rounded-l-none !px-2 ${checked ? 'win-btn-accent' : ''}`}
      >
        <span className="ficon text-[10px]">{'\uE70D'}</span>
      </button>
      {open && (
        <div
          className="absolute left-0 top-10 w-36 py-1 rounded-lg fluent-acrylic z-30"
          style={{ boxShadow: 'var(--shadow-flyout)' }}
        >
          {(['Bullets', 'Numbered'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setChecked(true);
                setOpen(false);
              }}
              className="w-full text-left px-3 py-1.5 text-[13px] bg-transparent border-0 text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
            >
              {m} List
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
