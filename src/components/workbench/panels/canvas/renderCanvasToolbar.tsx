import React from 'react';
import type { TranslationKey } from '../../../../context/I18nContext';
import type { WindowDoc } from '../../../../utils/xamlEngine';
import { FluentSelect } from '../../../fluent/FluentControls';
import { VIEWPORT_PRESETS } from '../definitions';

interface RenderCanvasToolbarContext {
  setMobileToolsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  canUndo: boolean;
  handleUndo: () => void;
  canRedo: boolean;
  handleRedo: () => void;
  activeWindow: WindowDoc;
  currentPresetId: string;
  winW: number | null;
  winH: number | null;
  updateActiveWindow: (updater: (w: WindowDoc) => WindowDoc) => void;
  frameRef: React.RefObject<HTMLDivElement | null>;
  isFixed: boolean;
  setDesignMode: React.Dispatch<React.SetStateAction<boolean>>;
  designMode: boolean;
  setShowNewDialog: React.Dispatch<React.SetStateAction<boolean>>;
  setMobileInspectorOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export function renderCanvasToolbar(context: RenderCanvasToolbarContext) {
  const {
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
  } = context;

  return (
    <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        onClick={() => setMobileToolsOpen(true)}
        className="lg:hidden win-btn !h-6 !px-2 !text-[11px]"
      >
        {t('wb.toolbox')}
      </button>

      {/* Undo / Redo */}
      <button
        type="button"
        data-testid="undo-btn"
        disabled={!canUndo}
        onClick={handleUndo}
        title={t('wb.undo')}
        className="win-btn win-btn-subtle !h-6 !w-6 !p-0"
      >
        <span className="ficon text-[11px]">{'\uE7A7'}</span>
      </button>
      <button
        type="button"
        data-testid="redo-btn"
        disabled={!canRedo}
        onClick={handleRedo}
        title={t('wb.redo')}
        className="win-btn win-btn-subtle !h-6 !w-6 !p-0"
      >
        <span className="ficon text-[11px]">{'\uE7A6'}</span>
      </button>

      {/* Window Size Preset Selector + Lock Toggle */}
      {activeWindow && (
        <>
          <div className="hidden sm:block w-[112px]">
            <FluentSelect
              testId="viewport-preset-select"
              value={currentPresetId}
              title={t('wb.windowSettings')}
              className="!h-6 !px-2 !text-[11px]"
              options={[
                ...VIEWPORT_PRESETS.map((p) => ({
                  value: p.id,
                  label: p.id === 'auto' ? t('wb.viewportAuto') : p.id === 'mini' ? t('wb.viewportMini') : p.label,
                })),
                ...(currentPresetId === 'custom' && winW && winH
                  ? [{ value: 'custom', label: `${winW}×${winH}` }]
                  : []),
              ]}
              onChange={(val) => {
                const found = VIEWPORT_PRESETS.find((p) => p.id === val);
                if (found) {
                  updateActiveWindow((w) => ({ ...w, width: found.w, height: found.h }));
                }
              }}
            />
          </div>
          <button
            type="button"
            data-testid="lock-window-size-btn"
            onClick={() => {
              const rect = frameRef.current?.getBoundingClientRect();
              updateActiveWindow((w) => ({
                ...w,
                fixedSize: !w.fixedSize,
                width: !w.fixedSize ? (w.width ?? Math.round(rect?.width || 900)) : w.width,
                height: !w.fixedSize ? (w.height ?? Math.round(rect?.height || 620)) : w.height,
              }));
            }}
            title={isFixed ? '已固定窗口大小 (点击解锁)' : '固定窗口大小'}
            className={`hidden sm:inline-flex win-btn !h-6 !px-1.5 !text-[11px] ${isFixed ? 'win-btn-accent' : 'win-btn-subtle'}`}
          >
            <span className="ficon text-[10px]">{isFixed ? '\uE72E' : '\uE785'}</span>
          </button>
        </>
      )}

      {/* Design / Preview Mode */}
      <div className="flex items-center bg-[var(--bg-layer-alt)] rounded-[4px] p-0.5 border border-[var(--stroke-card)] shrink-0">
        <button
          type="button"
          data-testid="mode-design-btn"
          onClick={() => setDesignMode(true)}
          className="h-5 px-2 rounded-[3px] text-[11px] border-0 cursor-pointer whitespace-nowrap"
          style={{
            background: designMode ? 'var(--bg-solid)' : 'transparent',
            color: designMode ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontWeight: designMode ? 600 : 400,
          }}
        >
          {t('wb.designMode')}
        </button>
        <button
          type="button"
          data-testid="mode-preview-btn"
          onClick={() => setDesignMode(false)}
          className="h-5 px-2 rounded-[3px] text-[11px] border-0 cursor-pointer whitespace-nowrap"
          style={{
            background: !designMode ? 'var(--bg-solid)' : 'transparent',
            color: !designMode ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontWeight: !designMode ? 600 : 400,
          }}
        >
          {t('wb.previewMode')}
        </button>
      </div>

      <button
        type="button"
        data-testid="new-window-btn"
        onClick={() => setShowNewDialog(true)}
        className="win-btn win-btn-accent !h-6 !px-2 !text-[11px]"
      >
        <span className="ficon text-[9px]">{'\uE710'}</span>
        <span>{t('wb.newWindow')}</span>
      </button>

      <button
        type="button"
        onClick={() => setMobileInspectorOpen(true)}
        className="xl:hidden win-btn !h-6 !px-2 !text-[11px]"
      >
        XAML
      </button>
    </div>
  );
}
