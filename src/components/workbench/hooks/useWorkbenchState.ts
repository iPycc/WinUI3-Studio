import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../../../context/I18nContext';
import { canInsertControl } from '../../../data/xamlTemplates';
import type { XamlNode } from '../../../utils/xamlEngine';
import { findXamlNode } from '../../../utils/xamlEngine';
import { PANEL_ORDER_KEY, PanelId, WorkbenchViewProps } from '../panels/definitions';
import type { DropHint } from '../XamlCanvasRenderer';

export function useWorkbenchState({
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
}: WorkbenchViewProps) {
  const { locale, t } = useI18n();
  const [panelOrder, setPanelOrder] = useState<PanelId[]>(() => {
    try {
      const saved = localStorage.getItem(PANEL_ORDER_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          Array.isArray(parsed) &&
          parsed.length === 3 &&
          ['toolbox', 'canvas', 'inspector'].every((panel) => parsed.includes(panel))
        )
          return parsed as PanelId[];
      }
    } catch {
      // ignore
    }
    return ['toolbox', 'canvas', 'inspector'];
  });
  const [overPanel, setOverPanel] = useState<PanelId | null>(null);
  const dragPanelRef = useRef<PanelId | null>(null);
  const [toolboxWidth, setToolboxWidth] = useState(272);
  const [inspectorWidth, setInspectorWidth] = useState(332);

  const copiedNodeRef = useRef<XamlNode | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const toastTimer = useRef<number | undefined>(undefined);
  const resizeCleanup = useRef<(() => void) | null>(null);
  const [resizePreview, setResizePreview] = useState<{ id: string; width: number; height: number } | null>(null);
  const pendingImport = useRef(0);

  const cancelImport = useCallback(() => {
    pendingImport.current++;
  }, []);
  useEffect(() => cancelImport, [activeWindowId, cancelImport]);
  useEffect(
    () => () => {
      resizeCleanup.current?.();
      panelResizeCleanup.current?.();
      window.clearTimeout(toastTimer.current);
    },
    []
  );

  const frameRef = useRef<HTMLDivElement>(null);

  const [toolSearch, setToolSearch] = useState('');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    groups.forEach((g, idx) => {
      init[g.id] = idx < 4;
    });
    return init;
  });

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [designMode, setDesignMode] = useState(true);
  const [dropHint, setDropHint] = useState<DropHint | null>(null);
  const [showNewDialog, setShowNewDialog] = useState(false);

  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [mobileInspectorOpen, setMobileInspectorOpen] = useState(false);

  const panelResizeCleanup = useRef<(() => void) | null>(null);
  const resizingRef = useRef<{ panel: 'toolbox' | 'inspector'; startX: number; startW: number; dir: 1 | -1 } | null>(
    null
  );

  useEffect(() => {
    try {
      localStorage.setItem(PANEL_ORDER_KEY, JSON.stringify(panelOrder));
    } catch {
      // ignore
    }
  }, [panelOrder]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2000);
  }, []);

  const toolboxGroups = useMemo(
    () =>
      groups
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => canInsertControl(item.id)),
        }))
        .filter((group) => group.items.length > 0),
    [groups]
  );
  const allControls = useMemo(() => toolboxGroups.flatMap((g) => g.items), [toolboxGroups]);

  const activeWindow = useMemo(
    () => windows.find((w) => w.id === activeWindowId) || windows[0] || null,
    [windows, activeWindowId]
  );

  const selectedNode = useMemo(() => {
    if (!activeWindow || !selectedNodeId) return null;
    return findXamlNode(activeWindow.root, selectedNodeId);
  }, [activeWindow, selectedNodeId]);

  const filteredGroups = useMemo(() => {
    const q = toolSearch.trim().toLowerCase();
    if (!q) return toolboxGroups;
    return toolboxGroups
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (it) =>
            it.title.toLowerCase().includes(q) ||
            it.zhTitle.toLowerCase().includes(q) ||
            it.id.toLowerCase().includes(q) ||
            g.title.toLowerCase().includes(q) ||
            g.zhTitle.includes(q)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [toolboxGroups, toolSearch]);
  return {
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
  };
}
