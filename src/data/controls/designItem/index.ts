import Color from './Color.json' with { type: 'json' };
import Geometry from './Geometry.json' with { type: 'json' };
import Iconography from './Iconography.json' with { type: 'json' };
import Spacing from './Spacing.json' with { type: 'json' };
import Typography from './Typography.json' with { type: 'json' };

export default {
  id: 'DesignItem',
  title: 'Design',
  zhTitle: '设计规范',
  glyph: 'E790',
  items: [Color, Geometry, Iconography, Spacing, Typography],
};
