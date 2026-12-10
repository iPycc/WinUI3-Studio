import React from 'react';

export const MapControlDemo: React.FC = () => (
  <div
    className="w-72 h-36 rounded-lg fluent-card relative overflow-hidden flex items-center justify-center"
    style={{
      backgroundImage:
        'radial-gradient(circle at 30% 40%, var(--accent-subtle), transparent 60%), linear-gradient(90deg, var(--stroke-divider) 1px, transparent 1px), linear-gradient(var(--stroke-divider) 1px, transparent 1px)',
      backgroundSize: '100% 100%, 24px 24px, 24px 24px',
    }}
  >
    <div className="flex flex-col items-center">
      <span className="ficon text-[22px]" style={{ color: 'var(--accent)' }}>
        {'\uE707'}
      </span>
      <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--bg-solid)] border border-[var(--stroke-card)] mt-1">
        Redmond, WA
      </span>
    </div>
  </div>
);
