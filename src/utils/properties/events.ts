import type { WinUIEvent } from './types.ts';

export const EVENT_CONTRACTS: { tags: string[]; event: WinUIEvent }[] = [
  {
    tags: [
      'Button',
      'HyperlinkButton',
      'ToggleButton',
      'RepeatButton',
      'AppBarButton',
      'AppBarToggleButton',
      'DropDownButton',
      'MenuFlyoutItem',
    ],
    event: { name: 'Click', sender: 'object', args: 'RoutedEventArgs' },
  },
  {
    tags: ['SplitButton', 'ToggleSplitButton'],
    event: { name: 'Click', sender: 'SplitButton', args: 'SplitButtonClickEventArgs' },
  },
  { tags: ['ToggleSwitch'], event: { name: 'Toggled', sender: 'object', args: 'RoutedEventArgs' } },
  {
    tags: ['CheckBox', 'ToggleButton', 'RadioButton', 'AppBarToggleButton'],
    event: { name: 'Checked', sender: 'object', args: 'RoutedEventArgs' },
  },
  {
    tags: ['CheckBox', 'ToggleButton', 'RadioButton', 'AppBarToggleButton'],
    event: { name: 'Unchecked', sender: 'object', args: 'RoutedEventArgs' },
  },
  { tags: ['TextBox'], event: { name: 'TextChanged', sender: 'object', args: 'TextChangedEventArgs' } },
  { tags: ['RichEditBox'], event: { name: 'TextChanged', sender: 'object', args: 'RoutedEventArgs' } },
  {
    tags: ['AutoSuggestBox'],
    event: { name: 'TextChanged', sender: 'AutoSuggestBox', args: 'AutoSuggestBoxTextChangedEventArgs' },
  },
  {
    tags: ['AutoSuggestBox'],
    event: { name: 'SuggestionChosen', sender: 'AutoSuggestBox', args: 'AutoSuggestBoxSuggestionChosenEventArgs' },
  },
  {
    tags: ['Slider', 'ProgressBar'],
    event: {
      name: 'ValueChanged',
      sender: 'object',
      args: 'Microsoft.UI.Xaml.Controls.Primitives.RangeBaseValueChangedEventArgs',
    },
  },
  { tags: ['NumberBox'], event: { name: 'ValueChanged', sender: 'NumberBox', args: 'NumberBoxValueChangedEventArgs' } },
  { tags: ['RatingControl'], event: { name: 'ValueChanged', sender: 'RatingControl', args: 'object' } },
  {
    tags: ['NavigationView'],
    event: { name: 'SelectionChanged', sender: 'NavigationView', args: 'NavigationViewSelectionChangedEventArgs' },
  },
  {
    tags: ['SelectorBar'],
    event: { name: 'SelectionChanged', sender: 'SelectorBar', args: 'SelectorBarSelectionChangedEventArgs' },
  },
  {
    tags: ['ItemsView'],
    event: { name: 'SelectionChanged', sender: 'ItemsView', args: 'ItemsViewSelectionChangedEventArgs' },
  },
  {
    tags: ['ComboBox', 'ListView', 'GridView', 'Pivot', 'FlipView', 'TabView'],
    event: { name: 'SelectionChanged', sender: 'object', args: 'SelectionChangedEventArgs' },
  },
  {
    tags: ['BreadcrumbBar'],
    event: { name: 'ItemClicked', sender: 'BreadcrumbBar', args: 'BreadcrumbBarItemClickedEventArgs' },
  },
  {
    tags: ['RefreshContainer'],
    event: { name: 'RefreshRequested', sender: 'RefreshContainer', args: 'RefreshRequestedEventArgs' },
  },
  {
    tags: ['TabView'],
    event: { name: 'TabCloseRequested', sender: 'TabView', args: 'TabViewTabCloseRequestedEventArgs' },
  },
  { tags: ['TabView'], event: { name: 'AddTabButtonClick', sender: 'TabView', args: 'object' } },
  {
    tags: ['Window', 'Page', 'UserControl', 'Grid', 'StackPanel', 'Button', 'TextBlock', 'NavigationView'],
    event: { name: 'Loaded', sender: 'object', args: 'RoutedEventArgs' },
  },
];

export function getWinUIEvents(tag: string): WinUIEvent[] {
  if (tag.endsWith(':Window') || tag === 'Window') return [];
  const type = tag.split(':').at(-1)!;
  return EVENT_CONTRACTS.filter(({ tags }) => tags.includes(type)).map(({ event }) => event);
}
