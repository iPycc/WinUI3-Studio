import React from 'react';
import type { TranslationKey } from '../../../context/I18nContext';
import type { ControlItem } from '../../../types/winui';
import { ToolboxPanel } from '../ToolboxPanel';
import type { PanelId } from './definitions';

interface RenderToolboxPanelContext {
  renderPanelHeader: (panel: PanelId, title: string, glyph: string, rightSlot?: React.ReactNode) => React.JSX.Element;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  allControls: ControlItem[];
  toolSearch: string;
  setToolSearch: React.Dispatch<React.SetStateAction<string>>;
  filteredGroups: { items: ControlItem[]; id: string; title: string; zhTitle: string; glyph: string }[];
  openGroups: Record<string, boolean>;
  setOpenGroups: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  insertControl: (item: ControlItem, targetId?: string | null, position?: 'before' | 'after' | 'inside') => void;
}

export function renderToolboxPanel(context: RenderToolboxPanelContext) {
  const {
    renderPanelHeader,
    t,
    allControls,
    toolSearch,
    setToolSearch,
    filteredGroups,
    openGroups,
    setOpenGroups,
    insertControl,
  } = context;

  return (
    <ToolboxPanel
      header={renderPanelHeader('toolbox', t('wb.toolbox') + ' (' + allControls.length + ')', '\uE74C')}
      toolSearch={toolSearch}
      setToolSearch={setToolSearch}
      filteredGroups={filteredGroups}
      openGroups={openGroups}
      toggleGroup={(id) => setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }))}
      insertControl={insertControl}
    />
  );
}
