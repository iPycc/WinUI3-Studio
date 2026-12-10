import type { TranslationKey } from '../../../../context/I18nContext';
import type { DocumentRootKind, WindowDoc } from '../../../../utils/xamlEngine';
import { FluentSelect } from '../../../fluent/FluentControls';

interface RenderWindowSettingsContext {
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  activeWindow: WindowDoc;
  onUpdateWindowMeta: (
    patch: Partial<
      Pick<
        WindowDoc,
        'title' | 'className' | 'rootKind' | 'backdrop' | 'background' | 'width' | 'height' | 'fixedSize' | 'density'
      >
    >
  ) => void;
}

export function renderWindowSettings(context: RenderWindowSettingsContext) {
  const { t, activeWindow, onUpdateWindowMeta } = context;

  return (
    <div
      data-testid="window-settings-card"
      className="shrink-0 p-2.5 rounded-[6px] bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)] flex flex-col gap-2"
    >
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1.5">
          <span className="ficon text-[11px] text-[var(--text-secondary)]">{'\uE737'}</span>
          <span className="text-[11.5px] font-semibold text-[var(--text-primary)]">{t('wb.windowSettings')}</span>
        </div>
        <div className="w-[96px]">
          <FluentSelect
            testId="window-root-kind-select"
            value={activeWindow.rootKind || 'Window'}
            ariaLabel="XAML root type"
            disabled={!!activeWindow.rootMarkup}
            onChange={(v) => onUpdateWindowMeta({ rootKind: v as DocumentRootKind })}
            className="!h-5 !px-1.5 !text-[10.5px] font-mono"
            options={[
              { value: 'Window', label: 'Window' },
              { value: 'Page', label: 'Page' },
              { value: 'UserControl', label: 'UserControl' },
            ]}
          />
        </div>
        <button
          type="button"
          data-testid="inspector-fixed-size-toggle"
          onClick={() =>
            onUpdateWindowMeta({
              fixedSize: !activeWindow.fixedSize,
              width: !activeWindow.fixedSize ? (activeWindow.width ?? 900) : activeWindow.width,
              height: !activeWindow.fixedSize ? (activeWindow.height ?? 620) : activeWindow.height,
            })
          }
          className={`win-btn !h-5 !px-1.5 !text-[10.5px] ${activeWindow.fixedSize ? 'win-btn-accent' : ''}`}
        >
          <span className="ficon text-[9px]">{activeWindow.fixedSize ? '\uE72E' : '\uE785'}</span>
          <span>{activeWindow.fixedSize ? t('wb.fixedSizeOn') : t('wb.fixedSizeOff')}</span>
        </button>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <input
          type="text"
          value={activeWindow.title}
          onChange={(e) => onUpdateWindowMeta({ title: e.target.value })}
          placeholder={t('wb.windowTitlePlaceholder')}
          className="win-input !h-7 !text-[12px]"
        />
        <FluentSelect
          value={activeWindow.backdrop}
          disabled={(activeWindow.rootKind || 'Window') !== 'Window'}
          onChange={(v) => onUpdateWindowMeta({ backdrop: v as WindowDoc['backdrop'] })}
          className="!h-7 !px-2 !text-[12px]"
          options={[
            { value: 'Mica', label: 'Mica' },
            { value: 'MicaAlt', label: 'Mica Alt' },
            { value: 'DesktopAcrylic', label: 'DesktopAcrylic' },
            { value: 'None', label: 'Solid' },
          ]}
        />
      </div>
      <div className="grid grid-cols-3 gap-1.5 items-center">
        <input
          type="number"
          data-testid="window-width-input"
          min={360}
          max={1920}
          value={activeWindow.width ?? ''}
          placeholder={t('wb.widthPlaceholder')}
          onChange={(e) => onUpdateWindowMeta({ width: e.target.value ? Number(e.target.value) : null })}
          className="win-input !h-7 !px-2 !text-[11.5px]"
        />
        <input
          type="number"
          data-testid="window-height-input"
          min={280}
          max={1200}
          value={activeWindow.height ?? ''}
          placeholder={t('wb.heightPlaceholder')}
          onChange={(e) => onUpdateWindowMeta({ height: e.target.value ? Number(e.target.value) : null })}
          className="win-input !h-7 !px-2 !text-[11.5px]"
        />
        <div className="flex items-center gap-1">
          <input
            type="color"
            data-testid="window-bg-color-input"
            value={
              activeWindow.background && /^#[0-9a-fA-F]{6}$/.test(activeWindow.background)
                ? activeWindow.background
                : '#f3f3f3'
            }
            onChange={(e) => onUpdateWindowMeta({ background: e.target.value, backdrop: 'None' })}
            title={t('wb.customBgTitle')}
            className="h-7 w-full rounded-[4px] border border-[var(--stroke-control)] bg-transparent cursor-pointer p-0.5"
          />
          {activeWindow.background && (
            <button
              type="button"
              onClick={() => onUpdateWindowMeta({ background: undefined, backdrop: 'Mica' })}
              className="win-btn !h-7 !w-6 !p-0 !text-[10px] shrink-0"
              title={t('wb.resetMicaTitle')}
            >
              <span className="ficon text-[9px]">{'\uE711'}</span>
            </button>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 pt-1 border-t border-[var(--stroke-divider)]">
        <span className="text-[11px] text-[var(--text-secondary)] shrink-0">{t('wb.controlDensity')}</span>
        <div className="grid grid-cols-3 gap-1 flex-1">
          {(
            [
              { id: 'compact', label: t('wb.densityCompact') },
              { id: 'standard', label: t('wb.densityStandard') },
              { id: 'touch', label: t('wb.densityTouch') },
            ] as const
          ).map((d) => {
            const cur = activeWindow.density || 'standard';
            return (
              <button
                key={d.id}
                type="button"
                data-testid={`window-density-${d.id}`}
                onClick={() => onUpdateWindowMeta({ density: d.id })}
                className={`win-btn !h-6 !px-1.5 !text-[11px] ${cur === d.id ? 'win-btn-accent' : ''}`}
              >
                {d.label}
              </button>
            );
          })}
        </div>
      </div>
      <div className="text-[11px] text-[var(--text-tertiary)] pt-1 border-t border-[var(--stroke-divider)] leading-relaxed">
        {t('wb.selectHint')}
      </div>
    </div>
  );
}
