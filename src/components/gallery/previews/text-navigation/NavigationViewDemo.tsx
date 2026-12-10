import React, { useState } from 'react';

export const NavigationViewDemo: React.FC = () => {
  const [mode, setMode] = useState<'Left' | 'Top' | 'LeftCompact'>('Left');
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState('Home');
  const nav = [
    { id: 'Home', glyph: '\uE80F' },
    { id: 'Design', glyph: '\uE790' },
    { id: 'Controls', glyph: '\uE74C' },
    { id: 'Settings', glyph: '\uE713' },
  ];
  const isTop = mode === 'Top';
  const showLabels = isTop || (mode === 'Left' && open);

  return (
    <div className="w-full max-w-lg flex flex-col gap-2.5">
      <div className="flex gap-1.5">
        {(['Left', 'Top', 'LeftCompact'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`win-btn !h-7 !text-[12px] ${mode === m ? 'win-btn-accent' : ''}`}
          >
            {m}
          </button>
        ))}
      </div>
      <div className={`w-full h-52 fluent-card overflow-hidden flex ${isTop ? 'flex-col' : 'flex-row'}`}>
        <div
          className={`${isTop ? 'w-full flex-row items-center px-2 py-1 border-b' : 'flex-col p-1.5 border-r'} border-[var(--stroke-divider)] bg-[var(--bg-layer-alt)] transition-all duration-200 flex gap-1 shrink-0`}
          style={!isTop ? { width: showLabels ? 156 : 46 } : undefined}
        >
          {!isTop && (
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="win-btn win-btn-subtle !justify-start !px-2 !h-8"
            >
              <span className="ficon text-[14px]">{'\uE700'}</span>
            </button>
          )}
          {nav.map((item) => {
            const isSel = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item.id)}
                className="relative flex items-center gap-2.5 h-8 px-2 rounded bg-transparent border-0 text-[13px] text-[var(--text-primary)] cursor-pointer transition-colors"
                style={{ background: isSel ? 'var(--bg-subtle-selected)' : undefined }}
              >
                {isSel && (
                  <span
                    className={
                      isTop
                        ? 'absolute left-2 right-2 bottom-0 h-[2.5px] rounded-full'
                        : 'absolute left-0 top-2 bottom-2 w-[3px] rounded-full'
                    }
                    style={{ background: 'var(--accent)' }}
                  />
                )}
                <span className="ficon text-[14px] shrink-0">{item.glyph}</span>
                {showLabels && <span className="truncate">{item.id}</span>}
              </button>
            );
          })}
        </div>
        <div className="flex-1 p-4 flex flex-col justify-center">
          <div className="text-[18px] font-semibold">{active}</div>
          <div className="text-[12px] text-[var(--text-secondary)] mt-1">
            PaneDisplayMode="{mode}" → {active}Page
          </div>
        </div>
      </div>
    </div>
  );
};
