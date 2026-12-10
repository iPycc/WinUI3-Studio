import React from 'react';

export const PersonPictureDemo: React.FC = () => (
  <div className="flex items-center gap-4">
    <div className="relative">
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center text-[18px] font-semibold"
        style={{ background: 'var(--accent)', color: 'var(--accent-on)' }}
      >
        SN
      </div>
      <span
        className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full text-[10px] font-semibold flex items-center justify-center border-2 border-[var(--bg-solid)]"
        style={{ background: 'var(--success-fg)', color: '#fff' }}
      >
        3
      </span>
    </div>
    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--bg-control)] border border-[var(--stroke-control)]">
      <span className="ficon text-[16px] text-[var(--text-secondary)]">{'\uE77B'}</span>
    </div>
  </div>
);
