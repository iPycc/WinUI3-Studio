import React, { useState } from 'react';

export const ChartDemo: React.FC = () => {
  const [bars, setBars] = useState([42, 78, 56, 92, 65, 84]);
  return (
    <div className="w-80 fluent-card p-4">
      <div className="flex items-end gap-2.5 h-28 mb-2">
        {bars.map((v, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
            <div
              className="w-full rounded-t transition-all duration-300"
              style={{ height: `${v}%`, background: 'var(--accent)' }}
            />
          </div>
        ))}
      </div>
      <button
        type="button"
        className="win-btn !h-7 !text-[12px]"
        onClick={() => setBars(bars.map(() => 25 + Math.floor(Math.random() * 75)))}
      >
        Randomize Data
      </button>
    </div>
  );
};
