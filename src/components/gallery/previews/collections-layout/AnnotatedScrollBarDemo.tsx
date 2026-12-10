import React, { useState } from 'react';

export const AnnotatedScrollBarDemo: React.FC = () => {
  const [sec, setSec] = useState('A');
  const sections = ['A', 'C', 'F', 'M', 'S', 'W'];
  return (
    <div className="flex items-center gap-3 w-72 h-36 fluent-card p-3">
      <div className="flex-1 flex flex-col justify-center">
        <div className="text-[24px] font-semibold" style={{ color: 'var(--accent-text)' }}>
          {sec}
        </div>
        <div className="text-[12px] text-[var(--text-secondary)]">Section {sec} items</div>
      </div>
      <div className="flex flex-col gap-0.5 border-l border-[var(--stroke-divider)] pl-2">
        {sections.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSec(s)}
            className="w-6 h-5 text-[11px] rounded border-0 cursor-pointer"
            style={{
              background: sec === s ? 'var(--accent)' : 'transparent',
              color: sec === s ? 'var(--accent-on)' : 'var(--text-secondary)',
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
};
