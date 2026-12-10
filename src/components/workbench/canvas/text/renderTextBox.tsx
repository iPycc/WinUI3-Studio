import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderTextBoxContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  a: Record<string, string>;
  baseStyle: React.CSSProperties;
  onSelect: (id: string) => void;
  node: XamlNode;
  onUpdateAttrs: (id: string, patch: Record<string, string>) => void;
}

export function renderTextBox(context: RenderTextBoxContext) {
  const { wrapSelectable, a, baseStyle, onSelect, node, onUpdateAttrs } = context;

  return wrapSelectable(
    <div className="flex flex-col gap-1" style={{ width: Number(a.Width || 260), maxWidth: '100%', ...baseStyle }}>
      {a.Header && <span className="win-control-header">{a.Header}</span>}
      <input
        type="text"
        value={a.Text || ''}
        placeholder={a.PlaceholderText || ''}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
        }}
        onChange={(e) => onUpdateAttrs(node.id, { Text: e.target.value })}
        className="win-input w-full"
      />
    </div>
  );
}
