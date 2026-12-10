import React, { useState } from 'react';

export const PopupDemo: React.FC = () => {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex items-center gap-4">
      <button type="button" className="win-btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? 'Hide Popup' : 'Open Popup'}
      </button>
      {open && (
        <div
          className="px-4 py-2.5 rounded-lg fluent-acrylic flex items-center gap-2.5"
          style={{ boxShadow: 'var(--shadow-flyout)' }}
        >
          <span className="ficon text-[14px] text-[var(--accent-text)]">{'\uE71D'}</span>
          <span className="text-[13px]">Lightweight Popup</span>
        </div>
      )}
    </div>
  );
};
