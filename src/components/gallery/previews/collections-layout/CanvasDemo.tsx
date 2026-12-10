import React, { useState } from 'react';

export const CanvasDemo: React.FC = () => {
  const [x, setX] = useState(28);
  return (
    <div className="flex flex-col gap-2">
      <div className="w-72 h-32 rounded-lg bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)] relative overflow-hidden">
        <div
          className="absolute top-6 w-20 h-14 rounded-md flex items-center justify-center text-[11px] font-mono"
          style={{ left: x, background: 'var(--accent)', color: 'var(--accent-on)' }}
        >
          Left:{x}
        </div>
        <div className="absolute right-6 bottom-5 w-12 h-12 rounded-full bg-[#00B7C3]/80" />
      </div>
      <input
        type="range"
        min={8}
        max={140}
        value={x}
        onChange={(e) => setX(Number(e.target.value))}
        className="w-72 accent-[var(--accent)]"
      />
    </div>
  );
};
