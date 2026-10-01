import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import ProgressRing from './ProgressRing';
import { BookOpen, ArrowRight, Bookmark, Clock } from 'lucide-react';

export default function PaperStack({
  subjectCode = "CS602",
  subjectName = "Operating Systems Internals",
  title = "Unit 4: Memory Management & Paging Comprehensive Notes",
  totalPages = 32,
  currentPage = 23,
  unit = "Unit 4",
  author = "Dr. K. Senthil Nathan",
  onResumeReading,
  className = "",
}) {
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const progressPercent = Math.round((currentPage / totalPages) * 100);

  // Gentle spring animation for the paper stack sheets
  const backSheet2Variants = {
    rest: {
      rotate: 0,
      y: 16,
      scale: 0.92,
      opacity: 0.7,
    },
    hover: {
      rotate: 2.2,
      y: 20,
      x: 10,
      scale: 0.94,
      opacity: 0.9,
      transition: { type: 'spring', stiffness: 300, damping: 24 }
    }
  };

  const backSheet1Variants = {
    rest: {
      rotate: 0,
      y: 8,
      scale: 0.96,
      opacity: 0.85,
    },
    hover: {
      rotate: -3.2,
      y: 12,
      x: -8,
      scale: 0.97,
      opacity: 0.95,
      transition: { type: 'spring', stiffness: 320, damping: 26 }
    }
  };

  return (
    <div
      className={`relative w-full max-w-lg mx-auto pt-2 pb-6 cursor-pointer select-none group ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onResumeReading}
    >
      {/* Deepest back sheet (Sheet 3) */}
      <motion.div
        variants={shouldReduceMotion ? undefined : backSheet2Variants}
        initial="rest"
        animate={isHovered ? "hover" : "rest"}
        className="absolute inset-x-4 top-2 h-full bg-slate-100 rounded-card border border-porcelain-border shadow-xs -z-20 pointer-events-none"
      />

      {/* Middle back sheet (Sheet 2) */}
      <motion.div
        variants={shouldReduceMotion ? undefined : backSheet1Variants}
        initial="rest"
        animate={isHovered ? "hover" : "rest"}
        className="absolute inset-x-2 top-1 h-full bg-slate-50/90 rounded-card border border-porcelain-border shadow-porcelain-sm -z-10 pointer-events-none"
      />

      {/* Primary top sheet (Sheet 1) */}
      <motion.div
        whileHover={shouldReduceMotion ? undefined : { y: -2 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="relative bg-white rounded-card border border-porcelain-border shadow-porcelain p-5 sm:p-6 space-y-4"
      >
        {/* Top stationery tag bar */}
        <div className="flex items-center justify-between gap-2 border-b border-porcelain-divider pb-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-chip text-[11px] font-bold font-mono bg-porcelain-track text-porcelain-ink">
              {subjectCode}
            </span>
            <span className="text-xs font-semibold text-porcelain-muted">
              {unit}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-porcelain-faint">
            <Clock className="w-3.5 h-3.5 stroke-[1.75]" />
            <span>Last read 2h ago</span>
          </div>
        </div>

        {/* Content & Progress Ring */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5 flex-1 min-w-0">
            <span className="text-[11px] font-semibold text-porcelain-accent tracking-wide uppercase">
              Continue Reading
            </span>
            <h3 className="text-base sm:text-lg font-bold text-porcelain-ink leading-tight line-clamp-2">
              {title}
            </h3>
            <p className="text-xs text-porcelain-muted truncate">
              {subjectName} • {author}
            </p>
          </div>

          {/* Embedded Progress Ring */}
          <div className="shrink-0 flex flex-col items-center gap-1">
            <ProgressRing
              progress={progressPercent}
              size={56}
              strokeWidth={5}
              color="#0e8ce9"
              trackColor="#e3e8f1"
            />
            <span className="text-[10px] text-porcelain-faint font-medium">
              p. {currentPage} of {totalPages}
            </span>
          </div>
        </div>

        {/* Bottom Resume Action */}
        <div className="pt-2 border-t border-porcelain-divider flex items-center justify-between">
          <span className="text-xs text-porcelain-muted">
            {totalPages - currentPage} pages left in module
          </span>

          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-porcelain-accent group-hover:text-porcelain-accent-deep transition-colors">
            <span>Resume</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[1.75] group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </motion.div>
    </div>
  );
}
