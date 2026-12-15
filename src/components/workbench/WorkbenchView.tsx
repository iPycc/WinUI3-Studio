import React, { useCallback, useEffect } from 'react';
import type { ControlItem } from '../../types/winui';
import type { DocumentRootKind, WindowBackdropKind, WindowDoc, WindowStarterKind } from '../../utils/xamlEngine';
import { handleCloseWindow as handleCloseWindowImpl } from './actions/handleCloseWindow';
import { handleCreateWindow as handleCreateWindowImpl } from './actions/handleCreateWindow';
import { handleDropAtTarget as handleDropAtTargetImpl } from './actions/handleDropAtTarget';
import { handleLoadFromXaml as handleLoadFromXamlImpl } from './actions/handleLoadFromXaml';
import { handleNavigateToWindow as handleNavigateToWindowImpl } from './actions/handleNavigateToWindow';
import { handlePanelDrop as handlePanelDropImpl } from './actions/handlePanelDrop';
import { handleSwitchNavPage as handleSwitchNavPageImpl } from './actions/handleSwitchNavPage';
import { handleSwitchSelectorPage as handleSwitchSelectorPageImpl } from './actions/handleSwitchSelectorPage';
import { insertControl as insertControlImpl } from './actions/insertControl';
import { readXamlFile as readXamlFileImpl } from './actions/readXamlFile';
import { resolveDropTargetId as resolveDropTargetIdImpl } from './actions/resolveDropTargetId';
import { setupKeyboardShortcuts as setupKeyboardShortcutsImpl } from './actions/setupKeyboardShortcuts';
import { startPanelResize as startPanelResizeImpl } from './actions/startPanelResize';
import { startWindowResize as startWindowResizeImpl } from './actions/startWindowResize';
import { useWorkbenchState } from './hooks/useWorkbenchState';
import { PanelId, WorkbenchViewProps } from './panels/definitions';
import { renderCanvasPanel as renderCanvasPanelImpl } from './panels/renderCanvasPanel';
import { renderInspectorPanel as renderInspectorPanelImpl } from './panels/renderInspectorPanel';
import { renderPanelHeader as renderPanelHeaderImpl } from './panels/renderPanelHeader';
import { renderToolboxPanel as renderToolboxPanelImpl } from './panels/renderToolboxPanel';
import { renderWorkbenchLayout } from './panels/renderWorkbenchLayout';

