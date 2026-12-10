import React, { useState } from 'react';

export const BorderDemo: React.FC = () => {
  const [radius, setRadius] = useState(8);
  return (
    <div className="flex flex-col gap-3 items-start">
      <div
        className="px-6 py-4 bg-[var(--bg-card)] border-2 transition-all"
        style={{ borderRadius: radius, borderColor: 'var(--accent)' }}
      >
        <span className="text-[14px] font-medium">CornerRadius = {radius}</span>
      </div>
      <input
        type="range"
        min={0}
        max={24}
        value={radius}
        onChange={(e) => setRadius(Number(e.target.value))}
        className="w-44 accent-[var(--accent)]"
      />
    </div>
  );
};
