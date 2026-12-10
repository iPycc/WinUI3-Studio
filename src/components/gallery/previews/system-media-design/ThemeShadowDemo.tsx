import React, { useState } from 'react';

export const ThemeShadowDemo: React.FC = () => {
  const [z, setZ] = useState(32);
  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="px-6 py-4 rounded-lg bg-[var(--bg-solid)] border border-[var(--stroke-card)] transition-shadow text-[13px] font-medium"
        style={{ boxShadow: `0 ${Math.round(z * 0.45)}px ${Math.round(z * 1.1)}px rgba(0,0,0,0.22)` }}
      >
        Translation Z = {z}px
      </div>
      <input
        type="range"
        min={0}
        max={64}
        value={z}
        onChange={(e) => setZ(Number(e.target.value))}
        className="w-48 accent-[var(--accent)]"
      />
    </div>
  );
};
