import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

function SelfDrawingCheckmark({ className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      className={`w-5 h-5 text-emerald-600 shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" className="opacity-20" />
      <motion.path
        d="M8 12.5l2.5 2.5L16 9.5"
        initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
      />
    </svg>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const shouldReduceMotion = useReducedMotion();

  const addToast = useCallback((message, type = 'info', duration = 3500) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);

    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full px-4 pointer-events-none pb-safe">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 8, scale: 0.96 }
              }
              transition={{
                duration: 0.22,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              className={`pointer-events-auto flex items-center gap-3 p-3.5 bg-surface rounded-control shadow-card-hover border transition-all text-xs font-medium leading-relaxed ${
                toast.type === 'success'
                  ? 'border-emerald-200 text-ink'
                  : toast.type === 'error'
                  ? 'border-rose-200 text-ink'
                  : toast.type === 'warning'
                  ? 'border-amber-200 text-ink'
                  : 'border-line text-ink'
              }`}
            >
              {toast.type === 'success' && <SelfDrawingCheckmark />}
              {toast.type === 'error' && (
                <div className="w-5 h-5 rounded-full bg-rose-50 text-live-text flex items-center justify-center shrink-0">
                  <AlertCircle className="w-4 h-4 stroke-[2]" />
                </div>
              )}
              {toast.type === 'warning' && (
                <div className="w-5 h-5 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <AlertCircle className="w-4 h-4 stroke-[2]" />
                </div>
              )}
              {toast.type === 'info' && (
                <div className="w-5 h-5 rounded-full bg-tint text-brand-primary flex items-center justify-center shrink-0">
                  <Info className="w-4 h-4 stroke-[2]" />
                </div>
              )}

              <div className="flex-1 text-ink font-semibold">
                {toast.message}
              </div>

              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="text-ink-faint hover:text-ink transition-colors p-1 rounded-control hover:bg-page cursor-pointer"
                aria-label="Dismiss toast"
              >
                <X className="w-3.5 h-3.5 stroke-[1.75]" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
