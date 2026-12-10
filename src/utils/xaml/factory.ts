import { canInsertControl, getXamlForControl } from '../../data/xamlTemplates.ts';
import { nextNodeId } from './model.ts';
import type { DocumentRootKind, WindowBackdropKind, WindowDoc, WindowStarterKind, XamlNode } from './model.ts';
import { parseXamlDocument } from './parse.ts';

export function createWindowDocument(
  title: string,
  className: string,
  backdrop: WindowBackdropKind,
  starter: WindowStarterKind,
  rootKind: DocumentRootKind = 'Window',
): WindowDoc {
  const node = (tag: string, attrs: Record<string, string> = {}, children: XamlNode[] = []): XamlNode =>
    ({ id: nextNodeId(), tag, attrs, children });
  const heading = (text: string, style = 'TitleTextBlockStyle') =>
    node('TextBlock', { Text: text, Style: `{StaticResource ${style}}` });
  let root: XamlNode;
  switch (starter) {
    case 'sidebar': {
      const pages = [
        { key: 'home', title: '主页', icon: 'Home' },
        { key: 'docs', title: '文档', icon: 'Document' },
        { key: 'components', title: '组件', icon: 'AllApps' },
        { key: 'settings', title: '设置' },
      ];
      root = node('NavigationView', {
        PaneDisplayMode: 'Left', IsSettingsVisible: 'True', SelectionChanged: 'MainNav_SelectionChanged',
      }, [
        node('NavigationView.MenuItems', {}, pages.slice(0, 3).map(({ key, title, icon }, index) =>
          node('NavigationViewItem', { Content: title, Icon: icon!, Tag: key, ...(index === 0 ? { IsSelected: 'True' } : {}) }))),
        node('Grid', { 'x:Name': 'ContentFrame' }, pages.map(({ key, title }, index) =>
          node('StackPanel', {
            'x:Name': `Page_${key}`, Tag: key, Padding: '28', Spacing: '12',
            Visibility: index === 0 ? 'Visible' : 'Collapsed',
          }, [heading(title), ...(key === 'settings' ? [
            node('ToggleSwitch', { Header: '开机自动启动', IsOn: 'True' }),
          ] : [])]))),
      ]);
      break;
    }
    case 'tabs':
      root = node('TabView', { IsAddTabButtonVisible: 'True' }, [
        node('TabViewItem', { Header: '页面 1' }, [
          node('StackPanel', { Padding: '20', Spacing: '12' }, [heading('标签页内容', 'SubtitleTextBlockStyle')]),
        ]),
        node('TabViewItem', { Header: '页面 2' }),
      ]);
      break;
    case 'split':
      root = node('SplitView', { IsPaneOpen: 'True', DisplayMode: 'Inline', OpenPaneLength: '220' }, [
        node('SplitView.Pane', {}, [node('StackPanel', { Padding: '16', Spacing: '10' }, [
          heading('侧栏面板', 'SubtitleTextBlockStyle'), node('Button', { Content: '新建项目' }),
        ])]),
        node('SplitView.Content', {}, [node('StackPanel', { Padding: '24', Spacing: '12' }, [heading(title)])]),
      ]);
      break;
    default:
      root = node('StackPanel', { Padding: '24', Spacing: '12' });
  }
  return {
    id: nextNodeId(), title: title.trim() || 'MainWindow',
    className: className.trim() || 'WinUI3App.MainWindow', rootKind, backdrop,
    width: null, height: null, fixedSize: false, root,
  };
}

export const XAML_CONTAINER_TAGS = new Set([
  'StackPanel',
  'Grid',
  'Border',
  'Expander',
  'controls:WrapPanel',
  'WrapPanel',
  'RelativePanel',
  'Canvas',
  'ScrollViewer',
  'ScrollView',
  'Viewbox',
  'SplitView',
  'SplitView.Pane',
  'SplitView.Content',
  'NavigationView',
  'TabView',
  'TabViewItem',
  'Pivot',
  'PivotItem',
  'ListView',
  'ListViewItem',
  'GridView',
  'GridViewItem',
]);

