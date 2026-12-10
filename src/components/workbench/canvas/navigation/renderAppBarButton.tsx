import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderAppBarButtonContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  handleSelect: (e: React.MouseEvent) => void;
  baseStyle: React.CSSProperties;
  iconOf: (item: XamlNode) => string;
  node: XamlNode;
  a: Record<string, string>;
}

export function renderAppBarButton(context: RenderAppBarButtonContext) {
  const { wrapSelectable, handleSelect, baseStyle, iconOf, node, a } = context;

  return wrapSelectable(
    <button
      type="button"
      onClick={handleSelect}
      className="win-btn win-btn-subtle !h-12 !px-3 flex-col !gap-1"
      style={baseStyle}
    >
      <span className="ficon text-[15px]">{iconOf(node)}</span>
      <span className="text-[11px]">{a.Label || 'Action'}</span>
    </button>
  );
}
