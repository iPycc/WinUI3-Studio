import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { getVisualContent } from '../../../../utils/xamlEngine';
import type { DropHint } from '../definitions';

interface RenderPivotContext {
  node: XamlNode;
  localTabIdx: number;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  a: Record<string, string>;
  setLocalTabIdx: React.Dispatch<React.SetStateAction<number>>;
  onSelect: (id: string) => void;
  onSetDropHint: (hint: DropHint | null) => void;
  onDropAtTarget: (e: React.DragEvent, targetId: string, position: 'before' | 'after' | 'inside') => void;
  dropHint: DropHint | null;
  renderChild: (child: XamlNode) => React.JSX.Element | null;
  designMode: boolean;
}

export function renderPivot(context: RenderPivotContext) {
  const {
    node,
    localTabIdx,
    wrapSelectable,
    baseStyle,
    a,
    setLocalTabIdx,
    onSelect,
    onSetDropHint,
    onDropAtTarget,
    dropHint,
    renderChild,
    designMode,
  } = context;

  const items = node.children.filter((c) => c.tag === 'PivotItem');
  const idx = Math.min(localTabIdx, Math.max(0, items.length - 1));
  const activeItem = items[idx];
  return wrapSelectable(
    <div className="w-full" style={baseStyle}>
      {a.Title && <div className="text-[15px] font-semibold mb-1.5">{a.Title}</div>}
      <div className="flex gap-4 border-b border-[var(--stroke-divider)] mb-3">
        {items.map((it, i) => (
          <button
            key={it.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLocalTabIdx(i);
              onSelect(it.id);
            }}
            className="pb-2 bg-transparent border-0 text-[14px] cursor-pointer relative"
            style={{
              color: i === idx ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: i === idx ? 600 : 400,
            }}
          >
            {it.attrs.Header || `Pivot ${i + 1}`}
            {i === idx && (
              <span
                className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full"
                style={{ background: 'var(--accent)' }}
              />
            )}
          </button>
        ))}
      </div>
      <div
        onDragOver={(e) => {
          if (!activeItem || e.dataTransfer.types.includes('application/x-winui-panel')) return;
          e.preventDefault();
          e.stopPropagation();
          onSetDropHint({ nodeId: activeItem.id, position: 'inside' });
        }}
        onDrop={(e) => {
          if (!activeItem || e.dataTransfer.types.includes('application/x-winui-panel')) return;
          e.preventDefault();
          e.stopPropagation();
          onDropAtTarget(e, activeItem.id, 'inside');
        }}
        className="min-h-[48px] rounded-[4px]"
        style={{
          background: dropHint?.nodeId === activeItem?.id ? 'var(--accent-subtle)' : undefined,
        }}
      >
        {activeItem && activeItem.children.length > 0
          ? getVisualContent(activeItem).map(renderChild)
          : designMode && <div className="text-[12px] text-[var(--text-tertiary)] py-2">拖入组件到此 PivotItem</div>}
      </div>
    </div>,
    'w-full'
  );
}
