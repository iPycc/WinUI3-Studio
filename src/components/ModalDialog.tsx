import React, { useLayoutEffect, useRef } from 'react';

export function ModalDialog({ label, onClose, children, className, desktopWidth }: {
  label: string;
  onClose: () => void;
  children: React.ReactNode;
  className: string;
  desktopWidth?: number;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const trigger = document.activeElement;
    if (!dialog.open) dialog.showModal();
    (dialog.querySelector<HTMLElement>('[data-initial-focus]') ?? dialog).focus();
    return () => {
      if (dialog.open) dialog.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
    };
  }, []);

  useLayoutEffect(() => {
    if (!desktopWidth) return;
    const query = window.matchMedia(`(min-width: ${desktopWidth}px)`);
    const closeOnDesktop = () => {
      if (query.matches) onClose();
    };
    query.addEventListener('change', closeOnDesktop);
    closeOnDesktop();
    return () => query.removeEventListener('change', closeOnDesktop);
  }, [desktopWidth, onClose]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      tabIndex={-1}
      className={className}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {children}
    </dialog>
  );
}
