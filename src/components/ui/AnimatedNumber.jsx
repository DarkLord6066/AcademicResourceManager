import React, { useEffect, useState, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

export default function AnimatedNumber({
  value = 0,
  duration = 1.2,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(shouldReduceMotion ? value : 0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const start = 0;
          const end = typeof value === 'number' ? value : parseFloat(value) || 0;
          const startTime = performance.now();
          const durationMs = duration * 1000;

          const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

          const step = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            const easedProgress = easeOutCubic(progress);
            const currentNumber = start + (end - start) * easedProgress;

            setDisplayValue(currentNumber);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(end);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, duration, shouldReduceMotion]);

  const formatted = typeof displayValue === 'number'
    ? decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString()
    : displayValue;

  return (
    <span ref={ref} className={className}>
      {prefix}{formatted}{suffix}
    </span>
  );
}
