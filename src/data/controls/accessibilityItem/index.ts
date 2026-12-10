import AccessibilityColorContrast from './AccessibilityColorContrast.json' with { type: 'json' };
import AccessibilityKeyboard from './AccessibilityKeyboard.json' with { type: 'json' };
import AccessibilityScreenReader from './AccessibilityScreenReader.json' with { type: 'json' };

export default {
  id: 'AccessibilityItem',
  title: 'Accessibility',
  zhTitle: '无障碍',
  glyph: 'E776',
  items: [AccessibilityColorContrast, AccessibilityKeyboard, AccessibilityScreenReader],
};
