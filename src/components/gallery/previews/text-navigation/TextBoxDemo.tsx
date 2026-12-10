import React, { useState } from 'react';

export const TextBoxDemo: React.FC = () => {
  const [val, setVal] = useState('WinUI3 Studio');
  const [readOnly, setReadOnly] = useState(false);
  return (
    <div className="w-72 flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <span className="win-control-header">Display Name ({val.length}/32)</span>
        <button
          type="button"
          onClick={() => setReadOnly((r) => !r)}
          className={`win-btn !h-6 !px-2 !text-[11px] ${readOnly ? 'win-btn-accent' : ''}`}
        >
          IsReadOnly: {readOnly ? 'True' : 'False'}
        </button>
      </div>
      <div className="relative flex items-center">
        <input
          type="text"
          value={val}
          readOnly={readOnly}
          maxLength={32}
          aria-label="Display Name"
          onChange={(e) => setVal(e.target.value)}
          placeholder="Enter your name"
          className="win-input w-full !pr-8"
        />
        {val && !readOnly && (
          <button
            type="button"
            aria-label="Clear display name"
            onClick={() => setVal('')}
            className="absolute right-1.5 w-6 h-6 rounded flex items-center justify-center bg-transparent border-0 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
          >
            <span className="ficon text-[10px]">{'\uE711'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
