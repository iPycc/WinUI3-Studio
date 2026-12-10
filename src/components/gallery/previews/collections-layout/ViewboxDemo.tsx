import React, { useState } from 'react';

export const ViewboxDemo: React.FC = () => {
  const [scale, setScale] = useState(1);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="h-16 flex items-center justify-center">
        <span className="font-semibold transition-transform" style={{ fontSize: 22, transform: `scale(${scale})` }}>
          Uniform Viewbox
        </span>
      </div>
      <input
        type="range"
        min={0.6}
        max={1.5}
        step={0.1}
        value={scale}
        onChange={(e) => setScale(Number(e.target.value))}
        className="w-40 accent-[var(--accent)]"
      />
    </div>
  );
};
