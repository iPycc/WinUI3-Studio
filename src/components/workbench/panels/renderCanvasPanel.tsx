import React from 'react';
import type { TranslationKey } from '../../../context/I18nContext';
import type { DocumentRootKind, WindowBackdropKind, WindowDoc, WindowStarterKind } from '../../../utils/xamlEngine';
import { deleteXamlNode, duplicateXamlNode, moveXamlNode, updateXamlNode } from '../../../utils/xamlEngine';
import { NewWindowDialog } from '../NewWindowDialog';
import type { DropHint } from '../XamlCanvasRenderer';
import { XamlCanvasRenderer } from '../XamlCanvasRenderer';
import { renderCanvasToolbar } from './canvas/renderCanvasToolbar';
import { renderWindowTabs } from './canvas/renderWindowTabs';
import type { PanelId } from './definitions';
import { VIEWPORT_PRESETS } from './definitions';

interface RenderCanvasPanelContext {
  resizePreview: { id: string; width: number; height: number } | null;
  activeWindow: WindowDoc;
  renderPanelHeader: (panel: PanelId, title: string, glyph: string, rightSlot?: React.ReactNode) => React.JSX.Element;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  setMobileToolsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  canUndo: boolean;
  handleUndo: () => void;
  canRedo: boolean;
  handleRedo: () => void;
  updateActiveWindow: (updater: (w: WindowDoc) => WindowDoc) => void;
  frameRef: React.RefObject<HTMLDivElement | null>;
  setDesignMode: React.Dispatch<React.SetStateAction<boolean>>;
  designMode: boolean;
  setShowNewDialog: React.Dispatch<React.SetStateAction<boolean>>;
  setMobileInspectorOpen: React.Dispatch<React.SetStateAction<boolean>>;
  windows: WindowDoc[];
  setActiveWindowId: React.Dispatch<React.SetStateAction<string | null>>;
  setSelectedNodeId: React.Dispatch<React.SetStateAction<string | null>>;
  handleCloseWindow: (id: string) => void;
  handleCreateWindow: (
    title: string,
    className: string,
    backdrop: WindowBackdropKind,
    starter: WindowStarterKind,
    rootKind?: DocumentRootKind
  ) => void;
  dragPanelRef: React.RefObject<PanelId | null>;
  setDropHint: React.Dispatch<React.SetStateAction<DropHint | null>>;
  handleDropAtTarget: (e: React.DragEvent, targetId: string, position: 'before' | 'after' | 'inside') => void;
  selectedNodeId: string | null;
  dropHint: DropHint | null;
  showToast: (msg: string) => void;
  handleNavigateToWindow: (windowId: string) => void;
  handleSwitchNavPage: (
    navViewId: string,
    pageKey: string,
    pageTitle: string,
    activeItemId: string | 'settings'
  ) => void;
  handleSwitchSelectorPage: (selectorBarId: string, activeItemId: string) => void;
  startWindowResize: (e: React.MouseEvent) => void;
  toastMsg: string | null;
}

