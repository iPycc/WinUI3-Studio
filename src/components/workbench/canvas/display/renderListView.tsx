import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { getVisualContent } from '../../../../utils/xamlEngine';
import type { DropHint } from '../definitions';

interface RenderListViewContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  node: XamlNode;
  onSelect: (id: string) => void;
  onSetDropHint: (hint: DropHint | null) => void;
  onDropAtTarget: (e: React.DragEvent, targetId: string, position: 'before' | 'after' | 'inside') => void;
  designMode: boolean;
  selectedId: string | null;
  dropHint: DropHint | null;
  renderChild: (child: XamlNode) => React.JSX.Element | null;
}

export function renderListView(context: RenderListViewContext) {
  const {
    wrapSelectable,
    baseStyle,
    node,
    onSelect,
    onSetDropHint,
    onDropAtTarget,
    designMode,
    selectedId,
    dropHint,
    renderChild,
  } = context;

  return wrapSelectable(
    <div className="w-full fluent-card p-1.5 flex flex-col gap-1" style={baseStyle}>
      {node.children.map((it) =>
        it.tag === 'ListViewItem' ? (
          <div
            key={it.id}
            tabIndex={0}
            aria-label={it.attrs.Content || it.tag}
            onKeyDown={(event) => {
              if (event.currentTarget === event.target && ['Enter', ' '].includes(event.key)) {
                event.preventDefault();
                event.stopPropagation();
                onSelect(it.id);
              }
            }}
            onClick={(e) => {
              e.stopPropagation();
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
            className="w-full text-left px-2.5 py-1.5 rounded-[4px] text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
            style={{
              outline: designMode && selectedId === it.id ? '1.5px solid var(--accent)' : undefined,
              background: dropHint?.nodeId === it.id ? 'var(--accent-subtle)' : undefined,
            }}
          >
            {getVisualContent(it).length > 0
              ? getVisualContent(it).map(renderChild)
              : it.attrs.Content || it.text || 'ListViewItem'}
          </div>
        ) : (
          renderChild(it)
        )
      )}
    </div>,
    'w-full'
  );
}
