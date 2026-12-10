import React, { useState } from 'react';

export const FundamentalsDemo: React.FC<{ id: string }> = ({ id }) => {
  const [size, setSize] = useState(18);
  return (
    <div className="flex flex-col gap-2.5 items-start">
      <div className="font-semibold transition-all" style={{ fontSize: size, color: 'var(--accent-text)' }}>
        {id} — Live Binding ({size}px)
      </div>
      <input
        type="range"
        aria-label="Font size"
        min={12}
        max={30}
        value={size}
        onChange={(e) => setSize(Number(e.target.value))}
        className="w-52 accent-[var(--accent)]"
      />
    </div>
  );
};
