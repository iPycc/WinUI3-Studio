import React, { useState } from 'react';

export const PasswordBoxDemo: React.FC = () => {
  const [val, setVal] = useState('Fluent2026!');
  const [peek, setPeek] = useState(false);
  return (
    <div className="w-64">
      <div className="text-[12px] text-[var(--text-secondary)] mb-1">Account Password</div>
      <div className="relative flex items-center">
        <input
          aria-label="Account password"
          type={peek ? 'text' : 'password'}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className="win-input w-full !pr-9"
        />
        <button
          type="button"
          aria-label="Reveal password"
          aria-pressed={peek}
          onClick={() => setPeek((p) => !p)}
          className="absolute right-1 w-7 h-7 flex items-center justify-center rounded bg-transparent border-0 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
          title="Reveal"
        >
          <span className="ficon text-[13px]">{'\uE7B3'}</span>
        </button>
      </div>
    </div>
  );
};
