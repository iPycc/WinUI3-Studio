import React from 'react';

interface RenderBreadcrumbBarContext {
  a: Record<string, string>;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
}

export function renderBreadcrumbBar(context: RenderBreadcrumbBarContext) {
  const { a, wrapSelectable, baseStyle } = context;

  const items = (a.Items || 'Home,Page')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return wrapSelectable(
    <div className="flex items-center gap-1 flex-wrap" style={baseStyle}>
      {items.map((seg, i) => (
        <React.Fragment key={i}>
          <span className="text-[13.5px] px-1" style={{ fontWeight: i === items.length - 1 ? 600 : 400 }}>
            {seg}
          </span>
          {i < items.length - 1 && <span className="ficon text-[9px] text-[var(--text-tertiary)]">{'\uE76C'}</span>}
        </React.Fragment>
      ))}
    </div>
  );
}
