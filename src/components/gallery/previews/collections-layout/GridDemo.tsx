import React from 'react';

export const GridDemo: React.FC = () => (
  <div className="grid grid-cols-3 gap-2 w-80">
    <div
      className="col-span-2 p-3 rounded-md text-[12px] font-mono text-center"
      style={{ background: 'var(--accent-subtle)', color: 'var(--accent-text)' }}
    >
      Col 0-1 (Span 2)
    </div>
    <div className="p-3 rounded-md fluent-card text-[12px] font-mono text-center">Col 2</div>
    <div className="p-3 rounded-md fluent-card text-[12px] font-mono text-center">Row 1</div>
    <div className="col-span-2 p-3 rounded-md fluent-card text-[12px] font-mono text-center">Row 1 (Span 2)</div>
  </div>
);
