import React from 'react';

export const LineDemo: React.FC = () => (
  <svg width="240" height="36" viewBox="0 0 240 36">
    <line
      x1="8"
      y1="18"
      x2="232"
      y2="18"
      stroke="var(--accent)"
      strokeWidth="3"
      strokeDasharray="6 4"
      strokeLinecap="round"
    />
  </svg>
);
