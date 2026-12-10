import React, { useState } from 'react';

export const MediaPlayerDemo: React.FC = () => {
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(32);
  return (
    <div className="w-80 rounded-lg overflow-hidden bg-[#141414] text-white border border-[var(--stroke-card)]">
      <div className="h-24 flex items-center justify-center">
        <span className="ficon text-[28px] text-white/60">{playing ? '\uE769' : '\uE768'}</span>
      </div>
      <div className="px-3 py-2 bg-black/60 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="w-7 h-7 rounded bg-transparent border-0 text-white hover:bg-white/10 cursor-pointer flex items-center justify-center"
        >
          <span className="ficon text-[12px]">{playing ? '\uE769' : '\uE768'}</span>
        </button>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="flex-1 accent-[var(--accent)]"
        />
        <span className="text-[11px] font-mono">0:{String(pos).padStart(2, '0')}</span>
      </div>
    </div>
  );
};
