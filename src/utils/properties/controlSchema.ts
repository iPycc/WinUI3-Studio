import type { WinUIPropDef } from './types.ts';

export const CONTROL_SCHEMA: Record<string, WinUIPropDef[]> = {
  StackPanel: [
    { key: 'Orientation', label: '排列方向', kind: 'enum', options: ['Vertical', 'Horizontal'] },
    { key: 'Spacing', label: '子项间距', kind: 'number', placeholder: '0' },
  ],
  Grid: [
    { key: 'ColumnSpacing', label: '列间距', kind: 'number', placeholder: '0' },
    { key: 'RowSpacing', label: '行间距', kind: 'number', placeholder: '0' },
  ],
  'controls:WrapPanel': [
    { key: 'Orientation', label: '方向', kind: 'enum', options: ['Horizontal', 'Vertical'] },
    { key: 'HorizontalSpacing', label: '水平间距', kind: 'number', placeholder: '8' },
    { key: 'VerticalSpacing', label: '垂直间距', kind: 'number', placeholder: '8' },
  ],
  WrapPanel: [
    { key: 'Orientation', label: '方向', kind: 'enum', options: ['Horizontal', 'Vertical'] },
    { key: 'HorizontalSpacing', label: '水平间距', kind: 'number', placeholder: '8' },
    { key: 'VerticalSpacing', label: '垂直间距', kind: 'number', placeholder: '8' },
  ],
  Border: [
    { key: 'Background', label: '背景', kind: 'brush' },
    { key: 'BorderBrush', label: '边框颜色', kind: 'brush' },
  ],
  Expander: [
    { key: 'Header', label: '标题', kind: 'text' },
    { key: 'IsExpanded', label: '是否展开', kind: 'bool' },
    { key: 'ExpandDirection', label: '展开方向', kind: 'enum', options: ['Down', 'Up'] },
  ],
  Button: [
    { key: 'Content', label: '按钮文字', kind: 'text' },
    { key: 'Style', label: '按钮样式', kind: 'style', options: ['', '{StaticResource AccentButtonStyle}'] },
    { key: 'IsEnabled', label: '启用状态', kind: 'bool' },
  ],
  ToggleButton: [
    { key: 'Content', label: '按钮文字', kind: 'text' },
    { key: 'IsChecked', label: '选中状态', kind: 'bool' },
    { key: 'IsEnabled', label: '启用状态', kind: 'bool' },
  ],
  HyperlinkButton: [
    { key: 'Content', label: '链接文字', kind: 'text' },
    { key: 'NavigateUri', label: '跳转链接', kind: 'text' },
  ],
  DropDownButton: [{ key: 'Content', label: '按钮文字', kind: 'text' }],
  SplitButton: [{ key: 'Content', label: '按钮文字', kind: 'text' }],
  ToggleSplitButton: [
    { key: 'Content', label: '按钮文字', kind: 'text' },
    { key: 'IsChecked', label: '选中状态', kind: 'bool' },
  ],
  CheckBox: [
    { key: 'Content', label: '标签文字', kind: 'text' },
    { key: 'IsChecked', label: '勾选状态', kind: 'bool' },
    { key: 'IsEnabled', label: '启用状态', kind: 'bool' },
  ],
  ToggleSwitch: [
    { key: 'Header', label: '标题', kind: 'text' },
    { key: 'IsOn', label: '开关状态', kind: 'bool' },
    { key: 'OnContent', label: '开启文案', kind: 'text', placeholder: 'On' },
    { key: 'OffContent', label: '关闭文案', kind: 'text', placeholder: 'Off' },
  ],
  Slider: [
    { key: 'Header', label: '标题', kind: 'text' },
    { key: 'Value', label: '当前值', kind: 'number' },
    { key: 'Minimum', label: '最小值', kind: 'number' },
    { key: 'Maximum', label: '最大值', kind: 'number' },
    { key: 'StepFrequency', label: '步长', kind: 'number', placeholder: '1' },
  ],
  ComboBox: [
    { key: 'Header', label: '标题', kind: 'text' },
    { key: 'PlaceholderText', label: '占位提示', kind: 'text' },
    { key: 'SelectedIndex', label: '默认选中索引', kind: 'number' },
  ],
  RadioButtons: [
    { key: 'Header', label: '标题', kind: 'text' },
    { key: 'SelectedIndex', label: '选中索引', kind: 'number' },
    { key: 'MaxColumns', label: '最大列数', kind: 'number', placeholder: '1' },
  ],
  RadioButton: [{ key: 'Content', label: '选项文案', kind: 'text' }],
  RatingControl: [
    { key: 'Value', label: '评分值', kind: 'number' },
    { key: 'MaxRating', label: '最高星级', kind: 'number' },
    { key: 'Caption', label: '右侧说明', kind: 'text' },
  ],
  TextBlock: [
    { key: 'Text', label: '文本内容', kind: 'text' },
    {
      key: 'Style',
      label: '排版样式',
      kind: 'style',
      options: [
        '',
        '{StaticResource DisplayTextBlockStyle}',
        '{StaticResource TitleLargeTextBlockStyle}',
        '{StaticResource TitleTextBlockStyle}',
        '{StaticResource SubtitleTextBlockStyle}',
        '{StaticResource BodyStrongTextBlockStyle}',
        '{StaticResource BodyTextBlockStyle}',
        '{StaticResource CaptionTextBlockStyle}',
      ],
    },
  ],
  TextBox: [
    { key: 'Header', label: '标题', kind: 'text' },
    { key: 'PlaceholderText', label: '占位提示', kind: 'text' },
    { key: 'Text', label: '默认文本', kind: 'text' },
    { key: 'IsReadOnly', label: '只读', kind: 'bool' },
  ],
  PasswordBox: [
    { key: 'Header', label: '标题', kind: 'text' },
    { key: 'PlaceholderText', label: '占位提示', kind: 'text' },
  ],
  NumberBox: [
    { key: 'Header', label: '标题', kind: 'text' },
    { key: 'Value', label: '数值', kind: 'number' },
    { key: 'Minimum', label: '最小值', kind: 'number' },
    { key: 'Maximum', label: '最大值', kind: 'number' },
    { key: 'SpinButtonPlacementMode', label: '增减按钮', kind: 'enum', options: ['Inline', 'Compact', 'Hidden'] },
  ],
  AutoSuggestBox: [
    { key: 'PlaceholderText', label: '占位提示', kind: 'text' },
    { key: 'Text', label: '文本', kind: 'text' },
    { key: 'QueryIcon', label: '搜索图标', kind: 'icon' },
  ],
  NavigationView: [
    {
      key: 'PaneDisplayMode',
      label: '导航位置',
      kind: 'enum',
      options: ['Auto', 'Left', 'Top', 'LeftCompact', 'LeftMinimal'],
    },
    { key: 'PaneTitle', label: '侧栏标题', kind: 'text' },
    { key: 'OpenPaneLength', label: '展开宽度', kind: 'number', placeholder: '320' },
    { key: 'IsSettingsVisible', label: '显示设置项', kind: 'bool' },
    { key: 'IsBackButtonVisible', label: '显示返回键', kind: 'enum', options: ['Auto', 'Visible', 'Collapsed'] },
  ],
  NavigationViewItem: [
    { key: 'Content', label: '菜单名称', kind: 'text' },
    { key: 'Icon', label: '菜单图标', kind: 'icon' },
    { key: 'Tag', label: '页面标识 (Tag)', kind: 'text' },
    { key: 'IsSelected', label: '选中状态', kind: 'bool' },
  ],
  TabView: [{ key: 'IsAddTabButtonVisible', label: '显示新增标签', kind: 'bool' }],
  TabViewItem: [{ key: 'Header', label: '标签标题', kind: 'text' }],
  InfoBar: [
    { key: 'Title', label: '标题', kind: 'text' },
    { key: 'Message', label: '提示正文', kind: 'text' },
    { key: 'Severity', label: '严重级别', kind: 'enum', options: ['Informational', 'Success', 'Warning', 'Error'] },
    { key: 'IsOpen', label: '是否打开', kind: 'bool' },
  ],
  InfoBadge: [{ key: 'Value', label: '徽章数字', kind: 'number' }],
  ProgressBar: [
    { key: 'Value', label: '进度值', kind: 'number' },
    { key: 'Maximum', label: '最大值', kind: 'number' },
    { key: 'IsIndeterminate', label: '不确定动画', kind: 'bool' },
  ],
  ProgressRing: [
    { key: 'IsActive', label: '运行动画', kind: 'bool' },
    { key: 'IsIndeterminate', label: '不确定模式', kind: 'bool' },
    { key: 'Value', label: '进度值', kind: 'number' },
  ],
  Popup: [
    { key: 'IsOpen', label: '是否打开', kind: 'bool' },
    { key: 'IsLightDismissEnabled', label: '点击外部关闭', kind: 'bool' },
  ],
  RowDefinition: [
    { key: 'Height', label: '行高', kind: 'text', placeholder: 'Auto, *, 48' },
    { key: 'MinHeight', label: '最小行高', kind: 'number' },
    { key: 'MaxHeight', label: '最大行高', kind: 'number' },
  ],
  ColumnDefinition: [
    { key: 'Width', label: '列宽', kind: 'text', placeholder: 'Auto, *, 120' },
    { key: 'MinWidth', label: '最小列宽', kind: 'number' },
    { key: 'MaxWidth', label: '最大列宽', kind: 'number' },
  ],
  FontIcon: [
    { key: 'Glyph', label: '图标码点 (Glyph)', kind: 'glyph' },
    { key: 'FontSize', label: '图标大小', kind: 'number' },
    { key: 'Foreground', label: '图标颜色', kind: 'brush' },
  ],
  AppBarButton: [
    { key: 'Label', label: '按钮标签', kind: 'text' },
    { key: 'Icon', label: '图标', kind: 'icon' },
  ],
  PersonPicture: [
    { key: 'DisplayName', label: '姓名', kind: 'text' },
    { key: 'Initials', label: '缩写', kind: 'text' },
    { key: 'BadgeNumber', label: '角标数字', kind: 'number' },
  ],
  Image: [
    { key: 'Source', label: '图片路径', kind: 'text' },
    { key: 'Stretch', label: '填充模式', kind: 'enum', options: ['Uniform', 'UniformToFill', 'Fill', 'None'] },
  ],
};

export function getControlSpecificSchema(tag: string): WinUIPropDef[] {
  return Object.hasOwn(CONTROL_SCHEMA, tag) ? CONTROL_SCHEMA[tag] : [];
}
