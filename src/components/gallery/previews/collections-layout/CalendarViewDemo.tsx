import React, { useState } from 'react';

export const CalendarViewDemo: React.FC = () => {
  const [sel, setSel] = useState(10);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  return (
    <div className="w-64 fluent-card p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[13px] font-semibold">December 2026</span>
        <div className="flex gap-1">
          <span className="ficon text-[10px] p-1 text-[var(--text-secondary)]">{'\uE70E'}</span>
          <span className="ficon text-[10px] p-1 text-[var(--text-secondary)]">{'\uE70D'}</span>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-[var(--text-tertiary)] mb-1">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((d) => (
          <button
            key={d}
            type="button"
            aria-pressed={sel === d}
            aria-label={`December ${d}, 2026`}
            onClick={() => setSel(d)}
            className="h-7 rounded-full border-0 text-[12px] cursor-pointer transition-colors"
            style={{
              background: sel === d ? 'var(--accent)' : 'transparent',
              color: sel === d ? 'var(--accent-on)' : 'var(--text-primary)',
            }}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  );
};
