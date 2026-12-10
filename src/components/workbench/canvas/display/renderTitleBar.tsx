import React from 'react';

interface RenderTitleBarContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  a: Record<string, string>;
}

export function renderTitleBar(context: RenderTitleBarContext) {
  const { wrapSelectable, baseStyle, a } = context;

  return wrapSelectable(
    <div
      className="w-full h-10 px-3 rounded-[6px] bg-[var(--bg-card)] border border-[var(--stroke-card)] flex items-center justify-between"
      style={baseStyle}
    >
      <div className="flex items-center gap-2 text-[13px]">
        {a.IsBackButtonVisible === 'True' && <span className="ficon text-[11px]">{'\uE72B'}</span>}
        <span className="font-semibold">{a.Title || 'TitleBar'}</span>
        {a.Subtitle && <span className="text-[12px] text-[var(--text-secondary)]">{a.Subtitle}</span>}
      </div>
      <div className="flex items-center gap-3 text-[10px] text-[var(--text-secondary)]">
        <span className="ficon">{'\uE921'}</span>
        <span className="ficon">{'\uE922'}</span>
        <span className="ficon">{'\uE8BB'}</span>
      </div>
    </div>,
    'w-full'
  );
}
