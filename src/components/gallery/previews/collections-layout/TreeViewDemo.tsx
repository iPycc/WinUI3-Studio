import React, { useState } from 'react';

export const TreeViewDemo: React.FC = () => {
  const [open, setOpen] = useState(true);
  const [sel, setSel] = useState('MainWindow.xaml');
  return (
    <div className="w-64 fluent-card p-2 text-[13px]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-2 px-2 py-1.5 rounded bg-transparent border-0 text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
      >
        <span className="ficon text-[10px]">{open ? '\uE70D' : '\uE76C'}</span>
        <span className="ficon text-[14px] text-[var(--accent-text)]">{'\uE8B7'}</span>
        <span className="font-medium">WinUIApp</span>
      </button>
      {open && (
        <div className="pl-6 flex flex-col gap-0.5 mt-0.5">
          {['MainWindow.xaml', 'App.xaml', 'Package.appxmanifest'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setSel(f)}
              className="flex items-center gap-2 px-2 py-1 rounded bg-transparent border-0 text-left text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
              style={{ background: sel === f ? 'var(--bg-subtle-selected)' : undefined }}
            >
              <span className="ficon text-[13px] text-[var(--text-secondary)]">{'\uE8A5'}</span>
              <span>{f}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
