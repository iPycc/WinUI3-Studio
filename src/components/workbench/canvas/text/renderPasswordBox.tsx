import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderPasswordBoxContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  a: Record<string, string>;
  baseStyle: React.CSSProperties;
  onSelect: (id: string) => void;
  node: XamlNode;
}

export function renderPasswordBox(context: RenderPasswordBoxContext) {
  const { wrapSelectable, a, baseStyle, onSelect, node } = context;

  return wrapSelectable(
    <div className="flex flex-col gap-1" style={{ width: Number(a.Width || 240), maxWidth: '100%', ...baseStyle }}>
      {a.Header && <span className="text-[12.5px]">{a.Header}</span>}
      <input
        type="password"
        placeholder={a.PlaceholderText || 'Enter password'}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
        }}
        className="win-input w-full"
      />
    </div>
  );
}
