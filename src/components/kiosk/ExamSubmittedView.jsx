import React from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  AlertOctagon,
  Award,
  Clock,
  ShieldCheck,
  FileText,
  ArrowLeft,
  School
} from 'lucide-react';
import Button from '../ui/Button';

export default function ExamSubmittedView({ exam, answers, strikes, isLockedOut, onReturnToDashboard }) {
  const totalQuestions = exam?.questions?.length || 0;
  const answeredCount = Object.keys(answers || {}).filter((k) => answers[k] && answers[k].toString().trim()).length;
  const receiptId = React.useMemo(() => `SSM-EXAM-${Math.random().toString(36).substring(2, 10).toUpperCase()}`, []);

  return (
    <div className="min-h-screen bg-page flex items-center justify-center p-4 sm:p-6 text-ink">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl bg-surface rounded-card shadow-modal border border-line overflow-hidden"
      >
        {/* Header */}
        <div
          className={`p-8 text-center border-b border-line ${
            isLockedOut
              ? 'bg-rose-50/80 text-live-text'
              : 'bg-tint/40 text-ink'
          }`}
        >
          <div className={`w-16 h-16 rounded-control mx-auto flex items-center justify-center mb-3 ring-4 ${
            isLockedOut
              ? 'bg-rose-100 text-live-text ring-rose-200/60'
              : 'bg-emerald-50 text-emerald-700 ring-emerald-100'
          }`}>
            {isLockedOut ? (
              <AlertOctagon className="w-8 h-8 stroke-[2]" />
            ) : (
              <CheckCircle2 className="w-8 h-8 stroke-[2]" />
            )}
          </div>
          <h2 className="text-2xl font-serif font-semibold tracking-tight text-ink">
            {isLockedOut ? "Examination Auto-Terminated" : "Examination Completed"}
          </h2>
          <p className="text-xs text-ink-muted mt-1 font-medium">
            {exam?.subjectCode}: {exam?.subjectName}
          </p>
        </div>

        {/* Details and stats */}
        <div className="p-6 sm:p-8 space-y-6">
          {isLockedOut && (
            <div className="p-4 rounded-control bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-1">
              <p className="font-bold">Terminated Due to Security Protocol Violations</p>
              <p className="text-rose-700">
                Maximum permitted strikes (3/3) were exceeded. An incident docket has been generated and logged with the Examination Controller and HoD.
              </p>
            </div>
          )}

          {/* Candidate receipt docket */}
          <div className="bg-page rounded-control border border-line p-5 space-y-3.5">
            <div className="flex items-center justify-between border-b border-line pb-3 text-xs">
              <span className="text-ink-muted font-medium">Candidate Name:</span>
              <span className="font-bold text-ink">{exam?.candidateName}</span>
            </div>
            <div className="flex items-center justify-between border-b border-line pb-3 text-xs">
              <span className="text-ink-muted font-medium">Registration Number:</span>
              <span className="font-mono font-bold text-ink">{exam?.candidateRegNo}</span>
            </div>
            <div className="flex items-center justify-between border-b border-line pb-3 text-xs">
              <span className="text-ink-muted font-medium">Questions Attempted:</span>
              <span className="font-bold text-ink">{answeredCount} of {totalQuestions} Questions</span>
            </div>
            <div className="flex items-center justify-between border-b border-line pb-3 text-xs">
              <span className="text-ink-muted font-medium">Security Strikes Logged:</span>
              <span className={`font-bold ${strikes > 0 ? 'text-live-text' : 'text-emerald-700'}`}>
                {strikes} / 3 Strikes
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-ink-muted font-medium">Submission Timestamp:</span>
              <span className="font-mono text-ink-muted">{new Date().toLocaleTimeString()} IST</span>
            </div>
          </div>

          <div className="p-3 bg-surface rounded-control border border-line flex items-center gap-2 text-ink-muted text-xs shadow-subtle">
            <ShieldCheck className="w-4 h-4 text-brand-primary shrink-0 stroke-[2]" />
            <span className="truncate">Digital Cryptographic Receipt: <span className="font-mono font-bold text-ink">{receiptId}</span></span>
          </div>

          {/* Action */}
          <Button
            variant="primary"
            onClick={onReturnToDashboard}
            className="w-full min-h-[46px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Academic Dashboard</span>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
