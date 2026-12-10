import InfoBadge from './InfoBadge.json' with { type: 'json' };
import InfoBar from './InfoBar.json' with { type: 'json' };
import ProgressBar from './ProgressBar.json' with { type: 'json' };
import ProgressRing from './ProgressRing.json' with { type: 'json' };
import ToolTip from './ToolTip.json' with { type: 'json' };

export default {
  id: 'StatusAndInfo',
  title: 'Status & info',
  zhTitle: '状态反馈',
  glyph: 'E946',
  items: [InfoBadge, InfoBar, ProgressBar, ProgressRing, ToolTip],
};
