import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { COURSES, INITIAL_RESOURCES } from '../../data/mockData';
import JoinLiveClassBanner from './JoinLiveClassBanner';
import UpcomingExamsWidget from './UpcomingExamsWidget';
import RecentResourcesGrid from './RecentResourcesGrid';
import PaperStack from '../ui/PaperStack';
import AnimatedNumber from '../ui/AnimatedNumber';
import Modal from '../common/Modal';
import Button from '../ui/Button';
import {
  BookOpen,
  Video,
  FileSpreadsheet,
  Settings,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Download,
  ArrowRight
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

export default function StudentDashboard({ onEnterKiosk, searchQuery }) {
  const { currentUser, college, setActiveTab } = useAuth();
  const shouldReduceMotion = useReducedMotion();
  const [readingModalResource, setReadingModalResource] = useState(null);

  // Time-aware greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const handleScrollToSection = (sectionId) => {
    setActiveTab(sectionId);
    const element = document.getElementById(`section-${sectionId}`);
    if (element) {
      const navOffset = 76;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + (window.pageYOffset || document.documentElement.scrollTop || 0) - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleResumeReading = () => {
    // Open the preview for the active continuing resource
    const activeRes = INITIAL_RESOURCES.find(r => r.subjectCode === 'CS602') || INITIAL_RESOURCES[0];
    setReadingModalResource(activeRes);
  };

  return (
    <div className="space-y-12 pb-20">
      {/* 
        =========================================================
        SECTION 1: HOME (Greeting, PaperStack Hero & Resources)
        =========================================================
      */}
      <section id="section-home" className="space-y-8 scroll-mt-24">
        {/* Page Entrance: Greeting headline & context line (fades and rises once) */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="space-y-2 border-b border-porcelain-divider pb-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-porcelain-ink tracking-tight">
              {getGreeting()}, {currentUser?.name?.split(' ')[0] || 'Student'}.
            </h1>
            <span className="text-xs font-semibold text-porcelain-muted">
              Roll No: <span className="font-mono text-porcelain-ink">{currentUser?.regNo}</span>
            </span>
          </div>

          <p className="text-xs sm:text-sm text-porcelain-muted leading-relaxed">
            Your next assessment is <strong className="text-porcelain-ink font-semibold">CS602: Operating Systems Internals</strong> scheduled today at 2:00 PM in Anti-Cheat Kiosk Mode.
          </p>

          {/* Quiet Metric Summary Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <div className="px-3 py-1 rounded-full bg-white border border-porcelain-border text-xs text-porcelain-muted shadow-xs flex items-center gap-1.5">
              <span>Attendance:</span>
              <strong className="text-porcelain-success font-bold font-mono">
                <AnimatedNumber value={94.2} decimals={1} suffix="%" />
              </strong>
            </div>

            <div className="px-3 py-1 rounded-full bg-white border border-porcelain-border text-xs text-porcelain-muted shadow-xs flex items-center gap-1.5">
              <span>CGPA:</span>
              <strong className="text-porcelain-accent font-bold font-mono">
                <AnimatedNumber value={8.72} decimals={2} />
              </strong>
            </div>

            <button
              type="button"
              onClick={() => handleScrollToSection('courses')}
              className="px-3 py-1 rounded-full bg-porcelain-track/80 hover:bg-porcelain-track text-xs text-porcelain-ink font-semibold border border-porcelain-border transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>5 Active Courses</span>
              <span className="text-[10px] text-porcelain-faint">↓</span>
            </button>
          </div>
        </motion.div>

        {/* 
          Two-Column Layout on Desktop (Stacked on Mobile):
          Left: PaperStack ("Continue reading" hero)
          Right: Recent or Recommended Resources List
        */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Column: Continue Reading Hero with PaperStack */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-bold uppercase tracking-wider text-porcelain-faint">
                Active Study Session
              </span>
              <span className="text-[11px] text-porcelain-muted">Unit 4 Courseware</span>
            </div>

            <PaperStack
              subjectCode="CS602"
              subjectName="Operating Systems Internals"
              title="Unit 4: Memory Management & Paging Comprehensive Notes"
              totalPages={32}
              currentPage={23}
              unit="Unit 4"
              author="Dr. K. Senthil Nathan"
              onResumeReading={handleResumeReading}
            />
          </div>

          {/* Right Column: Recent Resources List */}
          <div className="lg:col-span-7">
            <RecentResourcesGrid searchQuery={searchQuery} />
          </div>
        </motion.div>
      </section>

      {/* 
        =========================================================
        SECTION 2: COURSES (Enrolled Curriculum, Credits, Faculty)
        =========================================================
      */}
      <section id="section-courses" className="space-y-4 scroll-mt-24">
        <div className="bg-white p-5 sm:p-6 rounded-card border border-porcelain-border shadow-porcelain flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-control bg-porcelain-track border border-porcelain-border text-porcelain-accent flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4 stroke-[1.75]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-porcelain-ink">
                Enrolled Courses & Curricula (Semester VI)
              </h3>
              <p className="text-xs text-porcelain-muted">
                Official syllabus registered under {college.name} Academic Council.
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-porcelain-track text-porcelain-muted border border-porcelain-border self-start sm:self-auto">
            {COURSES.length} Registered Subjects
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COURSES.map((c) => (
            <div
              key={c.id}
              className="p-5 bg-white rounded-card border border-porcelain-border shadow-porcelain hover:shadow-porcelain-md transition-all flex flex-col justify-between space-y-4 group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-porcelain-ink bg-porcelain-track px-2 py-0.5 rounded-chip">
                    {c.id}
                  </span>
                  <span className="text-xs text-porcelain-muted font-medium">{c.credits} Credits</span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-porcelain-ink group-hover:text-porcelain-accent transition-colors leading-snug">
                  {c.name}
                </h4>
                <p className="text-xs text-porcelain-muted mt-1">
                  Faculty: <strong className="text-porcelain-ink font-semibold">{c.faculty}</strong>
                </p>
              </div>

              <div className="pt-3 border-t border-porcelain-divider flex items-center justify-between text-xs">
                <span className="text-porcelain-success font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 stroke-[1.75]" /> 95% Attendance
                </span>
                <button
                  type="button"
                  onClick={() => handleScrollToSection('home')}
                  className="text-porcelain-accent font-semibold hover:underline cursor-pointer"
                >
                  Notes & Materials ↑
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 3: LIVE CLASSES (WebRTC Virtual Classroom)
        =========================================================
      */}
      <section id="section-live" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 px-1">
          <div className="p-1 rounded-control bg-rose-50 text-rose-700">
            <Video className="w-4 h-4 stroke-[1.75]" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-porcelain-ink">
            Live Virtual Classroom & Lectures
          </h3>
        </div>

        <JoinLiveClassBanner />
      </section>

      {/* 
        =========================================================
        SECTION 4: EXAMS (Upcoming Assessments & Hall Ticket Kiosk)
        =========================================================
      */}
      <section id="section-exams" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 px-1">
          <div className="p-1 rounded-control bg-amber-50 text-amber-700">
            <FileSpreadsheet className="w-4 h-4 stroke-[1.75]" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-porcelain-ink">
            Examinations & Proctored Kiosk Entry
          </h3>
        </div>

        <UpcomingExamsWidget onEnterKiosk={onEnterKiosk} />
      </section>

      {/* 
        =========================================================
        SECTION 5: SETTINGS & ACCOUNT PREFERENCES
        =========================================================
      */}
      <section id="section-settings" className="space-y-4 scroll-mt-24">
        <div className="bg-white p-5 sm:p-6 rounded-card border border-porcelain-border shadow-porcelain space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-control bg-porcelain-track border border-porcelain-border text-porcelain-muted flex items-center justify-center shrink-0">
              <Settings className="w-4 h-4 stroke-[1.75]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-porcelain-ink">Student Identity & Security Credentials</h3>
              <p className="text-xs text-porcelain-muted">Institutional Single Sign-On credentials and hall ticket bindings.</p>
            </div>
          </div>

          <div className="p-4 rounded-control bg-porcelain-bg-from border border-porcelain-border text-xs space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-porcelain-muted">Institutional Email Binding:</span>
              <strong className="font-mono text-porcelain-ink">{currentUser?.email}</strong>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-porcelain-muted">SSO Security Certificate:</span>
              <span className="font-mono text-porcelain-success font-bold">AICTE-SSM-TN-BOUND-VALID</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-porcelain-muted">Proctored Hall Ticket Status:</span>
              <span className="text-porcelain-accent font-bold">Generated & Verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Continue Reading Document Modal */}
      <Modal
        isOpen={!!readingModalResource}
        onClose={() => setReadingModalResource(null)}
        title={readingModalResource?.title || "Course Reader"}
        maxWidth="max-w-3xl"
      >
        {readingModalResource && (
          <div className="space-y-4">
            <div className="p-4 rounded-control bg-porcelain-bg-from border border-porcelain-border flex items-center justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-porcelain-ink">{readingModalResource.subjectCode}</span>
                <p className="text-xs text-porcelain-muted mt-0.5">{readingModalResource.uploadedBy}</p>
              </div>
              <Button
                variant="primary"
                size="sm"
                icon={Download}
                onClick={() => setReadingModalResource(null)}
              >
                Download PDF
              </Button>
            </div>
            <div className="p-6 rounded-card bg-white border border-porcelain-border shadow-xs text-center space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-porcelain-faint">
                Course Reader Mode • Page 23 of 32
              </span>
              <p className="text-sm text-porcelain-ink leading-relaxed">
                Reading Chapter 4: Paging Architecture & Multi-Level Page Tables. Memory management unit (MMU) address translation algorithms.
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
