import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, ShieldAlert, AlertOctagon, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

export default function AntiCheatModal({ isOpen, strikeCount, maxStrikes = 3, reason, onDismiss }) {
  const isFinalStrike = strikeCount >= maxStrikes;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* White and Blue Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-brand-deep/50 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-surface rounded-card shadow-modal border border-line overflow-hidden z-10"
          >
            {/* Warning Header */}
            <div className={`p-6 text-center border-b border-line ${
              isFinalStrike ? 'bg-rose-50/80' : 'bg-amber-50/70'
            }`}>
              <div className={`w-14 h-14 rounded-control mx-auto flex items-center justify-center mb-3 ring-4 ${
                isFinalStrike
                  ? 'bg-rose-100 text-live-text ring-rose-200/60'
                  : 'bg-amber-100 text-amber-800 ring-amber-200/50'
              }`}>
                {isFinalStrike ? (
                  <AlertOctagon className="w-7 h-7 stroke-[2]" />
                ) : (
                  <AlertTriangle className="w-7 h-7 stroke-[2]" />
                )}
              </div>
              <h3 className="text-xl font-serif font-semibold tracking-tight text-ink">
                {isFinalStrike ? "Examination Locked" : "Academic Integrity Notice"}
              </h3>
              <p className="text-xs text-ink-muted mt-1 font-medium">
                SSM Anti-Cheat Examination Kiosk Guard
              </p>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5">
              {/* Strike Counter Box */}
              <div className="p-4 rounded-control bg-page border border-line text-center space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                  Integrity Strike Record
                </span>
                <div className="flex items-center justify-center gap-3">
                  <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                    isFinalStrike ? 'text-live-text' : 'text-ink'
                  }`}>
                    {strikeCount} <span className="text-sm font-semibold text-ink-faint">/ {maxStrikes}</span>
                  </span>
                </div>
                <div className="flex items-center justify-center gap-2 pt-1">
                  {[...Array(maxStrikes)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-3.5 h-3.5 rounded-full border transition-all ${
                        i < strikeCount
                          ? 'bg-live border-rose-700 ring-2 ring-rose-200'
                          : 'bg-white border-line'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Reason Alert Message */}
              <div className="space-y-2 text-xs text-ink-muted leading-relaxed bg-page p-4 rounded-control border border-line">
                <p className="font-bold text-ink flex items-center gap-1.5 text-sm">
                  <ShieldAlert className="w-4 h-4 text-live-text shrink-0 stroke-[2]" />
                  <span>Violation: {reason || "Window focus lost / shortcut key intercepted."}</span>
                </p>
                <p className="text-ink-muted">
                  Switching browser tabs, leaving the examination window, minimizing the kiosk, or attempting shortcut combinations (e.g. Escape, Alt+Tab) violates SSM Polytechnic examination protocols.
                </p>
                {!isFinalStrike && (
                  <p className="font-medium text-ink pt-1">
                    Notice: Accumulating <span className="text-live-text font-bold underline">3 strikes</span> automatically terminates and submits your examination with an academic misconduct incident report.
                  </p>
                )}
              </div>

              {/* Action */}
              <div className="pt-2">
                {isFinalStrike ? (
                  <Button
                    variant="primary"
                    onClick={onDismiss}
                    className="w-full !bg-brand-deep hover:!bg-slate-900 text-white min-h-[46px]"
                  >
                    <span>Proceed to Final Submission</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    onClick={onDismiss}
                    className="w-full min-h-[46px]"
                  >
                    <span>I Acknowledge & Resume Examination</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
