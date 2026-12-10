import React, { useState } from 'react';

export const FlyoutDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative inline-block">
      <button type="button" className="win-btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="ficon text-[13px]">{'\uE74D'}</span>
        Empty Cart
      </button>
      {open && (
        <div
          className="absolute left-0 mt-2 w-60 p-3.5 rounded-lg fluent-acrylic z-30"
          style={{ boxShadow: 'var(--shadow-flyout)' }}
        >
          <div className="text-[13px] mb-3">Remove all items from cart?</div>
          <button type="button" className="win-btn win-btn-accent !h-8" onClick={() => setOpen(false)}>
            Yes, empty cart
          </button>
        </div>
      )}
    </div>
  );
};
