import React from 'react';

interface RenderInfoBadgeContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  a: Record<string, string>;
}

export function renderInfoBadge(context: RenderInfoBadgeContext) {
  const { wrapSelectable, baseStyle, a } = context;

  return wrapSelectable(
    <span
      className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-semibold"
      style={{ background: 'var(--accent)', color: 'var(--accent-on)', ...baseStyle }}
    >
      {a.Value || '1'}
    </span>
  );
}
