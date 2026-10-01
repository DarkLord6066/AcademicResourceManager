import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Home,
  BookOpen,
  Video,
  FileSpreadsheet,
  Settings,
  UploadCloud,
  FilePlus,
  Radio,
  BarChart3,
  Shield,
  HelpCircle,
  FolderLock
} from 'lucide-react';

export default function Sidebar({ onStartExamKiosk, onNavigate }) {
  const { role, activeTab, setActiveTab, currentUser, college } = useAuth();

  const studentLinks = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'courses', label: 'My Courses', icon: BookOpen, badge: '5' },
    { id: 'live', label: 'Live Classes', icon: Video, badge: '1 LIVE', isLiveBadge: true },
    { id: 'exams', label: 'Exams', icon: FileSpreadsheet, badge: 'Today' },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const teacherLinks = [
    { id: 'home', label: 'Overview', icon: Home },
    { id: 'upload', label: 'Upload Materials', icon: UploadCloud },
    { id: 'create-exam', label: 'Create Exam', icon: FilePlus, highlight: true },
    { id: 'submissions', label: 'Exam Submissions', icon: FileSpreadsheet, badge: '3' },
    { id: 'live-studio', label: 'Live Studio', icon: Radio },
    { id: 'courses', label: 'Course Syllabi', icon: BookOpen },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const adminLinks = [
    { id: 'home', label: 'Council Overview', icon: Home },
    { id: 'kiosk-monitor', label: 'Kiosk Control Hub', icon: Shield, badge: '5 Live' },
    { id: 'department-audits', label: 'Dept Compliance', icon: BarChart3 },
    { id: 'circulars', label: 'Broadcast Circular', icon: Radio },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const links = role === 'student' ? studentLinks : role === 'admin' ? adminLinks : teacherLinks;

  return (
    <aside className="w-64 shrink-0 hidden md:flex flex-col bg-white border-r border-porcelain-border sticky top-16 h-[calc(100vh-4rem)] p-4 justify-between overflow-y-auto">
      <div className="space-y-6">
        {/* Role Identity Tag */}
        <div className="p-3.5 bg-porcelain-bg-from border border-porcelain-border rounded-card">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-porcelain-faint">
              Department Portal
            </span>
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-porcelain-track text-porcelain-ink capitalize">
              {role}
            </span>
          </div>
          <p className="text-xs font-bold text-porcelain-ink mt-1.5 truncate">
            {currentUser?.department || "Computer Science & Engg."}
          </p>
          <p className="text-[11px] text-porcelain-muted">
            {currentUser?.regNo ? `Reg: ${currentUser.regNo}` : currentUser?.designation || "Faculty Member"}
          </p>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1">
          <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-porcelain-faint mb-2">
            Navigation
          </p>
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;

            return (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  if (onNavigate) {
                    onNavigate(link.id);
                  } else {
                    setActiveTab(link.id);
                  }
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-control text-xs font-semibold transition-all duration-150 group cursor-pointer min-h-[44px] ${
                  isActive
                    ? 'bg-porcelain-ink text-white shadow-porcelain-sm'
                    : 'text-porcelain-muted hover:text-porcelain-ink hover:bg-porcelain-track/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 stroke-[1.75] transition-colors ${
                      isActive ? 'text-white' : 'text-porcelain-faint group-hover:text-porcelain-ink'
                    }`}
                  />
                  <span>{link.label}</span>
                </div>

                {link.badge && (
                  <span
                    className={`px-2 py-0.5 text-[9px] font-bold rounded-full transition-colors ${
                      link.isLiveBadge
                        ? isActive
                          ? 'bg-rose-500 text-white animate-pulse'
                          : 'bg-rose-100 text-rose-700 animate-pulse'
                        : isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-porcelain-track text-porcelain-muted'
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Kiosk Launch Shortcut */}
        <div className="pt-2">
          <div className="p-3.5 rounded-card bg-porcelain-ink text-white shadow-porcelain-sm space-y-2.5">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400 stroke-[1.75]" />
              <span className="text-xs font-bold tracking-tight">Anti-Cheat Lockdown</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-snug">
              Secure full-screen exam kiosk with strike telemetry simulation.
            </p>
            <button
              type="button"
              onClick={onStartExamKiosk}
              className="w-full py-2 px-3 rounded-control bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer min-h-[38px]"
            >
              <FolderLock className="w-3.5 h-3.5 stroke-[1.75]" />
              <span>Launch Exam Kiosk</span>
            </button>
          </div>
        </div>
      </div>

      {/* Institutional Credentials */}
      <div className="pt-4 border-t border-porcelain-divider text-[11px] text-porcelain-faint space-y-1">
        <div className="flex items-center justify-between text-porcelain-muted font-medium">
          <span>{college.code}</span>
          <span className="flex items-center gap-1">
            <HelpCircle className="w-3 h-3 text-porcelain-faint stroke-[1.75]" /> Helpdesk
          </span>
        </div>
        <p className="text-[10px] text-porcelain-faint truncate">
          Identity bound to {college.domain}
        </p>
      </div>
    </aside>
  );
}
