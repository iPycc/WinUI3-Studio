import React from 'react';

interface RenderProgressRingContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  a: Record<string, string>;
  baseStyle: React.CSSProperties;
}

export function renderProgressRing(context: RenderProgressRingContext) {
  const { wrapSelectable, a, baseStyle } = context;

  return wrapSelectable(
    <svg
      width="32"
      height="32"
      viewBox="0 0 40 40"
      className={a.IsActive !== 'False' ? 'win-ring-spin' : ''}
      style={baseStyle}
    >
      <circle cx="20" cy="20" r="15" fill="none" stroke="var(--stroke-divider)" strokeWidth="4" />
      <circle
        cx="20"
        cy="20"
        r="15"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="34 100"
      />
    </svg>
  );
}
