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
    <aside className="w-64 shrink-0 hidden md:flex flex-col bg-white border-r border-slate-200 sticky top-16 h-[calc(100vh-4rem)] p-4 justify-between overflow-y-auto">
      <div className="space-y-6">
        {/* Role Identity Tag */}
        <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Department Portal
            </span>
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-academic-100 text-academic-700 capitalize">
              {role}
            </span>
          </div>
          <p className="text-xs font-semibold text-slate-800 mt-1 truncate">
            {currentUser?.department || "Computer Science & Engg."}
          </p>
          <p className="text-[11px] text-slate-500">
            {currentUser?.regNo ? `Reg: ${currentUser.regNo}` : currentUser?.designation || "Faculty Member"}
          </p>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1.5">
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Main Navigation
          </p>
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;

            return (
              <button
                key={link.id}
                onClick={() => {
                  if (onNavigate) {
                    onNavigate(link.id);
                  } else {
                    setActiveTab(link.id);
                  }
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 group cursor-pointer ${
                  isActive
                    ? 'bg-academic-600 text-white shadow-md shadow-academic-600/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-700'
                    }`}
                  />
                  <span>{link.label}</span>
                </div>

                {link.badge && (
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold rounded-full transition-colors ${
                      link.isLiveBadge
                        ? isActive
                          ? 'bg-red-500 text-white animate-pulse'
                          : 'bg-red-100 text-red-700 animate-pulse'
                        : isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Kiosk Launch Button (Direct shortcut for testing examination) */}
        <div className="pt-2">
          <div className="p-3 rounded-xl bg-gradient-to-br from-slate-900 to-navy-900 text-white shadow-lg space-y-2.5">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold tracking-wide">Exam Kiosk Mode</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-snug">
              Simulate the full-screen, anti-cheat lockdown environment directly.
            </p>
            <button
              onClick={onStartExamKiosk}
              className="w-full py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              <FolderLock className="w-3.5 h-3.5" />
              Launch Anti-Cheat Kiosk
            </button>
          </div>
        </div>
      </div>

      {/* College Identity & Support */}
      <div className="pt-4 border-t border-slate-200 text-[11px] text-slate-400 space-y-1">
        <div className="flex items-center justify-between text-slate-500 font-medium">
          <span>{college.code}</span>
          <span className="flex items-center gap-1">
            <HelpCircle className="w-3 h-3 text-slate-400" /> Helpdesk
          </span>
        </div>
        <p className="text-[10px] text-slate-400 truncate">
          Identity bound to {college.domain}
        </p>
      </div>
    </aside>
  );
}
