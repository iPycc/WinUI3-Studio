import React from 'react';

export const SpacingDemo: React.FC = () => (
  <div className="flex items-end gap-3">
    {[4, 8, 12, 16, 24].map((px) => (
      <div key={px} className="flex flex-col items-center gap-1">
        <div className="rounded-sm" style={{ width: px, height: px, background: 'var(--accent)' }} />
        <span className="text-[10px] font-mono text-[var(--text-secondary)]">{px}</span>
      </div>
    ))}
  </div>
);
