import React, { useState } from 'react';

export const ImageDemo: React.FC = () => {
  const [fit, setFit] = useState<'cover' | 'contain'>('cover');
  return (
    <div className="flex flex-col gap-2 items-start">
      <div
        className="w-64 h-32 rounded-lg overflow-hidden border border-[var(--stroke-card)] flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #0078D4 0%, #6B69D6 50%, #00B7C3 100%)' }}
      >
        <span
          className="ficon text-[40px] text-white/85"
          style={{ transform: fit === 'cover' ? 'scale(1.25)' : 'scale(0.85)', transition: 'transform 200ms' }}
        >
          {'\uEB9F'}
        </span>
      </div>
      <button
        type="button"
        className="win-btn !h-7 !text-[12px]"
        onClick={() => setFit((f) => (f === 'cover' ? 'contain' : 'cover'))}
      >
        Stretch: {fit === 'cover' ? 'UniformToFill' : 'Uniform'}
      </button>
    </div>
  );
};
