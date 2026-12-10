import React, { useState } from 'react';

export const SliderDemo: React.FC = () => {
  const [value, setValue] = useState(60);
  const [step, setStep] = useState(1);
  const [vertical, setVertical] = useState(false);
  return (
    <div className="flex flex-col gap-3 items-center">
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => setVertical((v) => !v)} className="win-btn !h-7 !text-[12px]">
          {vertical ? 'Vertical' : 'Horizontal'}
        </button>
        <button type="button" onClick={() => setStep((s) => (s === 1 ? 10 : 1))} className="win-btn !h-7 !text-[12px]">
          StepFrequency: {step}
        </button>
      </div>
      <div className="w-72 flex flex-col items-center gap-2">
        <div className="w-full flex items-center justify-between text-[13px]">
          <span className="text-[var(--text-secondary)]">Volume</span>
          <span className="font-semibold tabular-nums">{value}</span>
        </div>
        <input
          type="range"
          aria-label="Volume"
          min={0}
          max={100}
          step={step}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="cursor-pointer accent-[var(--accent)]"
          style={vertical ? { writingMode: 'vertical-lr', direction: 'rtl', height: 110 } : { width: '100%' }}
        />
      </div>
    </div>
  );
};
