import Clipboard from './Clipboard.json' with { type: 'json' };
import ContentIsland from './ContentIsland.json' with { type: 'json' };
import StoragePickers from './StoragePickers.json' with { type: 'json' };

export default {
  id: 'System',
  title: 'System',
  zhTitle: '系统能力',
  glyph: 'E770',
  items: [Clipboard, ContentIsland, StoragePickers],
};
