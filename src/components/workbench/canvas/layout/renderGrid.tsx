import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { cssGridTrack, gridTracks } from '../../../../utils/xamlLayout';
import { parseSpacing } from '../../canvasAppearance';

interface RenderGridContext {
  node: XamlNode;
  a: Record<string, string>;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  isDropInside: boolean;
  renderChild: (child: XamlNode) => React.JSX.Element | null;
  designMode: boolean;
  isRoot: boolean;
}

export function renderGrid(context: RenderGridContext) {
  const { node, a, wrapSelectable, baseStyle, isDropInside, renderChild, designMode, isRoot } = context;

  const colDefs = gridTracks(node, 'Column');
  const rowDefs = gridTracks(node, 'Row');
  const children = node.children.filter((c) => !c.tag.includes('.'));
  const colGap = parseSpacing(a.ColumnSpacing) ?? 0;
  const rowGap = parseSpacing(a.RowSpacing) ?? 0;
  return wrapSelectable(
    <div
      className="grid"
      style={{
        gridTemplateColumns: colDefs.map(cssGridTrack).join(' '),
        gridTemplateRows: rowDefs.map(cssGridTrack).join(' '),
        columnGap: colGap,
        rowGap: rowGap,
        ...baseStyle,
        background: isDropInside ? 'var(--accent-subtle)' : baseStyle.background,
      }}
    >
      {children.length > 0
        ? children.map(renderChild)
        : designMode && (
            <span className="col-span-full text-[11.5px] text-[var(--text-tertiary)] p-3 border border-dashed border-[var(--stroke-divider)] rounded text-center">
              Grid ({colDefs.length} 列{rowDefs.length ? ` × ${rowDefs.length} 行` : ''}) — 拖入子组件
            </span>
          )}
    </div>,
    isRoot ? 'h-full w-full' : 'w-full'
  );
}
