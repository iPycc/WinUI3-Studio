import React from 'react';

export const ScrollViewDemo: React.FC = () => (
  <div className="w-72 h-32 fluent-card overflow-y-auto p-2.5 flex flex-col gap-1.5">
    {Array.from({ length: 10 }, (_, i) => (
      <div key={i} className="px-3 py-1.5 rounded bg-[var(--bg-layer-alt)] text-[12px]">
        ScrollView Row #{i + 1}
      </div>
    ))}
  </div>
);
