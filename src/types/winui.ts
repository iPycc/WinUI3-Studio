export type ThemeMode = 'light' | 'dark';
export type ControlDensity = 'compact' | 'standard' | 'touch';
export type InteractionState = 'interactive' | 'rest' | 'hover' | 'pressed' | 'focused' | 'disabled';
export type AppView = 'home' | 'gallery' | 'builder' | 'icons';

export interface ControlDocLink {
  title: string;
  uri: string;
}

export interface ControlItem {
  id: string;
  title: string;
  zhTitle: string;
  groupId: string;
  isNew: boolean;
  isUpdated: boolean;
  tags: string[];
  docs: ControlDocLink[];
  related: string[];
  fidelity: 'web-sim' | 'native-api';
}

export interface ControlGroup {
  id: string;
  title: string;
  zhTitle: string;
  glyph: string;
  items: ControlItem[];
}

export interface FluentIconItem {
  code: string;
  name: string;
  tags: string[];
  isSymbol: boolean;
}

export interface AccentPreset {
  name: string;
  zhName: string;
  hex: string;
  lightFill?: string;
  darkFill?: string;
}

export interface BuilderNode {
  id: string;
  type: string;
  title: string;
  zhTitle: string;
  props: Record<string, string | number | boolean>;
  children?: BuilderNode[];
}
