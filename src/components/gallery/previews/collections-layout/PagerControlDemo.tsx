import React, { useState } from 'react';

export const PagerControlDemo: React.FC = () => {
  const [page, setPage] = useState(1);
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        className="win-btn win-btn-subtle !h-7 !px-2"
        onClick={() => setPage((p) => Math.max(1, p - 1))}
      >
        <span className="ficon text-[10px]">{'\uE76B'}</span>
      </button>
      {[1, 2, 3, 4, 5].map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => setPage(p)}
          className={`win-btn !h-7 !min-w-[28px] !px-2 !text-[12px] ${page === p ? 'win-btn-accent' : 'win-btn-subtle'}`}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        className="win-btn win-btn-subtle !h-7 !px-2"
        onClick={() => setPage((p) => Math.min(5, p + 1))}
      >
        <span className="ficon text-[10px]">{'\uE76C'}</span>
      </button>
    </div>
  );
};
