import React, { useState } from 'react';

export const RichEditBoxDemo: React.FC = () => {
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [text, setText] = useState('Fluent Design System supports rich text editing.');
  return (
    <div className="w-80 flex flex-col gap-2">
      <div className="flex gap-1">
        <button
          type="button"
          onClick={() => setBold((b) => !b)}
          className={`win-btn !h-7 !px-2 ${bold ? 'win-btn-accent' : ''}`}
        >
          <span className="ficon text-[12px]">{'\uE8DD'}</span>
        </button>
        <button
          type="button"
          onClick={() => setItalic((i) => !i)}
          className={`win-btn !h-7 !px-2 ${italic ? 'win-btn-accent' : ''}`}
        >
          <span className="ficon text-[12px]">{'\uE8DB'}</span>
        </button>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        className="win-input !h-auto py-2 resize-none"
        style={{ fontWeight: bold ? 700 : 400, fontStyle: italic ? 'italic' : 'normal' }}
      />
    </div>
  );
};
