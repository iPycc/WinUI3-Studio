import React from 'react';
import type { WindowDoc } from '../../../../utils/xamlEngine';
import { applyParsedXaml, parseXamlDocument, serializeWindowToXaml } from '../../../../utils/xamlEngine';

interface HandleBeautifyXamlContext {
  xamlDraft: string;
  setXamlError: React.Dispatch<React.SetStateAction<string | null>>;
  cancelImport: () => void;
  activeWindow: WindowDoc;
  wrapWindow: boolean;
  setWrapWindow: React.Dispatch<React.SetStateAction<boolean>>;
  setDraft: (text: string) => void;
}

export function handleBeautifyXaml(context: HandleBeautifyXamlContext) {
  const { xamlDraft, setXamlError, cancelImport, activeWindow, wrapWindow, setWrapWindow, setDraft } = context;

  const parsed = parseXamlDocument(xamlDraft);
  if (!parsed.ok) {
    setXamlError(parsed.error);
    return;
  }
  cancelImport();
  const formatted = serializeWindowToXaml(
    applyParsedXaml(activeWindow, parsed),
    !!parsed.rootKind || wrapWindow,
    false,
    true
  );
  if (parsed.rootKind) setWrapWindow(true);
  setDraft(formatted);
  setXamlError(null);
}
