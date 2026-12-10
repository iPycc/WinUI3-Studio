import React, { useState } from 'react';

export const MenuBarDemo: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menus: Record<string, string[]> = {
    File: ['New', 'Open...', 'Save', 'Exit'],
    Edit: ['Undo', 'Redo', 'Cut', 'Copy'],
    View: ['Zoom In', 'Zoom Out', 'Full Screen'],
  };
  return (
    <div className="w-72 fluent-card px-1.5 py-1 flex items-center gap-1 relative">
      {Object.keys(menus).map((m) => (
        <div key={m} className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === m ? null : m)}
            className="win-btn win-btn-subtle !h-7 !px-2.5 !text-[13px]"
          >
            {m}
          </button>
          {openMenu === m && (
            <div
              className="absolute left-0 top-9 w-36 py-1 rounded-lg fluent-acrylic z-30"
              style={{ boxShadow: 'var(--shadow-flyout)' }}
            >
              {menus[m].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setOpenMenu(null)}
                  className="w-full text-left px-3 py-1.5 text-[12px] bg-transparent border-0 text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
