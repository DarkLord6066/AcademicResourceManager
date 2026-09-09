import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider, useToast } from './components/common/Toast';
import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';
import LoginPage from './components/auth/LoginPage';
import StudentDashboard from './components/student/StudentDashboard';
import TeacherDashboard from './components/teacher/TeacherDashboard';
import FileUploadZone from './components/teacher/FileUploadZone';
import CreateExamForm from './components/teacher/CreateExamForm';
import LiveStreamStudio from './components/teacher/LiveStreamStudio';
import ExamSubmissionsView from './components/teacher/ExamSubmissionsView';
import AdminDashboard from './components/admin/AdminDashboard';
import ExamKioskView from './components/kiosk/ExamKioskView';
import { INITIAL_RESOURCES, COURSES, KIOSK_EXAM_DATA, MOCK_SUBMISSIONS } from './data/mockData';
import {
  Home,
  BookOpen,
  Calendar,
  Settings as SettingsIcon,
  ShieldCheck,
  Award,
  Download,
  FileText,
  Clock,
  Sparkles,
  BarChart3,
  Users,
  Video,
  FileSpreadsheet,
  UploadCloud,
  FilePlus,
  Radio,
  Shield,
  FolderLock
} from 'lucide-react';

function AppContent() {
  const { currentUser, role, activeTab, setActiveTab } = useAuth();
  const { addToast } = useToast();

  // Search query from Navbar
  const [searchQuery, setSearchQuery] = useState('');

  // Active kiosk exam (null if not in exam)
  const [activeKioskExam, setActiveKioskExam] = useState(null);

  // Dynamic resources state to support live teacher uploads
  const [resources, setResources] = useState(INITIAL_RESOURCES);

  const handleResourceAdded = (newResource) => {
    setResources((prev) => [newResource, ...prev]);
  };

  // Launch kiosk exam
  const handleStartExamKiosk = (examData = KIOSK_EXAM_DATA) => {
    const resolvedExam = {
      ...KIOSK_EXAM_DATA,
      ...(examData || {}),
      totalDurationSeconds: (examData?.durationMinutes ? examData.durationMinutes * 60 : KIOSK_EXAM_DATA.totalDurationSeconds),
      questions: (examData && examData.questions && examData.questions.length > 0)
        ? examData.questions
        : KIOSK_EXAM_DATA.questions
    };
    setActiveKioskExam(resolvedExam);
    addToast("Entering Anti-Cheat Examination Kiosk. Navigation bars locked.", "info");
  };

  const handleExitKiosk = () => {
    setActiveKioskExam(null);
    addToast("Exited examination kiosk. Returned to college dashboard.", "success");
  };

  // Smooth scroll to section and update active tab
  const handleNavigate = (tabId) => {
    setActiveTab(tabId);
    const targetId = role === 'student'
      ? `section-${tabId}`
      : role === 'teacher'
      ? `section-teacher-${tabId}`
      : `section-admin-${tabId}`;

    const element = document.getElementById(targetId);
    if (element) {
      const navOffset = 76; // 64px fixed navbar + 12px buffer
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + (window.pageYOffset || document.documentElement.scrollTop || 0) - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Scroll spy to dynamically sync activeTab in navigation as user scrolls through sections
  useEffect(() => {
    if (activeKioskExam || role !== 'student') return;

    const sections = ['home', 'courses', 'live', 'exams', 'settings'];
    const handleScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || window.scrollY || 0;
      const scrollPos = scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(`section-${sections[i]}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + scrollY;
          if (scrollPos >= top) {
            setActiveTab(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [role, activeKioskExam, setActiveTab]);

  // If not logged in, show Core Requirement 1: Authentication / Login Page
  if (!currentUser) {
    return <LoginPage />;
  }

  // If in examination kiosk, show Core Requirement 4: Anti-Cheat Examination Kiosk (Full-Screen, Navbars Hidden)
  if (activeKioskExam) {
    return (
      <ExamKioskView
        exam={activeKioskExam}
        onExitKiosk={handleExitKiosk}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Navbar */}
      <Navbar
        onSearchChange={setSearchQuery}
        onStartExamKiosk={() => handleStartExamKiosk(KIOSK_EXAM_DATA)}
        onNavigate={handleNavigate}
      />

      {/* Main Content Area with Sidebar (pt-14 sm:pt-16 clears fixed navbar) */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto pt-14 sm:pt-16">
        {/* Sidebar Navigation */}
        <Sidebar
          onStartExamKiosk={() => handleStartExamKiosk(KIOSK_EXAM_DATA)}
          onNavigate={handleNavigate}
        />

        {/* Dynamic Main Body Content (Smooth natural scrolling for PC and Mobile) */}
        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 pb-24 md:pb-8">
          {/* Render based on role and active tab */}
          {role === 'student' ? (
            /* STUDENT VIEWS: Seamless continuous scroll from Home -> Courses -> Live -> Exams -> Settings */
            <StudentDashboard
              onEnterKiosk={handleStartExamKiosk}
              searchQuery={searchQuery}
            />
          ) : role === 'admin' ? (
            /* DEDICATED ADMIN / PRINCIPAL VIEWS */
            <AdminDashboard />
          ) : (
            /* TEACHER VIEWS */
            activeTab === 'home' ? (
              <TeacherDashboard
                onResourceAdded={handleResourceAdded}
                onPreviewKiosk={handleStartExamKiosk}
              />
            ) : activeTab === 'upload' ? (
              <div className="space-y-6 animate-fade-in">
                <FileUploadZone onResourceAdded={handleResourceAdded} />
              </div>
            ) : activeTab === 'create-exam' ? (
              <div className="space-y-6 animate-fade-in">
                <CreateExamForm
                  onExamCreated={() => setActiveTab('home')}
                  onPreviewKiosk={handleStartExamKiosk}
                />
              </div>
            ) : activeTab === 'submissions' ? (
              /* Student Exam Submissions & Integrity Evaluation Console */
              <ExamSubmissionsView />
            ) : activeTab === 'live-studio' ? (
              <div className="space-y-6 animate-fade-in">
                <LiveStreamStudio />
              </div>
            ) : activeTab === 'analytics' ? (
              /* Analytics View */
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 animate-fade-in">
                <h2 className="text-lg font-bold text-slate-900">Academic Analytics & Submissions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
                    <span className="text-xs text-slate-400 font-bold uppercase">Resource Downloads</span>
                    <p className="text-2xl font-black text-academic-700 mt-1">768 Total</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
                    <span className="text-xs text-slate-400 font-bold uppercase">Exam Average</span>
                    <p className="text-2xl font-black text-emerald-600 mt-1">78.4%</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
                    <span className="text-xs text-slate-400 font-bold uppercase">Average Attendance</span>
                    <p className="text-2xl font-black text-slate-800 mt-1">91.6%</p>
                  </div>
                </div>
              </div>
            ) : (
              /* Settings */
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 animate-fade-in">
                <h2 className="text-lg font-bold text-slate-900">Faculty Credentials & Portal Settings</h2>
                <p className="text-xs text-slate-500">SSM Polytechnic Faculty Account: {currentUser?.email}</p>
              </div>
            )
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (High-frequency thumb dock on phones) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-lg pb-safe">
        {role === 'student' ? (
          <>
            <button
              onClick={() => handleNavigate('home')}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-colors cursor-pointer ${
                activeTab === 'home' ? 'text-academic-700 font-bold' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-[10px]">Home</span>
            </button>

            <button
              onClick={() => handleNavigate('courses')}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-colors cursor-pointer ${
                activeTab === 'courses' ? 'text-academic-700 font-bold' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span className="text-[10px]">Courses</span>
            </button>

            <button
              onClick={() => handleNavigate('live')}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-colors relative cursor-pointer ${
                activeTab === 'live' ? 'text-academic-700 font-bold' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Video className="w-5 h-5" />
              <span className="absolute top-1 right-2.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-[10px]">Live</span>
            </button>

            <button
              onClick={() => handleNavigate('exams')}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-colors cursor-pointer ${
                activeTab === 'exams' ? 'text-academic-700 font-bold' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <FileSpreadsheet className="w-5 h-5" />
              <span className="text-[10px]">Exams</span>
            </button>

            <button
              onClick={() => handleStartExamKiosk(KIOSK_EXAM_DATA)}
              className="flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl bg-slate-900 text-emerald-400 font-bold shadow-xs cursor-pointer"
            >
              <FolderLock className="w-4 h-4 text-emerald-400" />
              <span className="text-[9px]">Kiosk</span>
            </button>
          </>
        ) : role === 'teacher' ? (
          <>
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl ${
                activeTab === 'home' ? 'text-academic-700 font-bold' : 'text-slate-500'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-[10px]">Overview</span>
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl ${
                activeTab === 'upload' ? 'text-academic-700 font-bold' : 'text-slate-500'
              }`}
            >
              <UploadCloud className="w-5 h-5" />
              <span className="text-[10px]">Upload</span>
            </button>
            <button
              onClick={() => setActiveTab('create-exam')}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl ${
                activeTab === 'create-exam' ? 'text-academic-700 font-bold' : 'text-slate-500'
              }`}
            >
              <FilePlus className="w-5 h-5" />
              <span className="text-[10px]">Exam Builder</span>
            </button>
            <button
              onClick={() => setActiveTab('submissions')}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl ${
                activeTab === 'submissions' ? 'text-academic-700 font-bold' : 'text-slate-500'
              }`}
            >
              <FileSpreadsheet className="w-5 h-5" />
              <span className="text-[10px]">Grading</span>
            </button>
            <button
              onClick={() => setActiveTab('live-studio')}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl ${
                activeTab === 'live-studio' ? 'text-academic-700 font-bold' : 'text-slate-500'
              }`}
            >
              <Radio className="w-5 h-5" />
              <span className="text-[10px]">Studio</span>
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl ${
                activeTab === 'home' ? 'text-academic-700 font-bold' : 'text-slate-500'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-[10px]">Council</span>
            </button>
            <button
              onClick={() => setActiveTab('kiosk-monitor')}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl ${
                activeTab === 'kiosk-monitor' ? 'text-academic-700 font-bold' : 'text-slate-500'
              }`}
            >
              <Shield className="w-5 h-5" />
              <span className="text-[10px]">Kiosk Hub</span>
            </button>
            <button
              onClick={() => setActiveTab('department-audits')}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl ${
                activeTab === 'department-audits' ? 'text-academic-700 font-bold' : 'text-slate-500'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              <span className="text-[10px]">Compliance</span>
            </button>
            <button
              onClick={() => setActiveTab('circulars')}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl ${
                activeTab === 'circulars' ? 'text-academic-700 font-bold' : 'text-slate-500'
              }`}
            >
              <Radio className="w-5 h-5" />
              <span className="text-[10px]">Circulars</span>
            </button>
          </>
        )}
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </AuthProvider>
  );
}
