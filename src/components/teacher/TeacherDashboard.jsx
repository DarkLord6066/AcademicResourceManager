import React from 'react';
import { useAuth } from '../../context/AuthContext';
import FileUploadZone from './FileUploadZone';
import CreateExamForm from './CreateExamForm';
import ExamSubmissionsView from './ExamSubmissionsView';
import LiveStreamStudio from './LiveStreamStudio';
import AnimatedNumber from '../ui/AnimatedNumber';
import Badge from '../ui/Badge';
import { ShieldCheck, BookOpen, FileSpreadsheet, Radio, UploadCloud } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

export default function TeacherDashboard({ onResourceAdded, onPreviewKiosk, activeSection = 'all' }) {
  const { currentUser, college } = useAuth();
  const shouldReduceMotion = useReducedMotion();

  const showHeader = activeSection === 'all' || activeSection === 'overview';
  const showUpload = activeSection === 'all' || activeSection === 'upload';
  const showExamBuilder = activeSection === 'all' || activeSection === 'create-exam' || activeSection === 'builder';
  const showGrading = activeSection === 'all' || activeSection === 'submissions' || activeSection === 'grading';
  const showStudio = activeSection === 'all' || activeSection === 'live-studio' || activeSection === 'studio';

  return (
    <div className="space-y-8 pb-12">
      {/* Faculty Welcome Header */}
      {showHeader && (
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface rounded-card border border-line p-5 sm:p-6 shadow-subtle"
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-serif font-semibold text-ink tracking-tight">
                Faculty Workspace • {currentUser?.name}
              </h2>
              <span className="px-2.5 py-0.5 rounded-badge text-[11px] font-medium bg-tint text-brand-primary border border-brand-sky/40 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 stroke-[1.75]" />
                Verified Faculty
              </span>
            </div>
            <p className="text-xs text-ink-muted">
              {currentUser?.designation} • {currentUser?.department} • {college.name}
            </p>
          </div>

          {/* Quick Faculty Metric Cards */}
          <div className="grid grid-cols-3 gap-2.5 w-full sm:w-auto">
            <div className="px-3.5 py-2 rounded-control bg-page border border-line text-center min-w-[90px]">
              <span className="text-[10px] font-medium text-ink-muted block">Enrolled</span>
              <p className="text-sm font-semibold text-ink mt-0.5 font-mono">
                <AnimatedNumber value={128} suffix=" total" />
              </p>
            </div>
            <div className="px-3.5 py-2 rounded-control bg-page border border-line text-center min-w-[90px]">
              <span className="text-[10px] font-medium text-ink-muted block">Notes</span>
              <p className="text-sm font-semibold text-brand-primary mt-0.5 font-mono">
                <AnimatedNumber value={18} suffix=" files" />
              </p>
            </div>
            <div className="px-3.5 py-2 rounded-control bg-page border border-line text-center min-w-[90px]">
              <span className="text-[10px] font-medium text-ink-muted block">Exams</span>
              <p className="text-sm font-semibold text-emerald-700 mt-0.5 font-mono">
                <AnimatedNumber value={3} suffix=" active" />
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Start Live Stream Button & Studio */}
      {showStudio && <LiveStreamStudio />}

      {/* File Upload Zone (Drag-and-Drop) */}
      {showUpload && <FileUploadZone onResourceAdded={onResourceAdded} />}

      {/* Create Exam Form with Anti-Cheat Toggle */}
      {showExamBuilder && <CreateExamForm onPreviewKiosk={onPreviewKiosk} />}

      {/* Candidate Submissions & Grading Console */}
      {showGrading && <ExamSubmissionsView />}
    </div>
  );
}

