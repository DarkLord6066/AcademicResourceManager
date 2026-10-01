import React from 'react';

/**
 * Standard White-and-Blue Badge
 * Tint background (#e6f1fc) with blue text (#026fc7), 7px border radius
 */
export default function Badge({
  children,
  variant = 'blue', // 'blue' | 'neutral' | 'live' | 'success' | 'warn'
  size = 'sm',
  className = '',
  icon: Icon,
}) {
  const variantStyles = {
    blue: "bg-tint text-brand-primary border border-brand-sky/40",
    neutral: "bg-page text-ink-muted border border-line",
    live: "bg-live-tint text-live-text border border-rose-200",
    success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    warn: "bg-amber-50 text-amber-800 border border-amber-200",
  };

  const sizeStyles = {
    xs: "px-1.5 py-0.5 text-[10px]",
    sm: "px-2 py-0.5 text-[11px]",
    md: "px-2.5 py-1 text-xs",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-badge font-medium select-none ${
        sizeStyles[size] || sizeStyles.sm
      } ${variantStyles[variant] || variantStyles.blue} ${className}`}
    >
      {Icon && <Icon className="w-3 h-3 stroke-[2] shrink-0" />}
      <span>{children}</span>
    </span>
  );
}
