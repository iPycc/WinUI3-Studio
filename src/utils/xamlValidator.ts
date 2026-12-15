import type { Locale } from '../context/I18nContext';
import type { WindowDoc, XamlNode } from './xamlEngine.ts';
import { createsXamlNameScope, isCSharpIdentifier, isXamlClassName, SINGLE_CHILD_CONTAINERS } from './xamlEngine.ts';
import { XML_NAME } from './xaml/xmlNames.ts';
import { getWinUIEvents } from './winuiPropertySchema.ts';

export interface XamlValidationIssue {
  nodeId: string;
  tag: string;
  severity: 'error' | 'warning';
  message: string;
}

const XAML_NS = 'http://schemas.microsoft.com/winfx/2006/xaml';

export function validateWindowDoc(win: WindowDoc, locale: Locale = 'zh-CN'): XamlValidationIssue[] {
  const issues: XamlValidationIssue[] = [];
  const report = (node: XamlNode, en: string, zh: string, severity: 'error' | 'warning' = 'error') => {
    issues.push({ nodeId: node.id, tag: node.tag, severity, message: locale === 'en-US' ? en : zh });
  };
  if (!isXamlClassName(win.className)) {
    report(win.root, 'x:Class must be a valid C# type name.', 'x:Class 必须是有效的 C# 类型名。');
  }

  const walk = (node: XamlNode, scope: Set<string>, prefixes: Set<string>) => {
    if (node.id === win.rootMarkup?.contentId && node !== win.root) node = win.root;
    if (createsXamlNameScope(node)) scope = new Set();
    const attrs = node.attrs;
    for (const key of Object.keys(attrs)) {
      if (!XML_NAME.test(key)) report(node, `Invalid attribute name: ${key}`, `无效的属性名：${key}`);
    }
    if (!XML_NAME.test(node.tag)) report(node, 'Invalid element name.', '无效的元素名。');
    const propertyNames = new Set<string>();
    for (const child of node.children) {
      if (!child.tag.startsWith(node.tag + '.')) continue;
      const property = child.tag.slice(node.tag.length + 1);
      if (propertyNames.has(property) || Object.hasOwn(attrs, property)) {
        report(node, `Property ${property} is set more than once.`, `属性 ${property} 被重复设置。`);
      }
      propertyNames.add(property);
    }
    const tag = node.tag.split(':').at(-1)!;
    const namespaceDeclarations = Object.entries(attrs).filter(([key]) => key.startsWith('xmlns:'));
    if (namespaceDeclarations.length) {
      prefixes = new Set(prefixes);
      for (const [key, value] of namespaceDeclarations) {
        const prefix = key.slice('xmlns:'.length);
        if (value === XAML_NS) prefixes.add(prefix);
        else prefixes.delete(prefix);
      }
    }
    const name = attrs.Name || [...prefixes].map(prefix => attrs[`${prefix}:Name`]).find(Boolean);
    if (name) {
      if (scope.has(name)) report(node, `Duplicate name "${name}" in this XAML namescope.`, `当前 XAML 名称作用域中存在重复的名称「${name}」。`);
      scope.add(name);
    }

    if (tag === 'InfoBadge' && attrs.Value !== undefined) {
      const value = attrs.Value.trim();
      if (!/^\{[^{}\s][\s\S]*\}$/.test(value) &&
          (!/^[+-]?\d+$/.test(value) || Number(value) < -1 || Number(value) > 2147483647)) {
        report(node, 'InfoBadge.Value must be a binding, a resource reference, or an integer from -1 to 2147483647.',
          'InfoBadge.Value 应使用绑定、资源引用，或 -1 到 2147483647 之间的整数。');
      }
    }

    const directChildren = node.children.filter(child => !child.tag.includes('.'));
    if (SINGLE_CHILD_CONTAINERS.has(tag) || ['Window', 'Page', 'UserControl', 'SplitView', 'NavigationView', 'Button', 'DropDownButton', 'HyperlinkButton', 'RepeatButton', 'ToggleButton', 'SplitButton', 'ToggleSplitButton', 'CheckBox', 'RadioButton', 'ContentControl'].includes(tag)) {
      const explicit = node.children.some(child => [tag + '.Content', tag + '.Child'].includes(child.tag.split(':').at(-1)!));
      const explicitContent = node.children.find(child => [tag + '.Content', tag + '.Child'].includes(child.tag.split(':').at(-1)!));
      if ((explicitContent && (Object.hasOwn(attrs, 'Content') || Object.hasOwn(attrs, 'Child'))) || directChildren.length > 1 || ((explicit || Object.hasOwn(attrs, 'Content') || Object.hasOwn(attrs, 'Child')) && directChildren.length > 0)) {
        report(node, `${tag} has more than one content value. Group visual children in a panel.`,
          `${tag} 的内容只能设置一次，可使用面板容纳多个可视子元素。`);
      }
    }

    if (node.tag === 'WrapPanel') {
      report(node, 'WrapPanel requires the Community Toolkit namespace.', 'WrapPanel 需要声明 Community Toolkit 命名空间。');
    }
    if (tag === 'DropDownButton' && directChildren.some(child => child.tag === 'MenuFlyoutItem')) {
      report(node, 'Put menu items inside DropDownButton.Flyout and MenuFlyout.', '请将下拉菜单项放入 DropDownButton.Flyout 和 MenuFlyout。');
    }
    for (const { name: event } of getWinUIEvents(node.tag)) {
      if (Object.hasOwn(attrs, event) && !isCSharpIdentifier(attrs[event])) {
        report(node, `${event} requires a valid C# handler name.`, `${event} 需要有效的 C# 事件处理函数名。`);
      }
    }
    if (attrs.FlyoutText && !node.imported) {
      report(node, 'FlyoutText is a legacy designer property. Use Flyout content for production XAML.',
        'FlyoutText 是旧版设计器字段，正式 XAML 应使用 Flyout 内容。', 'warning');
    }

    for (const child of node.children) walk(child, scope, prefixes);
  };

  const scope = new Set<string>();
  const prefixes = new Set(['x']);
  if (win.rootMarkup) walk(win.rootMarkup.wrapper, scope, prefixes);
  if (!win.rootMarkup?.contentId) walk(win.root, scope, prefixes);
  return issues;
}
