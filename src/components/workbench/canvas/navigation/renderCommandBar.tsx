import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderCommandBarContext {
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  node: XamlNode;
  designMode: boolean;
  onNavigateToWindow: (windowId: string) => void;
  onSelect: (id: string) => void;
  selectedId: string | null;
  iconOf: (item: XamlNode) => string;
}

export function renderCommandBar(context: RenderCommandBarContext) {
  const { wrapSelectable, baseStyle, node, designMode, onNavigateToWindow, onSelect, selectedId, iconOf } = context;

  return wrapSelectable(
    <div
      className="inline-flex items-center gap-1 px-1.5 py-1 rounded-[6px] bg-[var(--bg-card)] border border-[var(--stroke-card)]"
      style={baseStyle}
    >
      {node.children
        .flatMap((child) => (child.tag === 'CommandBar.PrimaryCommands' ? child.children : [child]))
        .filter((child) => !child.tag.includes('.'))
        .map((btn) =>
          btn.tag === 'AppBarSeparator' ? (
            <span
              key={btn.id}
              role="separator"
              aria-orientation="vertical"
              className="w-px h-5 bg-[var(--stroke-divider)]"
            />
          ) : (
            <button
              key={btn.id}
              type="button"
              disabled={btn.attrs.IsEnabled?.toLowerCase() === 'false'}
              onClick={(e) => {
                e.stopPropagation();
                const target = btn.navigationTargetId;
                if (!designMode && target) {
                  onNavigateToWindow(target);
                  return;
                }
                onSelect(btn.id);
              }}
              className="win-btn win-btn-subtle !h-8 !px-2.5 !text-[12.5px]"
              style={{ outline: designMode && selectedId === btn.id ? '1.5px solid var(--accent)' : undefined }}
            >
              {btn.attrs.Icon && <span className="ficon text-[13px]">{iconOf(btn)}</span>}
              <span>{btn.attrs.Label || btn.tag}</span>
            </button>
          )
        )}
    </div>
  );
}
