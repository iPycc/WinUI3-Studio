import React from 'react';

export const CompactSizingDemo: React.FC = () => (
  <div className="flex items-center gap-4">
    <div className="flex flex-col gap-1 items-start">
      <span className="text-[11px] text-[var(--text-secondary)]">Standard (32px)</span>
      <button type="button" className="win-btn !h-8 !text-[14px]">
        Button
      </button>
    </div>
    <div className="flex flex-col gap-1 items-start">
      <span className="text-[11px] text-[var(--text-secondary)]">Compact (24px)</span>
      <button type="button" className="win-btn !h-6 !px-2 !text-[12px]">
        Button
      </button>
    </div>
  </div>
);
