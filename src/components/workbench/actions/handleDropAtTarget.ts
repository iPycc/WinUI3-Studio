import React from 'react';
import type { TranslationKey } from '../../../context/I18nContext';
import type { ControlItem } from '../../../types/winui';
import type { WindowDoc } from '../../../utils/xamlEngine';
import {
  appendChildNode,
  applyParsedXaml,
  extractXamlNode,
  findParentNode,
  findXamlNode,
  insertRelativeNode,
  isDescendantOf,
  isXamlClassName,
  nextAvailableClassName,
  nextNodeId,
  parseXamlDocument,
  switchSelectorBarPage,
} from '../../../utils/xamlEngine';
import { PanelId } from '../panels/definitions';
import type { DropHint } from '../XamlCanvasRenderer';

interface HandleDropAtTargetContext {
  dragPanelRef: React.RefObject<PanelId | null>;
  setDropHint: React.Dispatch<React.SetStateAction<DropHint | null>>;
  readXamlFile: (file: File) => Promise<string | undefined>;
  showToast: (msg: string) => void;
  commitWindows: (update: (docs: WindowDoc[]) => WindowDoc[]) => void;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  setActiveWindowId: React.Dispatch<React.SetStateAction<string | null>>;
  setSelectedNodeId: React.Dispatch<React.SetStateAction<string | null>>;
  allControls: ControlItem[];
  insertControl: (item: ControlItem, targetId?: string | null, position?: 'before' | 'after' | 'inside') => void;
  activeWindow: WindowDoc;
  updateActiveWindow: (updater: (w: WindowDoc) => WindowDoc) => void;
  resolveDropTargetId: (win: WindowDoc, explicitTargetId?: string | null) => string;
}

export function handleDropAtTarget(
  context: HandleDropAtTargetContext,
  e: React.DragEvent,
  targetId: string,
  position: 'before' | 'after' | 'inside'
) {
  const {
    dragPanelRef,
    setDropHint,
    readXamlFile,
    showToast,
    commitWindows,
    t,
    setActiveWindowId,
    setSelectedNodeId,
    allControls,
    insertControl,
    activeWindow,
    updateActiveWindow,
    resolveDropTargetId,
  } = context;

  if (dragPanelRef.current || e.dataTransfer.types.includes('application/x-winui-panel')) {
    return;
  }
  e.preventDefault();
  e.stopPropagation();
  setDropHint(null);

  // Support dropping local .xaml file directly onto canvas!
  if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
    const file = e.dataTransfer.files[0];
    if (/\.(xaml|xml)$/i.test(file.name)) {
      void readXamlFile(file).then((source) => {
        if (source === undefined) return;
        const parsed = parseXamlDocument(source);
        if (!parsed.ok) {
          showToast(parsed.error);
          return;
        }
        const title = parsed.title ?? file.name.replace(/\.(xaml|xml)$/i, '');
        const suffix = title.replace(/[^a-zA-Z0-9_]/g, '');
        const defaultClass = `WinUI3App.Imported_${suffix}`;
        let doc: WindowDoc | undefined;
        commitWindows((prev) => {
          if (
            parsed.className !== undefined &&
            (!isXamlClassName(parsed.className) || prev.some((w) => w.className === parsed.className))
          ) {
            showToast(t('wb.invalidImportClass'));
            return prev;
          }
          doc = applyParsedXaml(
            {
              id: nextNodeId(),
              title,
              className: nextAvailableClassName(defaultClass, prev),
              backdrop: 'None',
              root: parsed.root,
            },
            parsed
          );
          return [...prev, doc];
        });
        if (doc) {
          setActiveWindowId(doc.id);
          setSelectedNodeId(doc.root.id);
          showToast(file.name);
        }
      });
      return;
    }
  }

  const toolId = e.dataTransfer.getData('application/x-winui-tool');
  const existingNodeId = e.dataTransfer.getData('application/x-winui-node');

  if (toolId) {
    const item = allControls.find((c) => c.id === toolId);
    if (item) insertControl(item, targetId, position);
    return;
  }

  if (existingNodeId && activeWindow && existingNodeId !== targetId) {
    if (isDescendantOf(activeWindow.root, existingNodeId, targetId)) return;
    const targetNode = findXamlNode(activeWindow.root, targetId);
    if (targetNode && (targetNode.tag === 'SelectorBarItem' || targetNode.tag === 'SelectorBar')) {
      const sbNode = targetNode.tag === 'SelectorBar' ? targetNode : findParentNode(activeWindow.root, targetNode.id);
      const activeItem =
        targetNode.tag === 'SelectorBarItem'
          ? targetNode
          : sbNode?.children.find((c) => c.tag === 'SelectorBarItem' && c.attrs.IsSelected === 'True') ||
            sbNode?.children.find((c) => c.tag === 'SelectorBarItem');
      if (sbNode && activeItem) {
        updateActiveWindow((w) => {
          const { removed, nextRoot: withoutNode } = extractXamlNode(w.root, existingNodeId);
          if (!removed) return w;
          const { nextRoot: withPages, activePageId } = switchSelectorBarPage(withoutNode, sbNode.id, activeItem.id);
          if (!activePageId) return w;
          const root = appendChildNode(withPages, activePageId, removed);
          if (root === withPages) { showToast('目标控件不支持此内容'); return w; }
          return { ...w, root };
        });
        return;
      }
    }
    updateActiveWindow((w) => {
      const { removed, nextRoot } = extractXamlNode(w.root, existingNodeId);
      if (!removed) return w;
      if (targetId !== nextRoot.id && (position === 'before' || position === 'after')) {
        const root = insertRelativeNode(nextRoot, targetId, removed, position);
        if (root === nextRoot) { showToast('目标控件不支持此内容'); return w; }
        return { ...w, root };
      }
      const containerId = resolveDropTargetId({ ...w, root: nextRoot }, targetId);
      const root = appendChildNode(nextRoot, containerId, removed);
      if (root === nextRoot) { showToast('目标控件不支持此内容'); return w; }
      return { ...w, root };
    });
  }
}
