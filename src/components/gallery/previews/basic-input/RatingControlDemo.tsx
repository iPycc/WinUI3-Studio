import React, { useState } from 'react';

export const RatingControlDemo: React.FC = () => {
  const [rating, setRating] = useState(4);
  const [hover, setHover] = useState<number | null>(null);
  const display = hover ?? rating;
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1" onMouseLeave={() => setHover(null)}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            aria-label={`Rate ${star} out of 5`}
            aria-pressed={rating === star}
            onMouseEnter={() => setHover(star)}
            onFocus={() => setHover(star)}
            onBlur={() => setHover(null)}
            onClick={() => setRating(star)}
            className="bg-transparent border-0 p-0.5 cursor-pointer text-[20px] transition-transform hover:scale-110"
            style={{ color: star <= display ? 'var(--accent)' : 'var(--text-tertiary)' }}
          >
            <span className="ficon">{star <= display ? '\uE735' : '\uE734'}</span>
          </button>
        ))}
      </div>
      <span className="text-[13px] font-medium text-[var(--text-secondary)] tabular-nums">{rating}.0 / 5</span>
    </div>
  );
};
