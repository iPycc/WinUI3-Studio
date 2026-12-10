import React from 'react';
import type { DocumentRootKind, WindowBackdropKind, WindowDoc, WindowStarterKind } from '../../../utils/xamlEngine';
import { createWindowDocument } from '../../../utils/xamlEngine';

interface HandleCreateWindowContext {
  commitWindows: (update: (docs: WindowDoc[]) => WindowDoc[]) => void;
  setActiveWindowId: React.Dispatch<React.SetStateAction<string | null>>;
  setSelectedNodeId: React.Dispatch<React.SetStateAction<string | null>>;
  setShowNewDialog: React.Dispatch<React.SetStateAction<boolean>>;
}

export function handleCreateWindow(
  context: HandleCreateWindowContext,
  title: string,
  className: string,
  backdrop: WindowBackdropKind,
  starter: WindowStarterKind,
  rootKind: DocumentRootKind = 'Window'
) {
  const { commitWindows, setActiveWindowId, setSelectedNodeId, setShowNewDialog } = context;

  const doc = createWindowDocument(title, className, backdrop, starter, rootKind);
  commitWindows((prev) => [...prev, doc]);
  setActiveWindowId(doc.id);
  setSelectedNodeId(doc.root.id);
  setShowNewDialog(false);
}
