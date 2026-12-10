import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useI18n } from '../context/I18nContext';
import { ACCENT_PRESETS, useFluentTheme } from '../context/ThemeContext';
import { CapsuleNavProps, NAV_ITEMS, StudioLogo } from './navigation/definitions';
import { renderAccentPicker } from './navigation/renderAccentPicker';

// Bespoke WinUI3 Studio monochrome geometric SVG mark (layered Fluent window & grid)

export const CapsuleNav: React.FC<CapsuleNavProps> = ({
  activeView,
  onChangeView,
  totalControls,
  totalIcons,
  canvasCount,
}) => {
  const [expanded, setExpanded] = useState(true);
  const [accentOpen, setAccentOpen] = useState(false);
  const { theme, toggleTheme, accent, setAccent } = useFluentTheme();
  const { locale, toggleLocale, t } = useI18n();
  const accentTrigger = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const pillRailRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const activeViewRef = useRef(activeView);
  activeViewRef.current = activeView;
  const hasMeasuredRef = useRef(false);
  const [pillRect, setPillRect] = useState<{ left: number; width: number; animated: boolean } | null>(null);

  const measureActivePill = useCallback((animated: boolean) => {
    const activeBtn = tabRefs.current[activeViewRef.current];
    if (!activeBtn) return;
    setPillRect({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      animated,
    });
  }, []);

  useLayoutEffect(() => {
    if (!expanded) {
      hasMeasuredRef.current = false;
      return;
    }
    measureActivePill(hasMeasuredRef.current);
    hasMeasuredRef.current = true;
  }, [activeView, locale, expanded, canvasCount, totalControls, totalIcons, measureActivePill]);

  useEffect(() => {
    if (!expanded || !pillRailRef.current) return;
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      measureActivePill(false);
    });
    ro.observe(pillRailRef.current);
    return () => ro.disconnect();
  }, [expanded, measureActivePill]);

  const handleToggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };
    if (!doc.startViewTransition || prefersReduced) {
      toggleTheme();
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const transition = doc.startViewTransition(() => {
      document.documentElement.setAttribute('data-theme', nextTheme);
      flushSync(() => toggleTheme());
    });
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`],
          },
          {
            duration: 500,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // ignore interrupted transitions
      });
  };

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setAccentOpen(false);
      }
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && popoverRef.current?.contains(document.activeElement)) {
        setAccentOpen(false);
        accentTrigger.current?.focus();
      }
    };
    document.addEventListener('keydown', onEscape);
    document.addEventListener('mousedown', onDocClick);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  const currentItem = NAV_ITEMS.find((n) => n.id === activeView) || NAV_ITEMS[0];
  const currentPreset = ACCENT_PRESETS.find((p) => p.hex.toLowerCase() === accent.toLowerCase());

  return (
    <div className="fixed top-3.5 left-0 right-0 z-50 flex items-center justify-center px-3 pointer-events-none">
      <nav
        aria-label="主导航胶囊"
        className="pointer-events-auto fluent-acrylic rounded-full flex items-center whitespace-nowrap max-w-[calc(100vw-24px)] transition-all duration-200 ease-out"
        style={{
          boxShadow: 'var(--shadow-capsule)',
          height: 44,
          padding: expanded ? '4px 8px 4px 10px' : '4px 8px',
        }}
      >
        {/* Brand / Capsule Toggle */}
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          title={expanded ? t('nav.collapse') : t('nav.expand')}
          data-testid="capsule-toggle"
          className="flex items-center gap-2 h-8 px-1.5 sm:px-2 rounded-full shrink-0 whitespace-nowrap cursor-pointer transition-colors hover:bg-[var(--bg-subtle-hover)] active:bg-[var(--bg-subtle-pressed)] border-0 bg-transparent text-[var(--text-primary)]"
        >
          <StudioLogo />
          <span className="hidden sm:inline text-[13px] font-semibold tracking-tight whitespace-nowrap">
            WinUI3 Studio
          </span>
          {!expanded && (
            <>
              <span className="w-[1px] h-3.5 bg-[var(--stroke-divider)] shrink-0" />
              <span className="ficon text-[13px] text-[var(--text-secondary)] shrink-0">{currentItem.glyph}</span>
              <span className="text-[12px] font-medium text-[var(--text-secondary)] whitespace-nowrap">
                {t(currentItem.labelKey)}
              </span>
              <span className="ficon text-[10px] text-[var(--text-tertiary)] ml-0.5 shrink-0">{'\uE76C'}</span>
            </>
          )}
        </button>

        {/* Expanded Navigation Content */}
        {expanded && (
          <div className="flex items-center gap-1 sm:gap-1.5 ml-0.5 sm:ml-1 shrink-0 whitespace-nowrap">
            <span className="w-[1px] h-4 bg-[var(--stroke-divider)] mx-0.5 shrink-0" />

            {/* View Switcher Pills with Sliding Active Pill Indicator */}
            <div
              ref={pillRailRef}
              className="relative flex items-center gap-0.5 bg-[var(--bg-layer-alt)] rounded-full p-0.5 border border-[var(--stroke-card)] shrink-0"
            >
              {pillRect && (
                <span
                  aria-hidden="true"
                  data-testid="nav-sliding-pill"
                  className="absolute top-0.5 bottom-0.5 left-0 rounded-full pointer-events-none"
                  style={{
                    background: 'var(--accent)',
                    width: pillRect.width,
                    transform: `translateX(${pillRect.left}px)`,
                    transition: pillRect.animated
                      ? 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), width 280ms cubic-bezier(0.22, 1, 0.36, 1)'
                      : 'none',
                  }}
                />
              )}
              {NAV_ITEMS.map((item) => {
                const active = activeView === item.id;
                const badge =
                  item.id === 'gallery'
                    ? totalControls
                    : item.id === 'icons'
                      ? totalIcons
                      : item.id === 'builder'
                        ? canvasCount
                        : null;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[item.id] = el;
                    }}
                    type="button"
                    data-testid={`nav-${item.id}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => onChangeView(item.id)}
                    className="relative z-10 flex items-center gap-1 sm:gap-1.5 h-7 px-2 sm:px-3 rounded-full text-[12px] sm:text-[12.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer border-0 bg-transparent transition-colors duration-200"
                    style={{
                      color: active ? 'var(--accent-on)' : 'var(--text-primary)',
                    }}
                  >
                    <span className="hidden sm:inline ficon text-[12px] shrink-0">{item.glyph}</span>
                    <span className="whitespace-nowrap">{t(item.labelKey)}</span>
                    {badge !== null && (
                      <span
                        className="hidden md:inline text-[11px] px-1.5 rounded-full tabular-nums shrink-0 transition-colors duration-200"
                        style={{
                          background: active ? 'rgba(0,0,0,0.16)' : 'var(--bg-subtle-hover)',
                          color: active ? 'var(--accent-on)' : 'var(--text-secondary)',
                        }}
                      >
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <span className="w-[1px] h-4 bg-[var(--stroke-divider)] mx-0.5 shrink-0" />

            {/* Windows 11 Personalization Accent Picker Popover */}
            <div className="relative shrink-0" ref={popoverRef}>
              <button
                type="button"
                ref={accentTrigger}
                aria-expanded={accentOpen}
                aria-label={t('nav.accentTitle')}
                data-testid="accent-trigger"
                onClick={() => setAccentOpen((o) => !o)}
                title={t('nav.accentTitle')}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center cursor-pointer border-0 bg-transparent hover:bg-[var(--bg-subtle-hover)] transition-colors"
              >
                <span
                  className="w-4 h-4 rounded-full border-2 border-[var(--bg-solid)] shadow-sm"
                  style={{ background: 'var(--accent)' }}
                />
              </button>

              {accentOpen && renderAccentPicker({ t, locale, currentPreset, accent, theme, setAccent })}
            </div>

            {/* Language Switcher (简体中文 / English) */}
            <button
              type="button"
              data-testid="lang-toggle"
              onClick={toggleLocale}
              title={t('nav.langSwitch')}
              className="h-7 sm:h-8 px-1.5 sm:px-2 rounded-full flex items-center justify-center shrink-0 cursor-pointer border-0 bg-transparent hover:bg-[var(--bg-subtle-hover)] text-[var(--text-primary)] text-[11.5px] font-semibold tracking-tight transition-colors"
            >
              {locale === 'zh-CN' ? 'EN' : '中'}
            </button>

            {/* Light / Dark Toggle with Radial Spread Animation */}
            <button
              type="button"
              data-testid="theme-toggle"
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'light' ? t('nav.toDark') : t('nav.toLight')}
              onClick={handleToggleTheme}
              title={theme === 'light' ? t('nav.toDark') : t('nav.toLight')}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer border-0 bg-transparent hover:bg-[var(--bg-subtle-hover)] text-[var(--text-primary)] transition-transform duration-200 active:scale-90"
            >
              <span className="ficon text-[14px]">{theme === 'light' ? '\uE708' : '\uE706'}</span>
            </button>

            {/* GitHub Repository Link */}
            <a
              href="https://github.com/iPycc/winui3-studio"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="github-link"
              title={t('nav.githubTitle')}
              aria-label="GitHub winui3-studio"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer hover:bg-[var(--bg-subtle-hover)] text-[var(--text-primary)] transition-colors no-underline"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
            </a>

            {/* Collapse Capsule Button */}
            <button
              type="button"
              data-testid="capsule-collapse"
              onClick={() => setExpanded(false)}
              title={t('nav.collapseShort')}
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center shrink-0 cursor-pointer border-0 bg-transparent hover:bg-[var(--bg-subtle-hover)] text-[var(--text-secondary)] transition-colors"
            >
              <span className="ficon text-[10px]">{'\uE76B'}</span>
            </button>
          </div>
        )}
      </nav>
    </div>
  );
};
