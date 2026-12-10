import React, { useState } from 'react';

export const ToggleButtonDemo: React.FC = () => {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [under, setUnder] = useState(false);
  return (
    <div className="flex items-center gap-2">
      {[
        { label: 'Bold', active: bold, toggle: () => setBold((v) => !v), glyph: '\uE8DD' },
        { label: 'Italic', active: italic, toggle: () => setItalic((v) => !v), glyph: '\uE8DB' },
        { label: 'Underline', active: under, toggle: () => setUnder((v) => !v), glyph: '\uE8DC' },
      ].map((b) => (
        <button
          key={b.label}
          type="button"
          aria-pressed={b.active}
          onClick={b.toggle}
          className={`win-btn ${b.active ? 'win-btn-accent' : ''}`}
        >
          <span className="ficon text-[13px]">{b.glyph}</span>
          <span>{b.label}</span>
        </button>
      ))}
    </div>
  );
};
