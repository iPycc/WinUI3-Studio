import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { getVisualContent } from '../../../../utils/xamlEngine';
import type { DropHint } from '../definitions';

interface RenderTabViewContext {
  node: XamlNode;
  localTabIdx: number;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  isRoot: boolean;
  baseStyle: React.CSSProperties;
  designMode: boolean;
  selectedId: string | null;
  setLocalTabIdx: React.Dispatch<React.SetStateAction<number>>;
  onSelect: (id: string) => void;
  onSetDropHint: (hint: DropHint | null) => void;
  onDropAtTarget: (e: React.DragEvent, targetId: string, position: 'before' | 'after' | 'inside') => void;
  dropHint: DropHint | null;
  renderChild: (child: XamlNode) => React.JSX.Element | null;
}

export function renderTabView(context: RenderTabViewContext) {
  const {
    node,
    localTabIdx,
    wrapSelectable,
    isRoot,
    baseStyle,
    designMode,
    selectedId,
    setLocalTabIdx,
    onSelect,
    onSetDropHint,
    onDropAtTarget,
    dropHint,
    renderChild,
  } = context;

  const tabs = node.children.filter((c) => c.tag === 'TabViewItem');
  const idx = Math.min(localTabIdx, Math.max(0, tabs.length - 1));
  const activeTab = tabs[idx];
  return wrapSelectable(
    <div
      className={`flex flex-col w-full overflow-hidden ${isRoot ? 'h-full' : 'min-h-[180px] rounded-lg border border-[var(--stroke-card)]'}`}
      style={baseStyle}
    >
      <div className="flex items-end gap-1 px-2 pt-2 bg-[var(--bg-mica)] border-b border-[var(--stroke-divider)] overflow-x-auto">
        {tabs.map((tab, i) => {
          const isAct = i === idx;
          const isTabSel = designMode && selectedId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLocalTabIdx(i);
                onSelect(tab.id);
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-t-[6px] text-[12.5px] cursor-pointer border border-b-0 whitespace-nowrap"
              style={{
                background: isAct ? 'var(--bg-layer)' : 'transparent',
                borderColor: isAct ? 'var(--stroke-card)' : 'transparent',
                color: isAct ? 'var(--text-primary)' : 'var(--text-secondary)',
                outline: isTabSel ? '1.5px solid var(--accent)' : undefined,
              }}
            >
              <span className="ficon text-[11px]">{'\uE8A5'}</span>
              <span>{tab.attrs.Header || `Tab ${i + 1}`}</span>
            </button>
          );
        })}
      </div>
      <div
        onDragOver={(e) => {
          if (!activeTab || e.dataTransfer.types.includes('application/x-winui-panel')) return;
          e.preventDefault();
          e.stopPropagation();
          onSetDropHint({ nodeId: activeTab.id, position: 'inside' });
        }}
        onDrop={(e) => {
          if (!activeTab || e.dataTransfer.types.includes('application/x-winui-panel')) return;
          e.preventDefault();
          e.stopPropagation();
          onDropAtTarget(e, activeTab.id, 'inside');
        }}
        className="flex-1 bg-[var(--bg-layer)] overflow-y-auto p-4"
        style={{
          background: dropHint?.nodeId === activeTab?.id ? 'var(--accent-subtle)' : undefined,
        }}
      >
        {activeTab && activeTab.children.length > 0
          ? getVisualContent(activeTab).map(renderChild)
          : designMode && <div className="text-[12px] text-[var(--text-tertiary)]">拖入组件到此标签页</div>}
      </div>
    </div>,
    isRoot ? 'h-full w-full' : 'w-full'
  );
}
