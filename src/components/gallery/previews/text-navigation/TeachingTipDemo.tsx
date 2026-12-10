import React, { useState } from 'react';

export const TeachingTipDemo: React.FC = () => {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative inline-flex flex-col items-start gap-2">
      <button type="button" className="win-btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        Toggle TeachingTip
      </button>
      {open && (
        <div className="w-72 p-4 rounded-xl fluent-acrylic" style={{ boxShadow: 'var(--shadow-flyout)' }}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[14px] font-semibold">Accent Color Sync</span>
            <button type="button" onClick={() => setOpen(false)} className="win-btn win-btn-subtle !h-6 !px-1">
              <span className="ficon text-[10px]">{'\uE711'}</span>
            </button>
          </div>
          <div className="text-[12px] text-[var(--text-secondary)] mb-3">
            Live theme & accent changes update every control immediately.
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="win-btn win-btn-accent !h-7 flex-1 !text-[12px]"
              onClick={() => setOpen(false)}
            >
              Got it
            </button>
            <button type="button" className="win-btn !h-7 flex-1 !text-[12px]" onClick={() => setOpen(false)}>
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
