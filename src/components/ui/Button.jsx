import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export default function Button({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'ghost' | 'danger' | 'white'
  size = 'md', // 'sm' | 'md' | 'lg'
  icon: Icon,
  iconPosition = 'left',
  className = '',
  disabled = false,
  type = 'button',
  onClick,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();

  const baseStyles = "relative inline-flex items-center justify-center font-medium rounded-control transition-colors select-none min-h-[44px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none";

  const sizeStyles = {
    sm: "px-3.5 py-2 text-xs gap-1.5",
    md: "px-4 py-2.5 text-xs sm:text-sm gap-2",
    lg: "px-6 py-3 text-sm sm:text-base gap-2.5",
  };

  const variantStyles = {
    // Primary: solid #026fc7 background, white text, hover #08315a, press scale 0.98
    primary: "btn-primary shadow-subtle",
    // Secondary: white with 1px border (#dbe5f1), hover page bg
    secondary: "btn-secondary shadow-subtle",
    ghost: "bg-transparent text-ink-muted hover:text-ink hover:bg-tint/70",
    danger: "bg-live-tint text-live-text border border-rose-200 hover:bg-rose-100",
    white: "btn-white shadow-subtle font-semibold",
  };

  const motionProps = shouldReduceMotion || disabled
    ? {}
    : {
        whileTap: { scale: 0.98 },
        transition: { duration: 0.15 }
      };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.primary} ${className}`}
      {...motionProps}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0 stroke-[1.75]" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0 stroke-[1.75]" />}
    </motion.button>
  );
}
