import { cloneXamlNode, nextNodeId } from './model.ts';
import type { XamlNode } from './model.ts';
import { avoidNameCollisions } from './namescope.ts';

export const SINGLE_CHILD_CONTAINERS = new Set([
  'Border',
  'Border.Child',
  'Expander',
  'Expander.Content',
  'ScrollViewer.Content',
  'ScrollView.Content',
  'TabViewItem.Content',
  'PivotItem.Content',
  'Popup',
  'Popup.Child',
  'ScrollViewer',
  'ScrollView',
  'Viewbox',
  'TabViewItem',
  'PivotItem',
  'ListViewItem',
  'GridViewItem',
  'SplitView.Pane',
  'SplitView.Content',
  'Flyout',
]);

// A deliberately bounded designer content model. Unknown/custom controls remain editable
// as XAML, but the visual editor does not guess their content property.
const PANEL_TAGS = new Set(['StackPanel', 'Grid', 'Canvas', 'RelativePanel', 'controls:WrapPanel', 'WrapPanel']);
const ITEM_TAGS: Record<string, readonly string[]> = {
  TabView: ['TabViewItem'], Pivot: ['PivotItem'], SelectorBar: ['SelectorBarItem'],
  CommandBar: ['AppBarButton', 'AppBarToggleButton', 'AppBarSeparator'],
  MenuBar: ['MenuBarItem'], MenuBarItem: ['MenuFlyoutItem', 'MenuFlyoutSubItem', 'MenuFlyoutSeparator', 'ToggleMenuFlyoutItem', 'RadioMenuFlyoutItem'],
  MenuFlyout: ['MenuFlyoutItem', 'MenuFlyoutSubItem', 'MenuFlyoutSeparator', 'ToggleMenuFlyoutItem', 'RadioMenuFlyoutItem'],
  'NavigationView.MenuItems': ['NavigationViewItem', 'NavigationViewItemHeader', 'NavigationViewItemSeparator'],
  'NavigationView.FooterMenuItems': ['NavigationViewItem', 'NavigationViewItemHeader', 'NavigationViewItemSeparator'],
  'TabView.TabItems': ['TabViewItem'], 'SelectorBar.Items': ['SelectorBarItem'],
  'CommandBar.PrimaryCommands': ['AppBarButton', 'AppBarToggleButton', 'AppBarSeparator'],
  'CommandBar.SecondaryCommands': ['AppBarButton', 'AppBarToggleButton', 'AppBarSeparator'],
};
const COLLECTION_TAGS = new Set(['ListView', 'GridView', 'ComboBox', 'RadioButtons', 'FlipView', 'ItemsControl', 'ItemsRepeater']);
const CONTENT_TAGS = new Set([...SINGLE_CHILD_CONTAINERS, 'Button', 'DropDownButton', 'HyperlinkButton',
  'RepeatButton', 'ToggleButton', 'SplitButton', 'ToggleSplitButton', 'CheckBox', 'RadioButton',
  'ContentControl', 'ContentPresenter', 'NavigationView', 'NavigationView.Content', 'SplitView',
  'Button.Content', 'ContentControl.Content']);
const NON_VISUAL_ITEMS = new Set(['TabViewItem', 'PivotItem', 'SelectorBarItem', 'NavigationViewItem',
  'NavigationViewItemHeader', 'NavigationViewItemSeparator', 'MenuFlyoutItem', 'MenuFlyoutSubItem',
  'MenuFlyoutSeparator', 'TreeViewNode', 'RowDefinition', 'ColumnDefinition', 'Paragraph', 'Run', 'Span',
  'LineBreak', 'DataTemplate', 'ControlTemplate', 'ResourceDictionary', 'Style', 'Setter']);

function hasMeaningfulText(node: XamlNode): boolean {
  return node.attrs['xml:space'] === 'preserve' || Boolean(node.text?.trim()) ||
    Object.values(node.textAfter ?? {}).some(value => Boolean(value.trim()));
}

