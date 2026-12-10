import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { inlineContent } from '../../canvasAppearance';

interface RenderTextBlockContext {
  a: Record<string, string>;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  node: XamlNode;
}

export function renderTextBlock(context: RenderTextBlockContext) {
  const { a, wrapSelectable, baseStyle, node } = context;

  const st = a.Style || '';
  const size = st.includes('Display')
    ? 44
    : st.includes('TitleLarge')
      ? 34
      : st.includes('Title')
        ? 26
        : st.includes('Subtitle')
          ? 19
          : st.includes('Caption')
            ? 12
            : Number(a.FontSize || 14);
  const weight = st.includes('Title') || st.includes('Subtitle') || a.FontWeight === 'SemiBold' ? 600 : 400;
  return wrapSelectable(
    <div
      style={{
        fontSize: size,
        fontWeight: weight,
        ...baseStyle,
        ...(a['xml:space'] === 'preserve' && { whiteSpace: 'pre-wrap' }),
      }}
    >
      {a.Text ?? (node.children.length || node.text !== undefined ? inlineContent(node) : '')}
    </div>
  );
}
