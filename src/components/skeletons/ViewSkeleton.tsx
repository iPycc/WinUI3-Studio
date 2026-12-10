import React from 'react';
import { useI18n } from '../../context/I18nContext';
import type { AppView } from '../../types/winui';
import { GallerySkeleton } from './GallerySkeleton';
import { HomeSkeleton } from './HomeSkeleton';
import { IconsSkeleton } from './IconsSkeleton';
import { WorkbenchSkeleton } from './WorkbenchSkeleton';

export interface ViewSkeletonProps {
  view: AppView;
  hasWindows?: boolean;
}

export const ViewSkeleton: React.FC<ViewSkeletonProps> = ({ view, hasWindows = false }) => {
  const { locale } = useI18n();
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={locale === 'zh-CN' ? '正在加载页面骨架' : 'Loading view'}
      data-testid={`view-skeleton-${view}`}
      className="h-full w-full"
    >
      {view === 'builder' && <WorkbenchSkeleton hasWindows={hasWindows} />}
      {view === 'gallery' && <GallerySkeleton />}
      {view === 'icons' && <IconsSkeleton />}
      {view === 'home' && <HomeSkeleton />}
    </div>
  );
};
