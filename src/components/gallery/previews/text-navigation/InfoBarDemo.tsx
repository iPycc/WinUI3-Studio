import React, { useState } from 'react';

export const InfoBarDemo: React.FC = () => {
  const [sev, setSev] = useState<'info' | 'success' | 'warning' | 'error'>('info');
  const [open, setOpen] = useState(true);
  const map = {
    info: {
      bg: 'var(--info-bg)',
      fg: 'var(--accent)',
      glyph: '\uE946',
      title: 'Update Available',
      msg: 'Windows App SDK 1.6 ready.',
    },
    success: {
      bg: 'var(--success-bg)',
      fg: 'var(--success-fg)',
      glyph: '\uE73E',
      title: 'Build Succeeded',
      msg: '0 errors, 0 warnings.',
    },
    warning: {
      bg: 'var(--warning-bg)',
      fg: 'var(--warning-fg)',
      glyph: '\uE7BA',
      title: 'Low Storage',
      msg: 'Free up space before packaging.',
    },
    error: {
      bg: 'var(--error-bg)',
      fg: 'var(--error-fg)',
      glyph: '\uEA39',
      title: 'Connection Lost',
      msg: 'Unable to reach NuGet feed.',
    },
  };
  const cur = map[sev];
  return (
    <div className="w-full max-w-lg flex flex-col gap-3">
      <div className="flex gap-1.5">
        {(['info', 'success', 'warning', 'error'] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setSev(s);
              setOpen(true);
            }}
            className={`win-btn !h-7 !text-[12px] ${sev === s ? 'win-btn-accent' : ''}`}
          >
            {s}
          </button>
        ))}
      </div>
      {open ? (
        <div
          className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-[var(--stroke-card)]"
          style={{ background: cur.bg }}
        >
          <div className="flex items-center gap-2.5">
            <span className="ficon text-[16px]" style={{ color: cur.fg }}>
              {cur.glyph}
            </span>
            <span className="text-[13px] font-semibold">{cur.title}</span>
            <span className="text-[13px] text-[var(--text-secondary)]">{cur.msg}</span>
          </div>
          <button type="button" onClick={() => setOpen(false)} className="win-btn win-btn-subtle !h-7 !px-1.5">
            <span className="ficon text-[11px]">{'\uE711'}</span>
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="win-btn self-start">
          Reopen InfoBar
        </button>
      )}
    </div>
  );
};