export function canAppendChild(parent: XamlNode, child: XamlNode): boolean {
  if (hasMeaningfulText(parent)) return false;
  if (child.tag.includes('.')) {
    return child.tag.startsWith(parent.tag + '.') &&
      !parent.children.some(existing => existing.tag === child.tag) &&
      !Object.hasOwn(parent.attrs, child.tag.slice(parent.tag.length + 1));
  }
  const allowed = Object.hasOwn(ITEM_TAGS, parent.tag) ? ITEM_TAGS[parent.tag] : undefined;
  if (allowed) return !Object.hasOwn(parent.attrs, 'ItemsSource') &&
    !Object.hasOwn(parent.attrs, 'TabItemsSource') && allowed.includes(child.tag);
  if (COLLECTION_TAGS.has(parent.tag)) return parent.tag !== 'ItemsRepeater' &&
    !Object.hasOwn(parent.attrs, 'ItemsSource') && !parent.children.some(c => c.tag === parent.tag + '.ItemsSource');
  if (PANEL_TAGS.has(parent.tag)) return !NON_VISUAL_ITEMS.has(child.tag) && !child.tag.startsWith('x:');
  if (!CONTENT_TAGS.has(parent.tag) || NON_VISUAL_ITEMS.has(child.tag) || child.tag.startsWith('x:')) return false;
  if (Object.hasOwn(parent.attrs, 'Content') || Object.hasOwn(parent.attrs, 'Child')) return false;
  const explicit = parent.children.find(c => [parent.tag + '.Content', parent.tag + '.Child'].includes(c.tag));
  if (explicit) return canAppendChild(explicit, child);
  const visual = parent.children.filter(c => !c.tag.includes('.'));
  // Imported single-content controls are not silently restructured.
  if (visual.length === 1 && visual[0].tag === 'StackPanel' && !canAppendChild(visual[0], child)) return false;
  if (parent.imported && visual.length && visual[0].tag !== 'StackPanel') return false;
  return SINGLE_CHILD_CONTAINERS.has(parent.tag) || visual.length === 0;
}

// Tree lookup & mutation helpers
export function findXamlNode(root: XamlNode, id: string): XamlNode | null {
  if (root.id === id) return root;
  for (const ch of root.children) {
    const found = findXamlNode(ch, id);
    if (found) return found;
  }
  return null;
}

export function findParentNode(root: XamlNode, targetId: string): XamlNode | null {
  for (const ch of root.children) {
    if (ch.id === targetId) return root;
    const found = findParentNode(ch, targetId);
    if (found) return found;
  }
  return null;
}

export function isDescendantOf(root: XamlNode, ancestorId: string, nodeId: string): boolean {
  const anc = findXamlNode(root, ancestorId);
  if (!anc) return false;
  return Boolean(findXamlNode(anc, nodeId));
}

export function updateXamlNode(
  root: XamlNode,
  id: string,
  updater: (node: XamlNode) => XamlNode
): XamlNode {
  if (root.id === id) return updater(root);
  return {
    ...root,
    children: root.children.map(c => updateXamlNode(c, id, updater)),
  };
}

// Single-child safe append: if appending a 2nd content child into Border/Expander/ScrollViewer/etc., auto-wrap in StackPanel!
export function appendChildNode(root: XamlNode, parentId: string, child: XamlNode): XamlNode {
  const parent = findXamlNode(root, parentId);
  if (!parent || !canAppendChild(parent, child)) return root;
  const explicit = parent.children.find(c => [`${parent.tag}.Content`, `${parent.tag}.Child`].includes(c.tag));
  if (explicit && !child.tag.includes('.') && CONTENT_TAGS.has(parent.tag)) {
    return appendChildNode(root, explicit.id, child);
  }
  return appendPreparedNode(root, parentId, avoidNameCollisions(root, child, parentId));
}

function appendPreparedNode(root: XamlNode, parentId: string, child: XamlNode): XamlNode {
  return updateXamlNode(root, parentId, node => {
    if (SINGLE_CHILD_CONTAINERS.has(node.tag) && !child.tag.includes('.')) {
      const propChildren = node.children.filter(c => c.tag.includes('.'));
      const contentChildren = node.children.filter(c => !c.tag.includes('.'));

      if (contentChildren.length === 1 && contentChildren[0].tag === 'StackPanel') {
        // Append directly into the existing inner StackPanel
        const innerStack = contentChildren[0];
        return {
          ...node,
          children: node.children.map(existing => existing === innerStack
            ? { ...innerStack, children: [...innerStack.children, child] } : existing),
        };
      }
      if (contentChildren.length >= 1) {
        // Wrap existing + new child inside a clean StackPanel so WinUI single-child rule is ALWAYS respected!
        const wrapperId = nextNodeId();
        const textAfter = node.textAfter && { ...node.textAfter };
        if (textAfter) {
          textAfter[wrapperId] = contentChildren.map(c => textAfter[c.id] ?? '').join('');
          for (const c of contentChildren) delete textAfter[c.id];
        }
        return {
          ...node,
          textAfter,
          children: [
            ...propChildren,
            {
              id: wrapperId,
              tag: 'StackPanel',
              attrs: { Spacing: '10' },
              children: [...contentChildren, child],
            },
          ],
        };
      }
    }
    return {
      ...node,
      children: [...node.children, child],
    };
  });
}

