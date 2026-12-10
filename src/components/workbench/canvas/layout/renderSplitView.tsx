import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { finiteNumber } from '../../../../utils/xamlLayout';

interface RenderSplitViewContext {
  a: Record<string, string>;
  node: XamlNode;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  isRoot: boolean;
  baseStyle: React.CSSProperties;
  renderChild: (child: XamlNode) => React.JSX.Element | null;
  contentChildren: XamlNode[];
}

export function renderSplitView(context: RenderSplitViewContext) {
  const { a, node, wrapSelectable, isRoot, baseStyle, renderChild, contentChildren } = context;

  const open = a.IsPaneOpen !== 'False';
  const paneW = Math.max(0, finiteNumber(a.OpenPaneLength, 220));
  const paneWrapper = node.children.find((c) => c.tag === 'SplitView.Pane');
  const paneChildren = paneWrapper?.children ?? [];
  return wrapSelectable(
    <div
      className={`flex w-full overflow-hidden ${isRoot ? 'h-full' : 'min-h-[200px] border border-[var(--stroke-card)] rounded-lg'}`}
      style={baseStyle}
    >
      {open && (
        <div
          className="shrink-0 border-r border-[var(--stroke-divider)] bg-[var(--bg-layer-alt)] overflow-y-auto"
          style={{ width: paneW }}
        >
          {paneChildren.map(renderChild)}
        </div>
      )}
      <div className="flex-1 min-w-0 overflow-y-auto">{contentChildren.map(renderChild)}</div>
    </div>,
    isRoot ? 'h-full w-full' : 'w-full'
  );
}
