import type { Locale, TranslationKey } from '../../../context/I18nContext';
import type { AppView, ControlGroup } from '../../../types/winui';

interface RenderCategoriesContext {
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  onNavigate: (view: AppView) => void;
  groups: ControlGroup[];
  featuredGroups: ControlGroup[];
  onSelectControl: (controlId: string) => void;
  locale: Locale;
}

export function renderCategories(context: RenderCategoriesContext) {
  const { t, onNavigate, groups, featuredGroups, onSelectControl, locale } = context;

  return (
    <section className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-[14px] font-semibold">{t('home.categoriesTitle')}</h2>
        <button
          type="button"
          onClick={() => onNavigate('gallery')}
          className="win-btn win-btn-subtle !h-7 !px-2 !text-[12px]"
        >
          {t('home.viewAllCategories', { count: groups.length })}
          <span className="ficon text-[10px]">{'\uE76C'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {featuredGroups.map((group) => (
          <button
            key={group.id}
            type="button"
            data-testid={`home-group-${group.id}`}
            onClick={() => {
              onSelectControl(group.items[0].id);
              onNavigate('gallery');
            }}
            className="fluent-card p-3.5 text-left flex items-center justify-between gap-3 cursor-pointer hover:border-[var(--accent)] transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-[6px] bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)] flex items-center justify-center ficon text-[15px] text-[var(--text-secondary)] shrink-0">
                {String.fromCharCode(parseInt(group.glyph, 16))}
              </span>
              <div className="min-w-0">
                <div className="text-[13px] font-semibold text-[var(--text-primary)] truncate">{group.title}</div>
                {locale === 'zh-CN' && (
                  <div className="text-[11.5px] text-[var(--text-secondary)] truncate">{group.zhTitle}</div>
                )}
              </div>
            </div>
            <span className="text-[11.5px] text-[var(--text-tertiary)] tabular-nums shrink-0">
              {group.items.length}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
