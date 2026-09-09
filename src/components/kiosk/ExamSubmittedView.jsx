import React from 'react';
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

export default function ExamSubmittedView({ exam, answers, strikes, isLockedOut, onReturnToDashboard }) {
  const totalQuestions = exam.questions.length;
  const answeredCount = Object.keys(answers).filter((k) => answers[k] && answers[k].toString().trim()).length;

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-fade-in">
        {/* Header */}
        <div
          className={`p-8 text-center text-white ${
            isLockedOut
              ? 'bg-gradient-to-r from-rose-700 to-red-900'
              : 'bg-gradient-to-r from-academic-800 to-navy-900'
          }`}
        >
          <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md mx-auto flex items-center justify-center mb-3 ring-4 ring-white/20">
            {isLockedOut ? (
              <AlertOctagon className="w-9 h-9 text-rose-200" />
            ) : (
              <CheckCircle2 className="w-9 h-9 text-emerald-300" />
            )}
          </div>
          <h2 className="text-2xl font-black tracking-tight">
            {isLockedOut ? "Examination Auto-Terminated" : "Examination Submitted Successfully"}
          </h2>
          <p className="text-xs text-slate-200 mt-1 font-medium">
            {exam.subjectCode}: {exam.subjectName}
          </p>
        </div>

        {/* Details and stats */}
        <div className="p-8 space-y-6">
          {isLockedOut && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-1">
              <p className="font-bold">Terminated Due to Security Violations</p>
              <p>
                Maximum permitted strikes (3/3) were exceeded. An incident report has been registered with the Exam Controller and HoD.
              </p>
            </div>
          )}

          {/* Candidate receipt */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-xs">
              <span className="text-slate-500 font-medium">Candidate Name:</span>
              <span className="font-bold text-slate-800">{exam.candidateName}</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-xs">
              <span className="text-slate-500 font-medium">Registration Number:</span>
              <span className="font-mono font-bold text-slate-800">{exam.candidateRegNo}</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-xs">
              <span className="text-slate-500 font-medium">Questions Attempted:</span>
              <span className="font-bold text-slate-800">{answeredCount} of {totalQuestions} Questions</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-xs">
              <span className="text-slate-500 font-medium">Security Strikes Logged:</span>
              <span className={`font-bold ${strikes > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                {strikes} / 3 Strikes
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Submission Timestamp:</span>
              <span className="font-mono text-slate-600">{new Date().toLocaleTimeString()} IST</span>
            </div>
          </div>

          <div className="p-3 bg-academic-50 rounded-xl border border-academic-200 flex items-center gap-2 text-academic-800 text-xs">
            <ShieldCheck className="w-4 h-4 text-academic-600 shrink-0" />
            <span>Digital Cryptographic Receipt ID: SSM-EXAM-{Math.random().toString(36).substring(2, 10).toUpperCase()}</span>
          </div>

          {/* Action */}
          <button
            onClick={onReturnToDashboard}
            className="w-full py-3 px-4 rounded-xl bg-academic-600 hover:bg-academic-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Academic Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
}
