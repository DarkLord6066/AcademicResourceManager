import React, { useState } from 'react';
import PageHeader from '../components/common/PageHeader';
import StudentIdCard from '../components/ui/StudentIdCard';
import Switch from '../components/ui/Switch';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/common/Toast';
import {
  ShieldCheck,
  School,
  Mail,
  HelpCircle,
  Bell,
  BookOpen,
  Lock,
  ExternalLink,
  Save,
  CheckCircle2
} from 'lucide-react';

/**
 * Settings Page ("/settings")
 * - Student ID Card component
 * - Department card details (moved from old sidebar: department, reg number, identity bound, helpdesk link)
 * - Accessible preference switches (exam reminders, new resource alerts, etc.)
 */
export default function Settings() {
  const { currentUser, role, college, logout } = useAuth();
  const { addToast } = useToast();

  // Local preferences state (toggles)
  const [preferences, setPreferences] = useState({
    examReminders: true,
    resourceAlerts: true,
    attendanceDigest: false,
    autoSyncProgress: true,
  });

  const handleToggle = (key) => {
    setPreferences((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      addToast(next[key] ? "Preference enabled" : "Preference disabled", "info");
      return next;
    });
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Settings & institutional identity"
        subtitle="Manage your official SSM Polytechnic identity credentials, department binding, and notification preferences."
        currentPath="/settings"
        pageName="Settings"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Student / Faculty ID Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-1">
            <h3 className="font-serif text-base font-semibold text-ink">
              Digital Institutional Identity
            </h3>
            <p className="text-xs text-ink-muted">
              Official identity docket verified against the DOTE student register
            </p>
          </div>

          <StudentIdCard
            user={currentUser}
            college={college}
          />
        </div>

        {/* Right Column: Department Details Card & Preferences */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Department Card Details (Moved from old left sidebar) */}
          <div className="bg-surface rounded-card border border-line p-5 sm:p-6 shadow-subtle space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-line">
              <div className="w-8 h-8 rounded-control bg-tint text-brand-primary flex items-center justify-center">
                <School className="w-4 h-4 stroke-[2]" />
              </div>
              <div>
                <h3 className="font-serif text-base font-semibold text-ink">
                  Department & Affiliation Docket
                </h3>
                <p className="text-xs text-ink-muted">Institutional registration metadata</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-control bg-page/70 border border-line space-y-1">
                <span className="text-ink-muted block text-[11px]">Academic Department</span>
                <span className="font-semibold text-ink block text-sm">
                  {currentUser?.department || "Computer Science & Engineering"}
                </span>
                <span className="text-ink-faint block">{college.name}</span>
              </div>

              <div className="p-3.5 rounded-control bg-page/70 border border-line space-y-1">
                <span className="text-ink-muted block text-[11px]">Registration / Employee ID</span>
                <span className="font-mono font-bold text-ink block text-sm">
                  {currentUser?.regNo || currentUser?.id || "23CS4021"}
                </span>
                <span className="text-ink-faint block">{college.academicYear} • {college.code}</span>
              </div>
            </div>

            {/* Strict Identity Bound Notice */}
            <div className="p-3.5 rounded-control bg-tint/60 border border-brand-sky/40 flex items-start gap-2.5 text-xs text-brand-deep">
              <ShieldCheck className="w-4 h-4 text-brand-primary shrink-0 mt-0.5 stroke-[2]" />
              <div className="space-y-0.5">
                <p className="font-semibold text-brand-primary">
                  Identity bound to {college.domain}
                </p>
                <p className="text-ink-muted leading-relaxed">
                  Your academic session is cryptographically bound to <span className="font-mono font-medium text-ink">{currentUser?.email}</span>. Only institutional email domains are authorized to access question papers and exam kiosks.
                </p>
              </div>
            </div>

            {/* College IT Helpdesk Link */}
            <div className="pt-2 flex items-center justify-between text-xs text-ink-muted border-t border-line">
              <span className="flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-ink-faint stroke-[1.8]" />
                <span>Need credential changes or helpdesk support?</span>
              </span>
              <a
                href="mailto:helpdesk@ssmpoly.ac.in"
                className="font-medium text-brand-primary hover:text-brand-deep flex items-center gap-1 transition-colors"
              >
                <span>Contact IT Cell</span>
                <ExternalLink className="w-3 h-3 stroke-[2]" />
              </a>
            </div>
          </div>

          {/* 2. Notification & Portal Preferences (Accessible Switches) */}
          <div className="bg-surface rounded-card border border-line p-5 sm:p-6 shadow-subtle space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-line">
              <div className="w-8 h-8 rounded-control bg-tint text-brand-primary flex items-center justify-center">
                <Bell className="w-4 h-4 stroke-[2]" />
              </div>
              <div>
                <h3 className="font-serif text-base font-semibold text-ink">
                  Notification & Portal Preferences
                </h3>
                <p className="text-xs text-ink-muted">Configure timely reminders and study alerts</p>
              </div>
            </div>

            <div className="divide-y divide-line">
              {/* Toggle 1: Exam Reminders */}
              <div className="py-3 flex items-center justify-between gap-4">
                <div className="space-y-0.5 max-w-md">
                  <label htmlFor="toggle-exam-reminders" className="text-sm font-semibold text-ink block cursor-pointer">
                    Examination Reminders
                  </label>
                  <p className="text-xs text-ink-muted">
                    Receive alert notices 1 hour before scheduled proctored assessments.
                  </p>
                </div>
                <Switch
                  id="toggle-exam-reminders"
                  checked={preferences.examReminders}
                  onChange={() => handleToggle('examReminders')}
                  aria-label="Toggle examination reminders"
                />
              </div>

              {/* Toggle 2: New Resource Alerts */}
              <div className="py-3 flex items-center justify-between gap-4">
                <div className="space-y-0.5 max-w-md">
                  <label htmlFor="toggle-resource-alerts" className="text-sm font-semibold text-ink block cursor-pointer">
                    New Resource Alerts
                  </label>
                  <p className="text-xs text-ink-muted">
                    Notify when faculty publishes lecture notes, slides, or model papers.
                  </p>
                </div>
                <Switch
                  id="toggle-resource-alerts"
                  checked={preferences.resourceAlerts}
                  onChange={() => handleToggle('resourceAlerts')}
                  aria-label="Toggle new resource alerts"
                />
              </div>

              {/* Toggle 3: Auto-sync Reading Progress */}
              <div className="py-3 flex items-center justify-between gap-4">
                <div className="space-y-0.5 max-w-md">
                  <label htmlFor="toggle-autosync" className="text-sm font-semibold text-ink block cursor-pointer">
                    Auto-sync Reading Progress
                  </label>
                  <p className="text-xs text-ink-muted">
                    Synchronize your "Continue reading" bookmark progress across devices.
                  </p>
                </div>
                <Switch
                  id="toggle-autosync"
                  checked={preferences.autoSyncProgress}
                  onChange={() => handleToggle('autoSyncProgress')}
                  aria-label="Toggle auto-sync reading progress"
                />
              </div>

              {/* Toggle 4: Weekly Attendance Digest */}
              <div className="py-3 flex items-center justify-between gap-4">
                <div className="space-y-0.5 max-w-md">
                  <label htmlFor="toggle-attendance" className="text-sm font-semibold text-ink block cursor-pointer">
                    Weekly Attendance Digest
                  </label>
                  <p className="text-xs text-ink-muted">
                    Send summary report of live lecture presence to your registered inbox.
                  </p>
                </div>
                <Switch
                  id="toggle-attendance"
                  checked={preferences.attendanceDigest}
                  onChange={() => handleToggle('attendanceDigest')}
                  aria-label="Toggle weekly attendance digest"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
