import React from 'react';

export const LayoutPanelDemo: React.FC = () => (
  <div className="flex flex-wrap gap-2 w-72 p-3 rounded-lg border border-dashed border-[var(--stroke-strong)]">
    {['Measure', 'Arrange', 'Clip', 'Align'].map((k) => (
      <span key={k} className="win-btn !h-7 !text-[12px]">
        {k}
      </span>
    ))}
  </div>
);
