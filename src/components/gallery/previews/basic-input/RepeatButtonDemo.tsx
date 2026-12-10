import React, { useEffect, useRef, useState } from 'react';
import { useFluentTheme } from '../../../../context/ThemeContext';

export const RepeatButtonDemo: React.FC = () => {
  const [val, setVal] = useState(0);
  const { simState } = useFluentTheme();
  const delay = useRef<number | undefined>(undefined);
  const timer = useRef<number | undefined>(undefined);
  const repeated = useRef(false);
  const stop = () => {
    window.clearTimeout(delay.current);
    window.clearInterval(timer.current);
  };
  useEffect(() => stop, [simState]);
  const start = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    stop();
    repeated.current = false;
    delay.current = window.setTimeout(() => {
      repeated.current = true;
      setVal((value) => value + 1);
      timer.current = window.setInterval(() => setVal((value) => value + 1), 100);
    }, 250);
  };
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        className="win-btn"
        onPointerDown={start}
        onPointerUp={stop}
        onLostPointerCapture={stop}
        onPointerCancel={stop}
        onBlur={stop}
        onClick={(event) => {
          if (event.detail === 0 || !repeated.current) setVal((value) => value + 1);
        }}
      >
        <span className="ficon text-[13px]">{'\uE710'}</span>
        Hold to Repeat
      </button>
      <span className="text-[14px] font-semibold tabular-nums min-w-[44px] text-center px-2.5 py-1 rounded bg-[var(--bg-card)] border border-[var(--stroke-card)]">
        {val}
      </span>
      <button type="button" className="win-btn win-btn-subtle" onClick={() => setVal(0)}>
        Reset
      </button>
    </div>
  );
};
