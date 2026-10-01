import React, { useState, useEffect } from 'react';
import { UPCOMING_EXAMS } from '../../data/mockData';
import HallTicketModal from './HallTicketModal';
import Button from '../ui/Button';
import {
  Clock,
  Calendar,
  ShieldAlert,
  ArrowRight,
  Ticket,
  Lock
} from 'lucide-react';

export default function UpcomingExamsWidget({ onEnterKiosk }) {
  const [exams, setExams] = useState(UPCOMING_EXAMS);
  const [timeLefts, setTimeLefts] = useState({});
  const [isHallTicketOpen, setIsHallTicketOpen] = useState(false);

  // Real-time countdown calculation
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = Date.now();
      const updated = {};

      exams.forEach((exam) => {
        const diff = Math.max(0, exam.targetTimestamp - now);
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        updated[exam.id] = {
          raw: diff,
          hours: String(hours).padStart(2, '0'),
          minutes: String(minutes).padStart(2, '0'),
          seconds: String(seconds).padStart(2, '0')
        };
      });

      setTimeLefts(updated);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [exams]);

  const featuredExam = exams[0];
  const featuredTime = timeLefts[featuredExam.id] || { hours: '01', minutes: '45', seconds: '30' };

  return (
    <div className="bg-white rounded-card border border-porcelain-border shadow-porcelain p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-porcelain-divider pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-control bg-porcelain-warn-surface border border-porcelain-warn-border text-porcelain-warn flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4 stroke-[1.75]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-porcelain-ink">Upcoming Examinations</h3>
            <p className="text-xs text-porcelain-muted">Proctored assessments with automated lockouts.</p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setIsHallTicketOpen(true)}
            className="text-xs font-semibold px-3 py-1.5 rounded-control bg-white hover:bg-porcelain-bg-from text-porcelain-ink border border-porcelain-border flex items-center gap-1.5 transition-colors cursor-pointer min-h-[38px]"
          >
            <Ticket className="w-3.5 h-3.5 stroke-[1.75]" />
            <span>Official Hall Ticket</span>
          </button>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-porcelain-warn-surface text-porcelain-warn border border-porcelain-warn-border hidden sm:flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-porcelain-warn animate-pulse" />
            Live Countdown
          </span>
        </div>
      </div>

      {/* Featured Exam Card with Live Countdown */}
      <div className="rounded-card bg-porcelain-ink text-white p-5 sm:p-6 relative overflow-hidden shadow-porcelain-md">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-chip bg-white/10 text-white font-mono text-xs font-bold border border-white/10">
                {featuredExam.subjectCode}
              </span>
              <span className="text-xs text-slate-300">
                {featuredExam.date} • {featuredExam.time}
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 text-[11px] font-semibold flex items-center gap-1">
              <ShieldAlert className="w-3 h-3 text-emerald-400 stroke-[1.75]" />
              Anti-Cheat Kiosk Active
            </span>
          </div>

          <div>
            <h4 className="text-base sm:text-xl font-extrabold text-white leading-tight">
              {featuredExam.subjectName}
            </h4>
            <p className="text-xs text-slate-300 mt-1">
              Syllabus: {featuredExam.syllabus}
            </p>
          </div>

          {/* Real-time Countdown Box */}
          <div className="bg-white/5 backdrop-blur-xs rounded-control p-3.5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Time Remaining To Exam Hall Access
              </span>
              <div className="flex items-center gap-2 font-mono text-xl sm:text-2xl font-extrabold text-amber-300 mt-0.5">
                <div className="flex flex-col items-center">
                  <span>{featuredTime.hours}</span>
                  <span className="text-[9px] font-sans text-slate-400 uppercase -mt-1 font-semibold">Hours</span>
                </div>
                <span className="text-slate-500 -mt-2">:</span>
                <div className="flex flex-col items-center">
                  <span>{featuredTime.minutes}</span>
                  <span className="text-[9px] font-sans text-slate-400 uppercase -mt-1 font-semibold">Mins</span>
                </div>
                <span className="text-slate-500 -mt-2">:</span>
                <div className="flex flex-col items-center">
                  <span className="text-amber-200">{featuredTime.seconds}</span>
                  <span className="text-[9px] font-sans text-slate-400 uppercase -mt-1 font-semibold">Secs</span>
                </div>
              </div>
            </div>

            {/* Enter Exam Hall Button */}
            <button
              type="button"
              onClick={() => onEnterKiosk && onEnterKiosk(featuredExam)}
              className="px-4 py-2.5 rounded-control bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
            >
              <Lock className="w-3.5 h-3.5 stroke-[2]" />
              <span>Enter Exam Hall (Kiosk)</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
            </button>
          </div>

          {/* Exam metadata pills */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 pt-1">
            <span>Duration: <strong className="text-white">{featuredExam.durationMinutes} mins</strong></span>
            <span className="text-slate-600">•</span>
            <span>Marks: <strong className="text-white">{featuredExam.totalMarks}</strong></span>
            <span className="text-slate-600">•</span>
            <span>Format: <strong className="text-white">MCQs + Descriptive</strong></span>
          </div>
        </div>
      </div>

      {/* Secondary Exam Row */}
      {exams[1] && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-control bg-porcelain-bg-from border border-porcelain-border gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold font-mono text-porcelain-ink bg-white px-2 py-0.5 rounded-chip border border-porcelain-border">
                {exams[1].subjectCode}
              </span>
              <span className="text-xs font-semibold text-porcelain-ink">
                {exams[1].subjectName}
              </span>
            </div>
            <p className="text-xs text-porcelain-muted">
              {exams[1].date} • {exams[1].totalQuestions} Questions • {exams[1].durationMinutes} Mins
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsHallTicketOpen(true)}
            className="px-3 py-1.5 rounded-control border border-porcelain-border bg-white hover:bg-porcelain-bg-from text-xs font-semibold text-porcelain-ink transition-colors self-start sm:self-auto cursor-pointer min-h-[36px]"
          >
            Preview Hall Ticket
          </button>
        </div>
      )}

      {/* Hall Ticket Modal */}
      <HallTicketModal
        isOpen={isHallTicketOpen}
        onClose={() => setIsHallTicketOpen(false)}
      />
    </div>
  );
}
