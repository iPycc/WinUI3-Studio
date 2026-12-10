import React from 'react';
import type { XamlNode } from '../../../utils/xamlEngine';
import type { ParentLayout } from '../../../utils/xamlLayout';

export interface DropHint {
  nodeId: string;
  position: 'before' | 'after' | 'inside';
}

export interface XamlCanvasRendererProps {
  node: XamlNode;
  isRoot?: boolean;
  selectedId: string | null;
  designMode: boolean;
  dropHint: DropHint | null;
  windowWidth?: number | null;
  parentLayout?: ParentLayout;
  gridLimits?: { rows: number; columns: number };
  disabledAncestor?: boolean;
  onSelect: (id: string) => void;
  onUpdateAttrs: (id: string, patch: Record<string, string>) => void;
  onUpdateText: (id: string, text: string) => void;
  onMove: (id: string, dir: -1 | 1) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onSetDropHint: (hint: DropHint | null) => void;
  onDropAtTarget: (e: React.DragEvent, targetId: string, position: 'before' | 'after' | 'inside') => void;
  onNavigateToWindow: (windowId: string) => void;
  onSwitchNavPage: (navViewId: string, pageKey: string, pageTitle: string, activeItemId: string | 'settings') => void;
  onSwitchSelectorPage: (selectorBarId: string, activeItemId: string) => void;
}
