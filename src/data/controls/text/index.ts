import AutoSuggestBox from './AutoSuggestBox.json' with { type: 'json' };
import NumberBox from './NumberBox.json' with { type: 'json' };
import PasswordBox from './PasswordBox.json' with { type: 'json' };
import RichEditBox from './RichEditBox.json' with { type: 'json' };
import RichTextBlock from './RichTextBlock.json' with { type: 'json' };
import TextBlock from './TextBlock.json' with { type: 'json' };
import TextBox from './TextBox.json' with { type: 'json' };

export default {
  id: 'Text',
  title: 'Text',
  zhTitle: '文本编辑',
  glyph: 'E8D2',
  items: [AutoSuggestBox, NumberBox, PasswordBox, RichEditBox, RichTextBlock, TextBlock, TextBox],
};
