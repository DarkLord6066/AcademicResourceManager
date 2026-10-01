import React, { useState, useEffect } from 'react';
import {
  HashRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider, useToast } from './components/common/Toast';
import Navbar from './components/common/Navbar';
import BottomTabBar from './components/common/BottomTabBar';
import Modal from './components/common/Modal';
import Button from './components/ui/Button';
import Badge from './components/ui/Badge';

// Signature Pages
import Home from './pages/Home';
import Courses from './pages/Courses';
import Resources from './pages/Resources';
import Live from './pages/Live';
import Exams from './pages/Exams';
import Settings from './pages/Settings';

// Authentication & Exam Kiosk
import LoginPage from './components/auth/LoginPage';
import ExamKioskView from './components/kiosk/ExamKioskView';
import HallTicketModal from './components/student/HallTicketModal';

// Mock Data
import {
  INITIAL_RESOURCES,
  KIOSK_EXAM_DATA,
  ACTIVE_LIVE_CLASS
} from './data/mockData';

import {
  Video,
  Download,
  Eye,
  FileText,
  ShieldCheck,
  CheckCircle2,
  Mic,
  MicOff,
  VideoOff,
  MessageSquare,
  Send,
  ExternalLink,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

/**
 * Route Sync Component: Updates document.title and scrolls to top on route change
 */
function RouteSync() {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top
    window.scrollTo(0, 0);

    // Update document title per page
    const routeTitles = {
      '/': 'Home | SSM Library',
      '/courses': 'Courses | SSM Library',
      '/resources': 'Resources | SSM Library',
      '/live': 'Live | SSM Library',
      '/exams': 'Exams | SSM Library',
      '/settings': 'Settings | SSM Library',
    };

    document.title = routeTitles[location.pathname] || 'SSM Library | Academic Resource Management Platform';
  }, [location.pathname]);

  return null;
}

/**
 * Main Inner Content Wrapper within HashRouter
 */
