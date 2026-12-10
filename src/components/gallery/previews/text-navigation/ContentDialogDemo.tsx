import React, { useState } from 'react';
import { ModalDialog } from '../../../ModalDialog';

export const ContentDialogDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [res, setRes] = useState('');
  return (
    <div className="flex items-center gap-3">
      <button type="button" className="win-btn win-btn-accent" onClick={() => setOpen(true)}>
        Show ContentDialog
      </button>
      {res && <span className="text-[12px] text-[var(--text-secondary)]">Result: {res}</span>}
      {open && (
        <ModalDialog
          label="Save your work?"
          onClose={() => {
            setRes('None');
            setOpen(false);
          }}
          className="fixed m-auto w-full max-w-sm bg-transparent border-0 p-0 backdrop:bg-black/40"
        >
          <div
            className="w-full max-w-sm rounded-xl bg-[var(--bg-solid)] border border-[var(--stroke-card)] overflow-hidden"
            style={{ boxShadow: 'var(--shadow-dialog)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5">
              <div className="text-[18px] font-semibold mb-2">Save your work?</div>
              <div className="text-[13px] text-[var(--text-secondary)]">
                Unsaved XAML edits will be lost if you close this window.
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-5 py-3.5 bg-[var(--bg-layer-alt)] border-t border-[var(--stroke-divider)]">
              <button
                type="button"
                data-initial-focus
                className="win-btn win-btn-accent flex-1"
                onClick={() => {
                  setRes('Primary (Save)');
                  setOpen(false);
                }}
              >
                Save
              </button>
              <button
                type="button"
                className="win-btn flex-1"
                onClick={() => {
                  setRes('Secondary');
                  setOpen(false);
                }}
              >
                Don't Save
              </button>
              <button
                type="button"
                className="win-btn flex-1"
                onClick={() => {
                  setRes('None');
                  setOpen(false);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </ModalDialog>
      )}
    </div>
  );
};
