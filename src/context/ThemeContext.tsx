import React, { createContext, useContext, useEffect, useState } from 'react';
import type { AccentPreset, ControlDensity, InteractionState, ThemeMode } from '../types/winui';

// Official Windows 11 Settings -> Personalization -> Colors palette
export const ACCENT_PRESETS: AccentPreset[] = [
  { name: 'Default Blue', zhName: '默认蓝', hex: '#0078D4', lightFill: '#005FB8', darkFill: '#60CDFF' },
  { name: 'Cobalt', zhName: '钴蓝', hex: '#0063B1', lightFill: '#004E8C', darkFill: '#4CC2FF' },
  { name: 'Iris', zhName: '鸢尾紫', hex: '#6B69D6', lightFill: '#5654B8', darkFill: '#A7A5F5' },
  { name: 'Orchid', zhName: '兰花紫', hex: '#881798', lightFill: '#721080', darkFill: '#D47AE0' },
  { name: 'Plum Rose', zhName: '玫瑰红', hex: '#C30052', lightFill: '#A30044', darkFill: '#FF70A8' },
  { name: 'Brick Red', zhName: '砖红', hex: '#D13438', lightFill: '#B22226', darkFill: '#FF8589' },
  { name: 'Orange Bright', zhName: '亮橙', hex: '#F7630C', lightFill: '#C94C04', darkFill: '#FF9E64' },
  { name: 'Gold', zhName: '琥珀金', hex: '#FFB900', lightFill: '#9D6D00', darkFill: '#FFD54F' },
  { name: 'Turf Green', zhName: '草坪绿', hex: '#10893E', lightFill: '#0E7032', darkFill: '#5ED68A' },
  { name: 'Mint', zhName: '薄荷绿', hex: '#00B294', lightFill: '#00856E', darkFill: '#4EEAD0' },
  { name: 'Seafoam', zhName: '海沫青', hex: '#00B7C3', lightFill: '#00868F', darkFill: '#5EEAF3' },
  { name: 'Steel', zhName: '钢灰蓝', hex: '#515C6B', lightFill: '#414B59', darkFill: '#9FB0C7' },
];

function hexToRgb(hex: string): [number, number, number] {
  if (!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) return [0, 120, 212];
  const clean = hex.slice(1);
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [0, 120, 212];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return '#' + [clamp(r), clamp(g), clamp(b)].map(v => v.toString(16).padStart(2, '0')).join('');
}

function mixRgb(rgb: [number, number, number], target: [number, number, number], ratio: number): [number, number, number] {
  return [
    rgb[0] + (target[0] - rgb[0]) * ratio,
    rgb[1] + (target[1] - rgb[1]) * ratio,
    rgb[2] + (target[2] - rgb[2]) * ratio,
  ];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const toLin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  toggleTheme: () => void;
  accent: string;
  setAccent: (hex: string) => void;
  density: ControlDensity;
  setDensity: (d: ControlDensity) => void;
  simState: InteractionState;
  setSimState: (s: InteractionState) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEME_STORAGE_KEY = 'winui3-studio-theme';
const ACCENT_STORAGE_KEY = 'winui3-studio-accent';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
      if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark';
    } catch {
      // ignore
    }
    return 'light';
  });
  const [accent, setAccent] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(ACCENT_STORAGE_KEY);
      if (saved && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(saved)) return saved;
    } catch {
      // ignore
    }
    return '#0078D4';
  });
  const [density, setDensity] = useState<ControlDensity>('standard');
  const [simState, setSimState] = useState<InteractionState>('interactive');

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-density', density);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
      localStorage.setItem(ACCENT_STORAGE_KEY, accent);
    } catch {
      // ignore
    }

    const preset = ACCENT_PRESETS.find(p => p.hex.toLowerCase() === accent.toLowerCase());
    const baseRgb = hexToRgb(accent);

    // Authentic WinUI 3 AccentFillColorDefaultBrush:
    // Light mode uses SystemAccentColorDark1; Dark mode uses SystemAccentColorLight2
    const activeRgb: [number, number, number] =
      theme === 'dark'
        ? preset?.darkFill
          ? hexToRgb(preset.darkFill)
          : mixRgb(baseRgb, [255, 255, 255], 0.44)
        : preset?.lightFill
        ? hexToRgb(preset.lightFill)
        : mixRgb(baseRgb, [0, 0, 0], 0.16);

    const hoverRgb =
      theme === 'dark'
        ? mixRgb(activeRgb, [0, 0, 0], 0.08)
        : mixRgb(activeRgb, [255, 255, 255], 0.1);
    const pressedRgb =
      theme === 'dark'
        ? mixRgb(activeRgb, [0, 0, 0], 0.18)
        : mixRgb(activeRgb, [255, 255, 255], 0.18);
    const textRgb =
      theme === 'dark'
        ? mixRgb(activeRgb, [255, 255, 255], 0.35)
        : mixRgb(activeRgb, [0, 0, 0], 0.22);

    const lum = relativeLuminance(activeRgb);
    const blackContrast = (lum + 0.05) / 0.05;
    const whiteContrast = 1.05 / (lum + 0.05);
    const onAccent = blackContrast >= whiteContrast ? '#000000' : '#FFFFFF';

    root.style.setProperty('--accent-raw', accent);
    root.style.setProperty('--accent', rgbToHex(...activeRgb));
    root.style.setProperty('--accent-hover', rgbToHex(...hoverRgb));
    root.style.setProperty('--accent-pressed', rgbToHex(...pressedRgb));
    root.style.setProperty('--accent-text', rgbToHex(...textRgb));
    root.style.setProperty('--accent-on', onAccent);
    root.style.setProperty(
      '--accent-subtle',
      `rgba(${Math.round(activeRgb[0])}, ${Math.round(activeRgb[1])}, ${Math.round(activeRgb[2])}, ${theme === 'dark' ? 0.16 : 0.10})`
    );
    root.style.setProperty(
      '--accent-mica',
      `rgba(${Math.round(baseRgb[0])}, ${Math.round(baseRgb[1])}, ${Math.round(baseRgb[2])}, ${theme === 'dark' ? 0.11 : 0.055})`
    );
  }, [theme, accent, density]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        accent,
        setAccent,
        density,
        setDensity,
        simState,
        setSimState,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useFluentTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useFluentTheme must be used inside ThemeProvider');
  return ctx;
}
