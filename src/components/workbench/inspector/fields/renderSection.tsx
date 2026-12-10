import React from 'react';

interface RenderSectionContext {
  openSec: {
    component: boolean;
    layout: boolean;
    events: boolean;
    appearance: boolean;
    typography: boolean;
    extra: boolean;
    outline: boolean;
  };
  setOpenSec: React.Dispatch<
    React.SetStateAction<{
      component: boolean;
      layout: boolean;
      events: boolean;
      appearance: boolean;
      typography: boolean;
      extra: boolean;
      outline: boolean;
    }>
  >;
}

export function renderSection(
  context: RenderSectionContext,
  key: keyof RenderSectionContext['openSec'],
  title: string,
  children: React.ReactNode
) {
  const { openSec, setOpenSec } = context;

  return (
    <div className="shrink-0 rounded-[6px] border border-[var(--stroke-card)] bg-[var(--bg-layer-alt)] overflow-hidden">
      <button
        type="button"
        data-testid={`inspector-section-${key}`}
        onClick={() => setOpenSec((s) => ({ ...s, [key]: !s[key] }))}
        className="w-full px-2.5 py-1.5 bg-[var(--bg-card-secondary)] border-0 flex items-center justify-between text-[11.5px] font-semibold text-[var(--text-primary)] cursor-pointer hover:bg-[var(--bg-subtle-hover)]"
      >
        <span>{title}</span>
        <span className="ficon text-[9px] text-[var(--text-secondary)]">{openSec[key] ? '\uE70E' : '\uE70D'}</span>
      </button>
      {openSec[key] && (
        <div className="p-2.5 flex flex-col gap-2.5 border-t border-[var(--stroke-divider)]">{children}</div>
      )}
    </div>
  );
}
