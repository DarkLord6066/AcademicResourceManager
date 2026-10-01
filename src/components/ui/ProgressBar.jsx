import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * 6px College Thin Progress Bar with scaleX animation on first appearance
 */
export default function ProgressBar({
  progress = 0, // 0 to 100
  color = 'progress-fill-blue',
  trackColor = 'bg-[#dbe5f1]',
  className = '',
  showLabel = false,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Trigger CSS scaleX transition after mount
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className={`relative h-[6px] w-full overflow-hidden rounded-full bg-[#dbe5f1] ${trackColor}`}>
        <div
          className={`h-full rounded-full transition-transform duration-500 ease-out origin-left bg-[#026fc7] ${color}`}
          style={{
            transform: shouldReduceMotion || mounted ? `scaleX(${clamped / 100})` : 'scaleX(0)',
          }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-mono font-medium text-ink-muted shrink-0 min-w-[34px] text-right">
          {clamped}%
        </span>
      )}
    </div>
  );
}
