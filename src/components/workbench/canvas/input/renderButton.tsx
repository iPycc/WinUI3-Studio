import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderButtonContext {
  a: Record<string, string>;
  node: XamlNode;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  disabled: boolean;
  designMode: boolean;
  navTargetId: string | undefined;
  onNavigateToWindow: (windowId: string) => void;
  onSelect: (id: string) => void;
  setDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  baseStyle: React.CSSProperties;
  dropdownOpen: boolean;
  renderChild: (child: XamlNode) => React.JSX.Element | null;
}

export function renderButton(context: RenderButtonContext) {
  const {
    a,
    node,
    wrapSelectable,
    disabled,
    designMode,
    navTargetId,
    onNavigateToWindow,
    onSelect,
    setDropdownOpen,
    baseStyle,
    dropdownOpen,
    renderChild,
  } = context;

  const isAccent = (a.Style || '').includes('AccentButtonStyle');
  const flyoutWrapper = node.children.find((c) => c.tag === 'Button.Flyout');
  const flyoutRoot = flyoutWrapper?.children[0];
  return wrapSelectable(
    <div className="relative inline-block">
      <button
        type="button"
        disabled={disabled}
        title={a['ToolTipService.ToolTip']}
        onClick={(e) => {
          if (!designMode && navTargetId) {
            e.stopPropagation();
            onNavigateToWindow(navTargetId);
            return;
          }
          if (flyoutRoot) {
            e.stopPropagation();
            onSelect(node.id);
            setDropdownOpen((o) => !o);
          }
        }}
        className={`win-btn ${isAccent ? 'win-btn-accent' : ''}`}
        style={baseStyle}
      >
        <span>{a.Content || node.text || 'Button'}</span>
        {flyoutRoot?.tag === 'MenuFlyout' && <span className="ficon text-[9px]">{'\uE70D'}</span>}
        {navTargetId && (
          <span aria-hidden="true" className="ficon text-[10px] opacity-80">
            {'\uE8A7'}
          </span>
        )}
      </button>
      {dropdownOpen && flyoutRoot && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute left-0 mt-1.5 min-w-[160px] p-2 rounded-lg fluent-acrylic z-30"
          style={{ boxShadow: 'var(--shadow-flyout)' }}
        >
          {flyoutRoot.tag === 'MenuFlyout'
            ? flyoutRoot.children.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    onSelect(ch.id);
                    setDropdownOpen(false);
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-[4px] text-[13px] bg-transparent border-0 text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
                >
                  {ch.attrs.Text || ch.tag}
                </button>
              ))
            : flyoutRoot.children.map(renderChild)}
        </div>
      )}
    </div>
  );
}
