import React from 'react';
import { ShieldCheck, Clock, Calendar, ArrowRight, FileText } from 'lucide-react';
import Badge from './Badge';

/**
 * Admit Ticket Signature Component
 * White card with dashed tear line separating main area and stub:
 * - Main: course code badge, title (Fraunces), meta (assessment type, kiosk mode), time in Fraunces at 2rem
 * - Stub: primary-blue gradient (#0e8ce9 to #026fc7), "Admit pass", roll number, and white "Launch kiosk" button
 * - Desktop: two semicircular notches on dashed line (top & bottom) in page background colour (#f6f9fe)
 * - Mobile: stub moves below with horizontal dashed line and no notches
 */
export default function AdmitTicket({
  exam,
  candidateRegNo = '23CS4021',
  onLaunchKiosk,
  onDownloadHallTicket,
  className = ''
}) {
  if (!exam) return null;

  const {
    subjectCode = 'CS602',
    subjectName = 'Operating Systems Internals - Mid-Semester Exam',
    date = 'Scheduled Today',
    time = '02:00 PM IST',
    durationMinutes = 45,
    totalMarks = 50,
    kioskEnabled = true,
    syllabus,
  } = exam;

  return (
    <div
      className={`relative flex flex-col md:flex-row bg-surface rounded-card border border-line overflow-hidden shadow-subtle hover:shadow-card-hover transition-all duration-200 ${className}`}
    >
      {/* Top Semicircular Notch (Desktop only, positioned on dashed seam) */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute right-[210px] lg:right-[240px] -top-2 w-4 h-4 rounded-full bg-page border border-line z-10 -translate-y-1/2"
      />

      {/* Bottom Semicircular Notch (Desktop only, positioned on dashed seam) */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute right-[210px] lg:right-[240px] -bottom-2 w-4 h-4 rounded-full bg-page border border-line z-10 translate-y-1/2"
      />

      {/* Main Ticket Area */}
      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
        <div>
          {/* Header row: Course Code Badge & Kiosk Indicator */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <Badge variant="blue" size="md">
                {subjectCode}
              </Badge>
              {kioskEnabled && (
                <Badge variant="neutral" size="sm" icon={ShieldCheck}>
                  Kiosk lockdown active
                </Badge>
              )}
            </div>
            <span className="text-xs font-medium text-brand-primary flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 stroke-[1.75]" />
              {date}
            </span>
          </div>

          {/* Title in Fraunces Serif */}
          <h3 className="font-serif text-lg sm:text-xl font-semibold text-ink leading-snug">
            {subjectName}
          </h3>

          {syllabus && (
            <p className="mt-1 text-xs text-ink-muted line-clamp-1">
              {syllabus}
            </p>
          )}
        </div>

        {/* Assessment Details & Time in Fraunces 2rem */}
        <div className="mt-4 pt-4 border-t border-line/70 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-0.5">
            <span className="text-[11px] text-ink-muted">Examination schedule</span>
            <div className="font-serif text-[1.85rem] sm:text-[2rem] font-semibold text-ink leading-none">
              {time}
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-ink-muted">
            <div className="text-right">
              <span className="block text-[11px] text-ink-faint">Duration</span>
              <span className="font-medium text-ink">{durationMinutes} mins</span>
            </div>
            <div className="w-px h-6 bg-line" />
            <div className="text-right">
              <span className="block text-[11px] text-ink-faint">Max marks</span>
              <span className="font-medium text-ink">{totalMarks} pts</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dashed Tear Line */}
      {/* Mobile: horizontal border; Desktop: vertical border */}
      <div className="border-b-2 md:border-b-0 md:border-r-2 border-dashed border-line relative" />

      {/* Stub: Primary-blue gradient (#0e8ce9 to #026fc7) */}
      <div className="md:w-[210px] lg:w-[240px] shrink-0 bg-brand-primary-gradient text-white p-5 flex flex-col justify-between items-center text-center">
        <div className="w-full">
          <div className="flex items-center justify-between md:justify-center gap-2">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-brand-sky">
              Admit pass
            </span>
          </div>
          <div className="mt-2 text-xs text-white/80">Candidate roll number</div>
          <div className="font-mono text-base font-bold tracking-wider text-white mt-0.5">
            {candidateRegNo}
          </div>
        </div>

        {/* White Launch Kiosk Button */}
        <div className="mt-4 w-full space-y-2">
          <button
            type="button"
            onClick={onLaunchKiosk}
            className="w-full py-2.5 px-3 rounded-control btn-white font-semibold text-xs sm:text-sm shadow-subtle hover:shadow-card-hover active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer min-h-[44px]"
          >
            <span className="text-[#026fc7] font-semibold">Launch kiosk</span>
            <ArrowRight className="w-4 h-4 stroke-[2.2] text-[#026fc7]" />
          </button>

          {onDownloadHallTicket && (
            <button
              type="button"
              onClick={onDownloadHallTicket}
              className="text-[11px] text-white/85 hover:text-white underline underline-offset-2 transition-colors flex items-center justify-center gap-1 mx-auto py-1"
            >
              <FileText className="w-3 h-3 stroke-[1.75]" />
              <span>Download hall ticket</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
