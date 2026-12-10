import React from 'react';
import type { Locale, TranslationKey } from '../../../context/I18nContext';
import type { WindowDoc } from '../../../utils/xamlEngine';

interface RenderCodeEditorContext {
  codeLang: 'xaml' | 'cs' | 'app';
  handleApplyXaml: () => void;
  xamlDirty: boolean;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  handleBeautifyXaml: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  wrapWindow: boolean;
  setWrapWindow: React.Dispatch<React.SetStateAction<boolean>>;
  activeWindow: WindowDoc;
  locale: Locale;
  cancelImport: () => void;
  clearDraft: () => void;
  setXamlError: React.Dispatch<React.SetStateAction<string | null>>;
  handleExportProjectZip: () => void;
  handleCopy: () => void;
  generatedCode: { code: string; error: null } | { code: string; error: string };
  copied: boolean | undefined;
  copyResult: { ok: boolean; key: string } | null;
  draft: { text: string; base: string } | undefined;
  generatedXaml: string;
  xamlError: string | null;
  xamlDraft: string;
  setDraft: (text: string) => void;
  appResourcesXaml: string;
  onChangeAppResourcesXaml: (val: string) => void;
}

export function renderCodeEditor(context: RenderCodeEditorContext) {
  const {
    codeLang,
    handleApplyXaml,
    xamlDirty,
    t,
    handleBeautifyXaml,
    fileInputRef,
    wrapWindow,
    setWrapWindow,
    activeWindow,
    locale,
    cancelImport,
    clearDraft,
    setXamlError,
    handleExportProjectZip,
    handleCopy,
    generatedCode,
    copied,
    copyResult,
    draft,
    generatedXaml,
    xamlError,
    xamlDraft,
    setDraft,
    appResourcesXaml,
    onChangeAppResourcesXaml,
  } = context;

  return (
    /* Editable Bidirectional XAML + C# Code-Behind Panel */
    <div className="flex-1 flex flex-col p-2.5 gap-2 overflow-hidden">
      <div className="flex items-center justify-between gap-1 flex-wrap shrink-0">
        {codeLang === 'xaml' ? (
          <div className="flex items-center gap-1 flex-wrap">
            <button
              type="button"
              data-testid="apply-xaml-btn"
              onClick={handleApplyXaml}
              disabled={!xamlDirty}
              className={`win-btn !h-7 !px-2 !text-[11.5px] ${xamlDirty ? 'win-btn-accent' : ''}`}
            >
              <span className="ficon text-[11px]">{'\uE72C'}</span>
              <span>{t('wb.applyXaml')}</span>
            </button>
            <button
              type="button"
              data-testid="format-xaml-btn"
              onClick={handleBeautifyXaml}
              className="win-btn !h-7 !px-2 !text-[11.5px]"
            >
              {t('wb.formatXaml')}
            </button>
            <button
              type="button"
              data-testid="import-xaml-file-btn"
              onClick={() => fileInputRef.current?.click()}
              className="win-btn !h-7 !px-2 !text-[11.5px]"
            >
              {t('wb.importXaml')}
            </button>
            <button
              type="button"
              aria-pressed={wrapWindow}
              disabled={xamlDirty}
              onClick={() => setWrapWindow((w) => !w)}
              className="win-btn !h-7 !px-1.5 !text-[11px]"
            >
              {wrapWindow ? activeWindow.rootKind || 'Window' : locale === 'en-US' ? 'Snippet' : '片段'}
            </button>
            {xamlDirty && (
              <button
                type="button"
                className="win-btn !h-7 !px-2 !text-[11.5px]"
                onClick={() => {
                  cancelImport();
                  clearDraft();
                  setXamlError(null);
                }}
              >
                {t('wb.discardDraft')}
              </button>
            )}
          </div>
        ) : (
          <span className="text-[11.5px] font-mono text-[var(--text-secondary)]">{activeWindow.title}.xaml.cs</span>
        )}

        <div className="flex items-center gap-1">
          <button
            type="button"
            data-testid="export-zip-btn"
            onClick={handleExportProjectZip}
            className="win-btn win-btn-accent !h-7 !px-2 !text-[11.5px]"
            title={t('wb.exportZip')}
          >
            <span className="ficon text-[11px]">{'\uE896'}</span>
            <span>{t('wb.exportZip')}</span>
          </button>
          <button
            type="button"
            data-testid="copy-xaml-btn"
            onClick={handleCopy}
            disabled={codeLang === 'cs' && !!generatedCode.error}
            className={`win-btn !h-7 !px-2 !text-[11.5px] ${copied ? 'win-btn-accent' : ''}`}
          >
            <span className="ficon text-[11px]">{copied ? '\uE73E' : '\uE8C8'}</span>
            <span aria-live="polite">{copied ? t('wb.copied') : copyResult ? t('wb.copyFailed') : t('wb.copy')}</span>
          </button>
        </div>
      </div>

      {codeLang === 'cs' && generatedCode.error && <div role="alert">{generatedCode.error}</div>}
      {codeLang === 'xaml' && draft && draft.base !== generatedXaml && (
        <div role="status" className="text-[11.5px]">
          {t('wb.staleDraft')}
        </div>
      )}
      {xamlError && codeLang === 'xaml' && (
        <div
          className="px-2.5 py-1.5 rounded-[4px] text-[11.5px]"
          style={{ background: 'var(--error-bg)', color: 'var(--error-fg)' }}
        >
          {xamlError}
        </div>
      )}

      {codeLang === 'xaml' ? (
        <textarea
          aria-label="XAML"
          data-testid="xaml-editor-textarea"
          value={xamlDraft}
          onChange={(e) => {
            cancelImport();
            setDraft(e.target.value);
            setXamlError(null);
          }}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault();
              handleApplyXaml();
            }
          }}
          spellCheck={false}
          className="flex-1 w-full p-3 rounded-[6px] bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)] text-[var(--text-primary)] text-[12px] leading-5 resize-none outline-none focus:border-[var(--accent)]"
          style={{ fontFamily: 'var(--font-mono)' }}
        />
      ) : codeLang === 'cs' ? (
        <textarea
          aria-label="C# code-behind"
          data-testid="cs-editor-textarea"
          value={generatedCode.code}
          readOnly
          spellCheck={false}
          className="flex-1 w-full p-3 rounded-[6px] bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)] text-[var(--text-primary)] text-[12px] leading-5 resize-none outline-none"
          style={{ fontFamily: 'var(--font-mono)' }}
        />
      ) : (
        <textarea
          data-testid="app-resources-textarea"
          value={appResourcesXaml}
          onChange={(e) => onChangeAppResourcesXaml(e.target.value)}
          spellCheck={false}
          className="flex-1 w-full p-3 rounded-[6px] bg-[var(--bg-layer-alt)] border border-[var(--stroke-card)] text-[var(--text-primary)] text-[12px] leading-5 resize-none outline-none focus:border-[var(--accent)]"
          style={{ fontFamily: 'var(--font-mono)' }}
        />
      )}
    </div>
  );
}
