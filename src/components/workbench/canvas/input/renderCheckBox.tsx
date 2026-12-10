import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderCheckBoxContext {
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

export function renderCheckBox(context: RenderCheckBoxContext) {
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
      className="flex items-center gap-2 bg-transparent border-0 p-0 text-[14px] text-[var(--text-primary)] cursor-pointer"
      style={baseStyle}
    >
      <span
        className="w-[18px] h-[18px] rounded-[4px] flex items-center justify-center transition-colors shrink-0"
        style={{
          background: checked ? 'var(--accent)' : 'transparent',
          border: checked ? '1px solid var(--accent)' : '1.5px solid var(--stroke-strong)',
          color: 'var(--accent-on)',
        }}
      >
        {checked && <span className="ficon text-[11px]">{'\uE73E'}</span>}
      </span>
      <span>{a.Content || 'CheckBox'}</span>
    </button>
  );
}
