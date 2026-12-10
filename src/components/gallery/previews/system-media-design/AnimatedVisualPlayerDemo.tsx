import React, { useState } from 'react';

export const AnimatedVisualPlayerDemo: React.FC = () => {
  const [playing, setPlaying] = useState(true);
  return (
    <div className="flex items-center gap-4">
      <div className="w-16 h-16 rounded-xl fluent-card flex items-center justify-center">
        <span className={`ficon text-[28px] text-[var(--accent-text)] ${playing ? 'win-ring-spin' : ''}`}>
          {'\uE713'}
        </span>
      </div>
      <button type="button" className="win-btn" onClick={() => setPlaying((p) => !p)}>
        <span className="ficon text-[12px]">{playing ? '\uE769' : '\uE768'}</span>
        {playing ? 'Pause' : 'Play'}
      </button>
    </div>
  );
};
