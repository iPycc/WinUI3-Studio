import React, { useState } from 'react';

export const SplitViewDemo: React.FC = () => {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-80 h-32 fluent-card overflow-hidden flex">
      {open && (
        <div className="w-28 bg-[var(--bg-layer-alt)] border-r border-[var(--stroke-divider)] p-2.5 text-[12px] font-medium">
          Split Pane
        </div>
      )}
      <div className="flex-1 p-3 flex items-start justify-between">
        <span className="text-[13px]">Content Area</span>
        <button type="button" onClick={() => setOpen((o) => !o)} className="win-btn !h-7 !px-2 !text-[12px]">
          <span className="ficon text-[12px]">{'\uE700'}</span>
        </button>
      </div>
    </div>
  );
};
