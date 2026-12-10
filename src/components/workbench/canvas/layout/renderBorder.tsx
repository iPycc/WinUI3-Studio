import React from 'react';
import { cornerRadiusToCss, thicknessToCss } from '../../../../utils/winuiPropertySchema';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { resolveBrush } from '../../canvasAppearance';

interface RenderBorderContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  isDropInside: boolean;
  a: Record<string, string>;
  baseStyle: React.CSSProperties;
  contentChildren: XamlNode[];
  renderChild: (child: XamlNode) => React.JSX.Element | null;
  designMode: boolean;
}

export function renderBorder(context: RenderBorderContext) {
  const { wrapSelectable, isDropInside, a, baseStyle, contentChildren, renderChild, designMode } = context;

  return wrapSelectable(
    <div
      className="grid"
      style={{
        background: isDropInside ? 'var(--accent-subtle)' : resolveBrush(a.Background) || 'transparent',
        borderStyle: 'solid',
        borderWidth: thicknessToCss(a.BorderThickness) || '0px',
        borderColor: resolveBrush(a.BorderBrush) || 'var(--stroke-card)',
        borderRadius: cornerRadiusToCss(a.CornerRadius) || '0px',
        padding: thicknessToCss(a.Padding) || '0px',
        ...baseStyle,
      }}
    >
      {contentChildren.length > 0
        ? contentChildren.map(renderChild)
        : designMode && <span className="text-[11.5px] text-[var(--text-tertiary)]">Border 容器</span>}
    </div>,
    a.Width ? '' : 'w-full'
  );
}
