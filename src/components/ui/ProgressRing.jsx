import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export default function ProgressRing({
  progress = 0, // 0 to 100
  size = 64,
  strokeWidth = 6,
  className = '',
  showLabel = true,
  color = '#0e8ce9',
  trackColor = '#e3e8f1',
}) {
  const shouldReduceMotion = useReducedMotion();
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (progress / 100) * circumference;

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="transform -rotate-90"
      >
        {/* Background track circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Animated progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: targetOffset }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 1.6,
                  delay: 0.2,
                  ease: [0.2, 0.8, 0.2, 1],
                }
          }
          style={{
            strokeDasharray: circumference,
          }}
        />
      </svg>

      {showLabel && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold text-porcelain-ink font-mono tracking-tight">
            {Math.round(progress)}%
          </span>
        </div>
      )}
    </div>
  );
}
