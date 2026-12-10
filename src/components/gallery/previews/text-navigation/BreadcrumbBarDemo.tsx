import React, { useState } from 'react';

export const BreadcrumbBarDemo: React.FC = () => {
  const initial = ['Home', 'Projects', 'WinUI3App', 'Views', 'MainPage.xaml'];
  const [path, setPath] = useState(initial);
  return (
    <div className="flex items-center gap-1 flex-wrap">
      {path.map((seg, i) => (
        <React.Fragment key={seg}>
          <button
            type="button"
            onClick={() => setPath(path.slice(0, i + 1))}
            className="win-btn win-btn-subtle !h-7 !px-2 !text-[13px]"
            style={{ fontWeight: i === path.length - 1 ? 600 : 400 }}
          >
            {seg}
          </button>
          {i < path.length - 1 && <span className="ficon text-[10px] text-[var(--text-tertiary)]">{'\uE76C'}</span>}
        </React.Fragment>
      ))}
      {path.length < initial.length && (
        <button type="button" onClick={() => setPath(initial)} className="win-btn !h-6 !px-2 !text-[11px] ml-2">
          Reset
        </button>
      )}
    </div>
  );
};
