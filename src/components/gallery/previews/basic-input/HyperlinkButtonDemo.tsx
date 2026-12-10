import React from 'react';

export const HyperlinkButtonDemo: React.FC = () => (
  <div className="flex flex-wrap items-center gap-4">
    <a
      href="https://learn.microsoft.com/windows/apps/winui/winui3/"
      target="_blank"
      rel="noreferrer"
      className="win-btn win-btn-subtle !text-[var(--accent-text)] no-underline hover:underline"
    >
      Microsoft WinUI 3 Docs
    </a>
    <button type="button" className="win-btn win-btn-subtle !text-[var(--accent-text)]">
      Navigate to Settings
    </button>
  </div>
);
