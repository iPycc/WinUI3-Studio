import React from 'react';

export const TypographyDemo: React.FC = () => (
  <div className="flex flex-col gap-1">
    <div className="text-[28px] font-semibold leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
      Title 28px
    </div>
    <div className="text-[20px] font-semibold">Subtitle 20px</div>
    <div className="text-[14px]">Body 14px — Segoe UI Variable</div>
    <div className="text-[12px] text-[var(--text-secondary)]">Caption 12px</div>
  </div>
);
