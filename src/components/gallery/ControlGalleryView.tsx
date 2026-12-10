import React, { useMemo, useState } from 'react';
import type { ControlGroup, ControlItem } from '../../types/winui';
import { useI18n } from '../../context/I18nContext';
import { canInsertControl } from '../../data/xamlTemplates';
import { ModalDialog } from '../ModalDialog';
import { GalleryNavigation } from './GalleryNavigation';
import { GalleryOverview } from './GalleryOverview';
import { GalleryExample } from './GalleryExample';

interface ControlGalleryViewProps {
  groups: ControlGroup[];
  selectedId: string;
  onSelectControl: (id: string) => void;
  onAddToBuilder: (item: ControlItem) => void;
}

export const ControlGalleryView: React.FC<ControlGalleryViewProps> = ({
  groups,
  selectedId,
  onSelectControl,
  onAddToBuilder,
}) => {
  const [search, setSearch] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [showAllGrid, setShowAllGrid] = useState(false);

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    groups.forEach((g, idx) => { init[g.id] = idx < 4; });
    return init;
  });
  const { locale, t } = useI18n();

  const allItems = useMemo(() => groups.flatMap(g => g.items), [groups]);

  const activeControl = useMemo(
    () => allItems.find(i => i.id === selectedId) || allItems[0],
    [allItems, selectedId]
  );

  const filteredGroups = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map(g => ({
        ...g,
        items: g.items.filter(
          it =>
            it.title.toLowerCase().includes(q) ||
            it.zhTitle.toLowerCase().includes(q) ||
            it.id.toLowerCase().includes(q) ||
            g.title.toLowerCase().includes(q) ||
            g.zhTitle.includes(q) ||
            it.tags.some(t => t.toLowerCase().includes(q))
        ),
      }))
      .filter(g => g.items.length > 0);
  }, [groups, search]);

  const toggleGroup = (id: string) => {
    setOpenGroups(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const selectItem = (id: string) => {
    onSelectControl(id);
    setShowAllGrid(false);
    setMobileNavOpen(false);
  };

  if (!activeControl) return <p className="pt-20 px-4">{t('wb.noItems')}</p>;

  const navContent = (
    <GalleryNavigation search={search} setSearch={setSearch} showAllGrid={showAllGrid}
      openAllControls={() => { setShowAllGrid(true); setMobileNavOpen(false); }}
      filteredGroups={filteredGroups} total={allItems.length}
      activeId={activeControl.id} activeGroupId={activeControl.groupId}
      openGroups={openGroups} toggleGroup={toggleGroup} selectItem={selectItem}
    />
  );

  return (
    <div className="h-full w-full flex pt-[72px] pb-3 px-3 gap-2.5 overflow-hidden relative">
      {/* Desktop WinUI 3 NavigationView Pane */}
      <aside className="hidden lg:flex w-[292px] shrink-0 flex-col overflow-hidden">
        {navContent}
      </aside>

      {/* Mobile/Tablet Slide-Over Drawer */}
      {mobileNavOpen && (
        <ModalDialog desktopWidth={1024} label={locale === 'en-US' ? 'Control list' : '组件列表'} onClose={() => setMobileNavOpen(false)}
          className="lg:hidden fixed m-0 h-full max-h-full w-[300px] max-w-[85vw] bg-[var(--bg-solid)] p-0 border-0 backdrop:bg-black/30">
          <div className="h-full pt-3">
            <button type="button" data-initial-focus className="win-btn m-2" onClick={() => setMobileNavOpen(false)}>
              {t('wb.closeDialog')}
            </button>
            <div className="h-[calc(100%-3rem)]">{navContent}</div>
          </div>
        </ModalDialog>
      )}

      {/* Right WinUI 3 Layer Surface */}
      <main className="flex-1 min-w-0 winui-layer flex flex-col overflow-hidden">
        <header className="px-4 sm:px-5 py-2.5 border-b border-[var(--stroke-divider)] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden win-btn win-btn-subtle !h-8 !w-8 !p-0 shrink-0"
              aria-label="打开组件列表"
            >
              <span className="ficon text-[14px]">{'\uE700'}</span>
            </button>

            {showAllGrid ? (
              <div className="flex items-center gap-2 min-w-0">
                <h1 className="m-0 text-[18px] font-semibold tracking-tight truncate" style={{ fontFamily: 'var(--font-display)' }}>
                  All WinUI 3 Controls
                </h1>
                <span className="text-[12px] text-[var(--text-secondary)]">
                  {t('gal.allOfficialControls', { count: allItems.length })}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2 flex-wrap min-w-0">
                <h1 className="m-0 text-[18px] sm:text-[20px] font-semibold tracking-tight truncate" style={{ fontFamily: 'var(--font-display)' }}>
                  {activeControl.title}
                </h1>
                {locale === 'zh-CN' && (
                  <span className="text-[13px] text-[var(--text-secondary)] whitespace-nowrap">
                    {activeControl.zhTitle}
                  </span>
                )}
              </div>
            )}
          </div>

          {!showAllGrid && (
            <div className="flex items-center gap-1.5 flex-wrap">
              {activeControl.docs.slice(0, 2).map(doc => (
                <a
                  key={doc.uri}
                  href={doc.uri}
                  target="_blank"
                  rel="noreferrer"
                  className="win-btn !h-7 !px-2.5 !text-[12px] no-underline"
                  title={doc.title}
                >
                  <span className="ficon text-[11px] text-[var(--text-secondary)]">{'\uE8A7'}</span>
                  <span className="hidden sm:inline max-w-[130px] truncate">{doc.title.replace(/ - API$/, ' API')}</span>
                </a>
              ))}
              {canInsertControl(activeControl.id) && <button
                type="button"
                onClick={() => onAddToBuilder(activeControl)}
                className="win-btn win-btn-accent !h-7 !px-2.5 !text-[12px]"
              >
                <span className="ficon text-[11px]">{'\uE710'}</span>
                <span>{t('gal.openInWorkbench')}</span>
              </button>}
            </div>
          )}
        </header>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-5">
          {showAllGrid ? (
            <GalleryOverview groups={filteredGroups} selectItem={selectItem} />
          ) : (
            <GalleryExample key={activeControl.id} item={activeControl} allItems={allItems} selectItem={selectItem} />
          )}
        </div>
      </main>
    </div>
  );
};
