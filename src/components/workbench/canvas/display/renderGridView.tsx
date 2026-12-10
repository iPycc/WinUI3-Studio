import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { getVisualContent } from '../../../../utils/xamlEngine';
import type { DropHint } from '../definitions';

interface RenderGridViewContext {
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

export function renderGridView(context: RenderGridViewContext) {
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
    <div className="grid grid-cols-3 gap-2 w-full" style={baseStyle}>
      {node.children.map((it) =>
        it.tag === 'GridViewItem' ? (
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
            className="min-h-[64px] p-2 rounded-[6px] fluent-card text-[13px] text-[var(--text-primary)] cursor-pointer hover:border-[var(--accent)] flex items-center justify-center"
            style={{
              outline: designMode && selectedId === it.id ? '1.5px solid var(--accent)' : undefined,
              background: dropHint?.nodeId === it.id ? 'var(--accent-subtle)' : undefined,
            }}
          >
            {getVisualContent(it).length > 0 ? getVisualContent(it).map(renderChild) : it.attrs.Content || 'Tile'}
          </div>
        ) : (
          renderChild(it)
        )
      )}
    </div>,
    'w-full'
  );
}
