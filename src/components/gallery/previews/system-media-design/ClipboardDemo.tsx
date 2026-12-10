import React from 'react';
import { useCopyFeedback } from '../../../XamlCodeBlock';

export const ClipboardDemo: React.FC = () => {
  const { result, copy } = useCopyFeedback('clipboard-example');
  const ok = result?.ok;
  return (
    <button type="button" className="win-btn" onClick={() => void copy('Hello from WinUI 3')}>
      <span className="ficon text-[13px]">{ok ? '\uE73E' : '\uE8C8'}</span>
      <span aria-live="polite">{ok ? 'Copied to Clipboard' : result ? 'Copy failed' : 'Copy Sample Text'}</span>
    </button>
  );
};
