import React, { useState } from 'react';

export const MotionDemo: React.FC<{ id: string }> = ({ id }) => {
  const [moved, setMoved] = useState(false);
  return (
    <div className="flex flex-col gap-3 w-72">
      <div className="h-16 rounded-lg bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)] p-2 flex items-center">
        <div
          className="w-11 h-11 rounded-lg flex items-center justify-center transition-all duration-500"
          style={{
            background: 'var(--accent)',
            color: 'var(--accent-on)',
            transform: moved ? 'translateX(190px) scale(1.06)' : 'translateX(0px) scale(1)',
            transitionTimingFunction: 'cubic-bezier(0.1, 0.9, 0.2, 1)',
          }}
        >
          <span className="ficon text-[16px]">{'\uE945'}</span>
        </div>
      </div>
      <button type="button" className="win-btn self-start" onClick={() => setMoved((m) => !m)}>
        Play {id}
      </button>
    </div>
  );
};
