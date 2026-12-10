import React, { useState } from 'react';

export const CheckBoxDemo: React.FC = () => {
  const [opts, setOpts] = useState([true, false, true]);
  const allChecked = opts.every(Boolean);
  const noneChecked = opts.every((v) => !v);
  const parentState: 'checked' | 'unchecked' | 'indeterminate' = allChecked
    ? 'checked'
    : noneChecked
      ? 'unchecked'
      : 'indeterminate';

  const toggleAll = () => {
    const next = !allChecked;
    setOpts([next, next, next]);
  };
  const toggleOne = (idx: number) => {
    setOpts((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const renderBox = ({
    state,
    label,
    onClick,
    disabled,
    key,
  }: {
    state: 'checked' | 'unchecked' | 'indeterminate';
    label: string;
    onClick?: () => void;
    disabled?: boolean;
    key?: string;
  }) => (
    <button
      type="button"
      key={key}
      role="checkbox"
      aria-checked={state === 'indeterminate' ? 'mixed' : state === 'checked'}
      disabled={disabled}
      onClick={onClick}
      className="flex items-center gap-2.5 bg-transparent border-0 p-0.5 rounded-[4px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed text-[var(--text-primary)]"
      style={{ fontSize: 'var(--ctrl-font)' }}
    >
      <span
        className="w-[18px] h-[18px] rounded-[4px] flex items-center justify-center transition-colors shrink-0"
        style={{
          background: state !== 'unchecked' ? 'var(--accent)' : 'transparent',
          border: state !== 'unchecked' ? '1px solid var(--accent)' : '1.5px solid var(--stroke-strong)',
          color: 'var(--accent-on)',
        }}
      >
        {state === 'checked' && <span className="ficon text-[11px]">{'\uE73E'}</span>}
        {state === 'indeterminate' && <span className="w-2.5 h-[2px] rounded-full bg-current" />}
      </span>
      <span>{label}</span>
    </button>
  );

  return (
    <div className="flex flex-col gap-2">
      {renderBox({ state: parentState, label: 'Select all', onClick: toggleAll })}
      <div className="pl-6 flex flex-col gap-2">
        {['Option 1', 'Option 2', 'Option 3'].map((lbl, i) =>
          renderBox({ key: lbl, state: opts[i] ? 'checked' : 'unchecked', label: lbl, onClick: () => toggleOne(i) })
        )}
      </div>
      <div className="text-[12px] text-[var(--text-secondary)] pt-1">
        Selected: {opts.filter(Boolean).length} / 3 ({parentState})
      </div>
    </div>
  );
};
