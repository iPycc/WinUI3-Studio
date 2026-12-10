import React, { useState } from 'react';

export const ToggleSwitchDemo: React.FC = () => {
  const [on, setOn] = useState(true);
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[12px] text-[var(--text-secondary)]">Auto-save documents</span>
      <button
        type="button"
        role="switch"
        aria-label="Auto-save documents"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        className="flex items-center gap-3 bg-transparent border-0 p-0 cursor-pointer text-[var(--text-primary)]"
      >
        <span
          className="w-10 h-5 rounded-full relative transition-colors flex items-center px-[3px]"
          style={{
            background: on ? 'var(--accent)' : 'transparent',
            border: on ? '1px solid var(--accent)' : '1.5px solid var(--stroke-strong)',
          }}
        >
          <span
            className="w-3 h-3 rounded-full transition-transform"
            style={{
              background: on ? 'var(--accent-on)' : 'var(--text-secondary)',
              transform: on ? 'translateX(19px)' : 'translateX(0px)',
            }}
          />
        </span>
        <span className="text-[13px]">{on ? 'On' : 'Off'}</span>
      </button>
    </div>
  );
};
