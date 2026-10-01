import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import LiveStreamStudio from '../components/teacher/LiveStreamStudio';
import { ACTIVE_LIVE_CLASS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import {
  Video,
  Radio,
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  ExternalLink,
  BookOpen
} from 'lucide-react';

const UPCOMING_SCHEDULE = [
  {
    id: 'live-up-1',
    subjectCode: 'CS604',
    subjectName: 'Cyber & Network Security',
    topic: 'Modern Cryptographic Protocols & TLS 1.3 Handshake',
    instructor: 'Dr. K. Senthil Nathan',
    date: 'Tomorrow',
    time: '11:00 AM IST',
    duration: '60 mins',
  },
  {
    id: 'live-up-2',
    subjectCode: 'CS601',
    subjectName: 'Cloud Computing & DevOps',
    topic: 'Continuous Deployment with GitHub Actions & ArgoCD',
    instructor: 'Prof. S. Priyadharshini',
    date: 'Friday',
    time: '02:30 PM IST',
    duration: '45 mins',
  },
  {
    id: 'live-up-3',
    subjectCode: 'CS603',
    subjectName: 'Full Stack Web Development',
    topic: 'Database Indexing & PostgreSQL Performance Tuning',
    instructor: 'Prof. M. Vijay',
    date: 'Monday',
    time: '10:00 AM IST',
    duration: '50 mins',
  },
];

/**
 * Live Page ("/live")
 * - "Live now" card with Join class button
 * - Upcoming classes list
 * - Teacher role: Live Stream Studio integration
 */
export default function Live({ onJoinLive }) {
  const { role } = useAuth();
  const [searchParams] = useSearchParams();
  const studioParam = searchParams.get('studio') === 'true';
  const [showStudio, setShowStudio] = useState(studioParam);

  useEffect(() => {
    if (studioParam) {
      setShowStudio(true);
    }
  }, [studioParam]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Live classrooms & lectures"
        subtitle="WebRTC high-definition virtual lectures with screen share, automated attendance logging, and live Q&A chat."
        currentPath="/live"
        pageName="Live"
        actions={
          role === 'teacher' ? (
            <Button
              variant={showStudio ? 'secondary' : 'primary'}
              size="sm"
              onClick={() => setShowStudio(!showStudio)}
              icon={Radio}
            >
              {showStudio ? 'Close studio' : 'Start live stream'}
            </Button>
          ) : null
        }
      />

      {/* Teacher Broadcast Studio (Expandable for faculty) */}
      {role === 'teacher' && showStudio && (
        <div className="bg-surface rounded-card border border-brand-sky/60 p-5 shadow-card-hover space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <h3 className="font-serif text-base font-semibold text-ink">
              Live Stream Broadcast Studio
            </h3>
            <span className="text-xs text-brand-primary font-medium">Verified Faculty Stage</span>
          </div>
          <LiveStreamStudio />
        </div>
      )}

      {/* 1. Main Live-Now Banner Card */}
      <section className="bg-surface rounded-card border border-line p-5 sm:p-7 shadow-subtle hover:shadow-card-hover transition-all duration-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            {/* Live Indicator Pill */}
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-badge text-xs font-semibold bg-live-tint text-live-text border border-rose-200">
                <span className="live-pulse-dot" />
                <span>Live now</span>
              </span>
              <span className="text-xs text-ink-muted">
                {ACTIVE_LIVE_CLASS.attendeesCount} candidates in attendance
              </span>
            </div>

            {/* Topic & Subject */}
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink leading-tight">
              {ACTIVE_LIVE_CLASS.topic}
            </h2>

            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              <span className="font-semibold text-brand-primary font-mono">{ACTIVE_LIVE_CLASS.subjectCode}</span>
              <span>•</span>
              <span className="text-ink">{ACTIVE_LIVE_CLASS.subjectName}</span>
              <span>•</span>
              <span className="text-ink-muted">Conducted by {ACTIVE_LIVE_CLASS.instructor}</span>
            </div>

            <p className="text-xs text-ink-muted pt-1">
              Started {ACTIVE_LIVE_CLASS.startedAt}. Entering records automated presence in the Department Attendance Registry.
            </p>
          </div>

          {/* Join Button */}
          <div className="shrink-0 flex flex-col sm:flex-row items-center gap-3">
            <Button
              variant="primary"
              size="lg"
              onClick={onJoinLive}
              icon={Video}
              className="w-full sm:w-auto"
            >
              Join lecture room
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Upcoming Classes Schedule List */}
      <section className="space-y-4">
        <div>
          <h3 className="font-serif text-lg font-semibold text-ink">
            Upcoming scheduled lectures
          </h3>
          <p className="text-xs text-ink-muted">Lectures scheduled for Semester VI courses this week</p>
        </div>

        <div className="bg-surface rounded-card border border-line divide-y divide-line overflow-hidden shadow-subtle">
          {UPCOMING_SCHEDULE.map((item) => (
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
                    {item.subjectName}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-ink leading-snug">
                  {item.topic}
                </h4>
                <p className="text-xs text-ink-muted">
                  {item.instructor} • <span className="font-mono text-ink-faint">{item.duration}</span>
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
                <span className="text-[11px] px-2.5 py-1 rounded-badge bg-page text-ink-muted border border-line">
                  Scheduled
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
