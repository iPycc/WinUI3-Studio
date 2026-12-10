import React from 'react';

export const CaptureElementDemo: React.FC = () => (
  <div className="w-72 h-36 rounded-lg bg-[#161616] border border-[var(--stroke-card)] flex flex-col items-center justify-center gap-2 text-white/80">
    <span className="ficon text-[26px]">{'\uE722'}</span>
    <span className="text-[12px]">MediaCapture Preview (WinRT)</span>
  </div>
);
