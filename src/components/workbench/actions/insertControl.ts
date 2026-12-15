import React from 'react';
import { canInsertControl } from '../../../data/xamlTemplates';
import type { ControlItem } from '../../../types/winui';
import type { WindowDoc, XamlNode } from '../../../utils/xamlEngine';
import {
  appendChildNode,
  createCleanXamlNode,
  createWindowDocument,
  findParentNode,
  findXamlNode,
  insertRelativeNode,
  switchSelectorBarPage,
} from '../../../utils/xamlEngine';

interface InsertControlContext {
  activeWindow: WindowDoc;
  showToast: (message: string) => void;
  commitWindows: (update: (docs: WindowDoc[]) => WindowDoc[]) => void;
  setActiveWindowId: React.Dispatch<React.SetStateAction<string | null>>;
  setSelectedNodeId: React.Dispatch<React.SetStateAction<string | null>>;
  selectedNode: XamlNode | null;
  updateActiveWindow: (updater: (w: WindowDoc) => WindowDoc) => void;
  setMobileToolsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  resolveDropTargetId: (win: WindowDoc, explicitTargetId?: string | null) => string;
}

export function insertControl(
  context: InsertControlContext,
  item: ControlItem,
  targetId?: string | null,
  position: 'before' | 'after' | 'inside' = 'inside'
) {
  const {
    activeWindow,
    showToast,
    commitWindows,
    setActiveWindowId,
    setSelectedNodeId,
    selectedNode,
    updateActiveWindow,
    setMobileToolsOpen,
    resolveDropTargetId,
  } = context;

  if (!canInsertControl(item.id)) return;
  if (!activeWindow) {
    const doc = createWindowDocument('MainWindow', 'WinUI3App.MainWindow', 'Mica', 'blank');
    const node = createCleanXamlNode(item.id, item.title);
    doc.root = appendChildNode(doc.root, doc.root.id, node);
    commitWindows(() => [doc]);
    setActiveWindowId(doc.id);
    setSelectedNodeId(node.id);
    return;
  }

  const node = createCleanXamlNode(item.id, item.title);
  const targetNode = targetId ? findXamlNode(activeWindow.root, targetId) : selectedNode;

  // Dropping or adding directly onto a SelectorBarItem / SelectorBar automatically creates/uses that tab's paired StackPanel page!
  if (targetNode && (targetNode.tag === 'SelectorBarItem' || targetNode.tag === 'SelectorBar')) {
    const sbNode = targetNode.tag === 'SelectorBar' ? targetNode : findParentNode(activeWindow.root, targetNode.id);
    if (sbNode && sbNode.tag === 'SelectorBar') {
      const activeItem =
        targetNode.tag === 'SelectorBarItem'
          ? targetNode
          : sbNode.children.find((c) => c.tag === 'SelectorBarItem' && c.attrs.IsSelected === 'True') ||
            sbNode.children.find((c) => c.tag === 'SelectorBarItem');
      if (activeItem) {
        const { nextRoot, activePageId } = switchSelectorBarPage(activeWindow.root, sbNode.id, activeItem.id);
        if (activePageId) {
          const root = appendChildNode(nextRoot, activePageId, node);
          if (root === nextRoot) { showToast('目标控件不支持此内容'); return; }
          updateActiveWindow((w) => ({ ...w, root }));
          setSelectedNodeId(node.id);
          setMobileToolsOpen(false);
          return;
        }
      }
    }
  }

  const root = targetId && targetId !== activeWindow.root.id && (position === 'before' || position === 'after')
    ? insertRelativeNode(activeWindow.root, targetId, node, position)
    : appendChildNode(activeWindow.root, resolveDropTargetId(activeWindow, targetId), node);
  if (root === activeWindow.root) { showToast('目标控件不支持此内容'); return; }
  updateActiveWindow((w) => ({ ...w, root }));
  setSelectedNodeId(node.id);
  setMobileToolsOpen(false);
}
