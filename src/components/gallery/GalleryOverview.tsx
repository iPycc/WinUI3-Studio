import type { ControlGroup } from '../../types/winui';
import { useI18n } from '../../context/I18nContext';

export function GalleryOverview({ groups, selectItem }: {
  groups: ControlGroup[];
  selectItem: (id: string) => void;
}) {
  const { locale } = useI18n();
  return (
    <div className="flex flex-col gap-5">
      {groups.map(group => (
        <section key={group.id}>
          <div className="flex items-center gap-2 mb-2.5">
            <span className="ficon text-[14px] text-[var(--text-secondary)]">
              {String.fromCharCode(parseInt(group.glyph, 16))}
            </span>
            <h2 className="m-0 text-[15px] font-semibold">{group.title}</h2>
            {locale === 'zh-CN' && (
              <span className="text-[12px] text-[var(--text-secondary)]">{group.zhTitle}</span>
            )}
            <span className="text-[11px] text-[var(--text-tertiary)]">({group.items.length})</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-2.5">
            {group.items.map(item => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectItem(item.id)}
                className="fluent-card p-3.5 text-left flex items-center justify-between gap-3 cursor-pointer hover:border-[var(--accent)] transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-[var(--text-primary)] truncate">
                    {item.title}
                  </div>
                  {locale === 'zh-CN' && (
                    <div className="text-[12px] text-[var(--text-secondary)] truncate mt-0.5">
                      {item.zhTitle}
                    </div>
                  )}
                </div>
                <span className="ficon text-[16px] text-[var(--text-secondary)] shrink-0">
                  {String.fromCharCode(parseInt(group.glyph, 16))}
                </span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
