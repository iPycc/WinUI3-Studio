import { nextNodeId } from './model.ts';
import type { XamlNode } from './model.ts';
import { XAML_CONTAINER_TAGS } from './factory.ts';
import { allocateName, namesInScope } from './namescope.ts';
import { findParentNode, findXamlNode, getVisualContent, updateXamlNode } from './tree.ts';

export function findNavigationFrame(node: XamlNode): XamlNode | undefined {
  return getVisualContent(node).find(child => child.tag === 'Grid' && child.attrs['x:Name']?.startsWith('ContentFrame'));
}

export function switchNavViewPage(
  root: XamlNode,
  navViewId: string,
  targetKey: string,
  targetTitle: string,
  activeItemId: string | 'settings'
): { nextRoot: XamlNode; activePageId: string | null } {
  let activePageId: string | null = null;
  const names = namesInScope(root, navViewId);

  const nextRoot = updateXamlNode(root, navViewId, nav => {
    const menuGroupIdx = nav.children.findIndex(c => c.tag === 'NavigationView.MenuItems');
    const menuItems =
      menuGroupIdx !== -1
        ? nav.children[menuGroupIdx].children
        : nav.children.filter(c => c.tag === 'NavigationViewItem');

    const updatedMenuItems = menuItems.map((m, idx) => {
      if (m.tag !== 'NavigationViewItem') return m;
      const key = m.attrs.Tag || `item_${idx}`;
      const isSelected = activeItemId !== 'settings' && m.id === activeItemId;
      const nextAttrs: Record<string, string> = { ...m.attrs, Tag: key };
      if (isSelected) nextAttrs.IsSelected = 'True';
      else delete nextAttrs.IsSelected;
      return { ...m, attrs: nextAttrs };
    });

    const firstKey = updatedMenuItems[0]?.attrs.Tag || 'home';
    const resolvedTargetKey =
      activeItemId === 'settings'
        ? 'settings'
        : updatedMenuItems.find(m => m.id === activeItemId)?.attrs.Tag || targetKey;

    const contentFrame = findNavigationFrame(nav);
    const contentProperty = nav.children.find(child => child.tag === 'NavigationView.Content');
    const existingContent = getVisualContent(nav)[0];
    let pages = contentFrame ? [...contentFrame.children] : [];

    if (!contentFrame && existingContent) {
      pages.push({
        id: nextNodeId(),
        tag: 'Grid',
        attrs: {
          'x:Name': allocateName(names, `Page_${firstKey.replace(/[^a-zA-Z0-9_]/g, '') || '0'}`),
          Tag: firstKey, Visibility: 'Visible',
        },
        children: [existingContent],
      });
    }

    const existingTarget = pages.find(p => p.attrs.Tag === resolvedTargetKey);
    if (!existingTarget) {
      const safeKey = resolvedTargetKey.replace(/[^a-zA-Z0-9_]/g, '') || 'page';
      const newPage: XamlNode = {
        id: nextNodeId(),
        tag: 'StackPanel',
        attrs: {
          'x:Name': allocateName(names, `Page_${safeKey}`),
          Tag: resolvedTargetKey,
          Visibility: 'Visible',
          Padding: '28',
          Spacing: '12',
        },
        children: [
          {
            id: nextNodeId(),
            tag: 'TextBlock',
            attrs: { Text: targetTitle, Style: '{StaticResource TitleTextBlockStyle}' },
            children: [],
          },
        ],
      };
      pages.push(newPage);
    }

    pages = pages.map(p => {
      if (p.tag.includes('.')) return p;
      const isAct = p.attrs.Tag === resolvedTargetKey;
      if (isAct) activePageId = p.id;
      return {
        ...p,
        attrs: { ...p.attrs, Visibility: isAct ? 'Visible' : 'Collapsed' },
      };
    });

    const nextContentFrame: XamlNode = contentFrame
      ? { ...contentFrame, children: pages }
      : { id: nextNodeId(), tag: 'Grid', attrs: { 'x:Name': allocateName(names, 'ContentFrame') }, children: pages };

    const itemById = new Map(updatedMenuItems.map(item => [item.id, item]));
    const replaceContent = (children: XamlNode[]) => existingContent
      ? children.map(child => child === existingContent ? nextContentFrame : child)
      : [...children, nextContentFrame];
    let nextChildren = nav.children.map((child, index) => {
      if (index === menuGroupIdx) return { ...child, children: updatedMenuItems };
      if (child === contentProperty) return { ...child, children: replaceContent(child.children) };
      return itemById.get(child.id) ?? child;
    });
    if (!contentProperty) nextChildren = replaceContent(nextChildren);

    // Ensure SelectionChanged handler is wired so generated .xaml.cs compiles with working navigation!
    const nextAttrs = nav.attrs.SelectionChanged
      ? nav.attrs
      : { ...nav.attrs, SelectionChanged: allocateName(names, 'MainNav_SelectionChanged') };

    return { ...nav, attrs: nextAttrs, children: nextChildren };
  });

  return { nextRoot, activePageId };
}

