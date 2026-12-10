import type { FourSides } from './types.ts';

export function parseThicknessSides(val?: string): FourSides {
  if (!val || !val.trim()) return { a: '', b: '', c: '', d: '' };
  const parts = val
    .split(/[,\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length === 1) return { a: parts[0], b: parts[0], c: parts[0], d: parts[0] };
  if (parts.length === 2) return { a: parts[0], b: parts[1], c: parts[0], d: parts[1] };
  if (parts.length >= 4) return { a: parts[0], b: parts[1], c: parts[2], d: parts[3] };
  return { a: parts[0] || '', b: parts[1] || '', c: parts[2] || '', d: '' };
}

export function formatThicknessSides(s: FourSides): string {
  const a = s.a.trim();
  const b = s.b.trim();
  const c = s.c.trim();
  const d = s.d.trim();
  if (!a && !b && !c && !d) return '';
  const l = a || '0';
  const t = b || '0';
  const r = c || '0';
  const bt = d || '0';
  if (l === t && t === r && r === bt) return l;
  if (l === r && t === bt) return `${l},${t}`;
  return `${l},${t},${r},${bt}`;
}

export function parseCornerSides(val?: string): FourSides {
  if (!val || !val.trim()) return { a: '', b: '', c: '', d: '' };
  const parts = val
    .split(/[,\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length === 1) return { a: parts[0], b: parts[0], c: parts[0], d: parts[0] };
  if (parts.length >= 4) return { a: parts[0], b: parts[1], c: parts[2], d: parts[3] };
  return {
    a: parts[0] || '',
    b: parts[1] || parts[0] || '',
    c: parts[2] || parts[0] || '',
    d: parts[1] || parts[0] || '',
  };
}

export function formatCornerSides(s: FourSides): string {
  const a = s.a.trim();
  const b = s.b.trim();
  const c = s.c.trim();
  const d = s.d.trim();
  if (!a && !b && !c && !d) return '';
  const tl = a || '0';
  const tr = b || '0';
  const br = c || '0';
  const bl = d || '0';
  if (tl === tr && tr === br && br === bl) return tl;
  return `${tl},${tr},${br},${bl}`;
}

export function thicknessToCss(val?: string): string | undefined {
  if (!val || !val.trim()) return undefined;
  const parts = val
    .split(/[,\s]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((p) => `${p}px`);
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return `${parts[1]} ${parts[0]}`;
  if (parts.length >= 4) return `${parts[1]} ${parts[2]} ${parts[3]} ${parts[0]}`;
  return undefined;
}

export function cornerRadiusToCss(val?: string): string | undefined {
  if (!val || !val.trim()) return undefined;
  const parts = val
    .split(/[,\s]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((p) => `${p}px`);
  if (parts.length === 1) return parts[0];
  if (parts.length >= 4) return `${parts[0]} ${parts[1]} ${parts[2]} ${parts[3]}`;
  return parts.join(' ');
}
