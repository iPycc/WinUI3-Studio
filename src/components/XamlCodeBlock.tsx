import React, { useLayoutEffect, useRef, useState } from 'react';

import { useI18n } from '../context/I18nContext';

interface XamlCodeBlockProps {
  code: string;
  title?: string;
  onDownload?: () => void;
  maxHeight?: string;
}

export function highlightXaml(code: string): React.ReactNode[] {
  const lines = code.split('\n');
  return lines.map((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('<!--')) {
      return (
        <div key={idx} className="leading-5">
          <span className="xaml-comment">{line}</span>
        </div>
      );
    }

    const parts: React.ReactNode[] = [];
    const regex = /(<\/?[\w:.]+|\/>|>|[\w:.]+=(?:"[^"]*")|\s+)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let key = 0;

    while ((match = regex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(<span key={key++}>{line.slice(lastIndex, match.index)}</span>);
      }
      const token = match[0];
      if (token.startsWith('<') || token === '>' || token === '/>') {
        parts.push(<span key={key++} className="xaml-tag">{token}</span>);
      } else if (token.includes('=')) {
        const eqIdx = token.indexOf('=');
        const attr = token.slice(0, eqIdx);
        const val = token.slice(eqIdx + 1);
        parts.push(
          <span key={key++}>
            <span className="xaml-attr">{attr}</span>
            <span>=</span>
            <span className="xaml-val">{val}</span>
          </span>
        );
      } else {
        parts.push(<span key={key++}>{token}</span>);
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < line.length) {
      parts.push(<span key={key++}>{line.slice(lastIndex)}</span>);
    }

    return (
      <div key={idx} className="leading-5 min-h-[20px]">
        {parts.length ? parts : ' '}
      </div>
    );
  });
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  const previousFocus = document.activeElement;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  try {
    document.body.appendChild(textarea);
    textarea.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    textarea.remove();
    if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
  }
}

export function useCopyFeedback(scope: string) {
  const [result, setResult] = useState<{ ok: boolean; key: string } | null>(null);
  const request = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  useLayoutEffect(() => {
    setResult(null);
    return () => {
      request.current++;
      window.clearTimeout(timer.current);
    };
  }, [scope]);
  const copy = async (text: string, key = '') => {
    const current = ++request.current;
    window.clearTimeout(timer.current);
    setResult(null);
    const ok = await copyToClipboard(text);
    if (current !== request.current) return;
    setResult({ ok, key });
    timer.current = window.setTimeout(() => setResult(null), 1600);
  };
  return { result, copy };
}

export const XamlCodeBlock: React.FC<XamlCodeBlockProps> = ({
  code,
  title = 'XAML',
  onDownload,
  maxHeight = '260px',
}) => {
  const { t } = useI18n();
  const { result, copy } = useCopyFeedback(code);
  const copied = result?.ok;
  return (
    <div className="fluent-card overflow-hidden flex flex-col">
      <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--stroke-divider)] bg-[var(--bg-card-secondary)]">
        <div className="flex items-center gap-2">
          <span className="ficon text-[13px] text-[var(--text-secondary)]">{'\uE943'}</span>
          <span className="text-[12px] font-semibold tracking-wide text-[var(--text-primary)]">{title}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {onDownload && (
            <button
              type="button"
              onClick={onDownload}
              className="win-btn !h-7 !px-2.5 !text-[12px]"
              title="下载 .xaml 文件"
            >
              <span className="ficon text-[12px]">{'\uE896'}</span>
              <span>导出</span>
            </button>
          )}
          <button
            type="button"
            data-testid="copy-xaml-btn"
            onClick={() => void copy(code)}
            className={`win-btn !h-7 !px-2.5 !text-[12px] ${copied ? 'win-btn-accent' : ''}`}
          >
            <span className="ficon text-[12px]">{copied ? '\uE73E' : '\uE8C8'}</span>
            <span aria-live="polite">{copied ? t('wb.copied') : result ? t('wb.copyFailed') : t('wb.copy')}</span>
          </button>
        </div>
      </div>
      <pre
        className="m-0 p-3.5 overflow-auto text-[12.5px] select-text bg-[var(--bg-layer-alt)]"
        style={{ fontFamily: 'var(--font-mono)', maxHeight }}
      >
        <code>{highlightXaml(code)}</code>
      </pre>
    </div>
  );
};
