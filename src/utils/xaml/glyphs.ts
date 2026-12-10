export const SYMBOL_GLYPHS: Record<string, string> = {
  Home: '\uE80F',
  Setting: '\uE713',
  Settings: '\uE713',
  Edit: '\uE70F',
  AllApps: '\uE71D',
  Document: '\uE8A5',
  Add: '\uE710',
  Save: '\uE74E',
  Share: '\uE72D',
  Delete: '\uE74D',
  Find: '\uE721',
  Mail: '\uE715',
  Contact: '\uE77B',
  People: '\uE716',
  Clock: '\uE823',
  OutlineStar: '\uE734',
  Favorite: '\uE735',
  Shuffle: '\uE8B1',
  Folder: '\uE8B7',
  Refresh: '\uE72C',
  Copy: '\uE8C8',
  Play: '\uE768',
  Pause: '\uE769',
  GlobalNavigationButton: '\uE700',
};

export function resolveGlyph(val?: string): string {
  if (!val) return '\uE713';
  if (Object.hasOwn(SYMBOL_GLYPHS, val)) return SYMBOL_GLYPHS[val];
  const hexMatch = val.match(/^&#x([0-9a-fA-F]{1,6});$/);
  if (hexMatch) {
    const codePoint = Number.parseInt(hexMatch[1], 16);
    return codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : val;
  }
  if (/^[0-9a-fA-F]{4}$/.test(val)) return String.fromCharCode(parseInt(val, 16));
  return val;
}
