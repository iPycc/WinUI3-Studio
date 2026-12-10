import React from 'react';

export const RelativePanelDemo: React.FC = () => (
  <div className="flex items-center gap-3 p-3 fluent-card w-72">
    <div className="w-12 h-12 rounded-md shrink-0" style={{ background: 'var(--accent)' }} />
    <div>
      <div className="text-[13px] font-semibold">RightOf="Hero"</div>
      <div className="text-[11px] text-[var(--text-secondary)]">Below="Title"</div>
    </div>
  </div>
);
