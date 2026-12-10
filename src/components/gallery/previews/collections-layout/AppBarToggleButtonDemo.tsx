import React, { useState } from 'react';

export const AppBarToggleButtonDemo: React.FC = () => {
  const [on, setOn] = useState(true);
  return (
    <button
      type="button"
      onClick={() => setOn((v) => !v)}
      className={`win-btn !h-12 !px-3 flex-col !gap-1 ${on ? 'win-btn-accent' : ''}`}
    >
      <span className="ficon text-[16px]">{'\uE8B1'}</span>
      <span className="text-[11px]">Shuffle</span>
    </button>
  );
};
