import React, { useId, useRef, useState } from 'react';

export const TabViewDemo: React.FC = () => {
  const [tabs, setTabs] = useState([
    { id: 1, title: 'MainWindow.xaml' },
    { id: 2, title: 'App.xaml' },
  ]);
  const [active, setActive] = useState(1);
  const nextId = useRef(3);
  const groupId = useId();
  const addTab = () => {
    const id = nextId.current++;
    setTabs((t) => [...t, { id, title: `Page${id}.xaml` }]);
    setActive(id);
  };
  const closeTab = (id: number) => {
    if (tabs.length <= 1) return;
    const next = tabs.filter((t) => t.id !== id);
    setTabs(next);
    if (active === id) setActive(next[0].id);
  };
  return (
    <div className="w-full max-w-lg fluent-card overflow-hidden">
      <div
        role="tablist"
        aria-label="Documents"
        className="flex items-end gap-1 px-2 pt-2 bg-[var(--bg-layer-alt)] border-b border-[var(--stroke-divider)]"
      >
        {tabs.map((t) => {
          const isAct = t.id === active;
          return (
            <div
              key={t.id}
              role="presentation"
              className="flex items-center gap-2 px-3 py-1.5 rounded-t-md text-[12px] cursor-pointer border border-b-0 transition-colors"
              style={{
                background: isAct ? 'var(--bg-solid)' : 'transparent',
                borderColor: isAct ? 'var(--stroke-card)' : 'transparent',
                color: isAct ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              <button
                id={`${groupId}-${t.id}`}
                type="button"
                role="tab"
                aria-selected={isAct}
                aria-controls={`${groupId}-panel`}
                tabIndex={isAct ? 0 : -1}
                className="flex items-center gap-2 p-0 border-0 bg-transparent text-inherit cursor-pointer"
                onClick={() => setActive(t.id)}
                onKeyDown={(event) => {
                  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
                  event.preventDefault();
                  const index = tabs.indexOf(t);
                  const offset = event.key === 'ArrowLeft' ? -1 : 1;
                  const target =
                    event.key === 'Home'
                      ? tabs[0]
                      : event.key === 'End'
                        ? tabs.at(-1)!
                        : tabs[(index + offset + tabs.length) % tabs.length];
                  setActive(target.id);
                  document.getElementById(`${groupId}-${target.id}`)?.focus();
                }}
              >
                <span aria-hidden="true" className="ficon text-[12px]">
                  {'\uE8A5'}
                </span>
                {t.title}
              </button>
              <button
                type="button"
                aria-label={`Close ${t.title}`}
                disabled={tabs.length <= 1}
                onClick={() => {
                  const target = active === t.id ? tabs.find((item) => item.id !== t.id)?.id : active;
                  if (target) document.getElementById(`${groupId}-${target}`)?.focus();
                  closeTab(t.id);
                }}
                className="w-4 h-4 rounded flex items-center justify-center bg-transparent border-0 text-[var(--text-tertiary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
              >
                <span className="ficon text-[8px]">{'\uE711'}</span>
              </button>
            </div>
          );
        })}
        <button
          type="button"
          onClick={addTab}
          className="w-7 h-7 mb-0.5 rounded flex items-center justify-center bg-transparent border-0 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
          title="New Tab"
        >
          <span className="ficon text-[11px]">{'\uE710'}</span>
        </button>
      </div>
      <div
        role="tabpanel"
        id={`${groupId}-panel`}
        aria-labelledby={`${groupId}-${active}`}
        className="p-4 text-[13px] text-[var(--text-secondary)]"
      >
        Active: <strong className="text-[var(--text-primary)]">{tabs.find((t) => t.id === active)?.title}</strong>
      </div>
    </div>
  );
};
