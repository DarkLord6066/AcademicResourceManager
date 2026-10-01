import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';

export default function Sheet({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-2xl',
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-end md:items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
          />

          {/* Dialog Container */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : window.innerWidth < 768
                ? { y: '100%', opacity: 1 }
                : { scale: 0.96, opacity: 0 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : window.innerWidth < 768
                ? { y: 0, opacity: 1 }
                : { scale: 1, opacity: 1 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : window.innerWidth < 768
                ? { y: '100%', opacity: 1 }
                : { scale: 0.96, opacity: 0 }
            }
            transition={{
              type: 'spring',
              damping: 30,
              stiffness: 350,
            }}
            drag={window.innerWidth < 768 ? 'y' : false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 100 || info.velocity.y > 400) {
                onClose();
              }
            }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full ${maxWidth} bg-white rounded-t-[26px] md:rounded-card border border-porcelain-border shadow-porcelain-lg overflow-hidden z-10 max-h-[90vh] md:max-h-[85vh] flex flex-col ${className}`}
          >
            {/* Mobile drag handle */}
            <div className="md:hidden flex items-center justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing">
              <div className="w-10 h-1 rounded-full bg-slate-300" />
            </div>

            {/* Header */}
            {title && (
              <div className="flex items-center justify-between border-b border-porcelain-divider px-5 py-4 shrink-0">
                <div className="min-w-0 pr-4">
                  <h3 className="text-base sm:text-lg font-bold text-porcelain-ink truncate">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="text-xs text-porcelain-muted mt-0.5 truncate">
                      {subtitle}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-control text-porcelain-faint hover:text-porcelain-ink hover:bg-porcelain-track/60 transition-colors shrink-0 cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
                  aria-label="Close dialog"
                >
                  <X className="w-4 h-4 stroke-[1.75]" />
                </button>
              </div>
            )}

            {/* Body */}
            <div className="p-5 sm:p-6 overflow-y-auto flex-1">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
