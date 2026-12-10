import type { WindowDoc } from '../../../utils/xamlEngine';
import {
  findActiveNavPageId,
  findActiveSelectorPageId,
  findXamlNode,
  getVisualContent,
  XAML_CONTAINER_TAGS,
} from '../../../utils/xamlEngine';

interface ResolveDropTargetIdContext {
  selectedNodeId: string | null;
}

export function resolveDropTargetId(
  context: ResolveDropTargetIdContext,
  win: WindowDoc,
  explicitTargetId?: string | null
): string {
  const { selectedNodeId } = context;

  const candidateId = explicitTargetId || (selectedNodeId && findXamlNode(win.root, selectedNodeId)?.id) || win.root.id;
  const candidate = findXamlNode(win.root, candidateId) || win.root;

  if (candidate.tag === 'NavigationView') {
    const activePage = findActiveNavPageId(candidate);
    if (activePage) return activePage;
  }
  if (candidate.tag === 'NavigationViewItem' && win.root.tag === 'NavigationView') {
    const activePage = findActiveNavPageId(win.root);
    if (activePage) return activePage;
  }
  if (candidate.tag === 'SelectorBar' || candidate.tag === 'SelectorBarItem') {
    const activeSelPage = findActiveSelectorPageId(win.root, candidate.id);
    if (activeSelPage) return activeSelPage;
  }
  if (candidate.tag === 'Grid' && /^(?:ContentFrame|SelectorContent)/.test(candidate.attrs['x:Name'] ?? '')) {
    const visible = candidate.children.find((p) => p.attrs.Visibility !== 'Collapsed') || candidate.children[0];
    if (visible) return visible.id;
  }
  if (candidate.tag === 'TabView') {
    const firstTab = candidate.children.find((c) => c.tag === 'TabViewItem');
    if (firstTab) {
      const inner = firstTab.children.find((c) => XAML_CONTAINER_TAGS.has(c.tag));
      return inner ? inner.id : firstTab.id;
    }
  }
  if (candidate.tag === 'SplitView') {
    const contentWrapper = candidate.children.find((c) => c.tag === 'SplitView.Content');
    if (contentWrapper) {
      const inner = contentWrapper.children[0];
      return inner && XAML_CONTAINER_TAGS.has(inner.tag) ? inner.id : contentWrapper.id;
    }
    const implicitContent = getVisualContent(candidate)[0];
    if (implicitContent && XAML_CONTAINER_TAGS.has(implicitContent.tag)) return implicitContent.id;
  }
  if (XAML_CONTAINER_TAGS.has(candidate.tag)) return candidate.id;
  if (win.root.tag === 'NavigationView') {
    const activePage = findActiveNavPageId(win.root);
    if (activePage) return activePage;
  }
  return win.root.id;
}
