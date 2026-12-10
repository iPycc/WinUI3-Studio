import React, { useState } from 'react';

export const AnimatedIconDemo: React.FC = () => {
  const [rot, setRot] = useState(0);
  return (
    <button type="button" className="win-btn" onClick={() => setRot((r) => r + 90)}>
      <span className="ficon text-[16px] transition-transform duration-300" style={{ transform: `rotate(${rot}deg)` }}>
        {'\uE713'}
      </span>
      <span>Settings (Click)</span>
    </button>
  );
};
