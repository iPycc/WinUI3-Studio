import React from 'react';
import type { Locale } from '../../../../context/I18nContext';
import type { XamlNode } from '../../../../utils/xamlEngine';
import { findNavigationFrame } from '../../../../utils/xamlEngine';

interface RenderNavigationViewContext {
  a: Record<string, string>;
  windowWidth: number | null | undefined;
  navPaneOpen: boolean;
  node: XamlNode;
  contentChildren: XamlNode[];
  disabled: boolean;
  designMode: boolean;
  onNavigateToWindow: (windowId: string) => void;
  onSwitchNavPage: (navViewId: string, pageKey: string, pageTitle: string, activeItemId: string | 'settings') => void;
  onSelect: (id: string) => void;
  wrapSelectable: (
    content: React.ReactNode,
    extraClass?: string,
    extraStyle?: React.CSSProperties
  ) => React.JSX.Element;
  isRoot: boolean;
  baseStyle: React.CSSProperties;
  setNavPaneOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedId: string | null;
  iconOf: (item: XamlNode) => string;
  locale: Locale;
  renderChild: (child: XamlNode) => React.JSX.Element | null;
}

export function renderNavigationView(context: RenderNavigationViewContext) {
  const {
    a,
    windowWidth,
    navPaneOpen,
    node,
    contentChildren,
    disabled,
    designMode,
    onNavigateToWindow,
    onSwitchNavPage,
    onSelect,
    wrapSelectable,
    isRoot,
    baseStyle,
    setNavPaneOpen,
    selectedId,
    iconOf,
    locale,
    renderChild,
  } = context;

  const isTop = a.PaneDisplayMode === 'Top';
  const autoCompact = Boolean(windowWidth && windowWidth < 620);
  const effectiveOpen = !autoCompact && navPaneOpen;
  const menuGroup = node.children.find((c) => c.tag === 'NavigationView.MenuItems');
  const menuItems = menuGroup ? menuGroup.children : node.children.filter((c) => c.tag === 'NavigationViewItem');
  const contentFrame = findNavigationFrame(node);
  const contentNodes = contentChildren;

  // Determine whether Settings page is currently active
  const settingsPage = contentFrame?.children.find((p) => p.attrs.Tag === 'settings');
  const isSettingsActive = Boolean(settingsPage && settingsPage.attrs.Visibility !== 'Collapsed');
  const selectedNav = isSettingsActive ? null : menuItems.find((m) => m.attrs.IsSelected === 'True') || menuItems[0];

  const activateMenuItem = (item: XamlNode, idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled || item.attrs.IsEnabled?.toLowerCase() === 'false') return;
    const itemTarget = item.navigationTargetId;
    if (!designMode && itemTarget) {
      onNavigateToWindow(itemTarget);
      return;
    }
    const key = item.attrs.Tag || `item_${idx}`;
    const label = item.attrs.Content || `页面 ${idx + 1}`;
    onSwitchNavPage(node.id, key, label, item.id);
    onSelect(item.id);
  };

  const activateSettings = (e: React.MouseEvent) => {
    e.stopPropagation();
    const settingsLabel = a.SettingsItemLabel || '设置';
    onSwitchNavPage(node.id, 'settings', settingsLabel, 'settings');
  };

  return wrapSelectable(
    <div
      className={`flex ${isTop ? 'flex-col' : 'flex-row'} w-full overflow-hidden ${isRoot ? 'h-full' : 'min-h-[260px] rounded-[8px] border border-[var(--stroke-card)]'}`}
      style={baseStyle}
    >
      {/* Authentic Windows 11 Mica Navigation Pane (Zero heavy vertical divider) */}
      <div
        className={`${isTop ? 'w-full flex-row items-center px-2 py-1' : 'flex-col px-1.5 pt-1 pb-2 flex-none'} flex gap-0.5 bg-transparent shrink-0 transition-all`}
        style={
          !isTop
            ? {
                width: effectiveOpen ? Number(a.OpenPaneLength || 320) : 48,
                minWidth: effectiveOpen ? Number(a.OpenPaneLength || 320) : 48,
                maxWidth: effectiveOpen ? Number(a.OpenPaneLength || 320) : 48,
              }
            : undefined
        }
      >
        {!isTop && (
          <div className="flex items-center gap-2 h-9 px-0.5 mb-0.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setNavPaneOpen((o) => !o);
              }}
              className="win-btn win-btn-subtle !h-9 !w-10 !p-0 shrink-0 rounded-[4px]"
              title="展开 / 收起导航"
            >
              <span className="ficon text-[14px]">{'\uE700'}</span>
            </button>
            {effectiveOpen && a.PaneTitle && (
              <span className="text-[13px] font-semibold truncate text-[var(--text-primary)]">{a.PaneTitle}</span>
            )}
          </div>
        )}

        {menuItems.map((item, idx) => {
          const isAct = selectedNav?.id === item.id;
          const isItemSelected = designMode && selectedId === item.id;
          const hasLink = item.navigationTargetId;
          return (
            <button
              key={item.id}
              type="button"
              data-testid="xaml-node-NavigationViewItem"
              aria-label={item.attrs.Content || 'Navigation item'}
              aria-current={isAct ? 'page' : undefined}
              disabled={item.attrs.IsEnabled?.toLowerCase() === 'false'}
              onClick={(e) => activateMenuItem(item, idx, e)}
              className="relative flex items-center gap-3 h-9 px-3 rounded-[4px] bg-transparent border-0 text-[13.5px] text-[var(--text-primary)] cursor-pointer transition-colors hover:bg-[var(--bg-subtle-hover)] text-left"
              style={{
                background: isAct ? 'var(--bg-subtle-selected)' : undefined,
                outline: isItemSelected ? '1.5px solid var(--accent)' : undefined,
              }}
            >
              {isAct && (
                <span
                  className={
                    isTop
                      ? 'absolute left-3 right-3 bottom-0 h-[3px] rounded-full'
                      : 'absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full'
                  }
                  style={{ background: 'var(--accent)' }}
                />
              )}
              <span className="ficon text-[15px] shrink-0">{iconOf(item)}</span>
              {(isTop || effectiveOpen) && <span className="truncate flex-1">{item.attrs.Content || 'Item'}</span>}
              {(isTop || effectiveOpen) && hasLink && (
                <span className="ficon text-[9px] text-[var(--accent-text)] shrink-0" aria-hidden="true">
                  {'\uE8A7'}
                </span>
              )}
            </button>
          );
        })}

        {/* Clickable & Editable Built-in Settings Footer Item */}
        {!isTop && a.IsSettingsVisible !== 'False' && (
          <div className="mt-auto pt-1.5">
            <button
              type="button"
              data-testid="nav-settings-item"
              aria-label={a.SettingsItemLabel || (locale === 'en-US' ? 'Settings' : '设置')}
              aria-current={isSettingsActive ? 'page' : undefined}
              onClick={activateSettings}
              className="relative w-full flex items-center gap-3 h-9 px-3 rounded-[4px] bg-transparent border-0 text-[13.5px] text-[var(--text-primary)] cursor-pointer transition-colors hover:bg-[var(--bg-subtle-hover)] text-left"
              style={{
                background: isSettingsActive ? 'var(--bg-subtle-selected)' : undefined,
                outline:
                  designMode && isSettingsActive && settingsPage && selectedId === settingsPage.id
                    ? '1.5px solid var(--accent)'
                    : undefined,
              }}
            >
              {isSettingsActive && (
                <span
                  className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full"
                  style={{ background: 'var(--accent)' }}
                />
              )}
              <span className="ficon text-[15px] shrink-0">{'\uE713'}</span>
              {effectiveOpen && <span className="truncate">{a.SettingsItemLabel || '设置'}</span>}
            </button>
          </div>
        )}
      </div>

      {/* Authentic Windows 11 Elevated Layer Content Frame (rounded top-left corner over Mica) */}
      <div
        className={`flex-1 min-w-0 bg-[var(--bg-layer)] overflow-y-auto grid grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] ${
          !isTop
            ? 'rounded-tl-[8px] border-t border-l border-[var(--stroke-card)]'
            : 'border-t border-[var(--stroke-card)]'
        }`}
      >
        {contentNodes.length > 0 ? (
          contentNodes.map(renderChild)
        ) : (
          <div className="p-6 text-[13px] text-[var(--text-secondary)]">
            {selectedNav?.attrs.Content || 'Content'} — 拖入页面组件
          </div>
        )}
      </div>
    </div>,
    isRoot ? 'h-full w-full' : 'w-full'
  );
}
