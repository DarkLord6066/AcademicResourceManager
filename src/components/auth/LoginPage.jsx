import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../common/Toast';
import {
  GraduationCap,
  ShieldCheck,
  Lock,
  ArrowRight,
  AlertTriangle,
  User,
  School,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function LoginPage() {
  const { loginWithCollegeId, switchRole, college } = useAuth();
  const { addToast } = useToast();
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
        addToast(`Identity verified! Welcome to SSM Academic Portal.`, 'success');
      }
    }, 600);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-navy-900 to-academic-950 flex items-center justify-center p-3 sm:p-6 relative overflow-hidden">
      {/* Subtle background academic decorative elements */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-academic-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Main Centered Login Card */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100/20 overflow-hidden animate-fade-in my-auto">
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-academic-900 via-academic-800 to-navy-900 px-5 sm:px-8 pt-6 sm:pt-8 pb-5 sm:pb-7 text-white text-center relative">
          <div className="inline-flex p-2.5 sm:p-3 rounded-2xl bg-white/10 backdrop-blur-md ring-1 ring-white/20 mb-2.5 sm:mb-3 shadow-inner">
            <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8 text-academic-300" />
          </div>
          <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white">
            {college.name}
          </h1>
          <p className="text-xs text-academic-200 mt-1 font-medium">
            Academic Resource Management Platform
          </p>
          <div className="mt-2.5 sm:mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] bg-white/10 text-slate-200 border border-white/10">
            <School className="w-3 h-3 text-academic-300" />
            <span>Centralized College Portal • {college.academicYear}</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-8 space-y-4 sm:space-y-6">
          {/* Identity Notice Box */}
          <div className="rounded-2xl bg-academic-50/70 border border-academic-100 p-3.5 flex items-start gap-3 text-academic-900">
            <ShieldCheck className="w-5 h-5 text-academic-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold">Institutional SSO Gateway</p>
              <p className="text-[11px] text-academic-700 leading-relaxed mt-0.5">
                Replaces unverified WhatsApp groups & shared drives with official syllabus tracking and proctored examinations.
              </p>
            </div>
          </div>

          {/* Email input field */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 flex items-center justify-between">
              <span>College Email Address</span>
              <span className="text-[11px] text-academic-600 font-mono">@{college.domain.replace('@', '')}</span>
            </label>
            <div className="relative">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => {
                  setEmailInput(e.target.value);
                  setErrorMessage('');
                }}
                placeholder="name@ssmpoly.ac.in"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-academic-500/20 focus:border-academic-500 transition-all font-mono"
              />
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="flex items-center gap-1.5 text-xs text-rose-600 bg-rose-50 p-2.5 rounded-lg border border-rose-200 animate-fade-in">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>

          {/* Primary Action: Sign in with College ID Button */}
          <button
            onClick={() => handleCollegeSignIn()}
            disabled={isAuthenticating}
            className="w-full py-3.5 px-4 rounded-xl bg-academic-600 hover:bg-academic-700 text-white font-semibold text-sm shadow-lg shadow-academic-600/25 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
          >
            {isAuthenticating ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                {/* Google-like colored 'G' or College SSO icon */}
                <svg className="w-4 h-4 mr-0.5" viewBox="0 0 24 24">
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
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
              </>
            )}
          </button>

          {/* Mandatory Specific Helper Text */}
          <div className="text-center px-2">
            <p className="text-[11px] text-slate-500 leading-normal">
              Access restricted to <span className="font-semibold text-slate-700">@ssmpoly.ac.in</span> domains only to ensure strict identity binding.
            </p>
          </div>

          {/* Quick Demo Switcher Panel */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Quick Test Personas
              </span>
              <span className="text-[10px] text-academic-600 font-semibold">1-Click Login</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  setEmailInput('arun.kumar@ssmpoly.ac.in');
                  setSelectedRole('student');
                  handleCollegeSignIn('arun.kumar@ssmpoly.ac.in', 'student');
                }}
                className="px-2.5 py-2 rounded-xl bg-slate-50 hover:bg-academic-50 hover:border-academic-200 border border-slate-200 text-left transition-all"
              >
                <p className="text-xs font-bold text-slate-800">Student</p>
                <p className="text-[10px] text-slate-500 truncate">Arun K.</p>
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmailInput('dr.senthil@ssmpoly.ac.in');
                  setSelectedRole('teacher');
                  handleCollegeSignIn('dr.senthil@ssmpoly.ac.in', 'teacher');
                }}
                className="px-2.5 py-2 rounded-xl bg-slate-50 hover:bg-academic-50 hover:border-academic-200 border border-slate-200 text-left transition-all"
              >
                <p className="text-xs font-bold text-slate-800">Teacher</p>
                <p className="text-[10px] text-slate-500 truncate">Dr. Senthil</p>
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmailInput('principal@ssmpoly.ac.in');
                  setSelectedRole('admin');
                  handleCollegeSignIn('principal@ssmpoly.ac.in', 'admin');
                }}
                className="px-2.5 py-2 rounded-xl bg-slate-50 hover:bg-academic-50 hover:border-academic-200 border border-slate-200 text-left transition-all"
              >
                <p className="text-xs font-bold text-slate-800">Admin</p>
                <p className="text-[10px] text-slate-500 truncate">Dean / HoD</p>
              </button>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="bg-slate-50/80 px-8 py-3 text-center border-t border-slate-100">
          <p className="text-[10px] text-slate-400">
            Authorized by Controller of Examinations & Academic Council • SSM
          </p>
        </div>
      </div>
    </div>
  );
}
