import React from 'react';

export const ContrastDemo: React.FC = () => (
  <div className="flex gap-3">
    <div
      className="px-4 py-2.5 rounded-lg text-[13px] font-semibold"
      style={{ background: 'var(--accent)', color: 'var(--accent-on)' }}
    >
      AA Pass
    </div>
    <div className="px-4 py-2.5 rounded-lg fluent-card text-[13px] font-semibold">Primary Text</div>
  </div>
);
