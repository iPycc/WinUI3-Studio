import React from 'react';
import type { WindowDoc, XamlNode } from '../../../utils/xamlEngine';
import { appendChildNode, cloneXamlNode, deleteXamlNode, duplicateXamlNode } from '../../../utils/xamlEngine';

interface SetupKeyboardShortcutsContext {
  showNewDialog: boolean;
  handleUndo: () => void;
  handleRedo: () => void;
  activeWindow: WindowDoc;
  selectedNode: XamlNode | null;
  updateActiveWindow: (updater: (w: WindowDoc) => WindowDoc) => void;
  setSelectedNodeId: React.Dispatch<React.SetStateAction<string | null>>;
  showToast: (msg: string) => void;
  copiedNodeRef: React.RefObject<XamlNode | null>;
  resolveDropTargetId: (win: WindowDoc, explicitTargetId?: string | null) => string;
}

export function setupKeyboardShortcuts(context: SetupKeyboardShortcutsContext) {
  const {
    showNewDialog,
    handleUndo,
    handleRedo,
    activeWindow,
    selectedNode,
    updateActiveWindow,
    setSelectedNodeId,
    showToast,
    copiedNodeRef,
    resolveDropTargetId,
  } = context;

  const onKeyDown = (e: KeyboardEvent) => {
    const el = document.activeElement;
    const isEditing =
      el?.closest('dialog[open]') ||
      el instanceof HTMLInputElement ||
      el instanceof HTMLTextAreaElement ||
      el instanceof HTMLSelectElement ||
      (el as HTMLElement | null)?.isContentEditable;
    if (isEditing || showNewDialog || e.defaultPrevented) return;

    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === 'z' && !e.shiftKey) {
      e.preventDefault();
      handleUndo();
      return;
    }
    if ((mod && e.key.toLowerCase() === 'y') || (mod && e.shiftKey && e.key.toLowerCase() === 'z')) {
      e.preventDefault();
      handleRedo();
      return;
    }
    if (!activeWindow) return;

    if (mod && e.key.toLowerCase() === 'd' && selectedNode && selectedNode.id !== activeWindow.root.id) {
      e.preventDefault();
      const { nextRoot, clonedId } = duplicateXamlNode(activeWindow.root, selectedNode.id);
      if (clonedId) {
        updateActiveWindow((w) => ({ ...w, root: nextRoot }));
        setSelectedNodeId(clonedId);
        showToast(`已复制 <${selectedNode.tag}>`);
      }
      return;
    }

    if (mod && e.key.toLowerCase() === 'c' && selectedNode && selectedNode.id !== activeWindow.root.id) {
      e.preventDefault();
      copiedNodeRef.current = cloneXamlNode(selectedNode);
      showToast(`已复制 <${selectedNode.tag}>`);
      return;
    }

    if (mod && e.key.toLowerCase() === 'v' && copiedNodeRef.current) {
      e.preventDefault();
      const cloned = cloneXamlNode(copiedNodeRef.current);
      const targetId = resolveDropTargetId(activeWindow, null);
      updateActiveWindow((w) => ({ ...w, root: appendChildNode(w.root, targetId, cloned) }));
      setSelectedNodeId(cloned.id);
      showToast(`已粘贴 <${cloned.tag}>`);
      return;
    }

    if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNode && selectedNode.id !== activeWindow.root.id) {
      e.preventDefault();
      const tag = selectedNode.tag;
      updateActiveWindow((w) => ({ ...w, root: deleteXamlNode(w.root, selectedNode.id) }));
      setSelectedNodeId(activeWindow.root.id);
      showToast(`已删除 <${tag}>`);
    }
  };
  window.addEventListener('keydown', onKeyDown);
  return () => window.removeEventListener('keydown', onKeyDown);
}
