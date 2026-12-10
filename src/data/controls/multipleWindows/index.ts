import AppWindow from './AppWindow.json' with { type: 'json' };
import AppWindowTitleBar from './AppWindowTitleBar.json' with { type: 'json' };
import TitleBar from './TitleBar.json' with { type: 'json' };
import Windowing from './Windowing.json' with { type: 'json' };

export default {
  id: 'MultipleWindows',
  title: 'Windowing',
  zhTitle: '窗口标题栏',
  glyph: 'E737',
  items: [AppWindow, AppWindowTitleBar, TitleBar, Windowing],
};
