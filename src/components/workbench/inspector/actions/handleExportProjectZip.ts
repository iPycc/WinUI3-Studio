import type { TranslationKey } from '../../../../context/I18nContext';
import type { WindowDoc } from '../../../../utils/xamlEngine';
import { buildWinUI3ProjectZip } from '../../../../utils/zipExporter';

interface HandleExportProjectZipContext {
  windows: WindowDoc[];
  drafts: Map<string, { text: string; base: string }>;
  onFeedback: (message: string) => void;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  appResourcesXaml: string;
  activeWindow: WindowDoc;
}

export function handleExportProjectZip(context: HandleExportProjectZipContext) {
  const { windows, drafts, onFeedback, t, appResourcesXaml, activeWindow } = context;

  if (windows.some((win) => drafts.has(win.id))) {
    onFeedback(t('wb.pendingDraft'));
    return;
  }
  try {
    const zipBlob = buildWinUI3ProjectZip(windows, appResourcesXaml);
    const url = URL.createObjectURL(zipBlob);
    const link = document.createElement('a');
    link.href = url;
    const ns = activeWindow.className.split('.').slice(0, -1).join('.') || 'WinUI3App';
    link.download = `${ns}.zip`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    onFeedback(`${t('wb.exportFailed')} ${error instanceof Error ? error.message : String(error)}`);
  }
}
