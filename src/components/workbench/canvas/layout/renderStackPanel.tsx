import React from 'react';
import type { Locale } from '../../../../context/I18nContext';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { parseSpacing } from '../../canvasAppearance';

interface RenderStackPanelContext {
  a: Record<string, string>;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  isDropInside: boolean;
  node: XamlNode;
  renderChild: (child: XamlNode) => React.JSX.Element | null;
  designMode: boolean;
  locale: Locale;
  isRoot: boolean;
}

export function renderStackPanel(context: RenderStackPanelContext) {
  const { a, wrapSelectable, baseStyle, isDropInside, node, renderChild, designMode, locale, isRoot } = context;

  const horiz = a.Orientation === 'Horizontal';
  const spacing = parseSpacing(a.Spacing) ?? 0;
  return wrapSelectable(
    <div
      className={`flex ${horiz ? 'flex-row flex-nowrap' : 'flex-col'}`}
      style={{
        gap: spacing,
        ...baseStyle,
        background: isDropInside ? 'var(--accent-subtle)' : baseStyle.background,
      }}
    >
      {node.children.length > 0
        ? node.children.map(renderChild)
        : designMode && (
            <div className="w-full flex-1 min-h-[120px] flex items-center justify-center text-[12px] text-[var(--text-tertiary)] select-none pointer-events-none">
              {locale === 'en-US'
                ? 'Drag WinUI 3 controls here (or drop a local .xaml file)'
                : '将左侧 WinUI 3 组件拖入此处（或直接拖入本地 .xaml 文件）'}
            </div>
          )}
    </div>,
    isRoot ? 'h-full w-full' : ''
  );
}
