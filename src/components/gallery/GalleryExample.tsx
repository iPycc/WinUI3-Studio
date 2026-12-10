import type { ControlItem, InteractionState } from '../../types/winui';
import { useFluentTheme } from '../../context/ThemeContext';
import { useI18n } from '../../context/I18nContext';
import type { TranslationKey } from '../../context/I18nContext';
import { getXamlForControl } from '../../data/xamlTemplates';
import { useCopyFeedback, highlightXaml } from '../XamlCodeBlock';
import { ControlPreview } from './ControlPreview';
import { GalleryUsage } from './GalleryUsage';

const SIM_STATES: { id: InteractionState; labelKey: TranslationKey }[] = [
  { id: 'interactive', labelKey: 'gal.stateInteractive' },
  { id: 'rest', labelKey: 'gal.stateRest' },
  { id: 'hover', labelKey: 'gal.stateHover' },
  { id: 'pressed', labelKey: 'gal.statePressed' },
  { id: 'focused', labelKey: 'gal.stateFocused' },
  { id: 'disabled', labelKey: 'gal.stateDisabled' },
];

export function GalleryExample({ item, allItems, selectItem }: {
  item: ControlItem;
  allItems: ControlItem[];
  selectItem: (id: string) => void;
}) {
  const { simState, setSimState, density, setDensity } = useFluentTheme();
  const { t } = useI18n();
  const xamlCode = getXamlForControl(item.id, item.title);
  const isXaml = xamlCode.trimStart().startsWith('<');
  const { result: copyResult, copy } = useCopyFeedback(xamlCode);
  const copiedXaml = copyResult?.ok;
  return (
    <div className="flex flex-col gap-4 max-w-5xl mx-auto">
      <GalleryUsage item={item} />
      <section className="fluent-card overflow-hidden">
        <div className="flex flex-col md:flex-row min-h-[290px]">
          <div
            data-sim-state={simState}
            className="flex-1 p-6 sm:p-10 flex items-center justify-center overflow-auto"
            style={{ background: 'var(--bg-example-stage)' }}
          >
            <div role="group" aria-label={item.title} aria-disabled={simState === 'disabled'}
              className="win-stage-interactive flex items-center justify-center w-full">
              <div inert={simState === 'disabled'} className="flex items-center justify-center w-full">
                <ControlPreview controlId={item.id} title={item.title} />
              </div>
            </div>
          </div>

          {/* Right Options Rail */}
          <div className="w-full md:w-[216px] shrink-0 border-t md:border-t-0 md:border-l border-[var(--stroke-divider)] bg-[var(--bg-card-secondary)] p-3.5 flex flex-col gap-3">
            <div className="text-[12px] font-semibold text-[var(--text-primary)]">{t('gal.interactionState')}</div>
            <div className="grid grid-cols-3 md:grid-cols-2 gap-1.5">
              {SIM_STATES.map(s => {
                const active = simState === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    data-testid={`state-${s.id}`}
                     aria-pressed={active}
                    onClick={() => setSimState(s.id)}
                    className={`win-btn !h-7 !px-2 !text-[12px] ${active ? 'win-btn-accent' : ''}`}
                  >
                    {t(s.labelKey)}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[var(--stroke-divider)] flex flex-col gap-1.5">
              <div className="text-[12px] font-semibold text-[var(--text-primary)]">{t('wb.controlDensity')}</div>
              <div className="grid grid-cols-3 gap-1">
                {(['compact', 'standard', 'touch'] as const).map(d => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={density === d}
                     onClick={() => setDensity(d)}
                    className={`win-btn !h-7 !px-1.5 !text-[11.5px] ${density === d ? 'win-btn-accent' : ''}`}
                  >
                    {d === 'compact' ? t('wb.densityCompact') : d === 'standard' ? t('wb.densityStandard') : t('wb.densityTouch')}
                  </button>
                ))}
              </div>
            </div>

            {item.related.length > 0 && (
              <div className="pt-2 border-t border-[var(--stroke-divider)] flex flex-col gap-1">
                <div className="text-[12px] font-semibold text-[var(--text-primary)]">{t('gal.relatedControls')}</div>
                <div className="flex flex-wrap gap-1">
                  {item.related.slice(0, 4).map(relId => {
                    const found = allItems.find(x => x.id === relId);
                    if (!found) return null;
                    return (
                      <button
                        key={relId}
                        type="button"
                        onClick={() => selectItem(relId)}
                        className="win-btn win-btn-subtle !h-6 !px-1.5 !text-[11.5px] !text-[var(--accent-text)]"
                      >
                        {found.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Flat Direct XAML Output (Zero Nested Card-Inside-Card!) */}
        <div className="border-t border-[var(--stroke-divider)]">
          <div className="px-4 py-2 bg-[var(--bg-card-secondary)] border-b border-[var(--stroke-divider)] flex items-center justify-between">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--text-primary)]">
              <span className="ficon text-[12px] text-[var(--text-secondary)]">{'\uE943'}</span>
              <span>{item.title} · {isXaml ? 'XAML' : 'C#'}</span>
            </div>
            <button
              type="button"
              data-testid="copy-xaml-btn"
              onClick={() => void copy(xamlCode)}
              className={`win-btn !h-7 !px-2.5 !text-[12px] ${copiedXaml ? 'win-btn-accent' : ''}`}
            >
              <span className="ficon text-[12px]">{copiedXaml ? '\uE73E' : '\uE8C8'}</span>
              <span aria-live="polite">{copiedXaml ? t('wb.copied') : copyResult ? t('wb.copyFailed') : t('wb.copy')}</span>
            </button>
          </div>
          <pre
            className="m-0 p-4 overflow-auto text-[12.5px] select-text bg-[var(--bg-layer-alt)]"
            style={{ fontFamily: 'var(--font-mono)', maxHeight: '260px' }}
          >
            <code>{isXaml ? highlightXaml(xamlCode) : xamlCode}</code>
          </pre>
        </div>
      </section>
    </div>
  );
}
