import AppBarButton from './AppBarButton.json' with { type: 'json' };
import AppBarSeparator from './AppBarSeparator.json' with { type: 'json' };
import AppBarToggleButton from './AppBarToggleButton.json' with { type: 'json' };
import CommandBar from './CommandBar.json' with { type: 'json' };
import CommandBarFlyout from './CommandBarFlyout.json' with { type: 'json' };
import MenuBar from './MenuBar.json' with { type: 'json' };
import MenuFlyout from './MenuFlyout.json' with { type: 'json' };
import StandardUICommand from './StandardUICommand.json' with { type: 'json' };
import SwipeControl from './SwipeControl.json' with { type: 'json' };
import XamlUICommand from './XamlUICommand.json' with { type: 'json' };

export default {
  id: 'MenusAndToolbars',
  title: 'Menus & toolbars',
  zhTitle: '菜单工具栏',
  glyph: 'E700',
  items: [
    AppBarButton,
    AppBarSeparator,
    AppBarToggleButton,
    CommandBar,
    CommandBarFlyout,
    MenuBar,
    MenuFlyout,
    SwipeControl,
    StandardUICommand,
    XamlUICommand,
  ],
};
