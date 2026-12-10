import React from 'react';
import type { TranslationKey } from '../../../context/I18nContext';

interface RenderInspectorHeaderContext {
  setTab: React.Dispatch<React.SetStateAction<'props' | 'code'>>;
  tab: 'props' | 'code';
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  setCodeLang: React.Dispatch<React.SetStateAction<'xaml' | 'cs' | 'app'>>;
  codeLang: 'xaml' | 'cs' | 'app';
}

export function renderInspectorHeader(context: RenderInspectorHeaderContext) {
  const { setTab, tab, t, setCodeLang, codeLang } = context;

  return (
    <div className="px-2.5 py-2 border-b border-[var(--stroke-divider)] flex items-center justify-between gap-1.5 shrink-0">
      <div className="flex items-center gap-0.5 bg-[var(--bg-layer-alt)] p-0.5 rounded-[4px] border border-[var(--stroke-card)]">
        <button
          type="button"
          data-testid="inspector-tab-props"
          onClick={() => setTab('props')}
          className="h-7 px-2.5 rounded-[4px] text-[12px] border-0 cursor-pointer whitespace-nowrap"
          style={{
            background: tab === 'props' ? 'var(--bg-solid)' : 'transparent',
            color: tab === 'props' ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontWeight: tab === 'props' ? 600 : 400,
          }}
        >
          {t('wb.tabProps')}
        </button>
        <button
          type="button"
          data-testid="inspector-tab-xaml"
          onClick={() => setTab('code')}
          className="h-7 px-2.5 rounded-[4px] text-[12px] border-0 cursor-pointer whitespace-nowrap"
          style={{
            background: tab === 'code' ? 'var(--bg-solid)' : 'transparent',
            color: tab === 'code' ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontWeight: tab === 'code' ? 600 : 400,
          }}
        >
          {t('wb.tabCode')}
        </button>
      </div>

      {tab === 'props' ? (
        <button
          type="button"
          data-testid="load-from-xaml-btn"
          onClick={() => {
            setTab('code');
            setCodeLang('xaml');
          }}
          className="win-btn !h-7 !px-2 !text-[11.5px]"
        >
          <span className="ficon text-[11px]">{'\uE943'}</span>
          <span>{t('wb.loadFromXaml')}</span>
        </button>
      ) : (
        <div className="flex items-center gap-0.5 bg-[var(--bg-layer-alt)] p-0.5 rounded-[4px] border border-[var(--stroke-card)]">
          <button
            type="button"
            data-testid="code-lang-xaml"
            onClick={() => setCodeLang('xaml')}
            className="h-6 px-2 rounded-[3px] text-[11px] border-0 cursor-pointer"
            style={{
              background: codeLang === 'xaml' ? 'var(--bg-solid)' : 'transparent',
              color: codeLang === 'xaml' ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: codeLang === 'xaml' ? 600 : 400,
            }}
          >
            .xaml
          </button>
          <button
            type="button"
            data-testid="code-lang-cs"
            onClick={() => setCodeLang('cs')}
            className="h-6 px-2 rounded-[3px] text-[11px] border-0 cursor-pointer"
            style={{
              background: codeLang === 'cs' ? 'var(--bg-solid)' : 'transparent',
              color: codeLang === 'cs' ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: codeLang === 'cs' ? 600 : 400,
            }}
          >
            .xaml.cs
          </button>
          <button
            type="button"
            data-testid="code-lang-app"
            onClick={() => setCodeLang('app')}
            className="h-6 px-2 rounded-[3px] text-[11px] border-0 cursor-pointer"
            style={{
              background: codeLang === 'app' ? 'var(--bg-solid)' : 'transparent',
              color: codeLang === 'app' ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: codeLang === 'app' ? 600 : 400,
            }}
          >
            App.xaml
          </button>
        </div>
      )}
    </div>
  );
}
