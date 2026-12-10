import React, { useState } from 'react';

export const BadgeNotificationDemo: React.FC = () => {
  const [n, setN] = useState(5);
  return (
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl fluent-card flex items-center justify-center relative">
        <span className="ficon text-[22px] text-[var(--accent-text)]">{'\uE71D'}</span>
        {n > 0 && (
          <span
            className="absolute -bottom-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center"
            style={{ background: 'var(--accent)', color: 'var(--accent-on)' }}
          >
            {n}
          </span>
        )}
      </div>
      <div className="flex gap-1.5">
        <button type="button" className="win-btn !h-7 !px-2" onClick={() => setN((v) => v + 1)}>
          +1
        </button>
        <button type="button" className="win-btn !h-7 !px-2" onClick={() => setN(0)}>
          Clear
        </button>
      </div>
    </div>
  );
};
