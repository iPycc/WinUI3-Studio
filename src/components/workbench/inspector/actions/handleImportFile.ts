import React from 'react';
import type { TranslationKey } from '../../../../context/I18nContext';
import type { WindowDoc } from '../../../../utils/xamlEngine';

interface HandleImportFileContext {
  xamlDirty: boolean;
  onFeedback: (message: string) => void;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  readXamlFile: (file: File) => Promise<string | undefined>;
  drafts: Map<string, { text: string; base: string }>;
  activeWindow: WindowDoc;
  setDraft: (text: string) => void;
  setXamlError: React.Dispatch<React.SetStateAction<string | null>>;
  setWrapWindow: React.Dispatch<React.SetStateAction<boolean>>;
  setTab: React.Dispatch<React.SetStateAction<'props' | 'code'>>;
  setCodeLang: React.Dispatch<React.SetStateAction<'xaml' | 'cs' | 'app'>>;
}

export async function handleImportFile(context: HandleImportFileContext, e: React.ChangeEvent<HTMLInputElement>) {
  const {
    xamlDirty,
    onFeedback,
    t,
    readXamlFile,
    drafts,
    activeWindow,
    setDraft,
    setXamlError,
    setWrapWindow,
    setTab,
    setCodeLang,
  } = context;

  const file = e.target.files?.[0];
  e.target.value = '';
  if (!file) return;
  if (xamlDirty) {
    onFeedback(t('wb.pendingDraft'));
    return;
  }
  const content = await readXamlFile(file);
  if (content === undefined || drafts.has(activeWindow.id)) return;
  // A file loads into the editor. Replacing the canvas is an explicit Apply action.
  setDraft(content);
  setXamlError(null);
  setWrapWindow(true);
  setTab('code');
  setCodeLang('xaml');
}
