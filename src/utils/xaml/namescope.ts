import { getWinUIEvents } from '../winuiPropertySchema.ts';
import { cloneXamlNode } from './model.ts';
import type { XamlNode } from './model.ts';

const TEMPLATE_SCOPES = new Set(['ControlTemplate', 'DataTemplate', 'ItemsPanelTemplate']);
export function createsXamlNameScope(node: XamlNode): boolean {
  return TEMPLATE_SCOPES.has(node.tag.split(':').at(-1)!);
}

function nameAttributes(node: XamlNode) {
  return Object.entries(node.attrs).filter(([name]) => name === 'x:Name' || name === 'Name');
}

export function namesInScope(root: XamlNode, targetId = root.id): Set<string> {
  const scopedRoot = (node: XamlNode, scope: XamlNode): XamlNode | undefined => {
    if (node.id === targetId) return scope;
    for (const child of node.children) {
      const target = scopedRoot(child, createsXamlNameScope(child) ? child : scope);
      if (target) return target;
    }
  };
  const names = new Set<string>();
  const collect = (node: XamlNode) => {
    for (const [, name] of nameAttributes(node)) names.add(name);
    for (const { name } of getWinUIEvents(node.tag)) if (node.attrs[name]) names.add(node.attrs[name]);
    for (const child of node.children) if (!createsXamlNameScope(child)) collect(child);
  };
  collect(scopedRoot(root, root) ?? root);
  return names;
}

export function allocateName(used: Set<string>, base: string): string {
  let result = base;
  for (let suffix = 2; used.has(result); suffix++) result = `${base}_${suffix}`;
  used.add(result);
  return result;
}

function rewriteNameReferences(key: string, value: string, names: Map<string, string>) {
  if (key === 'Storyboard.TargetName' || /^RelativePanel\.(Above|Below|LeftOf|RightOf|Align(Left|Right|Top|Bottom|HorizontalCenter|VerticalCenter)With)$/.test(key)) {
    return names.get(value) ?? value;
  }
  if (!value.startsWith('{')) return value;
  return value.replace(/(\bElementName\s*=\s*|^\{x:Bind\s+(?:Path\s*=\s*)?|^\{x:Reference\s+(?:Name\s*=\s*)?)([\p{L}_][\p{L}\p{M}\p{Nd}\p{Pc}]*)/gu,
    (original, prefix: string, name: string) => names.has(name) ? prefix + names.get(name) : original);
}

export function avoidNameCollisions(root: XamlNode, incoming: XamlNode, parentId: string): XamlNode {
  const used = namesInScope(root, parentId);
  const nodeNames = new Map<string, string>();
  const replacements = new Map<string, string>();
  const collect = (node: XamlNode) => {
    for (const [, name] of nameAttributes(node)) {
      if (replacements.has(name)) continue;
      replacements.set(name, allocateName(used, name));
    }
    if (['NavigationView', 'SelectorBar'].includes(node.tag) && node.attrs.SelectionChanged &&
        /^(MainNav_|SelectorBar_)/.test(node.attrs.SelectionChanged)) {
      nodeNames.set(node.id, allocateName(used, node.attrs.SelectionChanged));
    }
    for (const child of node.children) if (!createsXamlNameScope(child)) collect(child);
  };
  const rewrite = (node: XamlNode): XamlNode => {
    const attrs = Object.fromEntries(Object.entries(node.attrs).map(([key, value]) => [
      key, key === 'x:Name' || key === 'Name' ? replacements.get(value) ?? value : rewriteNameReferences(key, value, replacements),
    ]));
    if (nodeNames.has(node.id)) attrs.SelectionChanged = nodeNames.get(node.id)!;
    return { ...node, attrs, children: node.children.map(child => createsXamlNameScope(child) ? child : rewrite(child)) };
  };
  if (createsXamlNameScope(incoming)) return incoming;
  collect(incoming);
  return replacements.size || nodeNames.size ? rewrite(incoming) : incoming;
}
