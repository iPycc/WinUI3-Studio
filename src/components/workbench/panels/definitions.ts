import React from 'react';
import type { ControlGroup } from '../../../types/winui';
import type { WindowDoc } from '../../../utils/xamlEngine';

export type PanelId = 'toolbox' | 'canvas' | 'inspector';

export interface WorkbenchViewProps {
  groups: ControlGroup[];
  windows: WindowDoc[];
  commitWindows: (update: (docs: WindowDoc[]) => WindowDoc[]) => void;
  canUndo: boolean;
  canRedo: boolean;
  undo: () => boolean;
  redo: () => boolean;
  xamlDrafts: Map<string, { text: string; base: string }>;
  activeWindowId: string | null;
  setActiveWindowId: React.Dispatch<React.SetStateAction<string | null>>;
  appResourcesXaml: string;
  setAppResourcesXaml: (code: string) => void;
}

export const VIEWPORT_PRESETS: { id: string; label: string; w: number | null; h: number | null }[] = [
  { id: 'auto', label: '自适应', w: null, h: null },
  { id: 'desktop', label: '1280×720', w: 1280, h: 720 },
  { id: 'compact', label: '800×600', w: 800, h: 600 },
  { id: 'mini', label: '迷你窗 440×340', w: 440, h: 340 },
];

export const PANEL_ORDER_KEY = 'winui3_panel_order_v1';
