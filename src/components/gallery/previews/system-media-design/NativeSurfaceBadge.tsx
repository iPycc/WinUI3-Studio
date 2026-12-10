import React from 'react';

export const NativeSurfaceBadge: React.FC<{ title: string; subtitle: string; glyph: string }> = ({
  title,
  subtitle,
  glyph,
}) => (
  <div className="fluent-card px-5 py-4 flex items-center gap-4">
    <div
      className="w-11 h-11 rounded-lg flex items-center justify-center"
      style={{ background: 'var(--accent-subtle)', color: 'var(--accent-text)' }}
    >
      <span className="ficon text-[20px]">{glyph}</span>
    </div>
    <div>
      <div className="text-[14px] font-semibold">{title}</div>
      <div className="text-[12px] text-[var(--text-secondary)]">{subtitle}</div>
    </div>
  </div>
);
