import React from 'react';

export const InfoBadgeDemo: React.FC = () => (
  <div className="flex items-center gap-5">
    <span
      className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-semibold"
      style={{ background: 'var(--accent)', color: 'var(--accent-on)' }}
    >
      12
    </span>
    <span
      className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px]"
      style={{ background: 'var(--success-fg)', color: '#fff' }}
    >
      <span className="ficon">{'\uE73E'}</span>
    </span>
    <span
      className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px]"
      style={{ background: 'var(--warning-fg)', color: '#fff' }}
    >
      <span className="ficon">{'\uE7BA'}</span>
    </span>
    <span
      className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-semibold"
      style={{ background: 'var(--error-fg)', color: '#fff' }}
    >
      3
    </span>
    <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--accent)' }} />
  </div>
);
