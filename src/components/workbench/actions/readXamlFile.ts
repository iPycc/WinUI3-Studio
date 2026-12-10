import React from 'react';
import type { TranslationKey } from '../../../context/I18nContext';

interface ReadXamlFileContext {
  pendingImport: React.RefObject<number>;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  showToast: (msg: string) => void;
}

export async function readXamlFile(context: ReadXamlFileContext, file: File): Promise<string | undefined> {
  const { pendingImport, t, showToast } = context;

  const request = ++pendingImport.current;
  try {
    if (file.size > 8_000_000) throw new Error(t('wb.importTooLarge'));
    const source = await file.text();
    return request === pendingImport.current ? source : undefined;
  } catch (error) {
    if (request === pendingImport.current) {
      showToast(file.size > 8_000_000 ? t('wb.importTooLarge') : t('wb.readFailed'));
    }
    return undefined;
  }
}
