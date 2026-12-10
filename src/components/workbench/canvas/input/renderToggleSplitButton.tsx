import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderToggleSplitButtonContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  a: Record<string, string>;
  node: XamlNode;
}

export function renderToggleSplitButton(context: RenderToggleSplitButtonContext) {
  const { wrapSelectable, baseStyle, a, node } = context;

  return wrapSelectable(
    <div className="inline-flex" style={baseStyle}>
      <button
        type="button"
        className={`win-btn !rounded-r-none !border-r-0 ${a.IsChecked === 'True' ? 'win-btn-accent' : ''}`}
      >
        {a.Content || node.tag}
      </button>
      <button
        type="button"
        className={`win-btn !rounded-l-none !px-2 ${a.IsChecked === 'True' ? 'win-btn-accent' : ''}`}
      >
        <span className="ficon text-[10px]">{'\uE70D'}</span>
      </button>
    </div>
  );
}
