import React from 'react';

export const SkeletonBlock: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className = '',
  style,
}) => <div aria-hidden="true" className={`winui-skeleton ${className}`} style={style} />;