function AppRoutes() {
  const { currentUser } = useAuth();
  const { addToast } = useToast();
  const location = useLocation();

  // Search query state from Navbar
  const [navbarSearchQuery, setNavbarSearchQuery] = useState('');

  // Active kiosk exam (null when not in exam)
  const [activeKioskExam, setActiveKioskExam] = useState(null);

  // Dynamic resources state to support faculty uploads & download counters
  const [resources, setResources] = useState(INITIAL_RESOURCES);
  const [downloadingId, setDownloadingId] = useState(null);

  // Modals state
  const [previewResource, setPreviewResource] = useState(null);
  const [showLiveModal, setShowLiveModal] = useState(false);
  const [showHallTicketModal, setShowHallTicketModal] = useState(false);

  // Live class interactive state inside modal
  const [isMicMuted, setIsMicMuted] = useState(true);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "Dr. K. Senthil Nathan",
      text: "Welcome everyone. Today we analyze LRU and FIFO page replacement algorithms with reference strings.",
      time: "10:02 AM",
      isFaculty: true
    },
    {
      sender: "Karthik R (23CS4012)",
      text: "Good morning Sir, screen is visible clearly.",
      time: "10:03 AM"
    }
  ]);
  const [inputMsg, setInputMsg] = useState("");

  // Handle adding new resource from Faculty upload zone
  const handleResourceAdded = (newResource) => {
    setResources((prev) => [newResource, ...prev]);
    addToast(`"${newResource.title}" published to student repository.`, 'success');
  };

  // Handle downloading resource with progress feedback
  const handleDownloadResource = (resource) => {
    setDownloadingId(resource.id);
    addToast(`Downloading "${resource.title}"...`, 'info', 1800);

    setTimeout(() => {
      setDownloadingId(null);
      setResources((prev) =>
        prev.map((r) => (r.id === resource.id ? { ...r, downloads: r.downloads + 1 } : r))
      );
      addToast(`Downloaded "${resource.title}". Verified by SSM Faculty.`, 'success');
    }, 1000);
  };

  // Launch Anti-Cheat Exam Kiosk
  const handleStartExamKiosk = (examData = KIOSK_EXAM_DATA) => {
    const resolvedExam = {
      ...KIOSK_EXAM_DATA,
      ...(examData || {}),
      totalDurationSeconds: examData?.durationMinutes
        ? examData.durationMinutes * 60
        : KIOSK_EXAM_DATA.totalDurationSeconds,
      questions:
        examData && examData.questions && examData.questions.length > 0
          ? examData.questions
          : KIOSK_EXAM_DATA.questions
    };
    setActiveKioskExam(resolvedExam);
    addToast("Entering Anti-Cheat Examination Kiosk. Navigation locked.", "info");
  };

  const handleExitKiosk = () => {
    setActiveKioskExam(null);
    addToast("Exited examination kiosk. Returned to college portal.", "success");
  };

  // Live Class Join Handler
  const handleJoinLive = () => {
    setShowLiveModal(true);
    addToast("Joined live classroom. Attendance logged automatically.", "success");
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      {
        sender: `${currentUser?.name || 'You'}`,
        text: inputMsg.trim(),
        time: "Just now"
      }
    ]);
    setInputMsg("");
  };

  // 1. If not logged in, render Login Page
  if (!currentUser) {
    return <LoginPage />;
  }

  // 2. If in examination kiosk, render Anti-Cheat Kiosk Lockdown
  if (activeKioskExam) {
    return (
      <ExamKioskView
        exam={activeKioskExam}
        onExitKiosk={handleExitKiosk}
      />
    );
  }

  return (
    <div className="min-h-screen bg-page text-ink flex flex-col font-sans selection:bg-brand-sky/30">
      <RouteSync />

      {/* Sticky White-and-Blue Top Navigation Bar */}
      <Navbar
        onSearchChange={setNavbarSearchQuery}
        onStartExamKiosk={() => handleStartExamKiosk(KIOSK_EXAM_DATA)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-7 pb-28 min-[860px]:pb-12">
        {/* Page Transition: 300ms fade with 8px vertical shift on route change */}
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  resources={resources}
                  onStartExamKiosk={handleStartExamKiosk}
                  onPreviewResource={setPreviewResource}
                  onDownloadResource={handleDownloadResource}
                  onJoinLive={handleJoinLive}
                  onDownloadHallTicket={() => setShowHallTicketModal(true)}
                  onResourceAdded={handleResourceAdded}
                  downloadingId={downloadingId}
                />
              }
            />
            <Route
              path="/courses"
              element={
                <Courses
                  onPreviewResource={setPreviewResource}
                  resources={resources}
                />
              }
            />
            <Route
              path="/resources"
              element={
                <Resources
                  resources={resources}
                  onResourceAdded={handleResourceAdded}
                  onPreviewResource={setPreviewResource}
                  onDownloadResource={handleDownloadResource}
                  downloadingId={downloadingId}
                  searchQuery={navbarSearchQuery}
                />
              }
            />
            <Route
              path="/live"
              element={
                <Live
                  onJoinLive={handleJoinLive}
                />
              }
            />
            <Route
              path="/exams"
              element={
                <Exams
                  onStartExamKiosk={handleStartExamKiosk}
                  onDownloadHallTicket={() => setShowHallTicketModal(true)}
                />
              }
            />
            <Route
              path="/settings"
              element={<Settings />}
            />
            {/* Unknown paths redirect to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.div>
      </main>

      {/* Fixed Bottom Tab Bar below 860px with safe-area padding */}
      <BottomTabBar />

      {/* 1. Document Preview Reader Modal */}
      {previewResource && (
        <Modal
          isOpen={Boolean(previewResource)}
          onClose={() => setPreviewResource(null)}
          title={previewResource.title}
          maxWidth="max-w-2xl"
        >
          <div className="space-y-4">
            <div className="p-4 rounded-control bg-page/70 border border-line flex items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <span className="font-semibold text-ink">
                  {previewResource.subjectCode}: {previewResource.subjectName}
                </span>
                <p className="text-ink-muted">
                  {previewResource.unit} • Uploaded by {previewResource.uploadedBy}
                </p>
              </div>
              <Badge variant="blue" size="md">
                {previewResource.type}
              </Badge>
            </div>

            {/* Simulated Reader Canvas */}
            <div className="h-64 sm:h-80 rounded-control border border-line bg-surface p-6 overflow-y-auto space-y-3 font-serif text-sm leading-relaxed text-ink shadow-inner">
              <p className="font-sans text-xs font-semibold text-brand-primary uppercase tracking-wider">
                {previewResource.unit} • Study Guide Excerpt
              </p>
              <h4 className="font-serif text-base font-bold text-ink">
                {previewResource.title}
              </h4>
              <p>
                In multiprogramming systems, process synchronization ensures orderly execution of cooperating processes to maintain data consistency. A critical section refers to a segment of code where shared resources are accessed.
              </p>
              <p>
                Four necessary Coffman conditions for deadlock: 1. Mutual Exclusion, 2. Hold and Wait, 3. No Preemption, and 4. Circular Wait. Prevention requires systematically invalidating at least one of these conditions.
              </p>
              <div className="p-3 bg-page rounded-control border border-line text-xs font-mono text-ink-muted">
                // Semaphore Implementation Primitive<br />
                wait(S) &#123; while (S &lt;= 0); S--; &#125;<br />
                signal(S) &#123; S++; &#125;
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-line">
              <span className="text-xs text-ink-muted">
                File size: <strong className="font-mono text-ink">{previewResource.fileSize}</strong>
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setPreviewResource(null)}
                >
                  Close
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    handleDownloadResource(previewResource);
                    setPreviewResource(null);
                  }}
                  icon={Download}
                >
                  Download copy
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* 2. Interactive WebRTC Live Lecture Modal */}
      {showLiveModal && (
        <Modal
          isOpen={showLiveModal}
          onClose={() => setShowLiveModal(false)}
          title={`Virtual Lecture Room • ${ACTIVE_LIVE_CLASS.subjectCode}`}
          maxWidth="max-w-4xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Left 2 Cols: Main Video & Screen Share Stage */}
              <div className="lg:col-span-2 space-y-3">
                <div className="relative aspect-video bg-slate-950 rounded-control overflow-hidden border border-line flex flex-col justify-between p-3.5 text-white">
                  {/* Stage Header Overlay */}
                  <div className="flex items-center justify-between z-10">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-live-tint text-live-text border border-rose-200">
                      <span className="live-pulse-dot" />
                      <span>ON-AIR</span>
                    </span>
                    <span className="text-xs font-mono bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded text-white/90">
                      54 Students Connected
                    </span>
                  </div>

                  {/* Instructor Stream Simulation */}
                  <div className="my-auto text-center space-y-2">
                    <div className="w-16 h-16 rounded-full bg-brand-primary mx-auto flex items-center justify-center text-white font-serif text-2xl font-bold ring-4 ring-white/20">
                      SN
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-white">Dr. K. Senthil Nathan</p>
                      <p className="text-xs text-brand-sky">Screen Sharing: OS Internals Slides #24</p>
                    </div>
                  </div>

                  {/* In-Call Media Bar */}
                  <div className="flex items-center justify-center gap-2.5 z-10">
                    <button
                      type="button"
                      onClick={() => setIsMicMuted(!isMicMuted)}
                      className={`p-2 rounded-control text-xs font-medium transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center ${
                        isMicMuted ? 'bg-live-tint text-live-text' : 'bg-white/20 hover:bg-white/30 text-white'
                      }`}
                      title={isMicMuted ? "Unmute Mic" : "Mute Mic"}
                    >
                      {isMicMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsVideoOff(!isVideoOff)}
                      className={`p-2 rounded-control text-xs font-medium transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center ${
                        isVideoOff ? 'bg-live-tint text-live-text' : 'bg-white/20 hover:bg-white/30 text-white'
                      }`}
                      title={isVideoOff ? "Turn On Camera" : "Turn Off Camera"}
                    >
                      {isVideoOff ? <VideoOff className="w-4 h-4" /> : <Video className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowLiveModal(false)}
                      className="px-3 py-1.5 rounded-control bg-live hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer min-h-[40px]"
                    >
                      Leave room
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Col: Live Q&A Chat Feed */}
              <div className="flex flex-col h-72 lg:h-auto bg-surface rounded-control border border-line p-3 space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-line text-xs font-semibold text-ink">
                  <span className="flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 stroke-[2] text-brand-primary" />
                    <span>Live Q&A Chat</span>
                  </span>
                  <span className="text-[10px] text-ink-faint">Automated Logs</span>
                </div>

                {/* Messages Container */}
                <div className="flex-1 overflow-y-auto space-y-2 text-xs pr-1">
                  {chatMessages.map((msg, index) => (
                    <div
                      key={index}
                      className={`p-2 rounded-control ${
                        msg.isFaculty
                          ? 'bg-tint/60 border border-brand-sky/40'
                          : 'bg-page border border-line'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] mb-0.5">
                        <span className={`font-semibold ${msg.isFaculty ? 'text-brand-primary' : 'text-ink'}`}>
                          {msg.sender}
                        </span>
                        <span className="text-ink-faint font-mono">{msg.time}</span>
                      </div>
                      <p className="text-ink text-[11px] leading-snug">{msg.text}</p>
                    </div>
                  ))}
                </div>

                {/* Chat Input */}
                <form onSubmit={handleSendMessage} className="pt-2 border-t border-line flex items-center gap-1.5">
                  <input
                    type="text"
                    value={inputMsg}
                    onChange={(e) => setInputMsg(e.target.value)}
                    placeholder="Ask professor a question..."
                    className="flex-1 px-2.5 py-1.5 rounded-control bg-page border border-line text-xs text-ink focus:outline-none focus:border-brand-primary"
                  />
                  <button
                    type="submit"
                    className="p-2 rounded-control bg-brand-primary hover:bg-brand-deep text-white cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
                    aria-label="Send message"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* 3. Official Hall Ticket Modal */}
      <HallTicketModal
        isOpen={showHallTicketModal}
        onClose={() => setShowHallTicketModal(false)}
      />
    </div>
  );
}

/**
 * Root App Component wrapped with HashRouter and Providers
 */
export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <HashRouter>
          <AppRoutes />
        </HashRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
