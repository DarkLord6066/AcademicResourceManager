import React, { useState } from 'react';
import { ChevronDown, BookOpen, FileText, ArrowRight, ExternalLink } from 'lucide-react';
import ProgressBar from './ProgressBar';
import Badge from './Badge';
import Button from './Button';

// Sample syllabus and progress data mapping per course
const COURSE_DETAILS = {
  CS601: {
    unit: 'Unit 4: Container Orchestration & Docker Architecture',
    topic: 'Kubernetes Cluster Setup & Pod Networking',
    filesCount: 6,
    progress: 72,
  },
  CS602: {
    unit: 'Unit 3: Process Synchronization & Deadlock Avoidance',
    topic: "Banker's Algorithm & Semaphore Implementation",
    filesCount: 8,
    progress: 84,
  },
  CS603: {
    unit: 'Unit 4: Modern React State & Context API',
    topic: 'Custom Hooks & Reducer Architecture',
    filesCount: 5,
    progress: 60,
  },
  CS604: {
    unit: 'Unit 2: Asymmetric Cryptography & Ciphers',
    topic: 'RSA Encryption, Hash Functions & SHA-256',
    filesCount: 7,
    progress: 78,
  },
  CS605: {
    unit: 'Phase II: System Implementation & Viva Documentation',
    topic: 'Final Project Submission & Code Verification',
    filesCount: 3,
    progress: 50,
  },
};

/**
 * Course Rows Signature Component
 * Single white rounded container with hairline dividers:
 * - Collapsed: code badge, title with faculty beneath, thin 6px progress bar with "% complete", chevron
 * - Hover: #f6f8fc
 * - Expanded: 3px primary-blue marker on left edge, chevron rotates 180deg, panel with current unit, topic, file count, "Resume reading" button
 * - Multiple rows can be open. aria-expanded and aria-controls compliant
 * - Mobile: hides progress column and shows percentage inside expanded panel
 */
export default function CourseRows({
  courses = [],
  defaultOpenCourseId = 'CS602',
  onResumeCourse,
  className = '',
}) {
  // Track open course rows (multiple can be open)
  const [openCourseIds, setOpenCourseIds] = useState(() => new Set([defaultOpenCourseId]));

  const toggleCourse = (id) => {
    setOpenCourseIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div
      className={`bg-surface rounded-card border border-line divide-y divide-line overflow-hidden shadow-subtle ${className}`}
    >
      {courses.map((course) => {
        const isOpen = openCourseIds.has(course.id);
        const details = COURSE_DETAILS[course.id] || {
          unit: 'Unit 1: Fundamentals',
          topic: 'Course Overview & Prerequisites',
          filesCount: 4,
          progress: 50,
        };

        return (
          <div
            key={course.id}
            className={`relative transition-colors duration-150 ${
              isOpen ? 'bg-surface' : 'hover:bg-[#f6f8fc]'
            }`}
          >
            {/* 3px Primary-Blue Marker on Left Edge when Expanded */}
            <div
              className={`absolute left-0 top-0 bottom-0 w-[3px] bg-brand-primary transition-opacity duration-200 ${
                isOpen ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Accordion Row Header Button */}
            <button
              type="button"
              id={`course-header-${course.id}`}
              aria-expanded={isOpen}
              aria-controls={`course-panel-${course.id}`}
              onClick={() => toggleCourse(course.id)}
              className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left cursor-pointer min-h-[56px] select-none focus-visible:ring-inset"
            >
              {/* Left Column: Code Badge & Title */}
              <div className="flex items-center gap-3.5 min-w-0">
                <Badge variant="blue" size="md" className="shrink-0 font-mono font-semibold">
                  {course.id}
                </Badge>
                <div className="min-w-0">
                  <h4 className="font-semibold text-sm sm:text-base text-ink truncate leading-tight">
                    {course.name}
                  </h4>
                  <p className="text-xs text-ink-muted truncate mt-0.5">
                    {course.faculty} • <span className="font-mono text-ink-faint">{course.credits} Credits</span>
                  </p>
                </div>
              </div>

              {/* Right Column: Progress (desktop) + Chevron */}
              <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                {/* Desktop 6px progress column (hidden on mobile) */}
                <div className="hidden md:flex items-center gap-3 w-48 lg:w-56">
                  <div className="flex-1">
                    <ProgressBar progress={details.progress} showLabel={false} />
                  </div>
                  <span className="text-xs font-mono font-medium text-ink-muted min-w-[36px] text-right">
                    {details.progress}%
                  </span>
                </div>

                {/* Chevron icon rotates 180deg */}
                <div
                  className={`w-7 h-7 rounded-control flex items-center justify-center text-ink-muted hover:text-ink transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-brand-primary' : 'rotate-0'
                  }`}
                >
                  <ChevronDown className="w-4 h-4 stroke-[2]" />
                </div>
              </div>
            </button>

            {/* Expandable Panel using CSS Grid 0fr -> 1fr transition */}
            <div
              id={`course-panel-${course.id}`}
              role="region"
              aria-labelledby={`course-header-${course.id}`}
              className="grid transition-all duration-300 ease-in-out"
              style={{
                gridTemplateRows: isOpen ? '1fr' : '0fr',
              }}
            >
              <div className="overflow-hidden">
                <div className="px-4 sm:px-6 pb-5 pt-1 border-t border-line/60 bg-page/40">
                  {/* Mobile Progress Bar Row (shown only on mobile) */}
                  <div className="md:hidden py-2.5 mb-2 border-b border-line/60 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-ink-muted">Course completion</span>
                      <span className="font-mono font-semibold text-brand-primary">{details.progress}%</span>
                    </div>
                    <ProgressBar progress={details.progress} showLabel={false} />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    {/* Unit & Topic info */}
                    <div className="space-y-1 max-w-xl">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold text-brand-primary uppercase tracking-wide">
                          Current module
                        </span>
                        <span className="text-line">•</span>
                        <span className="text-xs font-medium text-ink-muted">
                          {details.filesCount} resources available
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-ink leading-snug">
                        {details.unit}
                      </p>
                      <p className="text-xs text-ink-muted">
                        {details.topic}
                      </p>
                    </div>

                    {/* Resume Reading Button */}
                    <div className="shrink-0 pt-2 sm:pt-0">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => onResumeCourse && onResumeCourse(course)}
                        icon={ArrowRight}
                        iconPosition="right"
                      >
                        Resume reading
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
