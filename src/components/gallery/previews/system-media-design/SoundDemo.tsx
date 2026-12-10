import React, { useEffect, useRef, useState } from 'react';

export const SoundDemo: React.FC = () => {
  const audio = useRef<AudioContext | null>(null);
  const [failed, setFailed] = useState(false);
  const closeContext = (context: AudioContext) => {
    if (audio.current === context) audio.current = null;
    if (context.state !== 'closed') void context.close().catch(() => {});
  };
  useEffect(
    () => () => {
      if (audio.current) closeContext(audio.current);
    },
    []
  );
  const playBeep = async (frequency: number) => {
    setFailed(false);
    if (audio.current) closeContext(audio.current);
    let context: AudioContext | undefined;
    try {
      const ctx = new AudioContext();
      context = ctx;
      audio.current = ctx;
      await ctx.resume();
      if (audio.current !== ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.onended = () => closeContext(ctx);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch {
      if (context && audio.current !== context) return;
      if (context) closeContext(context);
      setFailed(true);
    }
  };
  return (
    <div className="flex gap-2">
      <button type="button" className="win-btn" onClick={() => playBeep(660)}>
        <span className="ficon text-[13px]">{'\uE767'}</span> Invoke
      </button>
      <button type="button" className="win-btn" onClick={() => playBeep(440)}>
        <span className="ficon text-[13px]">{'\uE767'}</span> GoBack
      </button>
      {failed && <span role="status">Could not play the sound.</span>}
    </div>
  );
};
