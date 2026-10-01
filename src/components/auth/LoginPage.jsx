import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../common/Toast';
import Button from '../ui/Button';
import {
  GraduationCap,
  ShieldCheck,
  ArrowRight,
  AlertTriangle,
  School
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

export default function LoginPage() {
  const { loginWithCollegeId, college } = useAuth();
  const { addToast } = useToast();
  const shouldReduceMotion = useReducedMotion();
  const [emailInput, setEmailInput] = useState('arun.kumar@ssmpoly.ac.in');
  const [selectedRole, setSelectedRole] = useState('student');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Handle Google OAuth College ID simulation
  const handleCollegeSignIn = (overrideEmail = null, overrideRole = null) => {
    setIsAuthenticating(true);
    setErrorMessage('');

    const targetEmail = overrideEmail || emailInput;
    const targetRole = overrideRole || selectedRole;

    setTimeout(() => {
      const result = loginWithCollegeId(targetEmail, targetRole);
      setIsAuthenticating(false);

      if (!result.success) {
        setErrorMessage(result.error);
        addToast(result.error, 'error');
      } else {
        addToast("Identity verified! Welcome to SSM Library.", 'success');
      }
    }, 600);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-3.5 sm:p-6 relative select-none bg-page">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Centered White-and-Blue Login Card */}
      <motion.div
        initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative w-full max-w-md bg-surface rounded-card shadow-modal border border-line overflow-hidden my-auto"
      >
        {/* Top Header */}
        <div className="px-6 sm:px-8 pt-7 sm:pt-8 pb-5 text-center border-b border-line">
          {/* Logo Mark: 30px rounded square with brand primary + Wordmark */}
          <div className="flex items-center justify-center gap-2.5 mb-3">
            <div className="w-[32px] h-[32px] rounded-control bg-brand-primary flex items-center justify-center text-white shadow-subtle">
              <GraduationCap className="w-4 h-4 stroke-[2]" />
            </div>
            <h1 className="font-serif font-semibold text-xl sm:text-2xl text-ink tracking-tight">
              SSM Library
            </h1>
          </div>

          <p className="text-xs text-ink-muted">
            Academic Resource Management Platform
          </p>
          <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-page text-ink-muted border border-line">
            <School className="w-3.5 h-3.5 text-brand-primary stroke-[1.75]" />
            <span>{college.name} • {college.academicYear}</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-8 space-y-5">
          {/* Identity Notice */}
          <div className="rounded-control bg-page border border-line p-3.5 flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-brand-primary mt-0.5 shrink-0 stroke-[1.75]" />
            <div>
              <p className="text-xs font-bold text-ink">Institutional SSO Gateway</p>
              <p className="text-[11px] text-ink-muted leading-relaxed mt-0.5">
                Official repository for verified lecture notes, question banks, and proctored examinations.
              </p>
            </div>
          </div>

          {/* Email input field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-ink flex items-center justify-between">
              <span>College email address</span>
              <span className="text-[11px] text-ink-muted font-mono">@{college.domain.replace('@', '')}</span>
            </label>
            <input
              type="email"
              value={emailInput}
              onChange={(e) => {
                setEmailInput(e.target.value);
                setErrorMessage('');
              }}
              placeholder="name@ssmpoly.ac.in"
              className="w-full px-3.5 py-2.5 bg-page hover:bg-tint/30 focus:bg-white border border-line rounded-control text-xs sm:text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-brand-primary transition-all font-mono min-h-[44px]"
            />

            {/* Error Message */}
            {errorMessage && (
              <div className="flex items-center gap-2 text-xs text-live-text bg-rose-50 p-2.5 rounded-control border border-rose-200">
                <AlertTriangle className="w-4 h-4 shrink-0 stroke-[1.75]" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>

          {/* Primary Action: Sign in with College ID Button */}
          <Button
            onClick={() => handleCollegeSignIn()}
            disabled={isAuthenticating}
            variant="primary"
            size="md"
            className="w-full"
          >
            {isAuthenticating ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <svg className="w-4 h-4 mr-1 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Sign in with College ID</span>
                <ArrowRight className="w-4 h-4 ml-0.5 stroke-[1.75]" />
              </>
            )}
          </Button>

          {/* Mandatory Helper Text */}
          <div className="text-center px-2">
            <p className="text-[11px] text-ink-muted leading-normal">
              Access restricted to <span className="font-semibold text-ink">@ssmpoly.ac.in</span> domains only to ensure strict identity binding.
            </p>
          </div>

          {/* Quick Demo Switcher Panel */}
          <div className="pt-4 border-t border-line space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-ink-faint">
                Quick Test Personas
              </span>
              <span className="text-[10px] text-brand-primary font-semibold">1-Click Sign In</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  setEmailInput('arun.kumar@ssmpoly.ac.in');
                  setSelectedRole('student');
                  handleCollegeSignIn('arun.kumar@ssmpoly.ac.in', 'student');
                }}
                className="p-2.5 rounded-control bg-page hover:bg-white hover:shadow-subtle border border-line text-left transition-all cursor-pointer min-h-[44px]"
              >
                <p className="text-xs font-bold text-ink">Student</p>
                <p className="text-[10px] text-ink-muted truncate">Arun K.</p>
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmailInput('dr.senthil@ssmpoly.ac.in');
                  setSelectedRole('teacher');
                  handleCollegeSignIn('dr.senthil@ssmpoly.ac.in', 'teacher');
                }}
                className="p-2.5 rounded-control bg-page hover:bg-white hover:shadow-subtle border border-line text-left transition-all cursor-pointer min-h-[44px]"
              >
                <p className="text-xs font-bold text-ink">Faculty</p>
                <p className="text-[10px] text-ink-muted truncate">Dr. Senthil</p>
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmailInput('principal@ssmpoly.ac.in');
                  setSelectedRole('admin');
                  handleCollegeSignIn('principal@ssmpoly.ac.in', 'admin');
                }}
                className="p-2.5 rounded-control bg-page hover:bg-white hover:shadow-subtle border border-line text-left transition-all cursor-pointer min-h-[44px]"
              >
                <p className="text-xs font-bold text-ink">Admin</p>
                <p className="text-[10px] text-ink-muted truncate">Principal</p>
              </button>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="bg-page px-6 py-3 text-center border-t border-line">
          <p className="text-[10px] text-ink-faint">
            Controller of Examinations & Academic Council • SSM Polytechnic
          </p>
        </div>
      </motion.div>
    </div>
  );
}
