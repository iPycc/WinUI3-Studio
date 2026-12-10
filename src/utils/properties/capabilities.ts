export const SUPPORTS_PADDING = new Set([
  'StackPanel',
  'Grid',
  'Border',
  'WrapPanel',
  'RelativePanel',
  'Button',
  'ToggleButton',
  'RepeatButton',
  'HyperlinkButton',
  'DropDownButton',
  'SplitButton',
  'ToggleSplitButton',
  'Expander',
  'TextBox',
  'PasswordBox',
  'AutoSuggestBox',
  'NumberBox',
  'RichEditBox',
  'ComboBox',
  'ListView',
  'ListViewItem',
  'GridView',
  'GridViewItem',
  'InfoBar',
  'ScrollViewer',
  'ScrollView',
]);

export const SUPPORTS_BORDER = new Set([
  'Border',
  'StackPanel',
  'Grid',
  'Button',
  'ToggleButton',
  'RepeatButton',
  'DropDownButton',
  'SplitButton',
  'Expander',
  'TextBox',
  'PasswordBox',
  'ComboBox',
  'InfoBar',
  'ListView',
  'GridView',
  'ContentDialog',
]);

export const SUPPORTS_TYPOGRAPHY = new Set([
  'TextBlock',
  'RichTextBlock',
  'Button',
  'ToggleButton',
  'RepeatButton',
  'HyperlinkButton',
  'DropDownButton',
  'SplitButton',
  'CheckBox',
  'RadioButton',
  'TextBox',
  'PasswordBox',
  'AutoSuggestBox',
  'NumberBox',
  'RichEditBox',
  'ComboBox',
  'Expander',
  'NavigationViewItem',
  'TabViewItem',
  'PivotItem',
  'InfoBar',
  'FontIcon',
]);

export const FLUENT_BRUSH_TOKENS = [
  '',
  '{ThemeResource AccentFillColorDefaultBrush}',
  '{ThemeResource AccentTextFillColorPrimaryBrush}',
  '{ThemeResource CardBackgroundFillColorDefaultBrush}',
  '{ThemeResource CardBackgroundFillColorSecondaryBrush}',
  '{ThemeResource LayerFillColorDefaultBrush}',
  '{ThemeResource SolidBackgroundFillColorBaseBrush}',
  '{ThemeResource ControlFillColorDefaultBrush}',
  '{ThemeResource SubtleFillColorSecondaryBrush}',
  '{ThemeResource CardStrokeColorDefaultBrush}',
  '{ThemeResource DividerStrokeColorDefaultBrush}',
  '{ThemeResource TextFillColorPrimaryBrush}',
  '{ThemeResource TextFillColorSecondaryBrush}',
  '{ThemeResource TextFillColorTertiaryBrush}',
  '{ThemeResource SystemFillColorSuccessBrush}',
  '{ThemeResource SystemFillColorCautionBrush}',
  '{ThemeResource SystemFillColorCriticalBrush}',
];

export const FONT_WEIGHTS = ['', 'Thin', 'Light', 'Normal', 'Medium', 'SemiBold', 'Bold'];

export const TEXT_ALIGNMENTS = ['', 'Left', 'Center', 'Right', 'Justify'];

export const TEXT_WRAPPINGS = ['', 'NoWrap', 'Wrap', 'WrapWholeWords'];

export const TEXT_TRIMMINGS = ['', 'None', 'CharacterEllipsis', 'WordEllipsis'];

export const SUPPORTS_ITEMS_SOURCE = new Set([
  'BreadcrumbBar',
  'ComboBox',
  'FlipView',
  'GridView',
  'ItemsControl',
  'ItemsRepeater',
  'ItemsView',
  'ListBox',
  'ListView',
  'Pivot',
  'RadioButtons',
  'TreeView',
]);

export const SUPPORTS_COMMAND = new Set([
  'Button',
  'HyperlinkButton',
  'ToggleButton',
  'RepeatButton',
  'SplitButton',
  'ToggleSplitButton',
  'DropDownButton',
  'AppBarButton',
  'AppBarToggleButton',
  'MenuFlyoutItem',
  'ToggleMenuFlyoutItem',
  'SwipeItem',
]);

export const SUPPORTS_FOREGROUND = new Set([
  ...SUPPORTS_TYPOGRAPHY,
  'AppBarButton',
  'AppBarToggleButton',
  'ToggleSwitch',
  'ListView',
  'ListViewItem',
  'GridView',
  'GridViewItem',
  'SymbolIcon',
  'ContentDialog',
]);

export const SUPPORTS_BACKGROUND = new Set([
  ...SUPPORTS_BORDER,
  ...[...SUPPORTS_FOREGROUND].filter((tag) => !['TextBlock', 'RichTextBlock', 'FontIcon', 'SymbolIcon'].includes(tag)),
  'Canvas',
  'RelativePanel',
  'controls:WrapPanel',
  'VariableSizedWrapGrid',
  'NavigationView',
  'SplitView',
]);

export const SUPPORTS_CONTENT_ALIGNMENT = new Set([
  'Button',
  'ToggleButton',
  'RepeatButton',
  'HyperlinkButton',
  'DropDownButton',
  'SplitButton',
  'ToggleSplitButton',
  'ListViewItem',
  'GridViewItem',
  'ComboBox',
  'ComboBoxItem',
  'RadioButton',
  'CheckBox',
  'TabViewItem',
]);

export function supportsVisualProperties(tag: string): boolean {
  return (
    !tag.includes('.') &&
    !/^(?:x:|[^:]+:)?(?:Style|Setter|DataTemplate|ControlTemplate|ItemsPanelTemplate|RowDefinition|ColumnDefinition|ResourceDictionary|SolidColorBrush|AcrylicBrush|RadialGradientBrush|ThemeShadow|Storyboard|TreeViewNode|Paragraph|Run|Bold|Italic|Span|SymbolIconSource|XamlUICommand|StandardUICommand|MenuFlyout|CommandBarFlyout|Flyout|TransitionCollection)(?:$)/.test(
      tag
    ) &&
    !tag.startsWith('x:')
  );
}

export const VISUAL_SECTION_KEYS = new Set([
  'Width',
  'Height',
  'MinWidth',
  'MaxWidth',
  'MinHeight',
  'MaxHeight',
  'Margin',
  'Padding',
  'HorizontalAlignment',
  'VerticalAlignment',
  'HorizontalContentAlignment',
  'VerticalContentAlignment',
  'BorderThickness',
  'CornerRadius',
  'Background',
  'Foreground',
  'BorderBrush',
  'Opacity',
  'Visibility',
  'FontSize',
  'FontWeight',
  'TextAlignment',
  'TextWrapping',
  'TextTrimming',
  'Grid.Row',
  'Grid.Column',
  'Grid.RowSpan',
  'Grid.ColumnSpan',
]);
