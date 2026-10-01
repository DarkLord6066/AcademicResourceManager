import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/common/PageHeader';
import AdmitTicket from '../components/ui/AdmitTicket';
import BookmarkCard from '../components/ui/BookmarkCard';
import CatalogueCard from '../components/ui/CatalogueCard';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import TeacherDashboard from '../components/teacher/TeacherDashboard';
import AdminDashboard from '../components/admin/AdminDashboard';
import {
  UPCOMING_EXAMS,
  ACTIVE_LIVE_CLASS,
  COURSES,
  MOCK_ADMIN_DATA,
  MOCK_SUBMISSIONS
} from '../data/mockData';
import {
  Video,
  ArrowRight,
  Radio,
  FileSpreadsheet,
  UploadCloud,
  FilePlus,
  Users,
  Shield,
  BarChart3,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles
} from 'lucide-react';

export default function Home({
  resources = [],
  onStartExamKiosk,
  onPreviewResource,
  onDownloadResource,
  onJoinLive,
  onDownloadHallTicket,
  onResourceAdded,
  downloadingId
}) {
  const { currentUser, role } = useAuth();
  const [searchParams] = useSearchParams();
  const sectionParam = searchParams.get('section') || 'all';

  // Time-aware greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const name = currentUser?.name?.split(' ')[0] || 'Scholar';
  const nextExam = UPCOMING_EXAMS[0];
  const recentThreeResources = resources.slice(0, 3);

  // Render Role-specific Home views
  if (role === 'teacher') {
    return (
      <div className="space-y-8">
        <PageHeader
          title={`${getGreeting()}, ${name}.`}
          subtitle="SSM Polytechnic Faculty Workspace. Manage study materials, design proctored assessments, and evaluate student submissions."
          currentPath="/"
          pageName="Home"
          actions={
            <Link to="/resources?upload=true">
              <Button variant="primary" icon={UploadCloud}>
                Upload notes
              </Button>
            </Link>
          }
        />
        <TeacherDashboard
          activeSection={sectionParam}
          onResourceAdded={onResourceAdded}
          onPreviewKiosk={onStartExamKiosk}
        />
      </div>
    );
  }

  if (role === 'admin') {
    return (
      <div className="space-y-8">
        <PageHeader
          title={`Academic Council • ${getGreeting()}, Principal.`}
          subtitle="Institutional Governance & Anti-Cheat Monitoring Center for SSM Polytechnic College."
          currentPath="/"
          pageName="Home"
        />
        <AdminDashboard activeSection={sectionParam} />
      </div>
    );
  }

  // DEFAULT: Student Home Screen
  return (
    <div className="space-y-8">
      {/* 1. Header with Breadcrumbs & Fraunces Greeting */}
      <PageHeader
        title={`${getGreeting()}, ${name}.`}
        subtitle={`Your next assessment is ${nextExam.subjectCode}: ${nextExam.subjectName}, ${nextExam.date.toLowerCase()} at ${nextExam.time} in anti-cheat kiosk mode.`}
        currentPath="/"
        pageName="Home"
        actions={
          <div className="flex flex-wrap items-center gap-2 select-none">
            <span className="px-3 py-1 rounded-badge text-xs font-medium bg-tint text-brand-primary border border-brand-sky/40">
              Attendance: <strong className="font-mono font-semibold">94.2%</strong>
            </span>
            <span className="px-3 py-1 rounded-badge text-xs font-medium bg-tint text-brand-primary border border-brand-sky/40">
              CGPA: <strong className="font-mono font-semibold">8.84</strong>
            </span>
            <span className="px-3 py-1 rounded-badge text-xs font-medium bg-surface text-ink-muted border border-line">
              Roll: <strong className="font-mono text-ink font-semibold">{currentUser?.regNo || '23CS4021'}</strong>
            </span>
          </div>
        }
      />

      {/* 2. Side-by-side Desktop Grid: Admit Ticket & Live Now Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Column: Admit Ticket (7 cols on large desktop) */}
        <div className="lg:col-span-7 flex flex-col">
          <AdmitTicket
            exam={nextExam}
            candidateRegNo={currentUser?.regNo || '23CS4021'}
            onLaunchKiosk={() => onStartExamKiosk && onStartExamKiosk(nextExam)}
            onDownloadHallTicket={onDownloadHallTicket}
            className="h-full"
          />
        </div>

        {/* Right Column: "Live now" Broadcast Card (5 cols on large desktop) */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="bg-surface rounded-card border border-line p-5 sm:p-6 flex flex-col justify-between shadow-subtle hover:shadow-card-hover transition-all duration-200 h-full">
            <div>
              {/* Header with Live Badge & Pulsing Red Dot */}
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-badge text-xs font-semibold bg-live-tint text-live-text border border-rose-200">
                  <span className="live-pulse-dot" />
                  <span>Live now</span>
                </span>
                <span className="text-xs font-mono text-ink-muted">
                  {ACTIVE_LIVE_CLASS.attendeesCount} students present
                </span>
              </div>

              {/* Title in Fraunces */}
              <h3 className="font-serif text-lg font-semibold text-ink leading-snug">
                {ACTIVE_LIVE_CLASS.topic}
              </h3>

              <p className="mt-1 text-xs text-ink-muted">
                {ACTIVE_LIVE_CLASS.subjectCode}: {ACTIVE_LIVE_CLASS.subjectName}
              </p>
              <p className="mt-0.5 text-xs text-ink font-medium">
                Conducted by {ACTIVE_LIVE_CLASS.instructor}
              </p>
            </div>

            {/* Bottom Actions */}
            <div className="mt-5 pt-4 border-t border-line/70 flex items-center justify-between gap-3">
              <span className="text-xs text-ink-faint">
                Started {ACTIVE_LIVE_CLASS.startedAt}
              </span>
              <Button
                variant="primary"
                size="sm"
                onClick={onJoinLive}
                icon={Video}
              >
                Join class
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Continue Reading Bookmark Card */}
      <BookmarkCard
        title="Unit 3: Process Synchronization & Deadlock Avoidance"
        courseCode="CS602"
        courseName="Operating Systems Internals"
        pageInfo="Page 42 of 68 • Unit 3"
        progress={62}
        onResume={() => onPreviewResource && onPreviewResource(resources[0])}
      />

      {/* 4. Recent Resources Catalogue Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-ink">
            Recent resources
          </h2>
          <Link
            to="/resources"
            className="text-xs font-medium text-brand-primary hover:text-brand-deep flex items-center gap-1 transition-colors group"
          >
            <span>View all resources</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2] group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="space-y-3">
          {recentThreeResources.map((res) => (
            <CatalogueCard
              key={res.id}
              resource={res}
              onPreview={onPreviewResource}
              onDownload={onDownloadResource}
              isDownloading={downloadingId === res.id}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
