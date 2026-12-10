import Border from './Border.json' with { type: 'json' };
import Canvas from './Canvas.json' with { type: 'json' };
import Expander from './Expander.json' with { type: 'json' };
import Grid from './Grid.json' with { type: 'json' };
import LayoutPanel from './LayoutPanel.json' with { type: 'json' };
import RelativePanel from './RelativePanel.json' with { type: 'json' };
import SplitView from './SplitView.json' with { type: 'json' };
import StackPanel from './StackPanel.json' with { type: 'json' };
import VariableSizedWrapGrid from './VariableSizedWrapGrid.json' with { type: 'json' };
import Viewbox from './Viewbox.json' with { type: 'json' };
import WrapPanel from './WrapPanel.json' with { type: 'json' };

export default {
  id: 'Layout',
  title: 'Layout',
  zhTitle: '布局容器',
  glyph: 'F246',
  items: [
    Border,
    Canvas,
    Expander,
    Grid,
    LayoutPanel,
    RelativePanel,
    SplitView,
    StackPanel,
    VariableSizedWrapGrid,
    WrapPanel,
    Viewbox,
  ],
};
