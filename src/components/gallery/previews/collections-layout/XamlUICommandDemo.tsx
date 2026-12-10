import React, { useState } from 'react';

export const XamlUICommandDemo: React.FC = () => {
  const [n, setN] = useState(0);
  return (
    <div className="flex items-center gap-3">
      <button type="button" className="win-btn win-btn-accent" onClick={() => setN((c) => c + 1)}>
        <span className="ficon text-[13px]">{'\uE895'}</span> Sync Workspace
      </button>
      {n > 0 && <span className="text-[12px] text-[var(--text-secondary)]">Synced × {n}</span>}
    </div>
  );
};
