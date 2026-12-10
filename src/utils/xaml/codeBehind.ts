import { getWinUIEvents } from '../winuiPropertySchema.ts';
import type { DocumentRootKind, WindowDoc, XamlNode } from './model.ts';
import { findParentNode } from './tree.ts';
import { findNavigationFrame, findSelectorContent } from './navigation.ts';
import { createsXamlNameScope } from './namescope.ts';

const CS_KEYWORDS = new Set(('abstract as base bool break byte case catch char checked class const continue decimal default delegate do double else enum event explicit extern false finally fixed float for foreach goto if implicit in int interface internal is lock long namespace new null object operator out override params private protected public readonly ref return sbyte sealed short sizeof stackalloc static string struct switch this throw true try typeof uint ulong unchecked unsafe ushort using virtual void volatile while').split(' '));

export function isCSharpIdentifier(value: string): boolean {
  return /^[\p{L}_][\p{L}\p{M}\p{Nd}\p{Pc}]*$/u.test(value) && !CS_KEYWORDS.has(value);
}

export function isXamlClassName(value: string): boolean {
  const segments = value.split('.');
  return segments.every(isCSharpIdentifier) && segments.at(-1) !== 'InitializeComponent';
}

export function nextAvailableClassName(base: string, windows: WindowDoc[]): string {
  const taken = new Set(windows.map(doc => doc.className));
  let name = base;
  for (let suffix = 2; taken.has(name); suffix++) name = base + suffix;
  return name;
}

function csharpString(value: string): string {
  return JSON.stringify(value).replace(/[\u0085\u2028\u2029]/g, ch => `\\u${ch.charCodeAt(0).toString(16).padStart(4, '0')}`);
}

export function generateCodeBehindCs(win: WindowDoc): string {
  if (!isXamlClassName(win.className)) throw new Error('Invalid XAML class name: ' + win.className);
  const parts = win.className.split('.');
  const clsName = parts.pop() || 'MainWindow';
  const ns = parts.join('.');
  const rootKind: DocumentRootKind = win.rootKind || 'Window';

  const handlers = new Map<string, { signature: string; body: string }>();
  const makeSelectionBody = (n: XamlNode): string => {
    const navigation = n.tag === 'NavigationView';
    const selector = n.tag === 'SelectorBar';
    if (!navigation && !selector) return '';
    const parent = findParentNode(win.root, n.id);
    const frame = navigation
      ? findNavigationFrame(n)
      : parent ? findSelectorContent(parent, n.id) : undefined;
    const pages = frame?.children.filter(page => page.attrs['x:Name'] && Object.hasOwn(page.attrs, 'Tag')) ?? [];
    if (!pages.length) return '';
    const readTag = navigation
      ? 'args.IsSettingsSelected ? "settings" : (args.SelectedItemContainer as NavigationViewItem)?.Tag?.ToString()'
      : 'sender.SelectedItem?.Tag?.ToString()';
    const lines = pages.map(page => {
      const name = page.attrs['x:Name'];
      if (!isCSharpIdentifier(name)) throw new Error('Invalid x:Name: ' + name);
      return `            this.${name}.Visibility = tag == ${csharpString(page.attrs.Tag)} ? Visibility.Visible : Visibility.Collapsed;`;
    });
    return [`            string? tag = ${readTag};`, ...lines].join('\n');
  };

  const walk = (node: XamlNode, isTemplate = false) => {
    for (const event of getWinUIEvents(node.tag)) {
      if (!Object.hasOwn(node.attrs, event.name)) continue;
      const name = node.attrs[event.name];
      if (!isCSharpIdentifier(name) || [clsName, 'InitializeComponent', 'Connect', 'GetBindingConnector'].includes(name)) {
        throw new Error('Invalid event handler name: ' + name);
      }
      const signature = `${event.sender} sender, ${event.args} args`;
      const body = event.name === 'SelectionChanged' && !isTemplate ? makeSelectionBody(node) : '';
      const existing = handlers.get(name);
      if (!existing) handlers.set(name, { signature, body });
      else if (signature !== existing.signature || body !== existing.body) {
        throw new Error('Different events share the same handler name: ' + name);
      }
    }
    const template = isTemplate || createsXamlNameScope(node);
    node.children.forEach(child => walk(child, template));
  };

  walk(win.root);
  if (win.rootMarkup) walk(win.rootMarkup.wrapper);
  const eventMethods = Array.from(handlers, ([name, { signature, body }]) =>
    `        private void ${name}(${signature})\n        {${body ? `\n${body}` : ''}\n        }`);

  const handlerBlock = eventMethods.length ? `\n\n${eventMethods.join('\n\n')}` : '';

  if (rootKind === 'Page' || rootKind === 'UserControl') {
    return `using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;

${ns ? `namespace ${ns}\n{` : ''}
    public sealed partial class ${clsName} : global::Microsoft.UI.Xaml.Controls.${rootKind}
    {
        public ${clsName}()
        {
            this.InitializeComponent();
        }${handlerBlock}
    }
${ns ? '}' : ''}
`;
  }

  const sizeLines: string[] = [];
  if (win.width && win.height && [win.width, win.height].every(value => Number.isFinite(value) && value > 0 && value <= 2147483647)) {
    sizeLines.push(`            this.AppWindow.Resize(new global::Windows.Graphics.SizeInt32(${Math.round(win.width)}, ${Math.round(win.height)}));`);
  }
  if (win.fixedSize) {
    sizeLines.push(`            if (this.AppWindow.Presenter is global::Microsoft.UI.Windowing.OverlappedPresenter presenter)
            {
                presenter.IsResizable = false;
            }`);
  }
  const sizeBlock = sizeLines.length ? `\n${sizeLines.join('\n')}` : '';

  return `using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;

${ns ? `namespace ${ns}\n{` : ''}
    public sealed partial class ${clsName} : global::Microsoft.UI.Xaml.Window
    {
        public ${clsName}()
        {
            this.InitializeComponent();${sizeBlock}
        }${handlerBlock}
    }
${ns ? '}' : ''}
`;
}
