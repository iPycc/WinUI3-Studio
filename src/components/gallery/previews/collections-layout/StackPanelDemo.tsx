import React, { useState } from 'react';

export const StackPanelDemo: React.FC = () => {
  const [horiz, setHoriz] = useState(true);
  return (
    <div className="flex flex-col gap-3 items-start">
      <button type="button" className="win-btn !h-7 !text-[12px]" onClick={() => setHoriz((h) => !h)}>
        Orientation: {horiz ? 'Horizontal' : 'Vertical'}
      </button>
      <div className={`flex gap-2 ${horiz ? 'flex-row' : 'flex-col'}`}>
        <span className="win-btn">First</span>
        <span className="win-btn">Second</span>
        <span className="win-btn win-btn-accent">Third</span>
      </div>
    </div>
  );
};
