import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderViewboxContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  designMode: boolean;
  baseStyle: React.CSSProperties;
  isDropInside: boolean;
  contentChildren: XamlNode[];
  renderChild: (child: XamlNode) => React.JSX.Element | null;
  node: XamlNode;
}

export function renderViewbox(context: RenderViewboxContext) {
  const { wrapSelectable, designMode, baseStyle, isDropInside, contentChildren, renderChild, node } = context;

  return wrapSelectable(
    <div
      className="overflow-auto grid"
      style={{
        border: designMode ? '1px dashed var(--stroke-divider)' : undefined,
        ...baseStyle,
        background: isDropInside ? 'var(--accent-subtle)' : baseStyle.background,
      }}
    >
      {contentChildren.length > 0
        ? contentChildren.map(renderChild)
        : designMode && <span className="text-[11.5px] text-[var(--text-tertiary)] p-2">{node.tag}</span>}
    </div>,
    'w-full'
  );
}
