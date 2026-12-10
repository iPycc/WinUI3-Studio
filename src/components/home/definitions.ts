import type { TranslationKey } from '../../context/I18nContext';
import type { AppView, ControlGroup } from '../../types/winui';
import type { WindowDoc, WindowStarterKind } from '../../utils/xamlEngine';
export interface HomeViewProps {
  groups: ControlGroup[];
  totalControls: number;
  totalIcons: number;
  windows: WindowDoc[];
  onNavigate: (view: AppView) => void;
  onQuickCreateWindow: (starter: WindowStarterKind) => void;
  onOpenWindow: (windowId: string) => void;
  onSelectControl: (controlId: string) => void;
}

export const STARTER_CARDS: { id: WindowStarterKind; labelKey: TranslationKey; sub: string; glyph: string }[] = [
  { id: 'sidebar', labelKey: 'home.starterSidebar', sub: 'NavigationView', glyph: '\uE700' },
  { id: 'blank', labelKey: 'home.starterBlank', sub: 'Blank Window', glyph: '\uE737' },
  { id: 'tabs', labelKey: 'home.starterTabs', sub: 'TabView', glyph: '\uE8A5' },
  { id: 'split', labelKey: 'home.starterSplit', sub: 'SplitView', glyph: '\uF246' },
];

export const SAMPLE_GLYPHS = [
  '\uE80F',
  '\uE713',
  '\uE70F',
  '\uE71D',
  '\uE721',
  '\uE734',
  '\uE74E',
  '\uE701',
  '\uE7F4',
  '\uE8B7',
  '\uE72E',
  '\uE946',
];
