import React, { useState } from 'react';

export const PivotDemo: React.FC = () => {
  const [tab, setTab] = useState<'All' | 'Unread' | 'Flagged'>('All');
  return (
    <div className="w-full max-w-md">
      <div className="flex gap-5 border-b border-[var(--stroke-divider)] mb-3">
        {(['All', 'Unread', 'Flagged'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className="pb-2 bg-transparent border-0 text-[15px] cursor-pointer relative transition-colors"
            style={{
              fontWeight: tab === t ? 600 : 400,
              color: tab === t ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            {t}
            {tab === t && (
              <span
                className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full"
                style={{ background: 'var(--accent)' }}
              />
            )}
          </button>
        ))}
      </div>
      <div className="text-[13px] text-[var(--text-secondary)]">Showing {tab} messages</div>
    </div>
  );
};
