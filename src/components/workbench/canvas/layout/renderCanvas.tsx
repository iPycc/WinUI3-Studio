import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderCanvasContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  contentChildren: XamlNode[];
  renderChild: (child: XamlNode) => React.JSX.Element | null;
}

export function renderCanvas(context: RenderCanvasContext) {
  const { wrapSelectable, baseStyle, contentChildren, renderChild } = context;

  return wrapSelectable(
    <div className="relative" style={baseStyle}>
      {contentChildren.map(renderChild)}
    </div>
  );
}
