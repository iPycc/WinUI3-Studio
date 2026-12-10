import React from 'react';

export const RichTextBlockDemo: React.FC = () => (
  <div className="max-w-md text-[14px] leading-6 text-[var(--text-primary)]">
    <strong>WinUI 3</strong> uses <em>DirectWrite</em> and{' '}
    <span style={{ color: 'var(--accent-text)', fontWeight: 600 }}>Segoe UI Variable</span> for optical-size typography
    scaling across displays.
  </div>
);
