import React, { useState } from 'react';

export const ButtonDemo: React.FC = () => {
  const [clicks, setClicks] = useState(0);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="win-btn" onClick={() => setClicks((c) => c + 1)}>
        Standard Button
      </button>
      <button type="button" className="win-btn win-btn-accent" onClick={() => setClicks((c) => c + 1)}>
        <span className="ficon text-[13px]">{'\uE73E'}</span>
        Accent Button
      </button>
      <button type="button" className="win-btn win-btn-subtle" onClick={() => setClicks((c) => c + 1)}>
        Subtle
      </button>
      <button type="button" className="win-btn" disabled>
        Disabled
      </button>
      {clicks > 0 && (
        <span className="text-[12px] px-2 py-0.5 rounded-full bg-[var(--accent-subtle)] text-[var(--accent-text)] font-medium">
          Click × {clicks}
        </span>
      )}
    </div>
  );
};
