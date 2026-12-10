import React, { useId, useState } from 'react';

export const AutoSuggestBoxDemo: React.FC = () => {
  const [q, setQ] = useState('');
  const [focused, setFocused] = useState(false);
  const [option, setOption] = useState(-1);
  const listId = useId();
  const all = ['Button', 'NavigationView', 'TabView', 'InfoBar', 'ColorPicker', 'TeachingTip'];
  const matches = all.filter((x) => x.toLowerCase().includes(q.toLowerCase()));
  const open = focused && matches.length > 0;
  const select = (match: string) => {
    setQ(match);
    setFocused(false);
    setOption(-1);
  };
  return (
    <div
      className="relative w-72"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
          setOption(-1);
        }
      }}
    >
      <div className="relative flex items-center">
        <input
          type="text"
          value={q}
          onFocus={() => setFocused(true)}
          role="combobox"
          aria-label="Search WinUI controls"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls={listId}
          aria-activedescendant={open && option >= 0 ? `${listId}-${option}` : undefined}
          onChange={(e) => {
            setQ(e.target.value);
            setFocused(true);
            setOption(-1);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && open) {
              event.stopPropagation();
              setFocused(false);
              setOption(-1);
            } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              if (!matches.length) return;
              event.preventDefault();
              setFocused(true);
              setOption((index) =>
                event.key === 'ArrowDown' ? Math.min(index + 1, matches.length - 1) : Math.max(0, index - 1)
              );
            } else if (event.key === 'Enter' && open && matches[option]) {
              event.preventDefault();
              select(matches[option]);
            }
          }}
          placeholder="Search WinUI controls..."
          className="win-input w-full !pr-8"
        />
        <span className="ficon text-[13px] absolute right-2.5 text-[var(--text-secondary)] pointer-events-none">
          {'\uE721'}
        </span>
      </div>
      {open && (
        <div
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 mt-1 py-1 rounded-lg fluent-acrylic z-30"
          style={{ boxShadow: 'var(--shadow-flyout)' }}
        >
          {matches.map((m, index) => (
            <button
              key={m}
              type="button"
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === option}
              tabIndex={-1}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => select(m)}
              style={{ background: index === option ? 'var(--accent-subtle)' : undefined }}
              className="w-full text-left px-3 py-1.5 text-[13px] bg-transparent border-0 text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] cursor-pointer"
            >
              {m}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
