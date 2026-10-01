import React from 'react';

export default function Skeleton({
  className = '',
  variant = 'rect', // 'rect' | 'circle' | 'text'
  width,
  height,
}) {
  const variantStyles = {
    rect: 'rounded-control',
    circle: 'rounded-full',
    text: 'rounded-chip h-4',
  };

  const style = {
    width: width || undefined,
    height: height || undefined,
  };

  return (
    <div
      style={style}
      className={`shimmer-placeholder bg-porcelain-track/80 ${variantStyles[variant] || variantStyles.rect} ${className}`}
    />
  );
}
