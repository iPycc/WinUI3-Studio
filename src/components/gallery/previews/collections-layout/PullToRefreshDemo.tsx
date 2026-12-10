import React, { useEffect, useRef, useState } from 'react';

export const PullToRefreshDemo: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [count, setCount] = useState(1);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const trigger = () => {
    if (timer.current !== undefined) return;
    setRefreshing(true);
    timer.current = window.setTimeout(() => {
      timer.current = undefined;
      setRefreshing(false);
      setCount((count) => count + 1);
    }, 700);
  };
  return (
    <div className="w-72 fluent-card p-3 flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold">Feed Sync #{count}</span>
        <button type="button" className="win-btn !h-7 !text-[12px]" disabled={refreshing} onClick={trigger}>
          <span className={`ficon text-[12px] ${refreshing ? 'win-ring-spin' : ''}`}>{'\uE72C'}</span>
          Refresh
        </button>
      </div>
      <div className="text-[12px] text-[var(--text-secondary)]">Updated items batch #{count}</div>
    </div>
  );
};
