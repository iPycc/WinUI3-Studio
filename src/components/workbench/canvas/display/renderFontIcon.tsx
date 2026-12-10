import React from 'react';
import { resolveGlyph } from '../../../../utils/xamlEngine';
import { resolveBrush } from '../../canvasAppearance';

interface RenderFontIconContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  a: Record<string, string>;
  baseStyle: React.CSSProperties;
}

export function renderFontIcon(context: RenderFontIconContext) {
  const { wrapSelectable, a, baseStyle } = context;

  return wrapSelectable(
    <span
      className="ficon"
      style={{
        fontSize: Number(a.FontSize || 24),
        color: resolveBrush(a.Foreground) || 'var(--text-primary)',
        ...baseStyle,
      }}
    >
      {resolveGlyph(a.Glyph)}
    </span>
  );
}
