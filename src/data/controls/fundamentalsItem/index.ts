import Binding from './Binding.json' with { type: 'json' };
import CustomUserControls from './CustomUserControls.json' with { type: 'json' };
import CustomXamlConditionals from './CustomXamlConditionals.json' with { type: 'json' };
import ScratchPad from './ScratchPad.json' with { type: 'json' };
import Templates from './Templates.json' with { type: 'json' };
import XamlResources from './XamlResources.json' with { type: 'json' };
import XamlStyles from './XamlStyles.json' with { type: 'json' };

export default {
  id: 'FundamentalsItem',
  title: 'Fundamentals',
  zhTitle: 'XAML 基础',
  glyph: 'E943',
  items: [XamlResources, XamlStyles, Binding, Templates, CustomUserControls, CustomXamlConditionals, ScratchPad],
};
