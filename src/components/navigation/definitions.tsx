import React from 'react';
import type { TranslationKey } from '../../context/I18nContext';
import type { AppView } from '../../types/winui';
export interface CapsuleNavProps {
  activeView: AppView;
  onChangeView: (view: AppView) => void;
  totalControls: number;
  totalIcons: number;
  canvasCount: number;
}

export const NAV_ITEMS: { id: AppView; labelKey: TranslationKey; glyph: string }[] = [
  { id: 'home', labelKey: 'nav.home', glyph: '\uE80F' },
  { id: 'builder', labelKey: 'nav.workbench', glyph: '\uE70F' },
  { id: 'gallery', labelKey: 'nav.gallery', glyph: '\uE74C' },
  { id: 'icons', labelKey: 'nav.icons', glyph: '\uE734' },
];

export const StudioLogo: React.FC = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="shrink-0 text-[var(--text-primary)]"
  >
    <rect x="2.5" y="3" width="19" height="18" rx="4" stroke="currentColor" strokeWidth="1.7" />
    <line x1="2.5" y1="8.2" x2="21.5" y2="8.2" stroke="currentColor" strokeWidth="1.5" />
    <line x1="9.2" y1="8.2" x2="9.2" y2="21" stroke="currentColor" strokeWidth="1.5" />
    <rect x="11.8" y="10.8" width="7" height="3.2" rx="1" fill="currentColor" fillOpacity="0.82" />
    <rect x="11.8" y="15.6" width="4.4" height="2.4" rx="0.9" fill="currentColor" fillOpacity="0.45" />
  </svg>
);
