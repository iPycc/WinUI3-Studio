import React, { useState } from 'react';

export const CommandBarDemo: React.FC = () => {
  const [action, setAction] = useState('');
  return (
    <div className="flex flex-col gap-2 w-full max-w-md">
      <div className="fluent-card px-2 py-1 flex items-center justify-between">
        <div className="flex items-center gap-1">
          {[
            { l: 'New', g: '\uE710' },
            { l: 'Edit', g: '\uE70F' },
            { l: 'Share', g: '\uE72D' },
          ].map((b) => (
            <button
              key={b.l}
              type="button"
              onClick={() => setAction(b.l)}
              className="win-btn win-btn-subtle !h-8 !px-2.5 !text-[13px]"
            >
              <span className="ficon text-[13px]">{b.g}</span>
              <span>{b.l}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setAction('More')} className="win-btn win-btn-subtle !h-8 !px-2">
          <span className="ficon text-[14px]">{'\uE712'}</span>
        </button>
      </div>
      {action && <span className="text-[12px] text-[var(--text-secondary)]">Command: {action}</span>}
    </div>
  );
};
