import React, { useState } from 'react';

export const AppNotificationDemo: React.FC = () => {
  const [show, setShow] = useState(true);
  return (
    <div className="flex flex-col gap-2.5 items-start">
      <button type="button" className="win-btn" onClick={() => setShow(true)}>
        Trigger Toast
      </button>
      {show && (
        <div
          className="w-72 p-3 rounded-xl fluent-acrylic flex items-start gap-2.5"
          style={{ boxShadow: 'var(--shadow-flyout)' }}
        >
          <span className="ficon text-[16px] text-[var(--accent-text)] mt-0.5">{'\uEA8F'}</span>
          <div className="flex-1">
            <div className="text-[13px] font-semibold">Build Succeeded</div>
            <div className="text-[12px] text-[var(--text-secondary)]">WinUI3App.msix ready</div>
          </div>
          <button type="button" onClick={() => setShow(false)} className="win-btn win-btn-subtle !h-6 !px-1">
            <span className="ficon text-[9px]">{'\uE711'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
