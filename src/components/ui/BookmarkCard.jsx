import React from 'react';
import { BookOpen, ArrowRight, Bookmark } from 'lucide-react';
import ProgressBar from './ProgressBar';
import Button from './Button';

/**
 * Bookmark Card Signature Component ("Continue reading")
 * White card with small bright-blue bookmark ribbon at top right:
 * - "Continue reading" label
 * - Resource title (Fraunces)
 * - Course and page info
 * - 6px progress bar
 * - "Resume reading" button
 */
export default function BookmarkCard({
  title = "Unit 3: Process Synchronization & Deadlock Avoidance",
  courseCode = "CS602",
  courseName = "Operating Systems Internals",
  pageInfo = "Page 42 of 68 • Unit 3",
  progress = 62,
  onResume,
  className = ''
}) {
  return (
    <div
      className={`relative bg-surface rounded-card border border-line p-5 sm:p-6 overflow-hidden shadow-subtle hover:shadow-card-hover transition-all duration-200 ${className}`}
    >
      {/* Bright-blue Bookmark Ribbon at Top Right */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-6 w-7 h-10 bg-brand-bright shadow-sm flex items-end justify-center pb-1.5"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)',
        }}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
      </div>

      {/* Header Info */}
      <div className="pr-10">
        <span className="text-xs font-semibold text-brand-primary uppercase tracking-wide flex items-center gap-1.5">
          <Bookmark className="w-3.5 h-3.5 stroke-[2] fill-brand-primary/20" />
          <span>Continue reading</span>
        </span>

        {/* Title in Fraunces Serif */}
        <h3 className="mt-2 font-serif text-lg sm:text-xl font-semibold text-ink leading-snug line-clamp-2">
          {title}
        </h3>

        <div className="mt-1 flex items-center gap-2 text-xs text-ink-muted">
          <span className="font-semibold text-ink">{courseCode}</span>
          <span>•</span>
          <span>{courseName}</span>
          <span>•</span>
          <span className="text-ink-faint">{pageInfo}</span>
        </div>
      </div>

      {/* 6px Progress Bar with % complete */}
      <div className="mt-5 space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-ink-muted">Curriculum completion</span>
          <span className="font-mono font-semibold text-[#026fc7]">{progress}% completed</span>
        </div>
        <ProgressBar progress={progress} color="progress-fill-blue" showLabel={false} />
      </div>

      {/* Action Button */}
      <div className="mt-5 pt-4 border-t border-line/70 flex items-center justify-between">
        <span className="text-xs text-ink-muted">Saved 12 mins ago</span>
        <Button
          variant="primary"
          size="sm"
          onClick={onResume}
          icon={ArrowRight}
          iconPosition="right"
        >
          Resume reading
        </Button>
      </div>
    </div>
  );
}
