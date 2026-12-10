export type PropKind = 'text' | 'number' | 'bool' | 'enum' | 'icon' | 'glyph' | 'brush' | 'style';

export interface WinUIPropDef {
  key: string;
  label: string;
  kind: PropKind;
  options?: string[];
  placeholder?: string;
}

export interface FourSides {
  a: string; // Left or TopLeft
  b: string; // Top or TopRight
  c: string; // Right or BottomRight
  d: string; // Bottom or BottomLeft
}

export interface WinUIEvent {
  name: string;
  sender: string;
  args: string;
}
