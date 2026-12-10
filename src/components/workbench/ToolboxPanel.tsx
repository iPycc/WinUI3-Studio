import type { ReactNode } from 'react';
import { useI18n } from '../../context/I18nContext';
import type { ControlGroup, ControlItem } from '../../types/winui';

interface ToolboxPanelProps {
  header: ReactNode;
  toolSearch: string;
  setToolSearch: (query: string) => void;
  filteredGroups: ControlGroup[];
  openGroups: Record<string, boolean>;
  toggleGroup: (groupId: string) => void;
  insertControl: (item: ControlItem) => void;
}

export function ToolboxPanel({
  header,
  toolSearch,
  setToolSearch,
  filteredGroups,
  openGroups,
  toggleGroup,
  insertControl,
}: ToolboxPanelProps) {
  const { locale, t } = useI18n();
  return (
    <div className="h-full flex flex-col overflow-hidden">
      {header}
      <div className="p-2 border-b border-[var(--stroke-divider)] shrink-0">
        <div className="relative">
          <input
            type="text"
            value={toolSearch}
            onChange={(e) => setToolSearch(e.target.value)}
            placeholder={t('wb.searchControls')}
            data-testid="builder-tool-search"
            className="win-input w-full !h-8 !text-[12.5px] !pr-7"
          />
          <span className="ficon text-[11px] absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none">
            {'\uE721'}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-1.5">
        {filteredGroups.map((group) => {
          const isExpanded = toolSearch.trim().length > 0 || openGroups[group.id];
          return (
            <div key={group.id} className="flex flex-col">
              <button
                type="button"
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
                  <span className="ficon text-[9px] text-[var(--text-tertiary)]">
                    {isExpanded ? '\uE70D' : '\uE76C'}
                  </span>
                </span>
              </button>

              {isExpanded && (
                <div className="ml-3 pl-2 border-l border-[var(--stroke-divider)] flex flex-col gap-0.5 my-1">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      draggable
                      data-testid={`toolbox-${item.id}`}
                      onDragStart={(e) => {
                        e.dataTransfer.setData('application/x-winui-tool', item.id);
                        e.dataTransfer.effectAllowed = 'copy';
                      }}
                      onDoubleClick={() => insertControl(item)}
                      className="flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-[4px] bg-transparent hover:bg-[var(--bg-subtle-hover)] border border-transparent hover:border-[var(--stroke-card)] cursor-grab active:cursor-grabbing transition-colors select-none"
                    >
                      <div className="flex items-center justify-between gap-2 flex-1 min-w-0">
                        <span className="text-[12.5px] text-[var(--text-primary)] truncate">{item.title}</span>
                        {locale === 'zh-CN' && (
                          <span className="text-[11px] text-[var(--text-tertiary)] truncate shrink-0 max-w-[84px]">
                            {item.zhTitle}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => insertControl(item)}
                        title={`添加 ${item.title}`}
                        className="w-5 h-5 rounded-[4px] flex items-center justify-center shrink-0 bg-transparent border-0 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle-selected)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <span className="ficon text-[9px]">{'\uE710'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
