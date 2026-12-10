import React from 'react';
import type { XamlNode } from '../../../../utils/xamlEngine';

interface RenderDropDownButtonContext {
  node: XamlNode;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  baseStyle: React.CSSProperties;
  onSelect: (id: string) => void;
  setDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  a: Record<string, string>;
  dropdownOpen: boolean;
}

export function renderDropDownButton(context: RenderDropDownButtonContext) {
  const { node, wrapSelectable, baseStyle, onSelect, setDropdownOpen, a, dropdownOpen } = context;

  const flyoutWrapper = node.children.find((c) => c.tag === 'DropDownButton.Flyout');
  const menuFlyout = flyoutWrapper?.children.find((c) => c.tag === 'MenuFlyout');
  const menuItems = menuFlyout ? menuFlyout.children : node.children.filter((c) => c.tag === 'MenuFlyoutItem');
  return wrapSelectable(
    <div className="relative inline-block" style={baseStyle}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
          setDropdownOpen((o) => !o);
        }}
        className="win-btn"
      >
        <span>{a.Content || 'Menu'}</span>
        <span className="ficon text-[10px]">{'\uE70D'}</span>
      </button>
      {dropdownOpen && menuItems.length > 0 && (
        <div
          className="absolute left-0 mt-1 w-40 py-1 rounded-lg fluent-acrylic z-30"
          style={{ boxShadow: 'var(--shadow-flyout)' }}
        >
          {menuItems.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(ch.id);
                setDropdownOpen(false);
              }}
              className="w-full text-left px-3 py-1.5 text-[13px] bg-transparent border-0 text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
            >
              {ch.attrs.Text || ch.tag}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
