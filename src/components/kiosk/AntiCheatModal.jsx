import React from 'react';
import { AlertTriangle, ShieldAlert, AlertOctagon, ArrowRight } from 'lucide-react';

export default function AntiCheatModal({ isOpen, strikeCount, maxStrikes = 3, reason, onDismiss }) {
  if (!isOpen) return null;

  const isFinalStrike = strikeCount >= maxStrikes;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Heavy dark red/slate backdrop to demand complete attention */}
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity" />

      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border-2 border-rose-500 overflow-hidden z-10 animate-fade-in">
        {/* Urgent Warning Header Banner */}
        <div className="bg-gradient-to-r from-rose-600 via-rose-700 to-red-800 p-6 text-white text-center">
          <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md mx-auto flex items-center justify-center mb-3 ring-4 ring-white/20">
            {isFinalStrike ? (
              <AlertOctagon className="w-8 h-8 text-white animate-bounce" />
            ) : (
              <AlertTriangle className="w-8 h-8 text-amber-200 animate-pulse" />
            )}
          </div>
          <h3 className="text-xl font-black tracking-tight text-white uppercase">
            {isFinalStrike ? "Examination Locked - Violation Threshold Reached" : "Academic Integrity Warning"}
          </h3>
          <p className="text-xs text-rose-100 mt-1 font-medium">
            SSM Anti-Cheat Examination Kiosk Guard
          </p>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5">
          {/* Strike Counter Box */}
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-center space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
              Integrity Warning Status
            </span>
            <div className="flex items-center justify-center gap-3">
              <span className="text-2xl sm:text-3xl font-black text-rose-600">
                Strikes: {strikeCount} / {maxStrikes}
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 pt-1">
              {[...Array(maxStrikes)].map((_, i) => (
                <div
                  key={i}
                  className={`w-3.5 h-3.5 rounded-full border-2 transition-all ${
                    i < strikeCount
                      ? 'bg-rose-600 border-rose-700 ring-2 ring-rose-300'
                      : 'bg-slate-200 border-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Reason Alert Message (Requirement 4.5) */}
          <div className="space-y-2 text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
            <p className="font-bold text-rose-700 flex items-center gap-1.5 text-sm">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Warning: {reason || "Tab switching detected. 1 Strike recorded."}</span>
            </p>
            <p className="text-slate-600">
              Switching browser tabs, leaving the examination window, minimizing the kiosk, or pressing shortcut keys (e.g. Escape, Alt+Tab) violates SSM Polytechnic examination protocols.
            </p>
            {!isFinalStrike && (
              <p className="font-semibold text-slate-800 pt-1">
                Notice: If you accumulate <span className="text-rose-600 underline">3 strikes</span>, your examination session will be automatically terminated and submitted with an academic misconduct report.
              </p>
            )}
          </div>

          {/* Action */}
          <div className="pt-2">
            {isFinalStrike ? (
              <button
                onClick={onDismiss}
                className="w-full py-3.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Final Submission</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={onDismiss}
                className="w-full py-3.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-lg shadow-rose-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>I Acknowledge & Resume Examination</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