export function insertRelativeNode(
  root: XamlNode,
  siblingId: string,
  newNode: XamlNode,
  position: 'before' | 'after'
): XamlNode {
  const parent = findParentNode(root, siblingId);
  if (!parent || !canAppendChild(parent, newNode)) return root;
  const sibling = parent.children.find(c => c.id === siblingId);
  if (!sibling || sibling.tag.includes('.') || newNode.tag.includes('.')) return root;
  const prepared = avoidNameCollisions(root, newNode, parent.id);
  return updateXamlNode(root, parent.id, node => insertWithinParent(node, siblingId, prepared, position));
}

function insertWithinParent(root: XamlNode, siblingId: string, newNode: XamlNode, position: 'before' | 'after'): XamlNode {
  const idx = root.children.findIndex(c => c.id === siblingId);
  if (idx !== -1) {
    if (SINGLE_CHILD_CONTAINERS.has(root.tag) && !newNode.tag.includes('.') && !root.children[idx].tag.includes('.')) {
      // Single-child container: wrap siblings into StackPanel instead of adding illegal 2nd direct child
      const existing = root.children[idx];
      const ordered = position === 'before' ? [newNode, existing] : [existing, newNode];
      const wrapped: XamlNode = {
        id: nextNodeId(),
        tag: 'StackPanel',
        attrs: { Spacing: '10' },
        children: ordered,
      };
      const copy = [...root.children];
      copy.splice(idx, 1, wrapped);
      const textAfter = root.textAfter && { ...root.textAfter };
      if (textAfter && Object.hasOwn(textAfter, existing.id)) {
        textAfter[wrapped.id] = textAfter[existing.id];
        delete textAfter[existing.id];
      }
      return { ...root, children: copy, textAfter };
    }
    const copy = [...root.children];
    copy.splice(position === 'before' ? idx : idx + 1, 0, newNode);
    return { ...root, children: copy };
  }
  return root;
}

export function duplicateXamlNode(root: XamlNode, targetId: string): { nextRoot: XamlNode; clonedId: string | null } {
  const target = findXamlNode(root, targetId);
  if (!target || targetId === root.id) return { nextRoot: root, clonedId: null };
  const cloned = cloneXamlNode(target);
  const nextRoot = insertRelativeNode(root, targetId, cloned, 'after');
  return { nextRoot, clonedId: nextRoot === root ? null : cloned.id };
}

export function deleteXamlNode(root: XamlNode, id: string): XamlNode {
  return extractXamlNode(root, id).nextRoot;
}

export function moveXamlNode(root: XamlNode, id: string, dir: -1 | 1): XamlNode {
  const idx = root.children.findIndex(c => c.id === id);
  if (idx !== -1) {
    if (hasMeaningfulText(root)) return root;
    const target = idx + dir;
    if (target < 0 || target >= root.children.length) return root;
    const copy = [...root.children];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    return { ...root, children: copy };
  }
  return {
    ...root,
    children: root.children.map(c => moveXamlNode(c, id, dir)),
  };
}

export function extractXamlNode(root: XamlNode, id: string): { removed: XamlNode | null; nextRoot: XamlNode } {
  const parent = findParentNode(root, id);
  if (!parent || hasMeaningfulText(parent)) return { removed: null, nextRoot: root };
  const index = parent.children.findIndex(child => child.id === id);
  const removed = parent.children[index];
  const children = parent.children.filter(child => child.id !== id);
  const textAfter = parent.textAfter ? { ...parent.textAfter } : undefined;
  let text = parent.text;
  if (textAfter && Object.hasOwn(textAfter, id)) {
    const previous = parent.children[index - 1];
    if (previous) textAfter[previous.id] = (textAfter[previous.id] ?? '') + textAfter[id];
    else text = (text ?? '') + textAfter[id];
    delete textAfter[id];
  }
  return { removed, nextRoot: updateXamlNode(root, parent.id, node => ({ ...node, children, text, textAfter })) };
}

export function getVisualContent(node: XamlNode): XamlNode[] {
  const explicit = node.children.find(child => [node.tag + '.Content', node.tag + '.Child'].includes(child.tag));
  const children = explicit?.children ?? node.children;
  return children.filter(child => !child.tag.includes('.') && !(node.tag === 'NavigationView' && child.tag === 'NavigationViewItem'));
}
