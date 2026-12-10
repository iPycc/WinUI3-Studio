import React from 'react';

export const KeyboardAccelDemo: React.FC = () => (
  <div className="flex items-center gap-2">
    <button type="button" className="win-btn">
      <span>Save</span>
      <kbd className="text-[11px] px-1.5 py-0.5 rounded bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)] font-mono">
        Ctrl+S
      </kbd>
    </button>
  </div>
);
