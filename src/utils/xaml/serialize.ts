import type { RootMarkup, WindowBackdropKind, WindowDoc, XamlNode } from './model.ts';
import { PRESENTATION_NS, XAML_NS, XML_NAME } from './xmlNames.ts';
import { isXamlClassName } from './codeBehind.ts';

function escXml(value: string, attribute = false): string {
  const escaped = value.replace(/[&<>"\r\uE000-\uF8FF]/g, char => {
    switch (char) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      default: return `&#x${char.charCodeAt(0).toString(16).toUpperCase()};`;
    }
  });
  return attribute ? escaped.replace(/\t/g, '&#x9;').replace(/\n/g, '&#xA;') : escaped;
}

function escGlyph(value: string): string {
  return /^&#x[0-9a-f]{1,6};$/i.test(value) && Number.parseInt(value.slice(3), 16) >= 0xe000 &&
    Number.parseInt(value.slice(3), 16) <= 0xf8ff ? value : escXml(value, true);
}

// Non-WinUI internal/design-time helper attributes stripped from emitted production XAML
const INTERNAL_DESIGN_ATTRS = new Set([
  'SettingsItemLabel',
  'FlyoutText',
  'SelectedPage',
]);

function isGlyphIconValue(val?: string): boolean {
  if (!val) return false;
  if (/^&#x[e-f][0-9a-f]{3};$/i.test(val)) return Number.parseInt(val.slice(3), 16) <= 0xf8ff;
  if (/^[0-9a-fA-F]{4}$/.test(val)) return true;
  const cp = val.codePointAt(0) ?? 0;
  return cp >= 0xe000 && cp <= 0xf8ff;
}

function normalizeGlyphEntity(val: string): string {
  const m = val.match(/^&#x([0-9a-fA-F]{1,6});$/);
  if (m) return escGlyph(`&#x${m[1].toUpperCase()};`);
  if (/^[0-9a-fA-F]{4}$/.test(val)) return `&#x${val.toUpperCase()};`;
  const cp = val.codePointAt(0) ?? 0;
  if (cp >= 0xe000 && cp <= 0xf8ff) return `&#x${cp.toString(16).toUpperCase()};`;
  return val;
}

function usesCommunityToolkit(node: XamlNode): boolean {
  if (node.tag.startsWith('controls:')) return true;
  return node.children.some(usesCommunityToolkit);
}

export function serializeNodeToXaml(
  node: XamlNode, indent = '    ', format = false, inheritedSpace = false,
): string {
  if (!XML_NAME.test(node.tag)) throw new Error('Invalid XAML element name: ' + node.tag);
  const attributes: string[] = [];
  let icon = '';
  for (const [key, value] of Object.entries(node.attrs)) {
    if (!node.imported && INTERNAL_DESIGN_ATTRS.has(key)) continue;
    if (!XML_NAME.test(key)) continue;
    const iconProperty = ['NavigationViewItem', 'AppBarButton', 'AppBarToggleButton'].includes(node.tag);
    if (!node.imported && key === 'Icon' && iconProperty && isGlyphIconValue(value)) {
      icon = `<${node.tag}.Icon><FontIcon Glyph="${normalizeGlyphEntity(value)}" /></${node.tag}.Icon>`;
      continue;
    }
    const escaped = !node.imported && node.tag === 'FontIcon' && key === 'Glyph'
      ? escGlyph(value) : escXml(value, true);
    attributes.push(` ${key}="${escaped}"`);
  }

  // The workbench stores Grid tracks as editable strings. XAML uses definition collections.
  const tracks = !node.imported && node.tag === 'Grid' ? ['Column', 'Row'].flatMap(axis => {
    const key = `${axis}Definitions`;
    const value = node.attrs[key];
    if (value === undefined) return [];
    const index = attributes.findIndex(attr => attr.startsWith(` ${key}=`));
    if (index >= 0) attributes.splice(index, 1);
    if (node.children.some(child => child.tag === `Grid.${key}`)) return [];
    const dimension = axis === 'Column' ? 'Width' : 'Height';
    const definitions = value.split(',').map(track =>
      `<${axis}Definition ${dimension}="${escXml(track.trim(), true)}" />`).join('');
    return [`<Grid.${key}>${definitions}</Grid.${key}>`];
  }) : [];

  const start = `${indent}<${node.tag}${attributes.join('')}`;
  const end = `</${node.tag}>`;
  const properties = [...tracks, ...(icon ? [icon] : [])];
  const preserveSpace = node.attrs['xml:space'] === 'preserve' ||
    (inheritedSpace && node.attrs['xml:space'] !== 'default');
  const clearFormattingSpace = format && !preserveSpace && node.children.length > 0 &&
    !node.text?.trim() && !Object.values(node.textAfter ?? {}).some(text => text.trim()) &&
    /^(?:Window|Page|UserControl|StackPanel|Grid|Canvas|CommandBar|SplitView|RelativePanel|[^.]+\.(?:Resources|ColumnDefinitions|RowDefinitions|Content|Pane|MenuItems))$/.test(node.tag.split(':').at(-1)!);
  if (!clearFormattingSpace && (node.text !== undefined || node.textAfter || (node.imported && node.children.length))) {
    const textAfter = Object.assign(Object.create(null) as Record<string, string>, node.textAfter);
    const children = node.children.map(child => {
      const trailing = textAfter[child.id] ?? '';
      delete textAfter[child.id];
      return serializeNodeToXaml(child, '', format, preserveSpace) + escXml(trailing);
    });
    return `${start}>${properties.join('')}${escXml(node.text ?? '')}${children.join('')}${Object.values(textAfter).map(value => escXml(value)).join('')}${end}`;
  }
  const innerIndent = indent + '    ';
  const inner = [...properties.map(property => innerIndent + property),
    ...node.children.map(child => serializeNodeToXaml(child, innerIndent, format, preserveSpace))];
  return inner.length === 0 ? `${start} />` : `${start}>\n${inner.join('\n')}\n${indent}${end}`;
}

function backdropNode(kind: WindowBackdropKind, owner = 'Window'): XamlNode[] {
  if (kind === 'None') return [];
  return [{ id: 'backdrop', tag: `${owner}.SystemBackdrop`, attrs: {}, children: [{
    id: 'backdrop-value',
    tag: (owner.includes(':') ? owner.split(':')[0] + ':' : '') +
      (kind === 'DesktopAcrylic' ? 'DesktopAcrylicBackdrop' : 'MicaBackdrop'),
    attrs: kind === 'DesktopAcrylic' ? {} : { Kind: kind === 'MicaAlt' ? 'BaseAlt' : 'Base' },
    children: [],
  }] }];
}

function inheritedXmlAttributes(markup?: RootMarkup): Record<string, string> {
  if (!markup) return {};
  const walk = (node: XamlNode, inherited: Record<string, string>): Record<string, string> | undefined => {
    if (node.id === markup.contentId) return inherited;
    const attrs = { ...inherited, ...Object.fromEntries(Object.entries(node.attrs).filter(([key]) =>
      key === 'xmlns' || key.startsWith('xmlns:') || ['xml:lang', 'xml:space', 'xml:base'].includes(key))) };
    if (!markup.contentId) return attrs;
    for (const child of node.children) {
      const found = walk(child, attrs);
      if (found) return found;
    }
  };
  return walk(markup.wrapper, {}) ?? {};
}

export function serializeWindowToXaml(win: WindowDoc, wrapRoot = true, requireClass = false, format = false): string {
  const markup = win.rootMarkup;
  if (!wrapRoot) {
    const namespaces = inheritedXmlAttributes(markup);
    return serializeNodeToXaml({ ...win.root, attrs: { ...namespaces, ...win.root.attrs } }, '', format);
  }

  const kind = win.rootKind || 'Window';
  const needsToolkit = usesCommunityToolkit(win.root);
  if (markup) {
    const { wrapper } = markup;
    const prefix = wrapper.tag.includes(':') ? wrapper.tag.split(':')[0] + ':' : '';
    const attrs = { ...wrapper.attrs };
    if (requireClass && !prefix) attrs.xmlns ??= PRESENTATION_NS;
    if (needsToolkit && !Object.hasOwn(attrs, 'xmlns:controls')) {
      attrs['xmlns:controls'] = 'using:CommunityToolkit.WinUI.Controls';
    }
    if (requireClass || win.className !== (markup.className ?? win.className)) {
      attrs[markup.classAttribute] = win.className;
      const classPrefix = markup.classAttribute.split(':')[0];
      attrs[`xmlns:${classPrefix}`] ??= XAML_NS;
    }


    const replaceContent = (node: XamlNode): XamlNode =>
      node.id === markup.contentId ? { ...win.root, id: node.id } : {
        ...node,
        children: node.children.map(replaceContent),
      };
    let children = wrapper.children.map(replaceContent);
    if (kind === 'Window' && win.title !== markup.title) {
      const titleProperty = children.find(child => child.tag.split(':').at(-1) === 'Window.Title');
      if (titleProperty) children = children.map(child => child === titleProperty ? { ...child, text: win.title } : child);
      else attrs.Title = win.title;
    }
    if (kind !== wrapper.tag.split(':').at(-1)) {
      children = children.map(child => child.tag.startsWith(wrapper.tag + '.')
        ? { ...child, tag: `${prefix}${kind}${child.tag.slice(wrapper.tag.length)}` } : child);
      if (kind !== 'Window') delete attrs.Title;
    }
    if (kind === 'Window' && win.backdrop !== markup.backdrop) {
      const propertyTag = `${prefix}Window.SystemBackdrop`;
      delete attrs.SystemBackdrop;
      const index = children.findIndex(child => child.tag.split(':').at(-1) === propertyTag.split(':').at(-1));
      const replacement = backdropNode(win.backdrop, `${prefix}Window`);
      if (index < 0) children.unshift(...replacement);
      else children.splice(index, 1, ...replacement.map(child => ({ ...child, id: children[index].id })));
    }
    if (!markup.contentId && (win.root.id !== markup.emptyRootId || win.root.children.length ||
      Object.keys(win.root.attrs).length || win.root.text !== undefined)) {
      const content = children.find(child => child.tag.split(':').at(-1) === kind + '.Content');
      if (content) children = children.map(child => child === content
        ? { ...child, children: [...child.children, win.root] } : child);
      else children.push(win.root);
    }
    return serializeNodeToXaml({ ...wrapper, tag: prefix + kind, attrs, children }, '', format);
  }

  return serializeNodeToXaml({
    id: 'document',
    tag: kind,
    attrs: {
      'x:Class': win.className,
      xmlns: PRESENTATION_NS,
      'xmlns:x': XAML_NS,
      ...(needsToolkit ? { 'xmlns:controls': 'using:CommunityToolkit.WinUI.Controls' } : {}),
      ...(kind === 'Window' ? { Title: win.title } : {}),
    },
    children: [...(kind === 'Window' ? backdropNode(win.backdrop) : []), win.root],
  }, '', format);
}
