import React, { useState } from 'react';

export const FlipViewDemo: React.FC = () => {
  const slides = [
    { title: 'Mica Material', bg: 'linear-gradient(135deg, #0078D4, #00B7C3)' },
    { title: 'Acrylic Depth', bg: 'linear-gradient(135deg, #6B69D6, #E3008C)' },
    { title: 'Fluent Motion', bg: 'linear-gradient(135deg, #107C10, #008575)' },
  ];
  const [idx, setIdx] = useState(0);
  return (
    <div
      className="w-80 h-40 rounded-lg overflow-hidden relative flex items-center justify-center text-white font-semibold text-[18px]"
      style={{ background: slides[idx].bg }}
    >
      <button
        type="button"
        onClick={() => setIdx((idx + slides.length - 1) % slides.length)}
        className="absolute left-2 w-8 h-8 rounded-full bg-black/35 text-white border-0 cursor-pointer flex items-center justify-center"
      >
        <span className="ficon text-[12px]">{'\uE76B'}</span>
      </button>
      <span>{slides[idx].title}</span>
      <button
        type="button"
        onClick={() => setIdx((idx + 1) % slides.length)}
        className="absolute right-2 w-8 h-8 rounded-full bg-black/35 text-white border-0 cursor-pointer flex items-center justify-center"
      >
        <span className="ficon text-[12px]">{'\uE76C'}</span>
      </button>
      <div className="absolute bottom-2.5 flex gap-1.5">
        {slides.map((s, i) => (
          <span
            key={s.title}
            className="h-1.5 rounded-full transition-all"
            style={{ width: i === idx ? 16 : 6, background: i === idx ? '#fff' : 'rgba(255,255,255,0.45)' }}
          />
        ))}
      </div>
    </div>
  );
};
