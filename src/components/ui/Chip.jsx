import React from 'react';

/**
 * Filter Chip component
 * Tint background with blue text, active state has primary blue background with white text
 */
export default function Chip({
  children,
  active = false,
  onClick,
  count,
  variant = 'default',
  size = 'md',
  className = '',
  ...props
}) {
  const sizeClasses = {
    sm: "px-2.5 py-1 text-xs rounded-badge min-h-[30px]",
    md: "px-3.5 py-1.5 text-xs sm:text-sm rounded-badge min-h-[36px]",
  };

  const getVariantClasses = () => {
    if (active) {
      return "bg-brand-primary text-white font-medium shadow-subtle border border-brand-primary";
    }

    switch (variant) {
      case 'accent':
        return "bg-tint text-brand-primary border border-brand-sky/40 hover:bg-brand-sky/25 font-medium";
      case 'live':
        return "bg-live-tint text-live-text border border-rose-200 font-medium";
      default:
        return "bg-surface text-ink-muted border border-line hover:border-brand-sky hover:text-ink hover:bg-page font-normal";
    }
  };

  const Component = onClick ? 'button' : 'span';

  return (
    <Component
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 transition-colors select-none ${
        onClick ? 'cursor-pointer active:scale-95' : ''
      } ${sizeClasses[size] || sizeClasses.md} ${getVariantClasses()} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {count !== undefined && (
        <span
          className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full ${
            active ? 'bg-white/20 text-white' : 'bg-tint text-brand-primary border border-brand-sky/30'
          }`}
        >
          {count}
        </span>
      )}
    </Component>
  );
}
