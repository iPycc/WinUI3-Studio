import { nextNodeId } from './model.ts';
import type { DocumentRootKind, RootMarkup, WindowBackdropKind, WindowDoc, XamlNode } from './model.ts';
import { PRESENTATION_NS, XAML_NS, XML_NAME } from './xmlNames.ts';

type ParsedXaml = {
  ok: true;
  root: XamlNode;
  title?: string;
  className?: string;
  rootKind?: DocumentRootKind;
  backdrop?: WindowBackdropKind;
  rootMarkup?: RootMarkup;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isStringMap(value: unknown): value is Record<string, string> {
  return isRecord(value) && Object.values(value).every(item => typeof item === 'string');
}

function isStoredNode(root: unknown): root is XamlNode {
  const ids = new Set<string>();
  const walk = (node: unknown, depth: number): boolean => {
    if (!isRecord(node) || depth > 100 || ids.size >= 10_000 ||
      typeof node.id !== 'string' || ids.has(node.id) || typeof node.tag !== 'string' || !XML_NAME.test(node.tag) ||
      !isStringMap(node.attrs) || !Array.isArray(node.children) ||
      (node.text !== undefined && typeof node.text !== 'string') ||
      (node.textAfter !== undefined && !isStringMap(node.textAfter)) ||
      (node.imported !== undefined && typeof node.imported !== 'boolean') ||
      (node.navigationTargetId !== undefined && typeof node.navigationTargetId !== 'string') ||
      (node.selectorOwnerId !== undefined && typeof node.selectorOwnerId !== 'string')) return false;
    ids.add(node.id);
    return node.children.every(child => walk(child, depth + 1));
  };
  return walk(root, 0);
}

export function isStoredWindowDocument(value: unknown): value is WindowDoc {
  if (!isRecord(value) || typeof value.id !== 'string' || typeof value.title !== 'string' ||
    typeof value.className !== 'string' ||
    (value.rootKind !== undefined && (typeof value.rootKind !== 'string' || !['Window', 'Page', 'UserControl'].includes(value.rootKind))) ||
    (typeof value.backdrop !== 'string' || !['Mica', 'MicaAlt', 'DesktopAcrylic', 'None'].includes(value.backdrop)) ||
    (value.background !== undefined && typeof value.background !== 'string') ||
    (value.fixedSize !== undefined && typeof value.fixedSize !== 'boolean') ||
    ![value.width, value.height].every(size => size == null || (typeof size === 'number' && Number.isFinite(size) && size >= 0)) ||
    !isStoredNode(value.root)) return false;
  const markup = value.rootMarkup;
  return markup === undefined || (isRecord(markup) && isStoredNode(markup.wrapper) &&
    typeof markup.classAttribute === 'string' && XML_NAME.test(markup.classAttribute) &&
    [markup.title, markup.className, markup.contentId, markup.emptyRootId].every(item => item === undefined || typeof item === 'string') &&
    typeof markup.backdrop === 'string' && ['Mica', 'MicaAlt', 'DesktopAcrylic', 'None'].includes(markup.backdrop));
}

function retainDesignMetadata(previous: XamlNode, current: XamlNode): XamlNode {
  if (previous === current || previous.tag !== current.tag) return current;
  const linksByName = new Map(previous.children.filter(node => node.attrs['x:Name'])
    .map(node => [node.attrs['x:Name'], node]));
  const children = current.children.map((child, index) => {
    const previousChild = child.attrs['x:Name'] ? linksByName.get(child.attrs['x:Name']) : previous.children[index];
    const label = (node: XamlNode) => node.attrs.Content ?? node.attrs.Label ?? node.attrs.Text ?? '';
    return previousChild && (child.attrs['x:Name'] || label(child) === label(previousChild))
      ? retainDesignMetadata(previousChild, child) : child;
  });
  return { ...current, children, navigationTargetId: current.navigationTargetId ?? previous.navigationTargetId };
}

function remapContentPlaceholder(node: XamlNode, previousId: string | undefined, nextId: string): XamlNode {
  if (node.id === previousId) return { ...node, id: nextId };
  const textAfter = node.textAfter && { ...node.textAfter };
  if (textAfter && previousId && Object.hasOwn(textAfter, previousId)) {
    textAfter[nextId] = textAfter[previousId];
    if (previousId !== nextId) delete textAfter[previousId];
  }
  return { ...node, textAfter, children: node.children.map(child => remapContentPlaceholder(child, previousId, nextId)) };
}

export function applyParsedXaml(win: WindowDoc, parsed: ParsedXaml): WindowDoc {
  return {
    ...win,
    root: retainDesignMetadata(win.root, parsed.root),
    title: parsed.title ?? win.title,
    className: parsed.className ?? win.className,
    rootKind: parsed.rootKind ?? win.rootKind,
    backdrop: parsed.backdrop ?? win.backdrop,
    rootMarkup: parsed.rootMarkup ? {
      ...parsed.rootMarkup, title: parsed.title ?? win.title, className: parsed.className ?? win.className,
    } : win.rootMarkup ? { ...win.rootMarkup, contentId: win.rootMarkup.contentId ? parsed.root.id : undefined,
      emptyRootId: win.rootMarkup.contentId ? undefined : win.rootMarkup.emptyRootId,
      wrapper: remapContentPlaceholder(win.rootMarkup.wrapper, win.rootMarkup.contentId, parsed.root.id) } : undefined,
  };
}

export function parseXamlDocument(xamlText: string): ParsedXaml | { ok: false; error: string } {
  const source = xamlText.trim();
  if (!source) return { ok: false, error: '请输入 XAML 内容。' };
  if (source.length > 2_000_000) return { ok: false, error: 'XAML 文件超过大小限制。' };
  if (/<!DOCTYPE\s/i.test(source)) return { ok: false, error: 'XAML 不支持 DTD。' };

  const parser = new DOMParser();
  const parserError = (document: Document): Element | undefined =>
    document.documentElement.localName === 'parsererror' ? document.documentElement :
      document.getElementsByTagNameNS?.('http://www.mozilla.org/newlayout/xml/parsererror.xml', 'parsererror')[0];
  let doc = parser.parseFromString(source, 'application/xml');
  if (parserError(doc)) {
    // Palette fragments may omit the standard XAML namespace declarations.
    const prepared = source.replace(/<([\p{L}_][\w:.-]*)(?=[\s/>])/u, (tag) => tag
      + (!/xmlns:x\s*=/.test(source) && /(?:\s|<)x:/.test(source) ? ` xmlns:x="${XAML_NS}"` : '')
      + (!/xmlns:controls\s*=/.test(source) && /<controls:/.test(source)
        ? ' xmlns:controls="using:CommunityToolkit.WinUI.Controls"' : ''));
    if (prepared !== source) doc = parser.parseFromString(prepared, 'application/xml');
  }
  const error = parserError(doc);
  if (error) {
    return { ok: false, error: error.textContent?.trim() || 'XAML 格式无效。' };
  }

  let count = 0;
  const elToNode = (el: Element, depth = 0): XamlNode => {
    if (++count > 10_000 || depth > 100) throw new Error('XAML 元素数量或嵌套深度超过限制。');
    const node: XamlNode = {
      id: nextNodeId(), tag: el.tagName, imported: true,
      attrs: Object.fromEntries(Array.from(el.attributes, attr => [attr.name, attr.value])),
      children: [],
    };
    let lastChild: XamlNode | undefined;
    for (const item of Array.from(el.childNodes)) {
      if (item.nodeType === 1) {
        lastChild = elToNode(item as Element, depth + 1);
        node.children.push(lastChild);
      } else if (item.nodeType === 3 || item.nodeType === 4) {
        const value = item.nodeValue ?? '';
        if (lastChild) {
          const after = node.textAfter ??= {};
          after[lastChild.id] = (after[lastChild.id] ?? '') + value;
        } else node.text = (node.text ?? '') + value;
      }
    }
    return node;
  };

  try {
    const el = doc.documentElement;
    const wrapper = elToNode(el);
    if (![null, PRESENTATION_NS].includes(el.namespaceURI) ||
        !['Window', 'Page', 'UserControl'].includes(el.localName)) return { ok: true, root: wrapper };
    const rootKind = el.localName as DocumentRootKind;
    const rootProperty = (property: string) => wrapper.children.find(child => child.tag.split(':').at(-1) === el.localName + '.' + property);
    const title = el.getAttribute('Title') ?? rootProperty('Title')?.text;
    const classAttr = el.getAttributeNodeNS(XAML_NS, 'Class');
    const className = classAttr?.value;
    let classPrefix = Object.keys(wrapper.attrs).find(key => key.startsWith('xmlns:') && wrapper.attrs[key] === XAML_NS)?.slice(6);
    if (!classPrefix) {
      classPrefix = 'x';
      for (let i = 2; Object.hasOwn(wrapper.attrs, 'xmlns:' + classPrefix); i++) classPrefix = 'x' + i;
    }
    const backdropValue = rootProperty('SystemBackdrop')?.children[0];
    const backdrop = backdropValue?.tag.split(':').at(-1) === 'MicaBackdrop'
      ? backdropValue.attrs.Kind === 'BaseAlt' ? 'MicaAlt' : 'Mica'
      : backdropValue?.tag.split(':').at(-1) === 'DesktopAcrylicBackdrop' ? 'DesktopAcrylic' : 'None';

    const contentProperty = rootProperty('Content');
    const owner = contentProperty ?? wrapper;
    const contentIndex = owner.children.findIndex(child => !child.tag.includes('.'));
    const content = owner.children[contentIndex];
    const root: XamlNode = content ?? { id: nextNodeId(), tag: 'StackPanel', attrs: {}, children: [] };
    if (content) owner.children[contentIndex] = { id: content.id, tag: content.tag, attrs: {}, children: [] };
    return { ok: true, root, title, className, rootKind, backdrop, rootMarkup: {
      wrapper, contentId: content?.id, emptyRootId: content ? undefined : root.id,
      title, className, classAttribute: classAttr?.name ?? `${classPrefix}:Class`, backdrop,
    } };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'XAML 导入失败。' };
  }
}