export function findActiveNavPageId(navNode: XamlNode): string | null {
  const frame = findNavigationFrame(navNode);
  if (frame) {
    const pages = frame.children.filter(child => !child.tag.includes('.'));
    const visible = pages.find(p => p.attrs.Visibility !== 'Collapsed') || pages[0];
    return visible?.id ?? frame.id;
  }
  const fallback = getVisualContent(navNode).find(c => XAML_CONTAINER_TAGS.has(c.tag));
  return fallback?.id ?? null;
}

export function findSelectorContent(parent: XamlNode, selectorId: string): XamlNode | undefined {
  const generated = parent.children.find(child => child.selectorOwnerId === selectorId);
  if (generated) return generated;
  const index = parent.children.findIndex(child => child.id === selectorId);
  const next = parent.children[index + 1];
  return next?.tag === 'Grid' && !next.selectorOwnerId && next.attrs['x:Name']?.startsWith('SelectorContent') ? next : undefined;
}

// Switch active tab page for a SelectorBar (creates sibling <Grid x:Name="SelectorContent"> with per-tab <StackPanel> pages — 100% valid WinUI 3 XAML!)
export function switchSelectorBarPage(
  root: XamlNode,
  selectorBarId: string,
  activeItemId: string
): { nextRoot: XamlNode; activePageId: string | null } {
  const parent = findParentNode(root, selectorBarId);
  if (!parent) return { nextRoot: root, activePageId: null };

  let activePageId: string | null = null;
  const names = namesInScope(root, selectorBarId);

  const nextRoot = updateXamlNode(root, parent.id, pNode => {
    const sbIdx = pNode.children.findIndex(c => c.id === selectorBarId);
    if (sbIdx === -1) return pNode;
    const sb = pNode.children[sbIdx];

    let targetKey = 'tab_0';
    let targetLabel = '';
    const updatedItems = sb.children.map((it, idx) => {
      if (it.tag !== 'SelectorBarItem') return it;
      const key = it.attrs.Tag || `tab_${idx}`;
      const isSel = it.id === activeItemId;
      if (isSel) {
        targetKey = key;
        targetLabel = it.attrs.Text || `标签 ${idx + 1}`;
      }
      const nextAttrs: Record<string, string> = { ...it.attrs, Tag: key };
      if (isSel) nextAttrs.IsSelected = 'True';
      else delete nextAttrs.IsSelected;
      return { ...it, attrs: nextAttrs };
    });

    const nextSb: XamlNode = {
      ...sb,
      attrs: sb.attrs.SelectionChanged
        ? sb.attrs
        : { ...sb.attrs, SelectionChanged: allocateName(names, 'SelectorBar_SelectionChanged') },
      children: updatedItems,
    };

    const existingGrid = findSelectorContent(pNode, selectorBarId);
    const existingGridIdx = existingGrid ? pNode.children.indexOf(existingGrid) : -1;
    let pages: XamlNode[] = existingGrid ? [...existingGrid.children] : [];

    if (!pages.some(pg => pg.attrs.Tag === targetKey)) {
      const safeKey = targetKey.replace(/[^a-zA-Z0-9_]/g, '') || 'tab';
      pages.push({
        id: nextNodeId(),
        tag: 'StackPanel',
        attrs: {
          'x:Name': allocateName(names, `TabPage_${safeKey}`),
          Tag: targetKey,
          Visibility: 'Visible',
          Spacing: '10',
        },
        children: [],
      });
    }

    pages = pages.map(pg => {
      const isAct = pg.attrs.Tag === targetKey;
      if (isAct) activePageId = pg.id;
      return {
        ...pg,
        attrs: { ...pg.attrs, Visibility: isAct ? 'Visible' : 'Collapsed' },
      };
    });

    const nextGrid: XamlNode = existingGrid
      ? { ...existingGrid, children: pages }
      : {
          id: nextNodeId(),
          tag: 'Grid',
          attrs: { 'x:Name': allocateName(names, 'SelectorContent') },
          selectorOwnerId: selectorBarId,
          children: pages,
        };

    const nextChildren = [...pNode.children];
    nextChildren[sbIdx] = nextSb;
    if (existingGridIdx !== -1) {
      nextChildren[existingGridIdx] = nextGrid;
    } else {
      nextChildren.splice(sbIdx + 1, 0, nextGrid);
    }

    // Touch targetLabel to avoid unused warning
    void targetLabel;
    return { ...pNode, children: nextChildren };
  });

  return { nextRoot, activePageId };
}

export function findActiveSelectorPageId(root: XamlNode, selectorBarOrItemId: string): string | null {
  const node = findXamlNode(root, selectorBarOrItemId);
  if (!node) return null;
  const sbId = node.tag === 'SelectorBarItem' ? findParentNode(root, node.id)?.id : node.id;
  if (!sbId) return null;
  const parent = findParentNode(root, sbId);
  if (!parent) return null;
  const contentGrid = findSelectorContent(parent, sbId);
  if (!contentGrid) return null;
  const visible = contentGrid.children.find(p => p.attrs.Visibility !== 'Collapsed') || contentGrid.children[0];
  return visible?.id ?? null;
}
