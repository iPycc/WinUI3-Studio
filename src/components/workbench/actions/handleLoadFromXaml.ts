import React from 'react';
import type { TranslationKey } from '../../../context/I18nContext';
import type { WindowDoc } from '../../../utils/xamlEngine';
import { applyParsedXaml, isXamlClassName, parseXamlDocument } from '../../../utils/xamlEngine';

interface HandleLoadFromXamlContext {
  activeWindow: WindowDoc;
  windows: WindowDoc[];
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  updateActiveWindow: (updater: (w: WindowDoc) => WindowDoc) => void;
  setSelectedNodeId: React.Dispatch<React.SetStateAction<string | null>>;
  showToast: (msg: string) => void;
}

export function handleLoadFromXaml(
  context: HandleLoadFromXamlContext,
  xamlText: string
): { ok: true } | { ok: false; error: string } {
  const { activeWindow, windows, t, updateActiveWindow, setSelectedNodeId, showToast } = context;

  const parsed = parseXamlDocument(xamlText);
  if (!parsed.ok) return parsed;
  if (!activeWindow) return { ok: false, error: '请先创建窗口' };
  if (
    parsed.className !== undefined &&
    (!isXamlClassName(parsed.className) ||
      windows.some((w) => w.id !== activeWindow.id && w.className === parsed.className))
  ) {
    return { ok: false, error: t('wb.invalidImportClass') };
  }
  updateActiveWindow((w) => applyParsedXaml(w, parsed));
  setSelectedNodeId(parsed.root.id);
  showToast('已从 XAML 加载到画布');
  return { ok: true };
}
