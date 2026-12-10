import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderMenuBarContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  node: XamlNode;
  onSelect: (id: string) => void;
  designMode: boolean;
  selectedId: string | null;
}

export function renderMenuBar(context: RenderMenuBarContext) {
  const { wrapSelectable, baseStyle, node, onSelect, designMode, selectedId } = context;

  return wrapSelectable(
    <div
      className="inline-flex items-center gap-1 px-1.5 py-1 rounded-[6px] bg-[var(--bg-card)] border border-[var(--stroke-card)]"
      style={baseStyle}
    >
      {node.children.map((m) => (
        <button
          key={m.id}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(m.id);
          }}
          className="win-btn win-btn-subtle !h-7 !px-2.5 !text-[13px]"
          style={{ outline: designMode && selectedId === m.id ? '1.5px solid var(--accent)' : undefined }}
        >
          {m.attrs.Title || 'Menu'}
        </button>
      ))}
    </div>
  );
}