// 100% Valid Official WinUI 3 Clean XamlNode Factory
export function createCleanXamlNode(controlId: string, title: string): XamlNode {
  const n = (tag: string, attrs: Record<string, string>, children: XamlNode[] = [], text?: string): XamlNode => ({
    id: nextNodeId(),
    tag,
    attrs,
    children,
    text,
  });

  switch (controlId) {
    case 'Button': return n('Button', { Content: 'Button' });
    case 'DropDownButton': return n('DropDownButton', { Content: 'Email' }, [
      n('DropDownButton.Flyout', {}, [
        n('MenuFlyout', {}, [
          n('MenuFlyoutItem', { Text: 'Send' }),
          n('MenuFlyoutItem', { Text: 'Reply' }),
        ]),
      ]),
    ]);
    case 'HyperlinkButton': return n('HyperlinkButton', { Content: 'WinUI 3 Documentation', NavigateUri: 'https://learn.microsoft.com/windows/apps/winui/' });
    case 'RepeatButton': return n('RepeatButton', { Content: 'Hold to Repeat', Delay: '250', Interval: '100' });
    case 'ToggleButton': return n('ToggleButton', { Content: 'Toggle', IsChecked: 'True' });
    case 'SplitButton': return n('SplitButton', { Content: 'Split Action' });
    case 'ToggleSplitButton': return n('ToggleSplitButton', { IsChecked: 'True', Content: 'List' });
    case 'CheckBox': return n('CheckBox', { Content: 'CheckBox Option', IsChecked: 'True' });
    case 'ColorPicker': return n('ColorPicker', { Color: '#0078D4', IsAlphaEnabled: 'True' });
    case 'ComboBox': return n('ComboBox', { Header: 'Select Option', PlaceholderText: 'Choose...', Width: '220', SelectedIndex: '0' }, [
      n('x:String', {}, [], 'Option 1'),
      n('x:String', {}, [], 'Option 2'),
      n('x:String', {}, [], 'Option 3'),
    ]);
    case 'RadioButton': return n('RadioButtons', { Header: 'Options', SelectedIndex: '0' }, [
      n('RadioButton', { Content: 'Option A' }),
      n('RadioButton', { Content: 'Option B' }),
      n('RadioButton', { Content: 'Option C' }),
    ]);
    case 'RatingControl': return n('RatingControl', { Value: '4', MaxRating: '5', Caption: '4 / 5' });
    case 'Slider': return n('Slider', { Header: 'Volume', Minimum: '0', Maximum: '100', Value: '60', Width: '260' });
    case 'ToggleSwitch': return n('ToggleSwitch', { Header: 'Toggle Setting', OnContent: 'On', OffContent: 'Off', IsOn: 'True' });

    case 'AutoSuggestBox': return n('AutoSuggestBox', { PlaceholderText: 'Search...', QueryIcon: 'Find', Width: '260' });
    case 'NumberBox': return n('NumberBox', { Header: 'Value', Value: '8', Minimum: '0', Maximum: '100', SpinButtonPlacementMode: 'Inline', Width: '180' });
    case 'PasswordBox': return n('PasswordBox', { Header: 'Password', PlaceholderText: 'Enter password', Width: '240' });
    case 'RichEditBox': return n('RichEditBox', { Header: 'Notes', PlaceholderText: 'Enter rich text...', Height: '96' });
    case 'RichTextBlock': return n('RichTextBlock', {}, [
      n('Paragraph', {}, [n('Run', { Text: 'Rich formatted text block' })]),
    ]);
    case 'TextBlock': return n('TextBlock', { Text: 'TextBlock', Style: '{StaticResource BodyTextBlockStyle}' });
    case 'TextBox': return n('TextBox', { Header: 'Label', PlaceholderText: 'Enter text...', Width: '260' });

    case 'BreadcrumbBar': return n('BreadcrumbBar', { ItemsSource: '{Binding Breadcrumbs}' });
    case 'NavigationView': return n('NavigationView', { PaneDisplayMode: 'Left', IsSettingsVisible: 'True', SelectionChanged: 'MainNav_SelectionChanged' }, [
      n('NavigationView.MenuItems', {}, [
        n('NavigationViewItem', { Content: '主页', Icon: 'Home', Tag: 'home', IsSelected: 'True' }),
        n('NavigationViewItem', { Content: '设计', Icon: 'Edit', Tag: 'design' }),
        n('NavigationViewItem', { Content: '组件', Icon: 'AllApps', Tag: 'controls' }),
      ]),
      n('Grid', { 'x:Name': 'ContentFrame' }, [
        n('StackPanel', { 'x:Name': 'Page_home', Tag: 'home', Visibility: 'Visible', Padding: '24', Spacing: '12' }, [
          n('TextBlock', { Text: '主页', Style: '{StaticResource TitleTextBlockStyle}' }),
        ]),
        n('StackPanel', { 'x:Name': 'Page_design', Tag: 'design', Visibility: 'Collapsed', Padding: '24', Spacing: '12' }, [
          n('TextBlock', { Text: '设计', Style: '{StaticResource TitleTextBlockStyle}' }),
        ]),
        n('StackPanel', { 'x:Name': 'Page_controls', Tag: 'controls', Visibility: 'Collapsed', Padding: '24', Spacing: '12' }, [
          n('TextBlock', { Text: '组件', Style: '{StaticResource TitleTextBlockStyle}' }),
        ]),
        n('StackPanel', { 'x:Name': 'Page_settings', Tag: 'settings', Visibility: 'Collapsed', Padding: '24', Spacing: '12' }, [
          n('TextBlock', { Text: '设置', Style: '{StaticResource TitleTextBlockStyle}' }),
        ]),
      ]),
    ]);
    case 'Pivot': return n('Pivot', { Title: 'Sections' }, [
      n('PivotItem', { Header: 'All' }, [n('TextBlock', { Text: 'All items' })]),
      n('PivotItem', { Header: 'Recent' }, [n('TextBlock', { Text: 'Recent items' })]),
    ]);
    case 'SelectorBar': return n('SelectorBar', {}, [
      n('SelectorBarItem', { Text: 'Recent', Icon: 'Clock', IsSelected: 'True' }),
      n('SelectorBarItem', { Text: 'Shared', Icon: 'People' }),
      n('SelectorBarItem', { Text: 'Favorites', Icon: 'OutlineStar' }),
    ]);
    case 'TabView': return n('TabView', { IsAddTabButtonVisible: 'True' }, [
      n('TabViewItem', { Header: 'Document 1' }, [n('TextBlock', { Text: 'Tab 1 Content' })]),
      n('TabViewItem', { Header: 'Document 2' }, [n('TextBlock', { Text: 'Tab 2 Content' })]),
    ]);

    case 'Border': return n('Border', { CornerRadius: '8', Padding: '16', BorderThickness: '1', Background: '{ThemeResource CardBackgroundFillColorDefaultBrush}', BorderBrush: '{ThemeResource CardStrokeColorDefaultBrush}' });
    case 'Canvas': return n('Canvas', { Height: '140' });
    case 'Expander': return n('Expander', { Header: 'Expander Header', IsExpanded: 'True', HorizontalAlignment: 'Stretch' }, [
      n('StackPanel', { Spacing: '8' }, [
        n('TextBlock', { Text: 'Expanded content' }),
      ]),
    ]);
    case 'Grid': return n('Grid', { ColumnDefinitions: '*,*', RowDefinitions: 'Auto,Auto', ColumnSpacing: '12', RowSpacing: '12' });
    case 'StackPanel': return n('StackPanel', { Orientation: 'Horizontal', Spacing: '10' });
    case 'SplitView': return n('SplitView', { IsPaneOpen: 'True', DisplayMode: 'Inline', OpenPaneLength: '220' }, [
      n('SplitView.Pane', {}, [
        n('StackPanel', { Padding: '12', Spacing: '8' }, [n('TextBlock', { Text: 'Pane' })]),
      ]),
      n('SplitView.Content', {}, [
        n('StackPanel', { Padding: '16', Spacing: '8' }, [n('TextBlock', { Text: 'Content' })]),
      ]),
    ]);
    case 'WrapPanel': return n('controls:WrapPanel', { HorizontalSpacing: '8', VerticalSpacing: '8' });
    case 'RelativePanel': return n('RelativePanel', { Padding: '12' });
    case 'ScrollView': return n('ScrollView', { Height: '160' });
    case 'ScrollViewer': return n('ScrollViewer', { Height: '160' });
    case 'Viewbox': return n('Viewbox', { Stretch: 'Uniform' });

    case 'ListView': return n('ListView', { SelectionMode: 'Single' }, [
      n('ListViewItem', { Content: 'Item 1' }),
      n('ListViewItem', { Content: 'Item 2' }),
      n('ListViewItem', { Content: 'Item 3' }),
    ]);
    case 'GridView': return n('GridView', { SelectionMode: 'Single' }, [
      n('GridViewItem', { Content: 'Tile 1' }),
      n('GridViewItem', { Content: 'Tile 2' }),
      n('GridViewItem', { Content: 'Tile 3' }),
    ]);
    case 'TreeView': return n('TreeView', { SelectionMode: 'Single' }, [
      n('TreeView.RootNodes', {}, [
        n('TreeViewNode', { Content: 'WinUIApp', IsExpanded: 'True' }, [
          n('TreeViewNode.Children', {}, [
            n('TreeViewNode', { Content: 'MainWindow.xaml' }),
            n('TreeViewNode', { Content: 'App.xaml' }),
          ]),
        ]),
      ]),
    ]);
    case 'FlipView': return n('FlipView', { Height: '160' }, [
      n('TextBlock', { Text: 'Slide 1' }),
      n('TextBlock', { Text: 'Slide 2' }),
    ]);

    case 'CommandBar': return n('CommandBar', { DefaultLabelPosition: 'Right' }, [
      n('AppBarButton', { Icon: 'Add', Label: 'New' }),
      n('AppBarButton', { Icon: 'Save', Label: 'Save' }),
      n('AppBarButton', { Icon: 'Share', Label: 'Share' }),
    ]);
    case 'MenuBar': return n('MenuBar', {}, [
      n('MenuBarItem', { Title: 'File' }, [
        n('MenuFlyoutItem', { Text: 'New' }),
        n('MenuFlyoutItem', { Text: 'Open' }),
      ]),
      n('MenuBarItem', { Title: 'Edit' }, [
        n('MenuFlyoutItem', { Text: 'Undo' }),
        n('MenuFlyoutItem', { Text: 'Redo' }),
      ]),
    ]);
    case 'AppBarButton': return n('AppBarButton', { Icon: 'Save', Label: 'Save' });
    case 'AppBarToggleButton': return n('AppBarToggleButton', { Icon: 'Shuffle', Label: 'Shuffle', IsChecked: 'True' });
    case 'AppBarSeparator': return n('AppBarSeparator', {});
    case 'MenuFlyout': return n('Button', { Content: 'Menu' }, [
      n('Button.Flyout', {}, [
        n('MenuFlyout', {}, [
          n('MenuFlyoutItem', { Text: 'Rename' }),
          n('MenuFlyoutItem', { Text: 'Delete' }),
        ]),
      ]),
    ]);

    case 'InfoBar': return n('InfoBar', { IsOpen: 'True', Severity: 'Informational', Title: 'Notice', Message: 'Status details here.' });
    case 'InfoBadge': return n('InfoBadge', { Value: '5' });
    case 'ProgressBar': return n('ProgressBar', { Value: '60', Maximum: '100', IsIndeterminate: 'False', Width: '260' });
    case 'ProgressRing': return n('ProgressRing', { IsActive: 'True', Value: '70', IsIndeterminate: 'True' });
    case 'ToolTip': return n('Button', { Content: 'Hover Target', 'ToolTipService.ToolTip': 'Helpful tooltip text' });

    case 'ContentDialog': return n('ContentDialog', { Title: 'Confirm Action', PrimaryButtonText: 'OK', CloseButtonText: 'Cancel', Content: 'Proceed with this operation?' });
    case 'TeachingTip': return n('TeachingTip', { Title: 'Tip Title', Subtitle: 'Brief guidance text.', ActionButtonContent: 'Got it', IsOpen: 'True' });
    case 'Flyout': return n('Button', { Content: 'Open Flyout' }, [
      n('Button.Flyout', {}, [
        n('Flyout', {}, [
          n('StackPanel', { Spacing: '10' }, [
            n('TextBlock', { Text: 'Confirm this action?' }),
            n('Button', { Content: 'Confirm', Style: '{StaticResource AccentButtonStyle}' }),
          ]),
        ]),
      ]),
    ]);

    case 'DatePicker': return n('DatePicker', { Header: 'Date' });
    case 'CalendarDatePicker': return n('CalendarDatePicker', { Header: 'Date', PlaceholderText: 'Pick a date' });
    case 'CalendarView': return n('CalendarView', { SelectionMode: 'Single' });
    case 'TimePicker': return n('TimePicker', { Header: 'Time' });

    case 'PipsPager': return n('PipsPager', { NumberOfPages: '5', SelectedPageIndex: '0' });

    case 'PersonPicture': return n('PersonPicture', { DisplayName: 'WinUI User', Initials: 'WU', BadgeNumber: '2' });
    case 'Image': return n('Image', { Source: 'ms-appx:///Assets/Sample.png', Stretch: 'UniformToFill', Width: '220', Height: '120' });
    case 'FontIcon':
    case 'IconElement':
    case 'Iconography': return n('FontIcon', { FontFamily: 'Segoe Fluent Icons', Glyph: '&#xE713;', FontSize: '24' });
    case 'TitleBar': return n('TitleBar', { Title: 'App Title', Subtitle: 'Preview', IsBackButtonVisible: 'True' });

    default: {
      if (!canInsertControl(controlId)) throw new Error('This example requires a native application host: ' + controlId);
      const parsed = parseXamlDocument(getXamlForControl(controlId, title));
      if (!parsed.ok) throw new Error(parsed.error);
      return parsed.root;
    }
  }
}
