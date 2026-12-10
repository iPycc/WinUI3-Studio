import React from 'react';

export const ShapeDemo: React.FC = () => (
  <div className="flex items-center gap-4">
    <div className="w-12 h-12 rounded-lg" style={{ background: 'var(--accent)' }} />
    <div className="w-12 h-12 rounded-full bg-[#00B7C3]" />
    <svg width="48" height="48" viewBox="0 0 48 48">
      <polygon points="24,4 46,44 2,44" fill="#6B69D6" />
    </svg>
  </div>
);
