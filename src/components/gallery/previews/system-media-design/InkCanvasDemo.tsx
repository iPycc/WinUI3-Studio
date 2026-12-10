import React, { useRef, useState } from 'react';

export const InkCanvasDemo: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [inkColor, setInkColor] = useState('#0067C0');

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    drawing.current = true;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const clear = () => {
    const c = canvasRef.current;
    c?.getContext('2d')?.clearRect(0, 0, c.width, c.height);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        {['#0067C0', '#D13438', '#107C10', '#8764B8'].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setInkColor(c)}
            className="w-5 h-5 rounded-full border-0 cursor-pointer"
            style={{
              background: c,
              outline: inkColor === c ? '2px solid var(--text-primary)' : 'none',
              outlineOffset: 2,
            }}
          />
        ))}
        <button type="button" className="win-btn !h-6 !px-2 !text-[11px] ml-auto" onClick={clear}>
          Clear
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={300}
        height={120}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => (drawing.current = false)}
        onPointerLeave={() => (drawing.current = false)}
        className="rounded-lg bg-[var(--bg-solid)] border border-[var(--stroke-card)] cursor-crosshair touch-none"
      />
    </div>
  );
};
