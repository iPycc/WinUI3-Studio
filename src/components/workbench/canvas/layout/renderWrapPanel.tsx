import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { parseSpacing } from '../../canvasAppearance';

interface RenderWrapPanelContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  a: Record<string, string>;
  baseStyle: React.CSSProperties;
  isDropInside: boolean;
  contentChildren: XamlNode[];
  renderChild: (child: XamlNode) => React.JSX.Element | null;
  designMode: boolean;
}

export function renderWrapPanel(context: RenderWrapPanelContext) {
  const { wrapSelectable, a, baseStyle, isDropInside, contentChildren, renderChild, designMode } = context;

  return wrapSelectable(
    <div
      className={`flex flex-wrap content-start min-h-[40px] w-full ${a.Orientation === 'Vertical' ? 'flex-col' : ''}`}
      style={{
        columnGap: parseSpacing(a.HorizontalSpacing) ?? 0,
        rowGap: parseSpacing(a.VerticalSpacing) ?? 0,
        ...baseStyle,
        background: isDropInside ? 'var(--accent-subtle)' : baseStyle.background,
      }}
    >
      {contentChildren.length > 0
        ? contentChildren.map(renderChild)
        : designMode && <span className="text-[11.5px] text-[var(--text-tertiary)]">controls:WrapPanel</span>}
    </div>,
    'w-full'
  );
}
