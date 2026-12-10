import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderExpanderContext {
  a: Record<string, string>;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  onSelect: (id: string) => void;
  node: XamlNode;
  onUpdateAttrs: (id: string, patch: Record<string, string>) => void;
  contentChildren: XamlNode[];
  renderChild: (child: XamlNode) => React.JSX.Element | null;
  designMode: boolean;
}

export function renderExpander(context: RenderExpanderContext) {
  const { a, wrapSelectable, baseStyle, onSelect, node, onUpdateAttrs, contentChildren, renderChild, designMode } =
    context;

  const expanded = a.IsExpanded !== 'False';
  return wrapSelectable(
    <div className="fluent-card overflow-hidden w-full" style={baseStyle}>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
          onUpdateAttrs(node.id, { IsExpanded: expanded ? 'False' : 'True' });
        }}
        className="w-full px-4 py-2.5 bg-transparent border-0 flex items-center justify-between text-[14px] font-medium text-[var(--text-primary)] cursor-pointer hover:bg-[var(--bg-subtle-hover)]"
      >
        <span>{a.Header || 'Expander'}</span>
        <span className="ficon text-[10px] text-[var(--text-secondary)]">{expanded ? '\uE70E' : '\uE70D'}</span>
      </button>
      {expanded && (
        <div className="p-3.5 border-t border-[var(--stroke-divider)] bg-[var(--bg-layer-alt)] flex flex-col gap-2">
          {contentChildren.length > 0
            ? contentChildren.map(renderChild)
            : designMode && <span className="text-[11.5px] text-[var(--text-tertiary)]">拖入展开内容</span>}
        </div>
      )}
    </div>,
    'w-full'
  );
}
