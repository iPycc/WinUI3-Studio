import React from 'react';
import type { XamlNode } from '../../../utils/xamlEngine';

interface WrapSelectableContext {
  designMode: boolean;
  isRoot: boolean;
  node: XamlNode;
  disabled: boolean;
  a: Record<string, string>;
  handleDragOverNode: (e: React.DragEvent) => void;
  handleDropNode: (e: React.DragEvent) => void;
  handleSelect: (e: React.MouseEvent) => void;
  onSelect: (id: string) => void;
  gridStyle: React.CSSProperties;
  outerLayoutStyle: React.CSSProperties;
  disabledAncestor: boolean;
  isSelected: boolean;
  isDropInside: boolean;
  isDropBefore: boolean;
  isDropAfter: boolean;
  navTargetId: string | undefined;
  onMove: (id: string, dir: -1 | 1) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}

export function wrapSelectable(
  context: WrapSelectableContext,
  content: React.ReactNode,
  extraClass = '',
  extraStyle?: React.CSSProperties
) {
  const {
    designMode,
    isRoot,
    node,
    disabled,
    a,
    handleDragOverNode,
    handleDropNode,
    handleSelect,
    onSelect,
    gridStyle,
    outerLayoutStyle,
    disabledAncestor,
    isSelected,
    isDropInside,
    isDropBefore,
    isDropAfter,
    navTargetId,
    onMove,
    onDuplicate,
    onDelete,
  } = context;

  const canDragNode = designMode && !isRoot && !node.tag.includes('.');
  // Keep the painted control and its selectable layout box exactly the same
  // size. Otherwise alignment only moves a full-width invisible wrapper.
  const element = content as React.ReactElement<{ style?: React.CSSProperties; inert?: boolean }>;
  const paintedStyle = element.props.style || {};
  const renderedContent = React.cloneElement(element, {
    inert: disabled || undefined,
    style: {
      ...paintedStyle,
      ...(element.type !== 'svg' && { width: '100%', minWidth: 0 }),
      ...(a.Height && { height: '100%', minHeight: 0 }),
      maxWidth: '100%',
    },
  });
  return (
    <div
      data-testid={`xaml-node-${node.tag}`}
      data-node-id={node.id}
      draggable={canDragNode}
      onDragStart={(e) => {
        if (!canDragNode) return;
        e.stopPropagation();
        e.dataTransfer.setData('application/x-winui-node', node.id);
      }}
      onDragOver={handleDragOverNode}
      onDrop={handleDropNode}
      onClick={handleSelect}
      aria-disabled={disabled || undefined}
      tabIndex={designMode && !isRoot ? 0 : undefined}
      aria-label={designMode ? a['AutomationProperties.Name'] || a['x:Name'] || node.tag : undefined}
      onKeyDown={(event) => {
        if (designMode && event.target === event.currentTarget && ['Enter', ' '].includes(event.key)) {
          event.preventDefault();
          event.stopPropagation();
          onSelect(node.id);
        }
      }}
      className={`relative ${designMode && !isRoot ? 'hover:outline hover:outline-1 hover:outline-[var(--accent)]/60' : ''} ${extraClass}`}
      style={{
        ...gridStyle,
        ...extraStyle,
        ...outerLayoutStyle,
        ...(!a.Width && typeof paintedStyle.width === 'number' ? { width: paintedStyle.width } : {}),
        ...(!a.Height && typeof paintedStyle.height === 'number' ? { height: paintedStyle.height } : {}),
        ...(disabled ? { opacity: disabledAncestor ? undefined : 0.55 } : {}),
        outline: isSelected ? '1.5px solid var(--accent)' : isDropInside ? '1.5px dashed var(--accent)' : undefined,
        outlineOffset: isRoot ? -2 : 2,
        borderRadius: isSelected || isDropInside ? 4 : extraStyle?.borderRadius,
      }}
    >
      {/* Crisp 2px WinUI Accent Drop Insertion Line (Before / After) */}
      {isDropBefore && (
        <div
          data-testid="drop-indicator-before"
          className="absolute -top-1.5 left-0 right-0 h-[3px] rounded-full z-40 pointer-events-none"
          style={{ background: 'var(--accent)', boxShadow: '0 0 6px var(--accent)' }}
        />
      )}
      {isDropAfter && (
        <div
          data-testid="drop-indicator-after"
          className="absolute -bottom-1.5 left-0 right-0 h-[3px] rounded-full z-40 pointer-events-none"
          style={{ background: 'var(--accent)', boxShadow: '0 0 6px var(--accent)' }}
        />
      )}

      {/* Minimal floating badge ONLY while selected in Design Mode */}
      {isSelected && !isRoot && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute -bottom-5 right-0 z-30 flex items-center gap-0.5 px-1.5 h-5 rounded-[4px] text-[10.5px] font-medium whitespace-nowrap select-none"
          style={{
            background: 'var(--accent)',
            color: 'var(--accent-on)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <span className="font-mono">{node.tag}</span>
          {navTargetId && (
            <span aria-hidden="true" className="ficon">
              {'\uE8A7'}
            </span>
          )}
          <button
            type="button"
            onClick={() => onMove(node.id, -1)}
            className="ml-1 w-4 h-4 rounded flex items-center justify-center bg-transparent border-0 text-current hover:bg-black/15 cursor-pointer"
            title="上移"
          >
            <span className="ficon text-[8px]">{'\uE70E'}</span>
          </button>
          <button
            type="button"
            onClick={() => onMove(node.id, 1)}
            className="w-4 h-4 rounded flex items-center justify-center bg-transparent border-0 text-current hover:bg-black/15 cursor-pointer"
            title="下移"
          >
            <span className="ficon text-[8px]">{'\uE70D'}</span>
          </button>
          <button
            type="button"
            onClick={() => onDuplicate(node.id)}
            className="w-4 h-4 rounded flex items-center justify-center bg-transparent border-0 text-current hover:bg-black/15 cursor-pointer"
            title="复制节点 (Ctrl+D)"
          >
            <span className="ficon text-[8px]">{'\uE8C8'}</span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(node.id)}
            className="w-4 h-4 rounded flex items-center justify-center bg-transparent border-0 text-current hover:bg-black/20 cursor-pointer"
            title="删除 (Delete)"
          >
            <span className="ficon text-[8px]">{'\uE74D'}</span>
          </button>
        </div>
      )}
      {renderedContent}
    </div>
  );
}
