import React, { useState, useEffect } from 'react';
import { UPCOMING_EXAMS } from '../../data/mockData';
import HallTicketModal from './HallTicketModal';
import {
  Clock,
  Calendar,
  AlertCircle,
  ShieldAlert,
  ArrowRight,
  FileCheck2,
  Lock,
  Ticket
} from 'lucide-react';

export default function UpcomingExamsWidget({ onEnterKiosk }) {
  const [exams, setExams] = useState(UPCOMING_EXAMS);
  const [timeLefts, setTimeLefts] = useState({});
  const [isHallTicketOpen, setIsHallTicketOpen] = useState(false);

  // Countdown calculation hook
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
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900">Upcoming Examinations</h3>
            <p className="text-[11px] sm:text-xs text-slate-500">Proctored assessments and evaluations</p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsHallTicketOpen(true)}
            className="text-xs font-bold px-3 py-1.5 rounded-xl bg-academic-50 text-academic-700 hover:bg-academic-100 border border-academic-200 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>Download Hall Ticket</span>
          </button>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 hidden sm:flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" />
            Live Countdown
          </span>
        </div>
      </div>

      {/* Featured Exam Card with Live Countdown */}
      <div className="rounded-xl bg-gradient-to-br from-slate-900 via-navy-800 to-academic-950 text-white p-5 relative overflow-hidden shadow-md">
        {/* Subtle background ring */}
        <div className="absolute right-0 bottom-0 w-32 h-32 bg-academic-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-academic-500/20 text-academic-300 border border-academic-500/30 text-xs font-bold font-mono">
                {featuredExam.subjectCode}
              </span>
              <span className="text-xs font-medium text-slate-300">
                {featuredExam.date} • {featuredExam.time}
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold flex items-center gap-1">
              <ShieldAlert className="w-3 h-3 text-emerald-400" />
              Anti-Cheat Kiosk Enabled
            </span>
          </div>

          <div>
            <h4 className="text-base sm:text-lg font-bold text-white leading-tight">
              {featuredExam.subjectName}
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              Syllabus: {featuredExam.syllabus}
            </p>
          </div>

          {/* Real-time Countdown Display */}
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-3 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Time Remaining To Exam Hall Access
              </span>
              <div className="flex items-center gap-2 font-mono text-xl sm:text-2xl font-extrabold text-amber-400 mt-0.5">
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
                  <span className="text-amber-300">{featuredTime.seconds}</span>
                  <span className="text-[9px] font-sans text-slate-400 uppercase -mt-1 font-semibold">Secs</span>
                </div>
              </div>
            </div>

            {/* Enter Exam Hall Button */}
            <button
              onClick={() => onEnterKiosk && onEnterKiosk(featuredExam)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Enter Exam Hall (Kiosk)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Exam metadata pills */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
            <span>Duration: <strong className="text-white">{featuredExam.durationMinutes} Mins</strong></span>
            <span>Total Marks: <strong className="text-white">{featuredExam.totalMarks}</strong></span>
            <span>Format: <strong className="text-white">MCQs + Descriptive</strong></span>
            <span>Proctoring: <strong className="text-emerald-400">Strict Lock</strong></span>
          </div>
        </div>
      </div>

      {/* Secondary Upcoming Exam Item */}
      {exams[1] && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold font-mono text-academic-700 bg-academic-50 px-2 py-0.5 rounded border border-academic-200">
                {exams[1].subjectCode}
              </span>
              <span className="text-xs font-semibold text-slate-800">
                {exams[1].subjectName}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {exams[1].date} • {exams[1].totalQuestions} Questions • {exams[1].durationMinutes} Mins
            </p>
          </div>
          <button
            onClick={() => setIsHallTicketOpen(true)}
            className="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-white text-xs font-semibold text-slate-700 hover:text-academic-700 transition-colors self-start sm:self-auto cursor-pointer"
          >
            Preview Hall Ticket
          </button>
        </div>
      )}

      {/* Hall Ticket Document Modal */}
      <HallTicketModal
        isOpen={isHallTicketOpen}
        onClose={() => setIsHallTicketOpen(false)}
      />
    </div>
  );
}
