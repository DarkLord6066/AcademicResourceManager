import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { COURSES } from '../../data/mockData';
import JoinLiveClassBanner from './JoinLiveClassBanner';
import UpcomingExamsWidget from './UpcomingExamsWidget';
import RecentResourcesGrid from './RecentResourcesGrid';
import {
  GraduationCap,
  BookOpen,
  Video,
  FileSpreadsheet,
  Settings,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';

export default function StudentDashboard({ onEnterKiosk, searchQuery }) {
  const { currentUser, college, setActiveTab } = useAuth();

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

  return (
    <div className="space-y-10 animate-fade-in pb-16">
      {/* 
        =========================================================
        SECTION 1: HOME (Welcome, Quick Stats & Recent Materials)
        =========================================================
      */}
      <section id="section-home" className="space-y-6 scroll-mt-24">
        {/* Welcome & Student Academic Metric Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                Welcome back, {currentUser?.name}
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                Active Student
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 mt-1">
              Roll No: <span className="font-mono font-semibold text-slate-700">{currentUser?.regNo}</span> • {currentUser?.department} • {college.currentSemester}
            </p>
          </div>

          {/* Academic Quick Stats Cards (Responsive 3-column grid on mobile) */}
          <div className="grid grid-cols-3 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-3">
            <div className="px-2.5 sm:px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
              <span className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400 block">Attendance</span>
              <p className="text-xs sm:text-sm font-extrabold text-emerald-600 mt-0.5">94.2%</p>
            </div>
            <div className="px-2.5 sm:px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
              <span className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400 block">Current CGPA</span>
              <p className="text-xs sm:text-sm font-extrabold text-academic-600 mt-0.5">8.72</p>
            </div>
            <button
              onClick={() => handleScrollToSection('courses')}
              className="px-2.5 sm:px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-academic-50 border border-slate-200/80 hover:border-academic-300 text-center transition-colors cursor-pointer"
            >
              <span className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400 block">Courses</span>
              <p className="text-xs sm:text-sm font-extrabold text-slate-800 mt-0.5">5 Active ↓</p>
            </button>
          </div>
        </div>

        {/* Core Requirement 2.3: "Recent Resources" Grid showing downloadable PDF/PPT study materials */}
        <RecentResourcesGrid searchQuery={searchQuery} />
      </section>

      {/* 
        =========================================================
        SECTION 2: COURSES (Enrolled Curriculum, Credits, Faculty)
        Scroll seamlessly from Home into Courses!
        =========================================================
      */}
      <section id="section-courses" className="space-y-4 scroll-mt-24">
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-academic-100 text-academic-700">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Enrolled Courses & Curricula (Semester VI)
              </h3>
              <p className="text-xs text-slate-500">
                Official syllabus registered under {college.name} Academic Council
              </p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-academic-50 text-academic-700 border border-academic-200 self-start sm:self-auto">
            {COURSES.length} Registered Subjects
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {COURSES.map((c) => (
            <div
              key={c.id}
              className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-xs hover:border-academic-300 hover:shadow-md transition-all flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-academic-700 bg-academic-50 px-2 py-0.5 rounded border border-academic-200">
                    {c.id}
                  </span>
                  <span className="text-xs text-slate-500 font-semibold">{c.credits} Credits</span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">{c.name}</h4>
                <p className="text-xs text-slate-500 mt-1">Faculty: <strong className="text-slate-700">{c.faculty}</strong></p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 95% Attendance
                </span>
                <button
                  onClick={() => handleScrollToSection('home')}
                  className="text-academic-600 font-bold hover:underline cursor-pointer"
                >
                  Notes & Syllabi ↑
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 3: LIVE CLASSES (WebRTC Virtual Classroom)
        Scroll seamlessly from Courses into Live Classes!
        =========================================================
      */}
      <section id="section-live" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 px-1">
          <div className="p-1.5 rounded-lg bg-red-100 text-red-700">
            <Video className="w-4 h-4" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Live Virtual Classroom & Lectures
          </h3>
        </div>

        {/* Core Requirement 2.1: "Join Live Class" banner indicating an active video session */}
        <JoinLiveClassBanner />
      </section>

      {/* 
        =========================================================
        SECTION 4: EXAMS (Upcoming Assessments & Hall Ticket Kiosk)
        Scroll seamlessly from Live Classes into Exams!
        =========================================================
      */}
      <section id="section-exams" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 px-1">
          <div className="p-1.5 rounded-xl bg-amber-100 text-amber-700">
            <FileSpreadsheet className="w-4 h-4" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Examinations & Proctored Kiosk Entry
          </h3>
        </div>

        {/* Core Requirement 2.2: Upcoming Exams Widget with Countdown Timer */}
        <UpcomingExamsWidget onEnterKiosk={onEnterKiosk} />
      </section>

      {/* 
        =========================================================
        SECTION 5: SETTINGS & ACCOUNT PREFERENCES
        =========================================================
      */}
      <section id="section-settings" className="space-y-4 scroll-mt-24">
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-slate-100 text-slate-700">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Student Account & Security Preferences</h3>
              <p className="text-xs text-slate-500">Identity binding and Single Sign-On credentials</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-slate-500">Institutional Email Binding:</span>
              <strong className="font-mono text-slate-900">{currentUser?.email}</strong>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-slate-500">SSO Security Certificate:</span>
              <span className="font-mono text-emerald-700 font-bold">AICTE-SSM-TN-BOUND-VALID</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-slate-500">Proctored Hall Ticket Status:</span>
              <span className="text-academic-700 font-bold">Generated & Verified</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
