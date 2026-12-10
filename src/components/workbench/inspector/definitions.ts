import type { WindowDoc, XamlNode } from '../../../utils/xamlEngine';

export interface PropertyInspectorProps {
  windows: WindowDoc[];
  drafts: Map<string, { text: string; base: string }>;
  readXamlFile: (file: File) => Promise<string | undefined>;
  cancelImport: () => void;
  onFeedback: (message: string) => void;
  onUpdateNavigation: (id: string, targetId?: string) => void;
  activeWindow: WindowDoc;
  appResourcesXaml: string;
  onChangeAppResourcesXaml: (val: string) => void;
  selectedNode: XamlNode | null;
  onSelectNode: (id: string) => void;
  onUpdateNodeAttrs: (id: string, patch: Record<string, string>) => void;
  onUpdateNode: (id: string, update: (node: XamlNode) => XamlNode) => void;
  onRemoveNodeAttr: (id: string, key: string) => void;
  onUpdateNodeText: (id: string, text: string) => void;
  onAddChildToNode: (parentId: string, child: XamlNode) => void;
  onDeleteNode: (id: string) => void;
  onLoadFromXaml: (xamlText: string) => { ok: true } | { ok: false; error: string };
  onUpdateWindowMeta: (
    patch: Partial<
      Pick<
        WindowDoc,
        'title' | 'className' | 'rootKind' | 'backdrop' | 'background' | 'width' | 'height' | 'fixedSize' | 'density'
      >
    >
  ) => void;
  onOpenNavSettings: (navViewId: string) => void;
}

export const NAV_CAPABLE_TAGS = new Set(['NavigationViewItem', 'Button', 'HyperlinkButton', 'AppBarButton']);

export const QUICK_CUSTOM_ATTRS = [
  { key: 'x:Name', def: 'MyControl' },
  { key: 'Tag', def: 'item' },
  { key: 'ToolTipService.ToolTip', def: '提示文字' },
  { key: 'AutomationProperties.Name', def: '无障碍名称' },
  { key: 'HorizontalContentAlignment', def: 'Left' },
  { key: 'VerticalContentAlignment', def: 'Center' },
  { key: 'CharacterSpacing', def: '40' },
  { key: 'LineHeight', def: '24' },
];
