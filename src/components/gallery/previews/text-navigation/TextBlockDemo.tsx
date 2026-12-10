import React from 'react';

export const TextBlockDemo: React.FC = () => (
  <div className="flex flex-col gap-1.5">
    <div className="text-[28px] font-semibold leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
      Title TextBlock
    </div>
    <div className="text-[20px] font-semibold text-[var(--text-primary)]">Subtitle TextBlock</div>
    <div className="text-[14px] text-[var(--text-secondary)]">Body TextBlock — Segoe UI Variable</div>
  </div>
);
