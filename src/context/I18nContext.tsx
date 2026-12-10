import React, { createContext, useContext, useEffect, useState } from 'react';
import enUS from '../data/locales/en-US';
import zhCN from '../data/locales/zh-CN';

export type Locale = 'zh-CN' | 'en-US';

const LOCALE_STORAGE_KEY = 'winui3-studio-locale';

const MESSAGES = { 'zh-CN': zhCN, 'en-US': enUS } as const;

export type TranslationKey = keyof (typeof MESSAGES)['zh-CN'];

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === 'en-US' || saved === 'zh-CN') return saved;
    } catch {
      // ignore
    }
    return 'zh-CN';
  });

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // ignore
    }
  }, [locale]);

  const setLocale = (next: Locale) => setLocaleState(next);
  const toggleLocale = () => setLocaleState((prev) => (prev === 'zh-CN' ? 'en-US' : 'zh-CN'));

  const t = (key: TranslationKey, vars?: Record<string, string | number>): string => {
    const dict = MESSAGES[locale] || MESSAGES['zh-CN'];
    let text: string = dict[key] ?? MESSAGES['zh-CN'][key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        text = text.replaceAll(`{${k}}`, () => String(v));
      }
    }
    return text;
  };

  return <I18nContext.Provider value={{ locale, setLocale, toggleLocale, t }}>{children}</I18nContext.Provider>;
};

export const useI18n = (): I18nContextValue => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
};
