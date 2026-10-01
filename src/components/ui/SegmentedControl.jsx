import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export default function SegmentedControl({
  options = [],
  value,
  onChange,
  layoutId = 'segmented-thumb',
  size = 'md', // 'sm' | 'md'
  className = '',
  ariaLabel = 'Navigation tabs',
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex items-center p-1 bg-porcelain-track rounded-control relative select-none border border-porcelain-border/60 ${className}`}
    >
      {options.map((option) => {
        const isSelected = value === option.id;
        const Icon = option.icon;

        return (
          <button
            key={option.id}
            role="tab"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(option.id)}
            className={`relative flex items-center justify-center gap-1.5 font-medium transition-colors z-10 cursor-pointer min-h-[36px] ${
              size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-xs sm:text-sm'
            } ${
              isSelected
                ? 'text-porcelain-ink font-semibold'
                : 'text-porcelain-muted hover:text-porcelain-ink'
            }`}
          >
            {isSelected && (
              <motion.div
                layoutId={shouldReduceMotion ? undefined : layoutId}
                className="absolute inset-0 bg-white rounded-[9px] shadow-porcelain-sm -z-10"
                transition={{
                  type: 'spring',
                  stiffness: 450,
                  damping: 35,
                  mass: 0.8
                }}
              />
            )}
            {Icon && (
              <Icon
                className={`w-4 h-4 shrink-0 stroke-[1.75] transition-colors ${
                  isSelected ? 'text-porcelain-accent' : 'text-porcelain-faint'
                }`}
              />
            )}
            <span>{option.label}</span>
            {option.badge && (
              <span
                className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                  option.isLiveBadge
                    ? 'bg-rose-100 text-rose-700 animate-pulse'
                    : isSelected
                    ? 'bg-porcelain-track text-porcelain-ink'
                    : 'bg-white/80 text-porcelain-muted'
                }`}
              >
                {option.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
