export interface XamlNode {
  id: string;
  tag: string;
  attrs: Record<string, string>;
  text?: string;
  textAfter?: Record<string, string>;
  imported?: boolean;
  navigationTargetId?: string;
  selectorOwnerId?: string;
  children: XamlNode[];
}

export type WindowBackdropKind = 'Mica' | 'MicaAlt' | 'DesktopAcrylic' | 'None';
export type WindowStarterKind = 'blank' | 'sidebar' | 'tabs' | 'split';
export type DocumentRootKind = 'Window' | 'Page' | 'UserControl';

export interface RootMarkup {
  wrapper: XamlNode;
  contentId?: string;
  emptyRootId?: string;
  title?: string;
  className?: string;
  classAttribute: string;
  backdrop: WindowBackdropKind;
}

export interface WindowDoc {
  id: string;
  title: string;
  className: string;
  rootKind?: DocumentRootKind;
  backdrop: WindowBackdropKind;
  background?: string;
  width?: number | null;
  height?: number | null;
  fixedSize?: boolean;
  density?: 'compact' | 'standard' | 'touch';
  root: XamlNode;
  rootMarkup?: RootMarkup;
}

export const DEFAULT_APP_RESOURCES_XAML = `<ResourceDictionary
    xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
    xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml">
    <!-- Shared App-level Styles & Resources -->
    <CornerRadius x:Key="AppCardCornerRadius">8</CornerRadius>
    <Thickness x:Key="AppPagePadding">28</Thickness>
</ResourceDictionary>`;

let nodeCounter = 1;
export function nextNodeId(): string {
  nodeCounter += 1;
  return `xn_${Date.now().toString(36)}_${nodeCounter}`;
}

export function cloneXamlNode(node: XamlNode): XamlNode {
  const children = node.children.map(cloneXamlNode);
  const textAfter = node.textAfter && Object.fromEntries(
    node.children.flatMap((child, index) => Object.hasOwn(node.textAfter!, child.id)
      ? [[children[index].id, node.textAfter![child.id]]] : [])
  );
  return { ...node, id: nextNodeId(), attrs: { ...node.attrs }, children, textAfter };
}
