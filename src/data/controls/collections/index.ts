import FlipView from './FlipView.json' with { type: 'json' };
import GridView from './GridView.json' with { type: 'json' };
import ItemsRepeater from './ItemsRepeater.json' with { type: 'json' };
import ItemsView from './ItemsView.json' with { type: 'json' };
import ListView from './ListView.json' with { type: 'json' };
import PullToRefresh from './PullToRefresh.json' with { type: 'json' };
import TableView from './TableView.json' with { type: 'json' };
import TreeView from './TreeView.json' with { type: 'json' };

export default {
  id: 'Collections',
  title: 'Collections',
  zhTitle: '集合列表',
  glyph: 'E8FD',
  items: [FlipView, GridView, ItemsRepeater, ItemsView, ListView, PullToRefresh, TableView, TreeView],
};