export const WorkbenchView: React.FC<WorkbenchViewProps> = ({
  groups,
  windows,
  commitWindows,
  canUndo,
  canRedo,
  undo,
  redo,
  xamlDrafts,
  activeWindowId,
  setActiveWindowId,
  appResourcesXaml,
  setAppResourcesXaml,
}) => {
  const {
    pendingImport,
    t,
    showToast,
    activeWindow,
    selectedNodeId,
    showNewDialog,
    selectedNode,
    setSelectedNodeId,
    copiedNodeRef,
    setShowNewDialog,
    setMobileToolsOpen,
    dragPanelRef,
    setDropHint,
    allControls,
    setOverPanel,
    setPanelOrder,
    panelResizeCleanup,
    toolboxWidth,
    inspectorWidth,
    resizingRef,
    setToolboxWidth,
    setInspectorWidth,
    frameRef,
    resizeCleanup,
    setResizePreview,
    toolSearch,
    setToolSearch,
    filteredGroups,
    openGroups,
    setOpenGroups,
    resizePreview,
    setDesignMode,
    designMode,
    setMobileInspectorOpen,
    dropHint,
    toastMsg,
    cancelImport,
    panelOrder,
    overPanel,
    mobileToolsOpen,
    mobileInspectorOpen,
  } = useWorkbenchState({
    groups,
    windows,
    commitWindows,
    canUndo,
    canRedo,
    undo,
    redo,
    xamlDrafts,
    activeWindowId,
    setActiveWindowId,
    appResourcesXaml,
    setAppResourcesXaml,
  });

  const readXamlFile = (file: File): Promise<string | undefined> =>
    readXamlFileImpl({ pendingImport, t, showToast }, file);

  const handleUndo = useCallback(() => {
    if (undo()) showToast(t('wb.undo'));
  }, [undo, showToast, t]);

  const handleRedo = useCallback(() => {
    if (redo()) showToast(t('wb.redo'));
  }, [redo, showToast, t]);

  const updateActiveWindow = useCallback(
    (updater: (w: WindowDoc) => WindowDoc) => {
      if (!activeWindow) return;
      commitWindows((prev) => prev.map((w) => (w.id === activeWindow.id ? updater(w) : w)));
    },
    [activeWindow, commitWindows]
  );

  const resolveDropTargetId = useCallback(
    (win: WindowDoc, explicitTargetId?: string | null): string =>
      resolveDropTargetIdImpl({ selectedNodeId }, win, explicitTargetId),
    [selectedNodeId]
  );

  // Global Workbench Keyboard Shortcuts (Ctrl+Z, Ctrl+Y, Ctrl+D, Ctrl+C, Ctrl+V, Delete)
  useEffect(
    () =>
      setupKeyboardShortcutsImpl({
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
      }),
    [
      activeWindow,
      selectedNode,
      handleUndo,
      handleRedo,
      updateActiveWindow,
      resolveDropTargetId,
      showToast,
      showNewDialog,
    ]
  );

  const handleCreateWindow = (
    title: string,
    className: string,
    backdrop: WindowBackdropKind,
    starter: WindowStarterKind,
    rootKind: DocumentRootKind = 'Window'
  ) =>
    handleCreateWindowImpl(
      { commitWindows, setActiveWindowId, setSelectedNodeId, setShowNewDialog },
      title,
      className,
      backdrop,
      starter,
      rootKind
    );

  const handleCloseWindow = (id: string) =>
    handleCloseWindowImpl({ windows, commitWindows, activeWindowId, setActiveWindowId, setSelectedNodeId }, id);

  const insertControl = (
    item: ControlItem,
    targetId?: string | null,
    position: 'before' | 'after' | 'inside' = 'inside'
  ) =>
    insertControlImpl(
      {
        activeWindow,
        showToast,
        commitWindows,
        setActiveWindowId,
        setSelectedNodeId,
        selectedNode,
        updateActiveWindow,
        setMobileToolsOpen,
        resolveDropTargetId,
      },
      item,
      targetId,
      position
    );

  const handleDropAtTarget = (e: React.DragEvent, targetId: string, position: 'before' | 'after' | 'inside') =>
    handleDropAtTargetImpl(
      {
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
      },
      e,
      targetId,
      position
    );

  // Panel drag-to-reorder
  const handlePanelDrop = (targetPanel: PanelId, e: React.DragEvent) =>
    handlePanelDropImpl({ dragPanelRef, setOverPanel, setPanelOrder }, targetPanel, e);

  const startPanelResize = (panel: 'toolbox' | 'inspector', dir: 1 | -1, e: React.MouseEvent) =>
    startPanelResizeImpl(
      { panelResizeCleanup, toolboxWidth, inspectorWidth, resizingRef, setToolboxWidth, setInspectorWidth },
      panel,
      dir,
      e
    );

  // Drag corner grip to freely resize the simulated Windows 11 Window width & height (disabled when fixedSize is locked)
  const startWindowResize = (e: React.MouseEvent) =>
    startWindowResizeImpl({ activeWindow, frameRef, resizeCleanup, setResizePreview, commitWindows }, e);

  const handleSwitchNavPage = (
    navViewId: string,
    pageKey: string,
    pageTitle: string,
    activeItemId: string | 'settings'
  ) =>
    handleSwitchNavPageImpl(
      { activeWindow, updateActiveWindow, setSelectedNodeId },
      navViewId,
      pageKey,
      pageTitle,
      activeItemId
    );

  const handleSwitchSelectorPage = (selectorBarId: string, activeItemId: string) =>
    handleSwitchSelectorPageImpl({ activeWindow, updateActiveWindow }, selectorBarId, activeItemId);

  const handleLoadFromXaml = (xamlText: string): { ok: true } | { ok: false; error: string } =>
    handleLoadFromXamlImpl({ activeWindow, windows, t, updateActiveWindow, setSelectedNodeId, showToast }, xamlText);

  const handleNavigateToWindow = (windowId: string) =>
    handleNavigateToWindowImpl({ windows, setActiveWindowId, setSelectedNodeId, showToast }, windowId);

  const renderPanelHeader = (panel: PanelId, title: string, glyph: string, rightSlot?: React.ReactNode) =>
    renderPanelHeaderImpl({ dragPanelRef, setOverPanel }, panel, title, glyph, rightSlot);

  const renderToolboxPanel = () =>
    renderToolboxPanelImpl({
      renderPanelHeader,
      t,
      allControls,
      toolSearch,
      setToolSearch,
      filteredGroups,
      openGroups,
      setOpenGroups,
      insertControl,
    });

  // Panel 2: Center Real Multi-Window Canvas
  const renderCanvasPanel = () =>
    renderCanvasPanelImpl({
      resizePreview,
      activeWindow,
      renderPanelHeader,
      t,
      setMobileToolsOpen,
      canUndo,
      handleUndo,
      canRedo,
      handleRedo,
      updateActiveWindow,
      frameRef,
      setDesignMode,
      designMode,
      setShowNewDialog,
      setMobileInspectorOpen,
      windows,
      setActiveWindowId,
      setSelectedNodeId,
      handleCloseWindow,
      handleCreateWindow,
      dragPanelRef,
      setDropHint,
      handleDropAtTarget,
      selectedNodeId,
      dropHint,
      showToast,
      handleNavigateToWindow,
      handleSwitchNavPage,
      handleSwitchSelectorPage,
      startWindowResize,
      toastMsg,
    });

  // Panel 3: Right XAML & Property Inspector
  const renderInspectorPanel = () =>
    renderInspectorPanelImpl({
      renderPanelHeader,
      t,
      activeWindow,
      windows,
      xamlDrafts,
      readXamlFile,
      cancelImport,
      showToast,
      updateActiveWindow,
      appResourcesXaml,
      setAppResourcesXaml,
      selectedNode,
      setSelectedNodeId,
      selectedNodeId,
      handleLoadFromXaml,
      handleSwitchNavPage,
    });

  const renderPanelContent = (id: PanelId) => {
    if (id === 'toolbox') return renderToolboxPanel();
    if (id === 'canvas') return renderCanvasPanel();
    return renderInspectorPanel();
  };

  return renderWorkbenchLayout({
    panelOrder,
    toolboxWidth,
    inspectorWidth,
    dragPanelRef,
    overPanel,
    setOverPanel,
    handlePanelDrop,
    renderPanelContent,
    startPanelResize,
    mobileToolsOpen,
    t,
    setMobileToolsOpen,
    renderToolboxPanel,
    mobileInspectorOpen,
    cancelImport,
    setMobileInspectorOpen,
    renderInspectorPanel,
    showNewDialog,
    windows,
    handleCreateWindow,
    setShowNewDialog,
  });
};
