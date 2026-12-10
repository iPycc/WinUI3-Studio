import React, { useState } from 'react';

export const PipsPagerDemo: React.FC = () => {
  const [idx, setIdx] = useState(0);
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className="win-btn win-btn-subtle !h-7 !px-1.5"
        onClick={() => setIdx((i) => Math.max(0, i - 1))}
      >
        <span className="ficon text-[10px]">{'\uE76B'}</span>
      </button>
      {[0, 1, 2, 3, 4].map((i) => (
        <button
          key={i}
          type="button"
          onClick={() => setIdx(i)}
          className="rounded-full border-0 cursor-pointer transition-all"
          style={{
            width: i === idx ? 9 : 6,
            height: i === idx ? 9 : 6,
            background: i === idx ? 'var(--accent)' : 'var(--text-tertiary)',
          }}
        />
      ))}
      <button
        type="button"
        className="win-btn win-btn-subtle !h-7 !px-1.5"
        onClick={() => setIdx((i) => Math.min(4, i + 1))}
      >
        <span className="ficon text-[10px]">{'\uE76C'}</span>
      </button>
    </div>
  );
};
