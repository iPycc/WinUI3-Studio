import React, { useState } from 'react';
import { useI18n } from '../../context/I18nContext';
import { HomeViewProps, SAMPLE_GLYPHS } from './definitions';
import { renderCategories } from './sections/renderCategories';
import { renderLivePreview } from './sections/renderLivePreview';
import { renderQuickCreate } from './sections/renderQuickCreate';

export const HomeView: React.FC<HomeViewProps> = ({
  groups,
  totalControls,
  totalIcons,
  windows,
  onNavigate,
  onQuickCreateWindow,
  onOpenWindow,
  onSelectControl,
}) => {
  const { locale, t } = useI18n();
  const [demoSwitch, setDemoSwitch] = useState(true);
  const [demoSlider, setDemoSlider] = useState(68);
  const [demoClicks, setDemoClicks] = useState(0);

  const featuredGroups = groups.slice(0, 8);

  return (
    <div className="h-full w-full pt-[72px] pb-4 px-3 overflow-hidden flex flex-col">
      <div className="flex-1 overflow-y-auto flex flex-col">
        <div className="max-w-6xl w-full mx-auto p-4 sm:p-6 flex-1 flex flex-col gap-5">
          {/* Compact Top Studio Header Bar (Zero Huge Banner) */}
          <header className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--stroke-divider)]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-[8px] fluent-card flex items-center justify-center shrink-0">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="text-[var(--text-primary)]"
                >
                  <rect x="2.5" y="3" width="19" height="18" rx="4" stroke="currentColor" strokeWidth="1.7" />
                  <line x1="2.5" y1="8.2" x2="21.5" y2="8.2" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="9.2" y1="8.2" x2="9.2" y2="21" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="11.8" y="10.8" width="7" height="3.2" rx="1" fill="currentColor" fillOpacity="0.82" />
                  <rect x="11.8" y="15.6" width="4.4" height="2.4" rx="0.9" fill="currentColor" fillOpacity="0.45" />
                </svg>
              </div>
              <div className="min-w-0">
                <h1
                  className="m-0 text-[20px] font-semibold tracking-tight leading-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  WinUI3 Studio
                </h1>
                <div className="flex items-center gap-2 mt-1 flex-wrap text-[12px] text-[var(--text-secondary)]">
                  <span>
                    {totalControls} {t('home.controlsUnit')}
                  </span>
                  <span>·</span>
                  <span>{totalIcons} FontIcon</span>
                  <span>·</span>
                  <span>Windows App SDK 1.6</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                data-testid="home-open-workbench"
                onClick={() => onNavigate('builder')}
                className="win-btn win-btn-accent"
              >
                <span className="ficon text-[12px]">{'\uE70F'}</span>
                <span>{t('home.enterWorkbench')}</span>
              </button>
              <button
                type="button"
                data-testid="home-open-gallery"
                onClick={() => onNavigate('gallery')}
                className="win-btn"
              >
                <span className="ficon text-[12px] text-[var(--text-secondary)]">{'\uE74C'}</span>
                <span>{t('home.gallery')}</span>
              </button>
              <button
                type="button"
                data-testid="home-open-icons"
                onClick={() => onNavigate('icons')}
                className="win-btn"
              >
                <span className="ficon text-[12px] text-[var(--text-secondary)]">{'\uE734'}</span>
                <span>FontIcon</span>
              </button>
            </div>
          </header>

          {/* 3 Core Bento Cards: Quick Create Window / Live Fluent Preview / FontIcon Matrix */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
            {/* Card 1: Quick Create & Recent Windows (5 cols) */}
            {renderQuickCreate({ t, windows, onQuickCreateWindow, onOpenWindow })}

            {/* Card 2: Live Interactive Fluent 2 Preview Strip (4 cols) */}
            {renderLivePreview({
              t,
              onNavigate,
              totalControls,
              setDemoClicks,
              demoClicks,
              demoSwitch,
              setDemoSwitch,
              demoSlider,
              setDemoSlider,
            })}

            {/* Card 3: Segoe Fluent Icons Preview (3 cols) */}
            <div className="lg:col-span-3 fluent-card p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="ficon text-[14px] text-[var(--text-secondary)]">{'\uE734'}</span>
                  <h2 className="m-0 text-[14px] font-semibold">FontIcon</h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('icons')}
                  className="win-btn win-btn-subtle !h-6 !px-2 !text-[11.5px]"
                >
                  {totalIcons}
                  <span className="ficon text-[9px]">{'\uE76C'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('icons')}
                className="flex-1 grid grid-cols-4 gap-1.5 p-2 rounded-[6px] bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)] hover:border-[var(--accent)] cursor-pointer transition-colors items-center"
                title={t('home.openAllIcons', { count: totalIcons })}
              >
                {SAMPLE_GLYPHS.map((g, i) => (
                  <span
                    key={i}
                    className="h-9 rounded-[4px] bg-[var(--bg-card)] border border-[var(--stroke-card)] flex items-center justify-center ficon text-[15px] text-[var(--text-primary)]"
                  >
                    {g}
                  </span>
                ))}
              </button>
            </div>
          </section>

          {/* Official WinUI 3 Control Categories Quick Grid */}
          {renderCategories({ t, onNavigate, groups, featuredGroups, onSelectControl, locale })}

          {/* Compact Footer: Author & ICP Filing */}
          <footer
            data-testid="home-footer"
            className="mt-auto pt-4 border-t border-[var(--stroke-divider)] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--text-tertiary)]"
          >
            <div className="flex items-center gap-2 flex-wrap">
              <span>© {new Date().getFullYear()} WinUI3 Studio</span>
              <span>·</span>
              <span>
                {t('home.footerAuthor')}:{' '}
                <a
                  href="https://github.com/iPycc/winui3-studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] no-underline hover:underline"
                >
                  iPycc
                </a>
              </span>
            </div>
            <a
              href="https://beian.miit.gov.cn/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="home-icp-link"
              className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] no-underline hover:underline"
            >
              {t('home.footerIcp')}
            </a>
          </footer>
        </div>
      </div>
    </div>
  );
};
