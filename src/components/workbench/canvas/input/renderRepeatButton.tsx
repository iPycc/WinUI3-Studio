import React from 'react';

interface RenderRepeatButtonContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  a: Record<string, string>;
}

export function renderRepeatButton(context: RenderRepeatButtonContext) {
  const { wrapSelectable, baseStyle, a } = context;

  return wrapSelectable(
    <button type="button" className="win-btn" style={baseStyle}>
      {a.Content || 'RepeatButton'}
    </button>
  );
}
