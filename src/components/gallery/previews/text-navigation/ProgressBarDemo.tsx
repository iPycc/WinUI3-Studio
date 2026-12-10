import React, { useState } from 'react';

export const ProgressBarDemo: React.FC = () => {
  const [val, setVal] = useState(65);
  const [pState, setPState] = useState<'running' | 'paused' | 'error'>('running');
  const barColor = pState === 'error' ? 'var(--error-fg)' : pState === 'paused' ? 'var(--warning-fg)' : 'var(--accent)';
  return (
    <div className="w-80 flex flex-col gap-4">
      <div className="flex gap-1.5">
        {(
          [
            { id: 'running', label: 'Running' },
            { id: 'paused', label: 'ShowPaused' },
            { id: 'error', label: 'ShowError' },
          ] as const
        ).map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setPState(s.id)}
            className={`win-btn !h-7 !text-[12px] ${pState === s.id ? 'win-btn-accent' : ''}`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div>
        <div className="flex justify-between text-[12px] text-[var(--text-secondary)] mb-1.5">
          <span>Determinate</span>
          <span>{val}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-[var(--stroke-divider)] overflow-hidden">
          <div className="h-full rounded-full transition-all" style={{ width: `${val}%`, background: barColor }} />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={val}
          onChange={(e) => setVal(Number(e.target.value))}
          className="w-full mt-2 accent-[var(--accent)]"
        />
      </div>
      <div>
        <div className="text-[12px] text-[var(--text-secondary)] mb-1.5">Indeterminate ({pState})</div>
        <div className="h-1.5 rounded-full bg-[var(--stroke-divider)] relative overflow-hidden">
          <div
            className={`absolute top-0 bottom-0 rounded-full ${pState === 'running' ? 'win-progress-indeterminate' : 'left-0 right-0'}`}
            style={{ background: barColor }}
          />
        </div>
      </div>
    </div>
  );
};
