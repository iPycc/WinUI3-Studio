import React, { useState } from 'react';

export const DropDownButtonDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('Email');
  const items = [
    { label: 'Send', glyph: '\uE724' },
    { label: 'Reply', glyph: '\uE97A' },
    { label: 'Reply All', glyph: '\uE8C2' },
    { label: 'Forward', glyph: '\uE72A' },
  ];
  return (
    <div className="relative inline-block">
      <button type="button" className="win-btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="ficon text-[14px]">{'\uE715'}</span>
        <span>{picked}</span>
        <span className="ficon text-[10px] ml-1 text-[var(--text-secondary)]">{'\uE70D'}</span>
      </button>
      {open && (
        <div
          className="absolute left-0 mt-1.5 w-44 py-1 rounded-lg fluent-acrylic z-30"
          style={{ boxShadow: 'var(--shadow-flyout)' }}
        >
          {items.map((it) => (
            <button
              key={it.label}
              type="button"
              onClick={() => {
                setPicked(it.label);
                setOpen(false);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-1.5 text-[13px] text-left bg-transparent border-0 text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
            >
              <span className="ficon text-[13px] text-[var(--text-secondary)]">{it.glyph}</span>
              <span>{it.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
