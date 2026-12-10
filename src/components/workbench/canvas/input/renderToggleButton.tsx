import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderToggleButtonContext {
  a: Record<string, string>;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  onSelect: (id: string) => void;
  node: XamlNode;
  onUpdateAttrs: (id: string, patch: Record<string, string>) => void;
  baseStyle: React.CSSProperties;
}

export function renderToggleButton(context: RenderToggleButtonContext) {
  const { a, wrapSelectable, onSelect, node, onUpdateAttrs, baseStyle } = context;

  const checked = a.IsChecked === 'True';
  return wrapSelectable(
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onSelect(node.id);
        onUpdateAttrs(node.id, { IsChecked: checked ? 'False' : 'True' });
      }}
      className={`win-btn ${checked ? 'win-btn-accent' : ''}`}
      style={baseStyle}
    >
      {a.Content || 'ToggleButton'}
    </button>
  );
}
