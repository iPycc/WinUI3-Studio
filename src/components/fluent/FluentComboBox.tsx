import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export interface FluentComboBoxProps {
  options: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
  testId?: string;
}

export function FluentComboBox({
  options, selectedIndex, onSelect, placeholder = 'Select an item',
  disabled = false, className = '', style, ariaLabel, testId,
}: FluentComboBoxProps) {
  const listId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [position, setPosition] = useState<React.CSSProperties>();
  const open = activeIndex !== null && activeIndex < options.length && !disabled;
  const currentLabel = options[selectedIndex];

  useLayoutEffect(() => {
    if (!open) return;
    const updatePosition = () => {
      const rect = triggerRef.current!.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom - 8;
      const above = rect.top - 8;
      const openUp = below < Math.min(options.length * 34 + 10, 260) && above > below;
      const width = Math.min(Math.max(rect.width, 80), window.innerWidth - 16);
      setPosition({
        left: Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)),
        top: openUp ? undefined : rect.bottom + 4,
        bottom: openUp ? window.innerHeight - rect.top + 4 : undefined,
        width,
        maxHeight: Math.min(260, Math.max(0, openUp ? above : below)),
      });
    };
    updatePosition();
    window.addEventListener('resize', updatePosition);
    const onScroll = (event: Event) => {
      if (event.target !== menuRef.current) updatePosition();
    };
    window.addEventListener('scroll', onScroll, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [open, options.length]);

  useLayoutEffect(() => {
    if (open) menuRef.current?.children[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open, Boolean(position)]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (!triggerRef.current?.contains(event.target) && !menuRef.current?.contains(event.target)) {
        setActiveIndex(null);
      }
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  useEffect(() => {
    if (!open) setActiveIndex(null);
  }, [open]);

  function select(index: number) {
    onSelect(index);
    setActiveIndex(null);
    triggerRef.current?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (!options.length) return;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault();
        const step = event.key === 'ArrowDown' ? 1 : -1;
        const initial = currentLabel !== undefined ? selectedIndex : step > 0 ? 0 : options.length - 1;
        setActiveIndex(open ? Math.min(options.length - 1, Math.max(0, activeIndex + step)) : initial);
        break;
      }
      case 'Home':
      case 'End':
        if (!open) return;
        event.preventDefault();
        setActiveIndex(event.key === 'Home' ? 0 : options.length - 1);
        break;
      case ' ':
      case 'Enter':
        if (!open) return;
        event.preventDefault();
        select(activeIndex);
        break;
      case 'Escape':
        if (!open) return;
        event.preventDefault();
        event.stopPropagation();
        setActiveIndex(null);
        break;
      case 'Tab':
        setActiveIndex(null);
        break;
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={open && position ? listId : undefined}
        aria-activedescendant={open && position ? listId + '-' + activeIndex : undefined}
        aria-label={ariaLabel}
        data-testid={testId}
        disabled={disabled}
        onBlur={() => setActiveIndex(null)}
        onKeyDown={handleKeyDown}
        onClick={event => {
          event.stopPropagation();
          if (options.length) setActiveIndex(open ? null : currentLabel === undefined ? 0 : selectedIndex);
        }}
        className={'win-btn win-combobox w-full ' + className}
        style={style}
      >
        <span className="truncate" data-placeholder={currentLabel === undefined}>{currentLabel ?? placeholder}</span>
        <span className="ficon win-combobox-chevron" aria-hidden="true">{'\uE70D'}</span>
      </button>
      {open && position && createPortal(
        <div ref={menuRef} id={listId} role="listbox" aria-label={ariaLabel}
          data-testid={testId ? testId + '-flyout' : 'fluent-combobox-flyout'}
          className="win-combobox-menu fluent-acrylic"
          style={position}
          onMouseDown={event => event.preventDefault()}
          onClick={event => event.stopPropagation()}
        >
          {options.map((option, index) => (
            <div key={index} id={listId + '-' + index} role="option"
              aria-selected={index === selectedIndex} data-active={index === activeIndex}
              className="win-combobox-option" onClick={() => select(index)}
            >
              <span className="truncate">{option}</span>
            </div>
          ))}
        </div>,
        document.body
      )}
    </>
  );
}

/* Value-keyed Fluent 2 Select wrapper for Studio chrome & Inspector dropdowns */
export interface FluentSelectOption {
  value: string;
  label: string;
}

export interface FluentSelectProps {
  value: string;
  options: FluentSelectOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
  title?: string;
  testId?: string;
  ariaLabel?: string;
}

export const FluentSelect: React.FC<FluentSelectProps> = ({
  value,
  options,
  onChange,
  disabled = false,
  className = '',
  title,
  testId,
  ariaLabel,
}) => {
  const idx = options.findIndex(o => o.value === value);
  return (
    <div title={title} className="min-w-0">
      <FluentComboBox
        options={options.map(o => o.label)}
        selectedIndex={idx}
        disabled={disabled}
        onSelect={nextIdx => {
          const opt = options[nextIdx];
          if (opt) onChange(opt.value);
        }}
        className={className}
        testId={testId}
        ariaLabel={ariaLabel || title}
      />
    </div>
  );
};
