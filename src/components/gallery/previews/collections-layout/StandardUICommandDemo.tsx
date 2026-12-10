import React, { useState } from 'react';

export const StandardUICommandDemo: React.FC = () => {
  const [fired, setFired] = useState('');
  return (
    <div className="flex items-center gap-2">
      <button type="button" className="win-btn" onClick={() => setFired('StandardUICommand.Copy (Ctrl+C)')}>
        <span className="ficon text-[13px]">{'\uE8C8'}</span> Copy
      </button>
      <button type="button" className="win-btn" onClick={() => setFired('StandardUICommand.Delete (Del)')}>
        <span className="ficon text-[13px]">{'\uE74D'}</span> Delete
      </button>
      {fired && <span className="text-[12px] text-[var(--text-secondary)]">{fired}</span>}
    </div>
  );
};
