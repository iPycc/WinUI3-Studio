import React from 'react';

export const RadialGradientDemo: React.FC = () => (
  <div
    className="w-60 h-28 rounded-xl"
    style={{ background: 'radial-gradient(circle at center, #60CDFF 0%, var(--accent) 100%)' }}
  />
);
