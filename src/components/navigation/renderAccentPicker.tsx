import type { Locale, TranslationKey } from '../../context/I18nContext';
import { ACCENT_PRESETS } from '../../context/ThemeContext';
import type { AccentPreset, ThemeMode } from '../../types/winui';

interface RenderAccentPickerContext {
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  locale: Locale;
  currentPreset: AccentPreset | undefined;
  accent: string;
  theme: ThemeMode;
  setAccent: (hex: string) => void;
}

export function renderAccentPicker(context: RenderAccentPickerContext) {
  const { t, locale, currentPreset, accent, theme, setAccent } = context;

  return (
    <div
      className="absolute right-0 top-11 p-3 rounded-lg fluent-acrylic z-50 w-[252px]"
      style={{ boxShadow: 'var(--shadow-flyout)' }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[12px] font-semibold text-[var(--text-primary)]">
          {t('nav.accentHeader')} ·{' '}
          {locale === 'en-US' ? currentPreset?.name || t('nav.custom') : currentPreset?.zhName || t('nav.custom')}
        </span>
        <span className="text-[11px] font-mono text-[var(--text-tertiary)] uppercase">{accent}</span>
      </div>
      <div className="grid grid-cols-6 gap-1.5 mb-2.5">
        {ACCENT_PRESETS.map((p) => {
          const active = accent.toLowerCase() === p.hex.toLowerCase();
          const swatchColor = theme === 'dark' ? p.darkFill || p.hex : p.lightFill || p.hex;
          return (
            <button
              key={p.hex}
              type="button"
              title={locale === 'en-US' ? p.name : `${p.zhName} (${p.name})`}
              data-testid={`accent-${p.name.toLowerCase().replace(/\s+/g, '-')}`}
              aria-pressed={active}
              aria-label={locale === 'en-US' ? p.name : p.zhName}
              onClick={() => setAccent(p.hex)}
              className="w-8 h-8 rounded-[4px] flex items-center justify-center cursor-pointer border-0 transition-transform hover:scale-105"
              style={{
                background: swatchColor,
                outline: active ? '2px solid var(--text-primary)' : '1px solid rgba(0,0,0,0.12)',
                outlineOffset: active ? 2 : 0,
              }}
            >
              {active && (
                <span className="ficon text-[11px]" style={{ color: 'var(--accent-on)' }}>
                  {'\uE73E'}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <label className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[4px] bg-[var(--bg-control)] border border-[var(--stroke-control)] cursor-pointer text-[12px]">
        <span className="text-[var(--text-secondary)]">{t('nav.customAccent')}</span>
        <input
          type="color"
          value={accent}
          onChange={(e) => setAccent(e.target.value)}
          className="w-6 h-5 border-0 bg-transparent cursor-pointer p-0"
        />
      </label>
    </div>
  );
}
