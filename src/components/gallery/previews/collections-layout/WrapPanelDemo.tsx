import React from 'react';

export const WrapPanelDemo: React.FC = () => (
  <div className="flex flex-wrap gap-2 max-w-xs p-3 fluent-card">
    {['Fluent', 'WinUI 3', 'XAML', 'Mica', 'Acrylic', 'DirectWrite', 'WinRT'].map((tag) => (
      <span
        key={tag}
        className="px-2.5 py-1 rounded-full text-[12px] bg-[var(--accent-subtle)] text-[var(--accent-text)] font-medium"
      >
        {tag}
      </span>
    ))}
  </div>
);
