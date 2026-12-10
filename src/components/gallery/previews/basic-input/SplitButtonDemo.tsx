import React, { useState } from 'react';

export const SplitButtonDemo: React.FC = () => {
  const [color, setColor] = useState('#0067C0');
  const [open, setOpen] = useState(false);
  const [applied, setApplied] = useState(0);
  const colors = ['#0067C0', '#107C10', '#D13438', '#FF8C00', '#6B69D6', '#00B7C3'];
  return (
    <div className="relative inline-flex items-center gap-3">
      <div className="inline-flex">
        <button type="button" className="win-btn !rounded-r-none !border-r-0" onClick={() => setApplied((a) => a + 1)}>
          <span className="w-3.5 h-3.5 rounded-sm" style={{ background: color }} />
          <span>Highlight</span>
        </button>
        <button
          type="button"
          className="win-btn !rounded-l-none !px-2"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          aria-label="Choose color"
        >
          <span className="ficon text-[10px]">{'\uE70D'}</span>
        </button>
      </div>
      {applied > 0 && <span className="text-[12px] text-[var(--text-secondary)]">Applied × {applied}</span>}
      {open && (
        <div
          className="absolute left-0 top-10 p-2 rounded-lg fluent-acrylic flex gap-1.5 z-30"
          style={{ boxShadow: 'var(--shadow-flyout)' }}
        >
          {colors.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setColor(c);
                setOpen(false);
              }}
              className="w-6 h-6 rounded border-0 cursor-pointer"
              style={{ background: c }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
