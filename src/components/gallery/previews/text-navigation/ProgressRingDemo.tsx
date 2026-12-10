import React, { useState } from 'react';

export const ProgressRingDemo: React.FC = () => {
  const [val, setVal] = useState(72);
  const r = 16;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-6">
      <div className="flex flex-col items-center gap-1.5">
        <svg width="40" height="40" viewBox="0 0 40 40" className="win-ring-spin">
          <circle cx="20" cy="20" r={r} fill="none" stroke="var(--stroke-divider)" strokeWidth="3.5" />
          <circle
            cx="20"
            cy="20"
            r={r}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={`${c * 0.35} ${c}`}
          />
        </svg>
        <span className="text-[11px] text-[var(--text-secondary)]">Active</span>
      </div>
      <div className="flex items-center gap-3">
        <svg width="40" height="40" viewBox="0 0 40 40" className="-rotate-90">
          <circle cx="20" cy="20" r={r} fill="none" stroke="var(--stroke-divider)" strokeWidth="3.5" />
          <circle
            cx="20"
            cy="20"
            r={r}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - val / 100)}
          />
        </svg>
        <input
          type="range"
          min={0}
          max={100}
          value={val}
          onChange={(e) => setVal(Number(e.target.value))}
          className="w-28 accent-[var(--accent)]"
        />
        <span className="text-[12px] tabular-nums w-9">{val}%</span>
      </div>
    </div>
  );
};