export function renderCanvasPanel(context: RenderCanvasPanelContext) {
  const {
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
  } = context;

  const preview = resizePreview?.id === activeWindow?.id ? resizePreview : null;
  const winW = preview?.width ?? activeWindow?.width ?? null;
  const winH = preview?.height ?? activeWindow?.height ?? null;
  const isFixed = Boolean(activeWindow?.fixedSize);

  const backdropBg =
    activeWindow?.background && activeWindow.background.trim()
      ? activeWindow.background
      : activeWindow?.backdrop === 'DesktopAcrylic'
        ? 'var(--bg-acrylic)'
        : activeWindow?.backdrop === 'MicaAlt'
          ? 'var(--bg-mica-alt)'
          : activeWindow?.backdrop === 'None'
            ? 'var(--bg-solid)'
            : 'var(--bg-mica)';

  const currentPresetId = VIEWPORT_PRESETS.find((p) => p.w === winW && p.h === winH)?.id || 'custom';

  const hasNavRoot = activeWindow?.root.tag === 'NavigationView';

  return (
    <div className="h-full flex flex-col overflow-hidden relative">
      {renderPanelHeader(
        'canvas',
        t('wb.canvas'),
        '\uE737',
        renderCanvasToolbar({
          setMobileToolsOpen,
          t,
          canUndo,
          handleUndo,
          canRedo,
          handleRedo,
          activeWindow,
          currentPresetId,
          winW,
          winH,
          updateActiveWindow,
          frameRef,
          isFixed,
          setDesignMode,
          designMode,
          setShowNewDialog,
          setMobileInspectorOpen,
        })
      )}

      {/* Multi-Window Tab Bar */}
      {windows.length > 0 &&
        renderWindowTabs({
          windows,
          activeWindow,
          setActiveWindowId,
          setSelectedNodeId,
          handleCloseWindow,
          setShowNewDialog,
        })}

      {/* Active Real Windows 11 Window Frame OR Onboarding Wizard */}
      <div
        data-testid="canvas-bg-area"
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelectedNodeId(null);
        }}
        className="flex-1 overflow-auto p-3 sm:p-5 flex flex-col items-start"
        style={{ background: 'var(--bg-layer-alt)' }}
      >
        {!activeWindow ? (
          <NewWindowDialog isOnboarding onCreate={handleCreateWindow} />
        ) : (
          <div
            ref={frameRef}
            data-testid="simulated-window-frame"
            data-density={activeWindow.density || 'standard'}
            className="relative rounded-[8px] border border-[var(--stroke-surface)] overflow-hidden flex flex-col shrink-0 mx-auto"
            style={{
              width: winW ? `${winW}px` : '100%',
              height: winH ? `${winH}px` : '100%',
              minHeight: winH ? undefined : 420,
              background: backdropBg,
              backdropFilter: activeWindow.backdrop === 'DesktopAcrylic' ? 'blur(30px) saturate(165%)' : undefined,
              boxShadow: 'var(--shadow-dialog)',
            }}
          >
            {/* Authentic Windows 11 Native AppWindow TitleBar (Click to select Window settings) */}
            <div
              data-testid="window-titlebar"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedNodeId(null);
              }}
              className={`h-8 pl-3.5 flex items-center justify-between shrink-0 select-none cursor-pointer ${
                hasNavRoot ? '' : 'border-b border-[var(--stroke-divider)]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="w-4 h-4 rounded-[3px] flex items-center justify-center text-[10px] shrink-0"
                  style={{ background: 'var(--accent)', color: 'var(--accent-on)' }}
                >
                  <span className="ficon">{'\uE71D'}</span>
                </span>
                <span className="text-[12px] font-normal text-[var(--text-primary)] truncate">
                  {activeWindow.title}
                </span>
              </div>
              {/* Authentic Windows 11 46x32 Caption Buttons */}
              <div className="flex items-stretch h-full shrink-0">
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label="最小化"
                  className="w-[46px] h-full border-0 bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] active:bg-[var(--bg-subtle-pressed)] flex items-center justify-center cursor-default transition-colors"
                >
                  <span className="ficon text-[10px]">{'\uE921'}</span>
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label="最大化"
                  className="w-[46px] h-full border-0 bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] active:bg-[var(--bg-subtle-pressed)] flex items-center justify-center cursor-default transition-colors"
                >
                  <span className="ficon text-[10px]">{'\uE922'}</span>
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label="关闭"
                  className="w-[46px] h-full border-0 bg-transparent text-[var(--text-primary)] hover:bg-[#C42B1C] hover:text-white active:bg-[#B22216] active:text-white flex items-center justify-center cursor-default transition-colors"
                >
                  <span className="ficon text-[10px]">{'\uE8BB'}</span>
                </button>
              </div>
            </div>

            {/* Pure XAML-Driven WinUI 3 Content Area */}
            <div
              data-testid="builder-canvas"
              className="flex-1 min-h-0 overflow-auto grid grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]"
              onClick={() => setSelectedNodeId(activeWindow.root.id)}
              onDragOver={(e) => {
                if (dragPanelRef.current || e.dataTransfer.types.includes('application/x-winui-panel')) return;
                e.preventDefault();
                setDropHint({ nodeId: activeWindow.root.id, position: 'inside' });
              }}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setDropHint(null);
              }}
              onDrop={(e) => handleDropAtTarget(e, activeWindow.root.id, 'inside')}
            >
              <XamlCanvasRenderer
                key={activeWindow.id + '/' + activeWindow.root.id}
                node={activeWindow.root}
                isRoot
                selectedId={selectedNodeId}
                designMode={designMode}
                dropHint={dropHint}
                windowWidth={winW}
                onSelect={(id) => setSelectedNodeId(id)}
                onUpdateAttrs={(id, patch) =>
                  updateActiveWindow((w) => ({
                    ...w,
                    root: updateXamlNode(w.root, id, (n) => ({ ...n, attrs: { ...n.attrs, ...patch } })),
                  }))
                }
                onUpdateText={(id, text) =>
                  updateActiveWindow((w) => ({
                    ...w,
                    root: updateXamlNode(w.root, id, (n) => ({ ...n, text })),
                  }))
                }
                onMove={(id, dir) => updateActiveWindow((w) => ({ ...w, root: moveXamlNode(w.root, id, dir) }))}
                onDuplicate={(id) => {
                  const { nextRoot, clonedId } = duplicateXamlNode(activeWindow.root, id);
                  if (clonedId) {
                    updateActiveWindow((w) => ({ ...w, root: nextRoot }));
                    setSelectedNodeId(clonedId);
                    showToast('已复制组件');
                  }
                }}
                onDelete={(id) => {
                  updateActiveWindow((w) => ({ ...w, root: deleteXamlNode(w.root, id) }));
                  if (selectedNodeId === id) setSelectedNodeId(activeWindow.root.id);
                }}
                onSetDropHint={setDropHint}
                onDropAtTarget={handleDropAtTarget}
                onNavigateToWindow={handleNavigateToWindow}
                onSwitchNavPage={handleSwitchNavPage}
                onSwitchSelectorPage={handleSwitchSelectorPage}
              />
            </div>

            {/* Clean invisible native-feeling bottom-right resize zone (hidden when Fixed Size is locked) */}
            {!isFixed && (
              <div
                data-testid="window-resize-handle"
                onMouseDown={startWindowResize}
                title="拖动边缘调整窗口大小"
                className="absolute bottom-0 right-0 w-3 h-3 cursor-nwse-resize z-20"
              />
            )}
          </div>
        )}
      </div>

      {/* Fleeting Fluent Status Toast */}
      {toastMsg && (
        <div
          role="status"
          data-testid="workbench-toast"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 px-3 py-1.5 rounded-full fluent-acrylic text-[12px] font-medium pointer-events-none"
          style={{ boxShadow: 'var(--shadow-flyout)' }}
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
