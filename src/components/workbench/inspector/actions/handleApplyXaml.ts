import React from 'react';

interface HandleApplyXamlContext {
  cancelImport: () => void;
  xamlDirty: boolean;
  onLoadFromXaml: (xamlText: string) => { ok: true } | { ok: false; error: string };
  xamlDraft: string;
  setXamlError: React.Dispatch<React.SetStateAction<string | null>>;
  clearDraft: () => void;
}

export function handleApplyXaml(context: HandleApplyXamlContext) {
  const { cancelImport, xamlDirty, onLoadFromXaml, xamlDraft, setXamlError, clearDraft } = context;

  cancelImport();
  if (!xamlDirty) return;
  const res = onLoadFromXaml(xamlDraft);
  if (res.ok) {
    setXamlError(null);
    clearDraft();
  } else {
    setXamlError(res.error);
  }
}
