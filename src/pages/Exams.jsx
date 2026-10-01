import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import AdmitTicket from '../components/ui/AdmitTicket';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import CreateExamForm from '../components/teacher/CreateExamForm';
import ExamSubmissionsView from '../components/teacher/ExamSubmissionsView';
import { UPCOMING_EXAMS, KIOSK_EXAM_DATA, MOCK_ADMIN_DATA } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  FolderLock,
  FilePlus,
  FileSpreadsheet,
  Calendar,
  Clock,
  CheckCircle2,
  Lock,
  Eye,
  Info
} from 'lucide-react';

/**
 * Exams Page ("/exams")
 * - Admit Ticket with Launch kiosk button
 * - Upcoming assessments list
 * - Anti-Cheat Kiosk rules explainer panel (full screen, leaving records a strike, college ID ready)
 * - Faculty role: Exam Builder & Grading Console
 * - Admin role: Live Kiosk Proctoring Hub
 */
export default function Exams({ onStartExamKiosk, onDownloadHallTicket }) {
  const { currentUser, role } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabFromUrl = searchParams.get('tab');

  const [activeTab, setActiveTab] = useState(
    tabFromUrl || (role === 'teacher' ? 'builder' : role === 'admin' ? 'proctoring' : 'candidate')
  );

  useEffect(() => {
    if (tabFromUrl) {
      setActiveTab(tabFromUrl);
    }
  }, [tabFromUrl]);

  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
    if (newTab === 'candidate') {
      searchParams.delete('tab');
    } else {
      searchParams.set('tab', newTab);
    }
    setSearchParams(searchParams);
  };

  const activeExam = UPCOMING_EXAMS[0];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Examinations & anti-cheat kiosk"
        subtitle="Board of Technical Education proctored online examinations with automated violation detection and instant cryptographic receipts."
        currentPath="/exams"
        pageName="Exams"
        actions={
          role === 'teacher' ? (
            <div className="flex items-center gap-2">
              <Button
                variant={activeTab === 'candidate' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => handleTabChange('candidate')}
              >
                Admit ticket
              </Button>
              <Button
                variant={activeTab === 'builder' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => handleTabChange('builder')}
                icon={FilePlus}
              >
                Exam builder
              </Button>
              <Button
                variant={activeTab === 'grading' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => handleTabChange('grading')}
                icon={FileSpreadsheet}
              >
                Grading
              </Button>
            </div>
          ) : role === 'admin' ? (
            <div className="flex items-center gap-2">
              <Button
                variant={activeTab === 'candidate' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => handleTabChange('candidate')}
              >
                Admit ticket
              </Button>
              <Button
                variant={activeTab === 'proctoring' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => handleTabChange('proctoring')}
                icon={ShieldCheck}
              >
                Proctoring hub
              </Button>
            </div>
          ) : null
        }
      />

      {/* Faculty: Exam Builder Tab */}
      {role === 'teacher' && activeTab === 'builder' && (
        <div className="bg-surface rounded-card border border-line p-5 sm:p-6 shadow-subtle space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <h3 className="font-serif text-lg font-semibold text-ink">
              Create New Examination Paper
            </h3>
            <span className="text-xs text-brand-primary font-medium">Faculty Authoring Suite</span>
          </div>
          <CreateExamForm
            onExamCreated={() => handleTabChange('candidate')}
            onPreviewKiosk={onStartExamKiosk}
          />
        </div>
      )}

      {/* Faculty: Grading Console Tab */}
      {role === 'teacher' && activeTab === 'grading' && (
        <div className="space-y-4">
          <ExamSubmissionsView />
        </div>
      )}

      {/* Admin: Live Proctoring Tab */}
      {role === 'admin' && activeTab === 'proctoring' && (
        <div className="bg-surface rounded-card border border-line p-5 sm:p-6 space-y-4 shadow-subtle">
          <div className="flex items-center justify-between pb-2 border-b border-line">
            <div>
              <h3 className="font-serif text-lg font-semibold text-ink">
                Live examination proctoring & telemetry hub
              </h3>
              <p className="text-xs text-ink-muted">Monitors all active candidates across campus</p>
            </div>
            <span className="text-xs font-mono font-medium text-brand-primary">4 Active Sessions</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="border-b border-line text-ink-muted font-medium bg-page/50">
                <tr>
                  <th className="py-2.5 px-3">Candidate</th>
                  <th className="py-2.5 px-3">Examination</th>
                  <th className="py-2.5 px-3">Strikes Recorded</th>
                  <th className="py-2.5 px-3">Telemetry Event</th>
                  <th className="py-2.5 px-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {MOCK_ADMIN_DATA.liveKioskAudits.map((item, idx) => (
                  <tr key={idx} className="hover:bg-page/40 transition-colors">
                    <td className="py-3 px-3 font-semibold text-ink">
                      {item.studentName} <span className="font-mono text-ink-faint text-[10px]">({item.regNo})</span>
                    </td>
                    <td className="py-3 px-3 text-ink-muted">{item.exam}</td>
                    <td className="py-3 px-3">
                      <span className={`font-mono font-bold ${item.strikes > 0 ? 'text-live-text' : 'text-emerald-700'}`}>
                        {item.strikes} / 3 Strikes
                      </span>
                    </td>
                    <td className="py-3 px-3 font-mono text-ink-muted">{item.lastEvent} ({item.time})</td>
                    <td className="py-3 px-3 text-right">
                      <Badge variant={item.strikes >= 3 ? 'live' : item.strikes > 0 ? 'warn' : 'success'}>
                        {item.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Main Candidate Assessment & Kiosk Launch View */}
      {activeTab === 'candidate' && (
        <div className="space-y-8">
          {/* 1. Primary Admit Ticket */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-semibold text-ink">
                Active examination admit pass
              </h2>
              <span className="text-xs text-ink-muted">
                Candidate: <strong className="text-ink">{currentUser?.name}</strong>
              </span>
            </div>

            <AdmitTicket
              exam={activeExam}
              candidateRegNo={currentUser?.regNo || '23CS4021'}
              onLaunchKiosk={() => onStartExamKiosk && onStartExamKiosk(activeExam)}
              onDownloadHallTicket={onDownloadHallTicket}
            />
          </section>

          {/* 2. Anti-Cheat Kiosk Rules Explainer Panel */}
          <section className="bg-surface rounded-card border border-line p-5 sm:p-7 space-y-4 shadow-subtle">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-control bg-tint text-brand-primary flex items-center justify-center">
                <FolderLock className="w-4 h-4 stroke-[2]" />
              </div>
              <div>
                <h3 className="font-serif text-base sm:text-lg font-semibold text-ink leading-tight">
                  SSM Anti-Cheat Examination Kiosk Protocols
                </h3>
                <p className="text-xs text-ink-muted">
                  Strict academic integrity requirements enforced by the Board of Technical Examinations
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {/* Rule 1: Fullscreen Lockdown */}
              <div className="p-4 rounded-control bg-page/70 border border-line space-y-2">
                <div className="flex items-center gap-2 text-ink font-semibold text-xs">
                  <Lock className="w-4 h-4 text-brand-primary stroke-[1.8]" />
                  <span>Mandatory Fullscreen</span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  The kiosk operates in distraction-free fullscreen mode. Top navigation bars and device taskbars are automatically locked during the session.
                </p>
              </div>

              {/* Rule 2: 3-Strike Threshold */}
              <div className="p-4 rounded-control bg-page/70 border border-line space-y-2">
                <div className="flex items-center gap-2 text-ink font-semibold text-xs">
                  <AlertTriangle className="w-4 h-4 text-amber-700 stroke-[1.8]" />
                  <span>3-Strike Misconduct Limit</span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Switching browser tabs, minimizing the window, or pressing prohibited shortcuts (Escape, Alt+Tab) logs an integrity strike. Accumulating 3 strikes auto-terminates the paper.
                </p>
              </div>

              {/* Rule 3: Keep ID Ready */}
              <div className="p-4 rounded-control bg-page/70 border border-line space-y-2">
                <div className="flex items-center gap-2 text-ink font-semibold text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 stroke-[1.8]" />
                  <span>Keep College ID Ready</span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Have your physical SSM Polytechnic Student ID or official printed Hall Ticket ready for spot inspection by the digital proctor.
                </p>
              </div>
            </div>
          </section>

          {/* 3. Upcoming Assessments Schedule */}
          <section className="space-y-4">
            <div>
              <h3 className="font-serif text-lg font-semibold text-ink">
                Remaining examination timetable
              </h3>
              <p className="text-xs text-ink-muted">Board examinations scheduled for Semester VI</p>
            </div>

            <div className="bg-surface rounded-card border border-line divide-y divide-line overflow-hidden shadow-subtle">
              {UPCOMING_EXAMS.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-page transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="blue" size="sm" className="font-mono">
                        {item.subjectCode}
                      </Badge>
                      <span className="text-xs text-ink-muted font-medium">
                        {item.totalMarks} Marks • {item.durationMinutes} Minutes
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-ink leading-snug">
                      {item.subjectName}
                    </h4>
                    <p className="text-xs text-ink-muted">
                      {item.syllabus}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 sm:text-right">
                    <div>
                      <span className="block text-xs font-semibold text-brand-primary">
                        {item.date}
                      </span>
                      <span className="block text-xs text-ink-muted font-mono">
                        {item.time}
                      </span>
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onStartExamKiosk && onStartExamKiosk(item)}
                    >
                      Enter kiosk
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
