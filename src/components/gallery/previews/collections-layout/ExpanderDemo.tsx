import React, { useState } from 'react';

export const ExpanderDemo: React.FC = () => {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full max-w-md fluent-card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 bg-transparent border-0 text-[var(--text-primary)] cursor-pointer hover:bg-[var(--bg-subtle-hover)]"
      >
        <div className="flex items-center gap-2.5">
          <span className="ficon text-[15px] text-[var(--accent-text)]">{'\uE713'}</span>
          <span className="text-[14px] font-medium">Advanced Graphics</span>
        </div>
        <span className="ficon text-[11px] text-[var(--text-secondary)]">{open ? '\uE70E' : '\uE70D'}</span>
      </button>
      {open && (
        <div className="px-4 py-3 border-t border-[var(--stroke-divider)] bg-[var(--bg-layer-alt)] flex items-center justify-between">
          <span className="text-[13px] text-[var(--text-secondary)]">Hardware Acceleration</span>
          <span className="text-[12px] font-semibold text-[var(--accent-text)]">Enabled</span>
        </div>
      )}
    </div>
  );
};
