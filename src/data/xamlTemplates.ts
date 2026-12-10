import { inputTemplates } from './xamlTemplates/input.ts';
import { navigationTemplates } from './xamlTemplates/navigation.ts';
import { layoutTemplates } from './xamlTemplates/layout.ts';
import { feedbackTemplates } from './xamlTemplates/feedback.ts';
import { visualsTemplates } from './xamlTemplates/visuals.ts';
import { platformTemplates } from './xamlTemplates/platform.ts';
import { fundamentalsTemplates } from './xamlTemplates/fundamentals.ts';

export const XAML_TEMPLATES: Record<string, string> = {
  ...inputTemplates,
  ...navigationTemplates,
  ...layoutTemplates,
  ...feedbackTemplates,
  ...visualsTemplates,
  ...platformTemplates,
  ...fundamentalsTemplates,
};

const REFERENCE_ONLY = new Set([
  'Chart', 'InkCanvas', 'CompactSizing', 'SystemBackdrops', 'XamlCompInterop', 'Composition',
  'ConnectedAnimation', 'EasingFunction', 'PageTransition', 'ThemeTransition', 'AppWindow',
  'AppWindowTitleBar', 'Windowing', 'CustomUserControls', 'Clipboard', 'ContentIsland', 'StoragePickers',
  'AppNotification', 'BadgeNotificationManager', 'JumpList',
]);

export function canInsertControl(id: string): boolean {
  return Object.hasOwn(XAML_TEMPLATES, id) && !REFERENCE_ONLY.has(id);
}

export function getXamlForControl(id: string, title: string): string {
  if (Object.hasOwn(XAML_TEMPLATES, id)) return XAML_TEMPLATES[id];
  const text = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  return `<TextBlock Text="${text}" />`;
}
