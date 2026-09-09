import React, { useState, useEffect, useRef, useCallback } from 'react';
import { KIOSK_EXAM_DATA } from '../../data/mockData';
import AntiCheatModal from './AntiCheatModal';
import ExamSubmittedView from './ExamSubmittedView';
import Modal from '../common/Modal';
import {
  Clock,
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Send,
  Maximize,
  Minimize,
  RotateCcw,
  Sparkles,
  HelpCircle,
  FolderLock,
  ArrowRight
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
    1: 'B', // default sample answer for question 1
    5: '1. Mutual Exclusion: Resources cannot be shared.\n2. Hold and Wait: A process holds a resource while waiting for another.\n3. No Preemption: Resources cannot be forcibly taken.\n4. Circular Wait: A closed chain of processes each waiting for resource held by next.'
  });

  // Questions marked for review: Set of question IDs
  const [markedForReview, setMarkedForReview] = useState(new Set());

  // Countdown timer locked top right (starts at 45 mins = 2700s)
  const initialSeconds = exam?.totalDurationSeconds || (exam?.durationMinutes ? exam.durationMinutes * 60 : 2700);
  const [secondsRemaining, setSecondsRemaining] = useState(initialSeconds);

  // Requirement 4.4: Prominent "Warning Counter" (Strikes: 0/3)
  const [strikes, setStrikes] = useState(0);
  const maxStrikes = exam?.maxAllowedStrikes || 3;

  // Requirement 4.5: Placeholder alert modal simulating tab switch / Escape key
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [violationReason, setViolationReason] = useState('');
  const [showConfirmSubmitModal, setShowConfirmSubmitModal] = useState(false);

  // Submission state
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLockedOut, setIsLockedOut] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Ref to prevent double-firing of events
  const isHandlingViolationRef = useRef(false);

  // Handle a security violation (Tab switch, blur, Escape key, or manual trigger)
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

  // Real browser anti-cheat event listeners with 2.5s grace period on mount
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
        // Confirm window actually lost focus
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

  // Toggle browser native full screen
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

  // Format seconds into HH:MM:SS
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

  // Toggle mark for review
  const toggleMarkForReview = (qId) => {
    setMarkedForReview((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  // Word count helper for descriptive answers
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
    <div className="fixed inset-0 z-50 bg-slate-100 flex flex-col overflow-hidden select-none font-sans">
      {/* 
        Requirement 4.1: Distraction-free, full-screen UI (Standard navigation bars are hidden) 
        LOCKED STATUS TOP BAR - Fully Responsive for PC & Mobile
      */}
      <header className="shrink-0 bg-slate-900 text-white border-b border-slate-800 px-3 sm:px-6 py-2 sm:py-3 shadow-md">
        {/* Desktop / Tablet View (sm and up) */}
        <div className="hidden sm:flex items-center justify-between gap-4">
          {/* Left: Exam and Candidate Details */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-academic-600 flex items-center justify-center text-white font-bold shadow-xs shrink-0">
              <FolderLock className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm tracking-tight text-white truncate">
                  {exam?.subjectCode || "CS602"}: {exam?.subjectName || "Operating Systems Internals"}
                </span>
                <span className="shrink-0 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider">
                  Anti-Cheat Kiosk Active
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate">
                Candidate: <strong className="text-slate-200">{exam?.candidateName || "Arun Kumar"}</strong> ({exam?.candidateRegNo || "23CS4021"})
              </p>
            </div>
          </div>

          {/* Center & Right: Prominent Warning Counter and Locked Timer */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Requirement 4.4: Prominent "Warning Counter" (Strikes: 0/3) */}
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all ${
                strikes === 0
                  ? 'bg-slate-800/90 border-slate-700 text-slate-200'
                  : strikes === 1
                  ? 'bg-amber-950/80 border-amber-600 text-amber-300 animate-pulse'
                  : strikes === 2
                  ? 'bg-orange-950/80 border-orange-600 text-orange-300 animate-pulse'
                  : 'bg-rose-950/90 border-rose-600 text-rose-300 animate-bounce'
              }`}
            >
              <ShieldAlert
                className={`w-4 h-4 ${
                  strikes === 0
                    ? 'text-emerald-400'
                    : strikes === 1
                    ? 'text-amber-400'
                    : strikes === 2
                    ? 'text-orange-400'
                    : 'text-rose-400'
                }`}
              />
              <div className="flex items-center gap-1.5">
                <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
                  Warning Counter:
                </span>
                <span className="text-xs sm:text-sm font-black font-mono">
                  Strikes: {strikes}/{maxStrikes}
                </span>
              </div>

              {/* Visual Strike Dots */}
              <div className="flex items-center gap-1 ml-1">
                {[...Array(maxStrikes)].map((_, i) => (
                  <span
                    key={i}
                    className={`w-2 h-2 rounded-full ${
                      i < strikes ? 'bg-rose-500 animate-ping' : 'bg-slate-600'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Requirement 4.2: Countdown timer locked at the top right */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-amber-400 font-mono shadow-inner">
              <Clock className={`w-4 h-4 ${secondsRemaining < 300 ? 'text-rose-500 animate-pulse' : 'text-amber-400'}`} />
              <div className="flex flex-col text-right">
                <span className="text-[9px] uppercase font-sans text-slate-400 font-bold -mb-1">
                  Time Remaining
                </span>
                <span className={`text-sm sm:text-base font-black ${secondsRemaining < 300 ? 'text-rose-400 animate-pulse' : 'text-amber-300'}`}>
                  {formatTime(secondsRemaining)}
                </span>
              </div>
            </div>

            {/* Fullscreen toggle button */}
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700 cursor-pointer"
              title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile View (< sm) */}
        <div className="sm:hidden space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-academic-600 flex items-center justify-center text-white shrink-0">
                <FolderLock className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xs text-white font-mono truncate">
                    {exam?.subjectCode || "CS602"}
                  </span>
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Proctored
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 truncate">
                  {exam?.candidateName || "Arun Kumar"} ({exam?.candidateRegNo || "23CS4021"})
                </p>
              </div>
            </div>

            <button
              onClick={toggleFullscreen}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 shrink-0"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Second Mobile Row: Strikes & Countdown */}
          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800/80">
            <div
              className={`flex items-center justify-center gap-1.5 py-1 px-2 rounded-lg border text-[11px] font-bold ${
                strikes === 0
                  ? 'bg-slate-800/90 border-slate-700 text-slate-200'
                  : 'bg-rose-950/90 border-rose-600 text-rose-300'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
              <span>Strikes: {strikes}/{maxStrikes}</span>
            </div>

            <div className="flex items-center justify-center gap-1.5 py-1 px-2 rounded-lg bg-slate-800 border border-slate-700 text-amber-400 font-mono text-[11px] font-bold shadow-inner">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>{formatTime(secondsRemaining)}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Body: Central Question Panel + Question Navigation Palette */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Requirement 4.3: Central Question Panel */}
        <main className="flex-1 flex flex-col overflow-y-auto p-3 sm:p-6 lg:p-8 bg-slate-50">
          <div className="max-w-4xl w-full mx-auto flex-1 flex flex-col justify-between space-y-4 sm:space-y-6">
            
            {/* Mobile Quick Question Selector Bar (Tap to jump on mobile without scrolling) */}
            <div className="md:hidden flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
                Jump:
              </span>
              {questions.map((q, idx) => {
                const isAnswered = !!answers[q.id] && answers[q.id].toString().trim().length > 0;
                const isMarked = markedForReview.has(q.id);
                const isCurrent = safeIdx === idx;

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestionIdx(idx)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold shrink-0 flex items-center justify-center transition-all ${
                      isCurrent
                        ? 'ring-2 ring-academic-600 bg-academic-600 text-white'
                        : isMarked
                        ? 'bg-amber-400 text-slate-900'
                        : isAnswered
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-slate-200 text-slate-700'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-8 space-y-4 sm:space-y-6">
              {/* Question Header & Points */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="px-3 py-1 rounded-xl bg-academic-600 text-white font-black text-sm">
                    Q{safeIdx + 1}
                  </span>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Question {safeIdx + 1} of {questions.length}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                    {currentQ?.marks || 5} Marks
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleMarkForReview(currentQ.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                      isCurrentMarked
                        ? 'bg-amber-100 border border-amber-300 text-amber-900 shadow-xs'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isCurrentMarked ? 'fill-amber-600 text-amber-600' : ''}`} />
                    <span>{isCurrentMarked ? 'Marked for Review' : 'Mark for Review'}</span>
                  </button>
                </div>
              </div>

              {/* Question Prompt */}
              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                  {currentQ?.question}
                </h3>
                {isMcq ? (
                  <p className="text-xs text-slate-400 font-medium">
                    Choose one single correct option from the answers below:
                  </p>
                ) : (
                  <p className="text-xs text-slate-400 font-medium">
                    Descriptive answer required (Minimum {currentQ?.minWords || 50} words recommended).
                  </p>
                )}
              </div>

              {/* Input Area: MCQ or Text-Area */}
              {isMcq && currentQ?.options ? (
                /* Multiple Choice Inputs */
                <div className="space-y-3 pt-2">
                  {currentQ.options.map((opt) => {
                    const isSelected = currentAnswer === opt.id;
                    return (
                      <label
                        key={opt.id}
                        onClick={() => {
                          setAnswers({ ...answers, [currentQ.id]: opt.id });
                        }}
                        className={`flex items-start gap-3.5 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-academic-50/80 border-academic-600 shadow-sm text-academic-950'
                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                            isSelected
                              ? 'border-academic-600 bg-academic-600 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          <span className="text-xs font-bold">{opt.id}</span>
                        </div>
                        <span className="text-sm font-medium leading-relaxed">
                          {opt.text}
                        </span>
                      </label>
                    );
                  })}
                </div>
              ) : (
                /* Text-Area Input */
                <div className="space-y-2 pt-2">
                  <textarea
                    rows={8}
                    value={currentAnswer}
                    onChange={(e) => {
                      setAnswers({ ...answers, [currentQ.id]: e.target.value });
                    }}
                    placeholder={currentQ?.placeholder || "Type your detailed technical explanation here..."}
                    className="w-full p-4 text-sm bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-academic-500/20 focus:border-academic-500 font-sans text-slate-800 leading-relaxed resize-y"
                  />
                  <div className="flex items-center justify-between text-xs text-slate-500 px-1">
                    <span>
                      Words: <strong className="text-slate-800">{getWordCount(currentAnswer)}</strong>
                      {currentQ?.minWords && ` (Target: ${currentQ.minWords} words)`}
                    </span>
                    <span>{currentAnswer.length} characters</span>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Question Controls: Prev, Next, Clear, Submit (Responsive for PC & Mobile) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <div className="grid grid-cols-2 sm:flex items-center gap-2">
                <button
                  onClick={() => setCurrentQuestionIdx((prev) => Math.max(0, prev - 1))}
                  disabled={safeIdx === 0}
                  className="px-3 sm:px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <button
                  onClick={() => setCurrentQuestionIdx((prev) => Math.min(questions.length - 1, prev + 1))}
                  disabled={safeIdx === questions.length - 1}
                  className="px-3 sm:px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>Next Question</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2">
                {currentAnswer && (
                  <button
                    onClick={() => {
                      const updated = { ...answers };
                      delete updated[currentQ.id];
                      setAnswers(updated);
                    }}
                    className="px-3 py-2 text-xs text-slate-500 hover:text-rose-600 transition-colors cursor-pointer"
                  >
                    Clear Response
                  </button>
                )}

                {/* Submit Examination Button (Opens in-app confirmation modal, preventing window.blur) */}
                <button
                  onClick={() => setShowConfirmSubmitModal(true)}
                  className="flex-1 sm:flex-initial px-5 sm:px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Submit Final Exam</span>
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Right Sidebar: Question Palette & Anti-Cheat Simulation Tools */}
        <aside className="w-full md:w-80 bg-white border-t md:border-t-0 md:border-l border-slate-200 p-5 flex flex-col justify-between overflow-y-auto shrink-0 space-y-6">
          <div className="space-y-5">
            {/* Palette Header */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                Question Navigation Palette
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">Jump directly to any question</p>
            </div>

            {/* Question Numbers Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-4 gap-2">
              {questions.map((q, idx) => {
                const isAnswered = !!answers[q.id] && answers[q.id].toString().trim().length > 0;
                const isMarked = markedForReview.has(q.id);
                const isCurrent = safeIdx === idx;

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestionIdx(idx)}
                    className={`relative h-11 rounded-xl text-xs font-black transition-all flex items-center justify-center cursor-pointer ${
                      isCurrent
                        ? 'ring-2 ring-academic-600 ring-offset-2'
                        : ''
                    } ${
                      isMarked
                        ? 'bg-amber-400 text-slate-950 font-black'
                        : isAnswered
                        ? 'bg-emerald-600 text-white font-bold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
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

            {/* Palette Legend */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-md bg-emerald-600" />
                <span className="text-slate-700 font-medium">Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-md bg-slate-200" />
                <span className="text-slate-700 font-medium">Unanswered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-md bg-amber-400" />
                <span className="text-slate-700 font-medium">Marked for Review</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-md border-2 border-academic-600 bg-white" />
                <span className="text-slate-700 font-medium">Current Question</span>
              </div>
            </div>
          </div>

          {/* 
            Requirement 4.5: Placeholder alert modal simulating tab switch / Escape key
            Testing & Evaluator Simulation Controls
          */}
          <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-3 shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200">
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                <span>Anti-Cheat Simulator</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">Testing Tools</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              Use these triggers to simulate student tab switches, window blur, or Escape key presses.
            </p>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => recordViolation("Tab switching detected. 1 Strike recorded.")}
                className="w-full py-2 px-3 rounded-lg bg-rose-600/90 hover:bg-rose-600 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Simulate Tab Switch (Strike)</span>
              </button>

              <button
                type="button"
                onClick={() => recordViolation("Window blur / Application switch detected. 1 Strike recorded.")}
                className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Simulate Window Blur</span>
              </button>

              <button
                type="button"
                onClick={() => setStrikes(0)}
                className="w-full py-1.5 text-[11px] text-slate-400 hover:text-slate-200 flex items-center justify-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Strikes to 0/3</span>
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* 
        Requirement 4.5: Placeholder Alert Modal
        Warning: Tab switching detected. 1 Strike recorded.
      */}
      <AntiCheatModal
        isOpen={showWarningModal}
        strikeCount={strikes}
        maxStrikes={maxStrikes}
        reason={violationReason}
        onDismiss={handleDismissWarning}
      />

      {/* In-App Confirmation Modal to Avoid Native window.confirm Blur Conflict */}
      <Modal
        isOpen={showConfirmSubmitModal}
        onClose={() => setShowConfirmSubmitModal(false)}
        title="Confirm Examination Submission"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-600 leading-relaxed">
            Are you sure you want to finish and submit your examination paper? You will not be able to re-enter this proctored kiosk session once submitted.
          </p>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-500">Attempted:</span>
              <span className="font-bold text-slate-800">
                {Object.keys(answers).filter((k) => answers[k] && answers[k].toString().trim()).length} of {questions.length} Questions
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Strikes Logged:</span>
              <span className={`font-bold ${strikes > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
                {strikes} of {maxStrikes}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowConfirmSubmitModal(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel & Continue Exam
            </button>
            <button
              type="button"
              onClick={handleSubmitExam}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all"
            >
              Confirm & Submit
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
