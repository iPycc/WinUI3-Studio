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
  if (!parent) return root;
  const explicit = parent.children.find(c => [`${parent.tag}.Content`, `${parent.tag}.Child`].includes(c.tag));
  if (explicit && !child.tag.includes('.') && SINGLE_CHILD_CONTAINERS.has(parent.tag)) {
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
        return {
          ...node,
          children: [
            ...propChildren,
            {
              id: nextNodeId(),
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
  if (!parent) return root;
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
      return { ...root, children: copy };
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
  return { nextRoot: insertRelativeNode(root, targetId, cloned, 'after'), clonedId: cloned.id };
}

export function deleteXamlNode(root: XamlNode, id: string): XamlNode {
  return extractXamlNode(root, id).nextRoot;
}

export function moveXamlNode(root: XamlNode, id: string, dir: -1 | 1): XamlNode {
  const idx = root.children.findIndex(c => c.id === id);
  if (idx !== -1) {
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
  if (!parent) return { removed: null, nextRoot: root };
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
