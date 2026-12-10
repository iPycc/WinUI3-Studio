import React, { useState } from 'react';

export const SemanticZoomDemo: React.FC = () => {
  const [zoomedOut, setZoomedOut] = useState(false);
  return (
    <div className="w-72 fluent-card p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[12px] font-semibold">{zoomedOut ? 'ZoomedOut Index' : 'ZoomedIn List'}</span>
        <button type="button" className="win-btn !h-6 !px-2 !text-[11px]" onClick={() => setZoomedOut((z) => !z)}>
          Toggle Zoom
        </button>
      </div>
      {zoomedOut ? (
        <div className="grid grid-cols-4 gap-1.5">
          {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setZoomedOut(false)}
              className="h-9 rounded bg-[var(--accent-subtle)] text-[var(--accent-text)] font-semibold border-0 cursor-pointer"
            >
              {g}
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-1 text-[12px]">
          <div className="px-2 py-1 rounded bg-[var(--bg-layer-alt)]">A — AcrylicBrush</div>
          <div className="px-2 py-1 rounded bg-[var(--bg-layer-alt)]">B — BreadcrumbBar</div>
          <div className="px-2 py-1 rounded bg-[var(--bg-layer-alt)]">C — ContentDialog</div>
        </div>
      )}
    </div>
  );
};
