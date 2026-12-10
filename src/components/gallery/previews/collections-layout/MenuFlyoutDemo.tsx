import React, { useState } from 'react';

export const MenuFlyoutDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative inline-block">
      <button type="button" className="win-btn" onClick={() => setOpen((o) => !o)}>
        Context Menu
        <span className="ficon text-[10px]">{'\uE70D'}</span>
      </button>
      {open && (
        <div
          className="absolute left-0 mt-1.5 w-40 py-1 rounded-lg fluent-acrylic z-30"
          style={{ boxShadow: 'var(--shadow-flyout)' }}
        >
          {['Rename', 'Duplicate', 'Share', 'Delete'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setOpen(false)}
              className="w-full text-left px-3 py-1.5 text-[13px] bg-transparent border-0 text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
