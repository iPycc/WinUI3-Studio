import React, { useState } from 'react';

export const ItemsRepeaterDemo: React.FC = () => {
  const [layout, setLayout] = useState<'grid' | 'stack'>('grid');
  return (
    <div className="flex flex-col gap-3 w-80">
      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => setLayout('grid')}
          className={`win-btn !h-7 !text-[12px] ${layout === 'grid' ? 'win-btn-accent' : ''}`}
        >
          UniformGrid
        </button>
        <button
          type="button"
          onClick={() => setLayout('stack')}
          className={`win-btn !h-7 !text-[12px] ${layout === 'stack' ? 'win-btn-accent' : ''}`}
        >
          StackLayout
        </button>
      </div>
      <div className={layout === 'grid' ? 'grid grid-cols-3 gap-2' : 'flex flex-col gap-1.5'}>
        {['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta'].map((item) => (
          <div key={item} className="px-3 py-2 rounded-md fluent-card text-[13px] text-center">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};
