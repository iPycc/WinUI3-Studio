import React, { useState } from 'react';

export const AcrylicDemo: React.FC = () => {
  const [opacity, setOpacity] = useState(72);
  return (
    <div className="flex flex-col gap-2.5">
      <div
        className="w-72 h-32 rounded-xl relative overflow-hidden flex items-center justify-center"
        style={{ background: 'linear-gradient(120deg, #0078D4, #E3008C, #FFB900)' }}
      >
        <div
          className="px-6 py-4 rounded-lg border border-white/25 text-[14px] font-semibold"
          style={{
            background: `rgba(255,255,255,${opacity / 100})`,
            color: '#111',
            backdropFilter: 'blur(20px) saturate(160%)',
          }}
        >
          AcrylicBrush ({opacity}%)
        </div>
      </div>
      <input
        type="range"
        min={20}
        max={92}
        value={opacity}
        onChange={(e) => setOpacity(Number(e.target.value))}
        className="w-72 accent-[var(--accent)]"
      />
    </div>
  );
};
