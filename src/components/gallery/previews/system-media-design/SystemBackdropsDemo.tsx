import React, { useState } from 'react';

export const SystemBackdropsDemo: React.FC = () => {
  const [kind, setKind] = useState<'Mica' | 'MicaAlt' | 'Acrylic'>('Mica');
  const styles: Record<string, React.CSSProperties> = {
    Mica: { background: 'var(--bg-mica)', opacity: 0.96 },
    MicaAlt: { background: 'var(--bg-mica-alt)', opacity: 0.96 },
    Acrylic: { background: 'var(--bg-acrylic)', backdropFilter: 'blur(24px)' },
  };
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex gap-1.5">
        {(['Mica', 'MicaAlt', 'Acrylic'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            className={`win-btn !h-7 !text-[12px] ${kind === k ? 'win-btn-accent' : ''}`}
          >
            {k}
          </button>
        ))}
      </div>
      <div
        className="w-72 h-24 rounded-lg p-3 relative overflow-hidden flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #0078D4, #00B7C3, #6B69D6)' }}
      >
        <div
          className="w-full h-full rounded-md border border-[var(--stroke-card)] flex items-center justify-center text-[13px] font-semibold"
          style={styles[kind]}
        >
          {kind} Backdrop
        </div>
      </div>
    </div>
  );
};
