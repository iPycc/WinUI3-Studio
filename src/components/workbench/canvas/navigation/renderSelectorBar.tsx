import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { resolveGlyph } from '../../../../utils/xamlEngine';
import type { DropHint } from '../definitions';

interface RenderSelectorBarContext {
  node: XamlNode;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  designMode: boolean;
  selectedId: string | null;
  onSwitchSelectorPage: (selectorBarId: string, activeItemId: string) => void;
  onSelect: (id: string) => void;
  onSetDropHint: (hint: DropHint | null) => void;
  onDropAtTarget: (e: React.DragEvent, targetId: string, position: 'before' | 'after' | 'inside') => void;
  dropHint: DropHint | null;
}

export function renderSelectorBar(context: RenderSelectorBarContext) {
  const {
    node,
    wrapSelectable,
    baseStyle,
    designMode,
    selectedId,
    onSwitchSelectorPage,
    onSelect,
    onSetDropHint,
    onDropAtTarget,
    dropHint,
  } = context;

  const items = node.children.filter((c) => c.tag === 'SelectorBarItem');
  const selectedItem = items.find((c) => c.attrs.IsSelected === 'True') || items[0];
  return wrapSelectable(
    <div className="inline-flex items-center gap-1 border-b border-[var(--stroke-divider)]" style={baseStyle}>
      {items.map((it) => {
        const act = selectedItem?.id === it.id;
        const isItemSel = designMode && selectedId === it.id;
        return (
          <button
            key={it.id}
            type="button"
            data-testid="xaml-node-SelectorBarItem"
            onClick={(e) => {
              e.stopPropagation();
              onSwitchSelectorPage(node.id, it.id);
              onSelect(it.id);
            }}
            onDragOver={(e) => {
              if (e.dataTransfer.types.includes('application/x-winui-panel')) return;
              e.preventDefault();
              e.stopPropagation();
              onSetDropHint({ nodeId: it.id, position: 'inside' });
            }}
            onDrop={(e) => {
              if (e.dataTransfer.types.includes('application/x-winui-panel')) return;
              e.preventDefault();
              e.stopPropagation();
              onDropAtTarget(e, it.id, 'inside');
            }}
            className="relative flex items-center gap-1.5 px-3 py-1.5 bg-transparent border-0 text-[13px] cursor-pointer rounded-[4px]"
            style={{
              color: act ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: act ? 600 : 400,
              outline: isItemSel ? '1.5px solid var(--accent)' : undefined,
              background: dropHint?.nodeId === it.id ? 'var(--accent-subtle)' : undefined,
            }}
          >
            {it.attrs.Icon && <span className="ficon text-[12px]">{resolveGlyph(it.attrs.Icon)}</span>}
            <span>{it.attrs.Text || 'Item'}</span>
            {act && (
              <span
                className="absolute left-2 right-2 bottom-0 h-[2.5px] rounded-full"
                style={{ background: 'var(--accent)' }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
