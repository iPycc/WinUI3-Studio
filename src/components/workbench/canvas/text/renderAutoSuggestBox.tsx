import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderAutoSuggestBoxContext {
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

export function renderAutoSuggestBox(context: RenderAutoSuggestBoxContext) {
  const { wrapSelectable, a, baseStyle, onSelect, node, onUpdateAttrs } = context;

  return wrapSelectable(
    <div
      className="relative flex items-center"
      style={{ width: Number(a.Width || 260), maxWidth: '100%', ...baseStyle }}
    >
      <input
        type="text"
        value={a.Text || ''}
        placeholder={a.PlaceholderText || 'Search...'}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
        }}
        onChange={(e) => onUpdateAttrs(node.id, { Text: e.target.value })}
        className="win-input w-full !pr-8"
      />
      <span className="ficon text-[12px] absolute right-2.5 text-[var(--text-tertiary)] pointer-events-none">
        {'\uE721'}
      </span>
    </div>
  );
}
