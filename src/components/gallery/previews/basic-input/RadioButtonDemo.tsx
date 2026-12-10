import React, { useState } from 'react';

export const RadioButtonDemo: React.FC = () => {
  const [val, setVal] = useState('Mica');
  const options = ['Mica', 'Mica Alt', 'Desktop Acrylic'];
  return (
    <div className="flex flex-col gap-2">
      <div className="text-[12px] font-medium text-[var(--text-secondary)] mb-0.5">Background Material</div>
      {options.map((opt) => {
        const active = val === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => setVal(opt)}
            className="flex items-center gap-2.5 bg-transparent border-0 p-0 cursor-pointer text-[var(--text-primary)]"
            style={{ fontSize: 'var(--ctrl-font)' }}
          >
            <span
              className="w-[18px] h-[18px] rounded-full flex items-center justify-center transition-all"
              style={{
                border: active ? '5px solid var(--accent)' : '1.5px solid var(--stroke-strong)',
                background: active ? 'var(--accent-on)' : 'transparent',
              }}
            />
            <span>{opt}</span>
          </button>
        );
      })}
    </div>
  );
};
