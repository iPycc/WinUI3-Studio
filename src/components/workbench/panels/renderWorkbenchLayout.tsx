import React from 'react';
import type { TranslationKey } from '../../../context/I18nContext';
import type { DocumentRootKind, WindowBackdropKind, WindowDoc, WindowStarterKind } from '../../../utils/xamlEngine';
import { nextAvailableClassName } from '../../../utils/xamlEngine';
import { ModalDialog } from '../../ModalDialog';
import { NewWindowDialog } from '../NewWindowDialog';
import { PanelId } from './definitions';

interface RenderWorkbenchLayoutContext {
  panelOrder: PanelId[];
  toolboxWidth: number;
  inspectorWidth: number;
  dragPanelRef: React.RefObject<PanelId | null>;
  overPanel: PanelId | null;
  setOverPanel: React.Dispatch<React.SetStateAction<PanelId | null>>;
  handlePanelDrop: (targetPanel: PanelId, e: React.DragEvent) => void;
  renderPanelContent: (id: PanelId) => React.JSX.Element;
  startPanelResize: (panel: 'toolbox' | 'inspector', dir: 1 | -1, e: React.MouseEvent) => void;
  mobileToolsOpen: boolean;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  setMobileToolsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  renderToolboxPanel: () => React.JSX.Element;
  mobileInspectorOpen: boolean;
  cancelImport: () => void;
  setMobileInspectorOpen: React.Dispatch<React.SetStateAction<boolean>>;
  renderInspectorPanel: () => React.JSX.Element;
  showNewDialog: boolean;
  windows: WindowDoc[];
  handleCreateWindow: (
    title: string,
    className: string,
    backdrop: WindowBackdropKind,
    starter: WindowStarterKind,
    rootKind?: DocumentRootKind
  ) => void;
  setShowNewDialog: React.Dispatch<React.SetStateAction<boolean>>;
}

export function renderWorkbenchLayout(context: RenderWorkbenchLayoutContext) {
  const {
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
  } = context;

  return (
    <div className="h-full w-full flex pt-[72px] pb-3 px-3 gap-0 overflow-hidden relative">
      {panelOrder.map((panelId, idx) => {
        const isCanvas = panelId === 'canvas';
        const visibilityClass =
          panelId === 'toolbox' ? 'hidden lg:flex' : panelId === 'inspector' ? 'hidden xl:flex' : 'flex';

        const widthStyle: React.CSSProperties = isCanvas
          ? { flex: '1 1 0%', minWidth: 0 }
          : { width: panelId === 'toolbox' ? toolboxWidth : inspectorWidth, flexShrink: 0 };

        const nextPanel = panelOrder[idx + 1];
        const showSplitter = Boolean(nextPanel);
        const resizeTarget: 'toolbox' | 'inspector' | null =
          panelId === 'toolbox' || panelId === 'inspector'
            ? panelId
            : nextPanel === 'toolbox' || nextPanel === 'inspector'
              ? nextPanel
              : null;
        const resizeDir: 1 | -1 = panelId === 'toolbox' || panelId === 'inspector' ? 1 : -1;

        return (
          <React.Fragment key={panelId}>
            <section
              data-testid={`workbench-panel-${panelId}`}
              onDragOver={(e) => {
                const src = dragPanelRef.current;
                if ((src && src !== panelId) || e.dataTransfer.types.includes('application/x-winui-panel')) {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = 'move';
                  if (overPanel !== panelId) setOverPanel(panelId);
                }
              }}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  if (overPanel === panelId) setOverPanel(null);
                }
              }}
              onDrop={(e) => handlePanelDrop(panelId, e)}
              className={`${visibilityClass} flex-col h-full winui-layer overflow-hidden transition-shadow`}
              style={{
                ...widthStyle,
                outline: overPanel === panelId ? '2px dashed var(--accent)' : undefined,
                outlineOffset: -2,
              }}
            >
              {renderPanelContent(panelId)}
            </section>

            {showSplitter && resizeTarget && (
              <div
                onMouseDown={(e) => startPanelResize(resizeTarget, resizeDir, e)}
                className="hidden xl:flex w-2 h-full cursor-col-resize items-center justify-center group shrink-0"
                title="拖动调整面板宽度"
              >
                <div className="w-[2px] h-10 rounded-full bg-transparent group-hover:bg-[var(--accent)] transition-colors" />
              </div>
            )}
            {showSplitter && <div className="xl:hidden w-1.5 shrink-0" />}
          </React.Fragment>
        );
      })}

      {mobileToolsOpen && (
        <ModalDialog
          desktopWidth={1024}
          label={t('wb.toolbox')}
          onClose={() => setMobileToolsOpen(false)}
          className="fixed inset-y-0 left-0 right-auto m-0 h-full max-h-full w-[296px] max-w-[85vw] bg-[var(--bg-solid)] p-0 border-0 backdrop:bg-black/35"
        >
          <div className="h-full">
            <button type="button" data-initial-focus className="win-btn m-2" onClick={() => setMobileToolsOpen(false)}>
              {t('wb.closeDialog')}
            </button>
            <div className="h-[calc(100%-3rem)]">{renderToolboxPanel()}</div>
          </div>
        </ModalDialog>
      )}

      {mobileInspectorOpen && (
        <ModalDialog
          desktopWidth={1280}
          label={t('wb.inspector')}
          onClose={() => {
            cancelImport();
            setMobileInspectorOpen(false);
          }}
          className="fixed inset-y-0 left-auto right-0 m-0 h-full max-h-full w-[348px] max-w-[90vw] bg-[var(--bg-solid)] p-0 border-0 backdrop:bg-black/35"
        >
          <div className="h-full">
            <button
              type="button"
              data-initial-focus
              className="win-btn m-2"
              onClick={() => {
                cancelImport();
                setMobileInspectorOpen(false);
              }}
            >
              {t('wb.closeDialog')}
            </button>
            <div className="h-[calc(100%-3rem)]">{renderInspectorPanel()}</div>
          </div>
        </ModalDialog>
      )}

      {/* New Window Creation Modal */}
      {showNewDialog && (
        <NewWindowDialog
          defaultClassName={nextAvailableClassName(
            windows.length ? `WinUI3App.Window${windows.length + 1}` : 'WinUI3App.MainWindow',
            windows
          )}
          usedClassNames={windows.map((w) => w.className)}
          onCreate={handleCreateWindow}
          onCancel={() => setShowNewDialog(false)}
        />
      )}
    </div>
  );
}
