import React, { useState, useEffect, useRef, useCallback } from 'react';
import { KIOSK_EXAM_DATA } from '../../data/mockData';
import AntiCheatModal from './AntiCheatModal';
import ExamSubmittedView from './ExamSubmittedView';
import Modal from '../common/Modal';
import Button from '../ui/Button';
import {
  Clock,
  AlertTriangle,
  ShieldAlert,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Maximize,
  Minimize,
  RotateCcw,
  FolderLock
} from 'lucide-react';

export default function ExamKioskView({ exam = KIOSK_EXAM_DATA, onExitKiosk }) {
  // Guaranteed questions array
  const questions = (exam && Array.isArray(exam.questions) && exam.questions.length > 0)
    ? exam.questions
    : KIOSK_EXAM_DATA.questions;

  // Current question index (0-indexed)
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);

  // Student answers mapping: { [questionId]: answerValue }
  const [answers, setAnswers] = useState({
    1: 'B',
    5: '1. Mutual Exclusion: Resources cannot be shared.\n2. Hold and Wait: A process holds a resource while waiting for another.\n3. No Preemption: Resources cannot be forcibly taken.\n4. Circular Wait: A closed chain of processes each waiting for resource held by next.'
  });

  // Questions marked for review: Set of question IDs
  const [markedForReview, setMarkedForReview] = useState(new Set());

  // Countdown timer locked top right
  const initialSeconds = exam?.totalDurationSeconds || (exam?.durationMinutes ? exam.durationMinutes * 60 : 2700);
  const [secondsRemaining, setSecondsRemaining] = useState(initialSeconds);

  // Warning Counter (Strikes: 0/3)
  const [strikes, setStrikes] = useState(0);
  const maxStrikes = exam?.maxAllowedStrikes || 3;

  // Alert modal simulating tab switch / Escape key
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [violationReason, setViolationReason] = useState('');
  const [showConfirmSubmitModal, setShowConfirmSubmitModal] = useState(false);

  // Submission state
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLockedOut, setIsLockedOut] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Ref to prevent double-firing of events
  const isHandlingViolationRef = useRef(false);

  // Handle a security violation
  const recordViolation = useCallback((reason) => {
    if (isSubmitted || isLockedOut || isHandlingViolationRef.current) return;

    isHandlingViolationRef.current = true;
    setStrikes((prevStrikes) => {
      const newStrikes = prevStrikes + 1;
      setViolationReason(reason);
      setShowWarningModal(true);

      if (newStrikes >= maxStrikes) {
        setIsLockedOut(true);
      }
      return newStrikes;
    });

    setTimeout(() => {
      isHandlingViolationRef.current = false;
    }, 1200);
  }, [isSubmitted, isLockedOut, maxStrikes]);

  // Real browser anti-cheat event listeners with grace period
  useEffect(() => {
    let isReady = false;
    const graceTimer = setTimeout(() => {
      isReady = true;
    }, 2500);

    const handleVisibilityChange = () => {
      if (document.hidden && isReady) {
        recordViolation("Tab switching detected. 1 Strike recorded.");
      }
    };

    const handleWindowBlur = () => {
      if (isReady && !showWarningModal && !isSubmitted && !isLockedOut && !showConfirmSubmitModal) {
        if (!document.hasFocus()) {
          recordViolation("Window blur / Application switch detected. 1 Strike recorded.");
        }
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isReady) {
        e.preventDefault();
        recordViolation("Escape key press detected. Exiting examination lockdown is prohibited.");
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(graceTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [recordViolation, showWarningModal, isSubmitted, isLockedOut, showConfirmSubmitModal]);

  // Countdown timer effect
  useEffect(() => {
    if (isSubmitted || isLockedOut) return;

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isSubmitted, isLockedOut]);

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
      }
    }
  };

  const handleDismissWarning = () => {
    setShowWarningModal(false);
    if (strikes >= maxStrikes) {
      setIsSubmitted(true);
    }
  };

  const handleSubmitExam = () => {
    setShowConfirmSubmitModal(false);
    setIsSubmitted(true);
  };

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const safeIdx = Math.min(Math.max(0, currentQuestionIdx), questions.length - 1);
  const currentQ = questions[safeIdx] || questions[0];
  const isMcq = currentQ?.type === 'mcq';
  const currentAnswer = currentQ ? (answers[currentQ.id] || '') : '';
  const isCurrentMarked = currentQ ? markedForReview.has(currentQ.id) : false;

  const toggleMarkForReview = (qId) => {
    setMarkedForReview((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  const getWordCount = (text) => {
    if (!text || typeof text !== 'string') return 0;
    return text.trim().split(/\s+/).filter(Boolean).length;
  };

  // If submitted or locked out, render the receipt view
  if (isSubmitted) {
    return (
      <ExamSubmittedView
        exam={{ ...exam, questions }}
        answers={answers}
        strikes={strikes}
        isLockedOut={isLockedOut}
        onReturnToDashboard={onExitKiosk}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-page flex flex-col overflow-hidden select-none font-sans">
      {/* 
        Locked Status Top Bar (Full-Screen Proctored Lockdown)
      */}
      <header className="shrink-0 bg-brand-deep text-white border-b border-brand-deep/80 px-3.5 sm:px-6 py-2.5 sm:py-3 shadow-subtle">
        {/* Desktop / Tablet View */}
        <div className="hidden sm:flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-control bg-brand-primary flex items-center justify-center text-white shrink-0 shadow-xs">
              <FolderLock className="w-4 h-4 stroke-[2]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-serif font-semibold text-sm tracking-tight text-white truncate">
                  {exam?.subjectCode || "CS602"}: {exam?.subjectName || "Operating Systems Internals"}
                </span>
                <span className="shrink-0 px-2 py-0.5 rounded-badge text-[10px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Kiosk Lockdown Active
                </span>
              </div>
              <p className="text-xs text-brand-sky/80 truncate">
                Candidate: <strong className="text-white">{exam?.candidateName || "Arun Kumar"}</strong> ({exam?.candidateRegNo || "23CS4021"})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Warning Counter */}
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-control border transition-all ${
                strikes === 0
                  ? 'bg-white/10 border-white/20 text-white'
                  : strikes === 1
                  ? 'bg-amber-950/80 border-amber-500 text-amber-300 animate-pulse'
                  : 'bg-rose-950/90 border-rose-500 text-rose-300 animate-bounce'
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-amber-300 stroke-[1.75]" />
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-white/70 font-medium">
                  Warnings:
                </span>
                <span className="text-xs sm:text-sm font-semibold font-mono">
                  {strikes}/{maxStrikes} Strikes
                </span>
              </div>

              {/* Visual Dots */}
              <div className="flex items-center gap-1 ml-1">
                {[...Array(maxStrikes)].map((_, i) => (
                  <span
                    key={i}
                    className={`w-2 h-2 rounded-full ${
                      i < strikes ? 'bg-rose-400' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Locked Countdown Timer */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-control bg-white/10 border border-white/20 text-amber-300 font-mono shadow-inner">
              <Clock className="w-4 h-4 stroke-[1.75]" />
              <div className="flex flex-col text-right leading-none">
                <span className="text-[9px] uppercase font-sans text-white/70 font-medium">
                  Time Remaining
                </span>
                <span className="text-sm sm:text-base font-semibold mt-0.5">
                  {formatTime(secondsRemaining)}
                </span>
              </div>
            </div>

            {/* Fullscreen Button */}
            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-2 rounded-control bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/20 cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
              title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
            >
              {isFullscreen ? <Minimize className="w-4 h-4 stroke-[1.75]" /> : <Maximize className="w-4 h-4 stroke-[1.75]" />}
            </button>
          </div>
        </div>

        {/* Mobile View */}
        <div className="sm:hidden space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-[6px] bg-brand-primary flex items-center justify-center text-white shrink-0">
                <FolderLock className="w-3.5 h-3.5 stroke-[2]" />
              </div>
              <div className="min-w-0">
                <span className="font-semibold text-xs text-white font-mono truncate block">
                  {exam?.subjectCode || "CS602"} • Proctored
                </span>
                <p className="text-[10px] text-white/70 truncate">
                  {exam?.candidateName || "Arun Kumar"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-1.5 rounded-control bg-white/10 text-white border border-white/20 shrink-0 min-h-[36px] min-w-[36px] flex items-center justify-center"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize className="w-3.5 h-3.5 stroke-[1.75]" /> : <Maximize className="w-3.5 h-3.5 stroke-[1.75]" />}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/20">
            <div
              className={`flex items-center justify-center gap-1.5 py-1 px-2 rounded-control border text-[11px] font-semibold ${
                strikes === 0
                  ? 'bg-white/10 border-white/20 text-white'
                  : 'bg-rose-950/90 border-rose-500 text-rose-300'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 stroke-[1.75]" />
              <span>Strikes: {strikes}/{maxStrikes}</span>
            </div>

            <div className="flex items-center justify-center gap-1.5 py-1 px-2 rounded-control bg-white/10 border border-white/20 text-amber-300 font-mono text-[11px] font-semibold shadow-inner">
              <Clock className="w-3.5 h-3.5 stroke-[1.75]" />
              <span>{formatTime(secondsRemaining)}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Central Question Panel */}
        <main className="flex-1 flex flex-col overflow-y-auto p-3.5 sm:p-6 lg:p-8 bg-page">
          <div className="max-w-4xl w-full mx-auto flex-1 flex flex-col justify-between space-y-4 sm:space-y-6">
            {/* Mobile Question Quick Selector Bar */}
            <div className="md:hidden flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-[10px] font-medium text-ink-muted uppercase tracking-wider shrink-0 mr-1">
                Jump:
              </span>
              {questions.map((q, idx) => {
                const isAnswered = !!answers[q.id] && answers[q.id].toString().trim().length > 0;
                const isMarked = markedForReview.has(q.id);
                const isCurrent = safeIdx === idx;

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentQuestionIdx(idx)}
                    className={`w-8 h-8 rounded-control text-xs font-semibold shrink-0 flex items-center justify-center transition-all cursor-pointer ${
                      isCurrent
                        ? 'ring-2 ring-brand-primary bg-brand-deep text-white'
                        : isMarked
                        ? 'bg-amber-400 text-slate-900 font-bold'
                        : isAnswered
                        ? 'bg-emerald-600 text-white'
                        : 'bg-surface border border-line text-ink'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Question Card */}
            <div className="bg-surface rounded-card border border-line shadow-subtle p-5 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="px-3 py-1 rounded-control bg-brand-deep text-white font-semibold text-xs">
                    Q{safeIdx + 1}
                  </span>
                  <span className="text-xs font-medium text-ink-muted">
                    Question {safeIdx + 1} of {questions.length}
                  </span>
                  <span className="px-2 py-0.5 rounded-badge text-xs font-medium bg-tint text-brand-primary border border-brand-sky/40">
                    {currentQ?.marks || 5} Marks
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleMarkForReview(currentQ.id)}
                  className={`px-3 py-1.5 rounded-control text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer min-h-[38px] ${
                    isCurrentMarked
                      ? 'bg-amber-50 border border-amber-200 text-amber-800'
                      : 'bg-page hover:bg-tint text-ink-muted border border-line'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 stroke-[1.75] ${isCurrentMarked ? 'fill-amber-500' : ''}`} />
                  <span>{isCurrentMarked ? 'Marked for Review' : 'Mark for Review'}</span>
                </button>
              </div>

              {/* Prompt */}
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-serif font-semibold text-ink leading-relaxed">
                  {currentQ?.question}
                </h3>
                {isMcq ? (
                  <p className="text-xs text-ink-muted">
                    Select the single correct option from the choices below:
                  </p>
                ) : (
                  <p className="text-xs text-ink-muted">
                    Descriptive answer required (Minimum {currentQ?.minWords || 50} words recommended).
                  </p>
                )}
              </div>

              {/* Inputs */}
              {isMcq && currentQ?.options ? (
                <div className="space-y-2.5 pt-2">
                  {currentQ.options.map((opt) => {
                    const isSelected = currentAnswer === opt.id;
                    return (
                      <label
                        key={opt.id}
                        onClick={() => {
                          setAnswers({ ...answers, [currentQ.id]: opt.id });
                        }}
                        className={`flex items-start gap-3.5 p-3.5 rounded-control border transition-all cursor-pointer min-h-[48px] ${
                          isSelected
                            ? 'bg-tint/50 border-brand-primary text-ink shadow-xs'
                            : 'bg-surface hover:bg-page border-line text-ink'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                            isSelected
                              ? 'border-brand-primary bg-brand-primary text-white font-bold'
                              : 'border-line bg-surface'
                          }`}
                        >
                          <span className="text-[11px]">{opt.id}</span>
                        </div>
                        <span className="text-sm font-medium leading-relaxed">
                          {opt.text}
                        </span>
                      </label>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-2 pt-2">
                  <textarea
                    rows={8}
                    value={currentAnswer}
                    onChange={(e) => {
                      setAnswers({ ...answers, [currentQ.id]: e.target.value });
                    }}
                    placeholder={currentQ?.placeholder || "Type your detailed technical explanation here..."}
                    className="w-full p-4 text-xs sm:text-sm bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary text-ink leading-relaxed resize-y font-sans"
                  />
                  <div className="flex items-center justify-between text-xs text-ink-muted px-1">
                    <span>
                      Words: <strong className="text-ink">{getWordCount(currentAnswer)}</strong>
                      {currentQ?.minWords && ` (Target: ${currentQ.minWords} words)`}
                    </span>
                    <span>{currentAnswer.length} characters</span>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <div className="grid grid-cols-2 sm:flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => setCurrentQuestionIdx((prev) => Math.max(0, prev - 1))}
                  disabled={safeIdx === 0}
                  icon={ChevronLeft}
                >
                  Previous
                </Button>

                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => setCurrentQuestionIdx((prev) => Math.min(questions.length - 1, prev + 1))}
                  disabled={safeIdx === questions.length - 1}
                  icon={ChevronRight}
                  iconPosition="right"
                >
                  Next
                </Button>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2.5">
                {currentAnswer && (
                  <button
                    type="button"
                    onClick={() => {
                      const updated = { ...answers };
                      delete updated[currentQ.id];
                      setAnswers(updated);
                    }}
                    className="px-3 py-2 text-xs text-ink-faint hover:text-live-text transition-colors cursor-pointer min-h-[44px]"
                  >
                    Clear response
                  </button>
                )}

                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setShowConfirmSubmitModal(true)}
                  icon={CheckCircle2}
                >
                  Submit examination
                </Button>
              </div>
            </div>
          </div>
        </main>

        {/* Right Sidebar: Question Palette & Test Simulators */}
        <aside className="w-full md:w-80 bg-surface border-t md:border-t-0 md:border-l border-line p-5 flex flex-col justify-between overflow-y-auto shrink-0 space-y-6">
          <div className="space-y-5">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Question Palette
              </h4>
              <p className="text-xs text-ink-faint mt-0.5">Jump directly to any question</p>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-4 gap-2">
              {questions.map((q, idx) => {
                const isAnswered = !!answers[q.id] && answers[q.id].toString().trim().length > 0;
                const isMarked = markedForReview.has(q.id);
                const isCurrent = safeIdx === idx;

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentQuestionIdx(idx)}
                    className={`relative h-10 rounded-control text-xs font-semibold transition-all flex items-center justify-center cursor-pointer min-h-[40px] ${
                      isCurrent
                        ? 'ring-2 ring-brand-primary ring-offset-2'
                        : ''
                    } ${
                      isMarked
                        ? 'bg-amber-400 text-slate-950 font-bold'
                        : isAnswered
                        ? 'bg-emerald-600 text-white'
                        : 'bg-page text-ink hover:bg-tint border border-line'
                    }`}
                  >
                    <span>{idx + 1}</span>
                    {isMarked && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-600 rounded-full ring-2 ring-white" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="p-3.5 rounded-control bg-page border border-line space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-md bg-emerald-600" />
                <span className="text-ink font-medium">Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-md bg-page border border-line" />
                <span className="text-ink-muted font-medium">Unanswered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-md bg-amber-400" />
                <span className="text-ink font-medium">Marked for review</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-md border-2 border-brand-primary bg-surface" />
                <span className="text-ink font-medium">Current question</span>
              </div>
            </div>
          </div>

          {/* Test Simulation Controls */}
          <div className="p-4 rounded-card bg-surface border border-line space-y-3 shadow-subtle">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                <ShieldAlert className="w-4 h-4 text-amber-500 stroke-[1.75]" />
                <span>Anti-Cheat Simulator</span>
              </div>
              <span className="text-[10px] text-ink-muted">Testing Tools</span>
            </div>
            <p className="text-[11px] text-ink-muted leading-snug">
              Simulate tab switches, window blur, or Escape key presses.
            </p>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => recordViolation("Tab switching detected. 1 Strike recorded.")}
                className="w-full py-2 px-3 rounded-control bg-rose-50 hover:bg-rose-100 text-live-text font-semibold text-xs border border-rose-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer min-h-[38px]"
              >
                <AlertTriangle className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Simulate tab switch (strike)</span>
              </button>

              <button
                type="button"
                onClick={() => recordViolation("Window blur / Application switch detected. 1 Strike recorded.")}
                className="w-full py-2 px-3 rounded-control bg-page hover:bg-tint border border-line text-ink text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer min-h-[38px]"
              >
                <span>Simulate window blur</span>
              </button>

              <button
                type="button"
                onClick={() => setStrikes(0)}
                className="w-full py-1.5 text-[11px] text-ink-muted hover:text-ink flex items-center justify-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3 stroke-[1.75]" />
                <span>Reset strikes to 0/3</span>
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Warning Alert Modal */}
      <AntiCheatModal
        isOpen={showWarningModal}
        strikeCount={strikes}
        maxStrikes={maxStrikes}
        reason={violationReason}
        onDismiss={handleDismissWarning}
      />

      {/* Confirmation Submit Modal */}
      <Modal
        isOpen={showConfirmSubmitModal}
        onClose={() => setShowConfirmSubmitModal(false)}
        title="Confirm Examination Submission"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs text-ink-muted leading-relaxed">
            Are you sure you want to finish and submit your examination paper? You will not be able to re-enter this proctored kiosk session once submitted.
          </p>
          <div className="p-3 bg-page rounded-control border border-line text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-ink-muted">Attempted:</span>
              <span className="font-semibold text-ink">
                {Object.keys(answers).filter((k) => answers[k] && answers[k].toString().trim()).length} of {questions.length} Questions
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Strikes Logged:</span>
              <span className={`font-semibold font-mono ${strikes > 0 ? 'text-amber-800' : 'text-emerald-700'}`}>
                {strikes} of {maxStrikes}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setShowConfirmSubmitModal(false)}
            >
              Cancel & continue
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleSubmitExam}
            >
              Confirm & submit
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
