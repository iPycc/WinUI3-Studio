import type { TranslationKey } from '../../../context/I18nContext';
import type { WindowDoc, WindowStarterKind } from '../../../utils/xamlEngine';
import { STARTER_CARDS } from '../definitions';

interface RenderQuickCreateContext {
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  windows: WindowDoc[];
  onQuickCreateWindow: (starter: WindowStarterKind) => void;
  onOpenWindow: (windowId: string) => void;
}

export function renderQuickCreate(context: RenderQuickCreateContext) {
  const { t, windows, onQuickCreateWindow, onOpenWindow } = context;

  return (
    <div className="lg:col-span-5 fluent-card p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="ficon text-[14px] text-[var(--text-secondary)]">{'\uE737'}</span>
          <h2 className="m-0 text-[14px] font-semibold">{t('home.quickCreate')}</h2>
        </div>
        <span className="text-[11.5px] text-[var(--text-tertiary)]">
          {windows.length > 0 ? t('home.existingWindows', { count: windows.length }) : 'XAML + C#'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {STARTER_CARDS.map((s) => (
          <button
            key={s.id}
            type="button"
            data-testid={`home-quick-${s.id}`}
            onClick={() => onQuickCreateWindow(s.id)}
            className="p-2.5 rounded-[6px] bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)] hover:border-[var(--accent)] hover:bg-[var(--bg-subtle-hover)] text-left flex items-center gap-2.5 cursor-pointer transition-colors"
          >
            <span className="ficon text-[15px] text-[var(--text-secondary)] shrink-0">{s.glyph}</span>
            <div className="min-w-0">
              <div className="text-[12.5px] font-semibold text-[var(--text-primary)] truncate">{t(s.labelKey)}</div>
              <div className="text-[11px] text-[var(--text-tertiary)] truncate">{s.sub}</div>
            </div>
          </button>
        ))}
      </div>

      {windows.length > 0 && (
        <div className="pt-2 border-t border-[var(--stroke-divider)] flex flex-col gap-1.5">
          <span className="text-[11.5px] font-medium text-[var(--text-secondary)]">{t('home.continueEditing')}</span>
          <div className="flex flex-wrap gap-1.5">
            {[...windows]
              .reverse()
              .slice(0, 4)
              .map((win) => (
                <button
                  key={win.id}
                  type="button"
                  data-testid={`home-resume-${win.title}`}
                  onClick={() => onOpenWindow(win.id)}
                  className="win-btn !h-7 !px-2.5 !text-[12px]"
                >
                  <span className="ficon text-[11px] text-[var(--text-secondary)]">{'\uE8A5'}</span>
                  <span>{win.title}.xaml</span>
                </button>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
