import React, { useState } from 'react';

export const ScrollViewerDemo: React.FC = () => {
  const [zoom, setZoom] = useState(1);
  return (
    <div className="flex flex-col gap-2 items-center">
      <div className="w-72 h-28 fluent-card overflow-auto flex items-center justify-center">
        <div
          className="px-6 py-4 rounded-lg text-white font-semibold transition-transform"
          style={{ background: 'var(--accent)', transform: `scale(${zoom})` }}
        >
          Zoom {Math.round(zoom * 100)}%
        </div>
      </div>
      <input
        type="range"
        min={0.6}
        max={1.6}
        step={0.1}
        value={zoom}
        onChange={(e) => setZoom(Number(e.target.value))}
        className="w-44 accent-[var(--accent)]"
      />
    </div>
  );
};
