import React, { useState } from 'react';

export const CommandBarFlyoutDemo: React.FC = () => {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex flex-col items-start gap-2">
      <button type="button" className="win-btn" onClick={() => setOpen((o) => !o)}>
        Toggle CommandBarFlyout
      </button>
      {open && (
        <div
          className="fluent-acrylic rounded-lg px-1.5 py-1 flex items-center gap-1"
          style={{ boxShadow: 'var(--shadow-flyout)' }}
        >
          {['\uE8C8', '\uE72D', '\uE74E', '\uE74D'].map((g) => (
            <button key={g} type="button" onClick={() => setOpen(false)} className="win-btn win-btn-subtle !h-8 !px-2">
              <span className="ficon text-[14px]">{g}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
