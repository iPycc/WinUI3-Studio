import React, { useState } from 'react';

export const SwipeControlDemo: React.FC = () => {
  const [swiped, setSwiped] = useState(false);
  return (
    <div className="w-72 h-12 rounded-lg overflow-hidden relative fluent-card flex items-center">
      <button
        type="button"
        aria-expanded={swiped}
        onClick={() => setSwiped((s) => !s)}
        className="w-full h-full px-3.5 flex items-center justify-between bg-[var(--bg-solid)] transition-transform cursor-pointer border-0 text-[var(--text-primary)]"
        style={{ transform: swiped ? 'translateX(-76px)' : 'translateX(0)' }}
      >
        <span className="text-[13px]">Click to simulate swipe</span>
        <span className="ficon text-[12px] text-[var(--text-tertiary)]">{'\uE76B'}</span>
      </button>
      {swiped && (
        <button
          type="button"
          onClick={() => setSwiped(false)}
          className="absolute right-0 top-0 bottom-0 w-[76px] border-0 bg-[#C42B1C] text-white text-[12px] font-medium cursor-pointer"
        >
          Delete
        </button>
      )}
    </div>
  );
};
