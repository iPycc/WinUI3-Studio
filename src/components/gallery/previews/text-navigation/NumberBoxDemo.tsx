import React, { useState } from 'react';

export const NumberBoxDemo: React.FC = () => {
  const [num, setNum] = useState(8);
  return (
    <div className="w-48">
      <div className="text-[12px] text-[var(--text-secondary)] mb-1">Corner Radius (px)</div>
      <div className="flex items-center">
        <input
          type="number"
          aria-label="Corner radius"
          value={num}
          onChange={(e) => setNum(Number(e.target.value))}
          className="win-input w-full !rounded-r-none"
        />
        <button
          type="button"
          className="win-btn !rounded-none !px-2"
          aria-label="Decrease corner radius"
          onClick={() => setNum((n) => n - 1)}
        >
          <span className="ficon text-[10px]">{'\uE738'}</span>
        </button>
        <button
          type="button"
          className="win-btn !rounded-l-none !px-2"
          aria-label="Increase corner radius"
          onClick={() => setNum((n) => n + 1)}
        >
          <span className="ficon text-[10px]">{'\uE710'}</span>
        </button>
      </div>
    </div>
  );
};
