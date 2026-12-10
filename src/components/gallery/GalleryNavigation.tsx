import type { ControlGroup } from '../../types/winui';
import { useI18n } from '../../context/I18nContext';

interface GalleryNavigationProps {
  search: string;
  setSearch: (query: string) => void;
  showAllGrid: boolean;
  openAllControls: () => void;
  filteredGroups: ControlGroup[];
  total: number;
  activeId: string;
  activeGroupId: string;
  openGroups: Record<string, boolean>;
  toggleGroup: (id: string) => void;
  selectItem: (id: string) => void;
}

export function GalleryNavigation({
  search, setSearch, showAllGrid, openAllControls, filteredGroups, total,
  activeId, activeGroupId, openGroups, toggleGroup, selectItem,
}: GalleryNavigationProps) {
  const { locale, t } = useI18n();
  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="px-2.5 pt-1 pb-2 flex flex-col gap-2 shrink-0">
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={t('gal.searchPlaceholder')}
            data-testid="control-search"
            className="win-input w-full !h-8 !text-[12.5px] !pr-7"
          />
          <span className="ficon text-[11px] absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none">
            {'\uE721'}
          </span>
        </div>

        {/* All Controls Tile Overview Switcher */}
        <button
          type="button"
          data-testid="all-controls-grid-btn"
          onClick={openAllControls}
          className="relative w-full flex items-center justify-between px-2.5 h-9 rounded-[6px] border border-[var(--stroke-card)] bg-[var(--bg-card-secondary)] text-[13px] cursor-pointer transition-colors hover:bg-[var(--bg-subtle-hover)]"
          style={{
            background: showAllGrid ? 'var(--bg-subtle-selected)' : undefined,
            color: 'var(--text-primary)',
            fontWeight: 600,
          }}
        >
          {showAllGrid && (
            <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full" style={{ background: 'var(--accent)' }} />
          )}
          <span className="flex items-center gap-2">
            <span className="ficon text-[13px] text-[var(--text-secondary)]">{'\uF0E2'}</span>
            <span>All controls</span>
          </span>
          <span className="text-[11.5px] font-normal text-[var(--text-secondary)]">{t('home.allControls', { count: total })}</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-3 flex flex-col gap-1.5">
        {filteredGroups.map(group => {
          const isExpanded = search.trim().length > 0 || openGroups[group.id] || (!showAllGrid && group.id === activeGroupId);
          return (
            <div key={group.id} className="flex flex-col">
              {/* Prominent Level-1 Group Header */}
              <button
                type="button"
                aria-expanded={isExpanded}
                  onClick={() => toggleGroup(group.id)}
                className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-[6px] border border-[var(--stroke-card)] bg-[var(--bg-card-secondary)] text-[12.5px] text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer transition-colors"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="ficon text-[13px] text-[var(--text-secondary)] shrink-0">
                    {String.fromCharCode(parseInt(group.glyph, 16))}
                  </span>
                  <span className="font-semibold truncate">{group.title}</span>
                </span>
                <span className="flex items-center gap-1.5 shrink-0 text-[11px] text-[var(--text-secondary)]">
                  {locale === 'zh-CN' && <span>{group.zhTitle}</span>}
                  <span className="ficon text-[9px] text-[var(--text-tertiary)]">{isExpanded ? '\uE70D' : '\uE76C'}</span>
                </span>
              </button>

              {isExpanded && (
                <div className="ml-3 pl-2 border-l border-[var(--stroke-divider)] flex flex-col gap-0.5 my-1">
                  {group.items.map(item => {
                    const active = !showAllGrid && item.id === activeId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        data-testid={`control-item-${item.id}`}
                        aria-current={active ? 'true' : undefined}
                        onClick={() => selectItem(item.id)}
                        className="relative w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[4px] bg-transparent border-0 text-left cursor-pointer transition-colors hover:bg-[var(--bg-subtle-hover)]"
                        style={{
                          background: active ? 'var(--bg-subtle-selected)' : undefined,
                          color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                        }}
                      >
                        {active && (
                          <span
                            className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full"
                            style={{ background: 'var(--accent)' }}
                          />
                        )}
                        <span className="text-[12.5px] truncate" style={{ fontWeight: active ? 600 : 400 }}>
                          {item.title}
                        </span>
                        {locale === 'zh-CN' && (
                          <span className="text-[11px] text-[var(--text-tertiary)] shrink-0 truncate max-w-[104px]">
                            {item.zhTitle}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
