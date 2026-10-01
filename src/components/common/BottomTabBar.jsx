import React, { useMemo } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Home,
  BookOpen,
  FolderOpen,
  Video,
  FileSpreadsheet,
  Settings,
  UploadCloud,
  FilePlus,
  Radio,
  Shield,
  BarChart3,
  BellRing
} from 'lucide-react';

/**
 * Mobile Fixed Bottom Tab Bar (shown below 860px)
 * Role-aware routes for Student, Teacher, and Admin personas
 * Active tab shows a 3px primary-blue bar above the icon
 * Safe-area bottom padding with pb-safe
 */
export default function BottomTabBar() {
  const { role } = useAuth();
  const location = useLocation();

  const tabs = useMemo(() => {
    if (role === 'teacher') {
      return [
        { to: '/', label: 'Home', icon: Home, end: true },
        { to: '/resources?upload=true', label: 'Upload', icon: UploadCloud },
        { to: '/live?studio=true', label: 'Studio', icon: Radio, isLive: true },
        { to: '/exams?tab=builder', label: 'Builder', icon: FilePlus },
        { to: '/exams?tab=grading', label: 'Grading', icon: FileSpreadsheet },
        { to: '/settings', label: 'Settings', icon: Settings },
      ];
    }
    if (role === 'admin') {
      return [
        { to: '/', label: 'Council', icon: Home, end: true },
        { to: '/exams?tab=proctoring', label: 'Kiosk Hub', icon: Shield },
        { to: '/?section=compliance', label: 'Compliance', icon: BarChart3 },
        { to: '/?section=circulars', label: 'Circulars', icon: BellRing },
        { to: '/settings', label: 'Settings', icon: Settings },
      ];
    }
    return [
      { to: '/', label: 'Home', icon: Home, end: true },
      { to: '/courses', label: 'Courses', icon: BookOpen, badge: '5' },
      { to: '/resources', label: 'Resources', icon: FolderOpen },
      { to: '/live', label: 'Live', icon: Video, isLive: true },
      { to: '/exams', label: 'Exams', icon: FileSpreadsheet, badge: 'Today' },
      { to: '/settings', label: 'Settings', icon: Settings },
    ];
  }, [role]);

  const isTabActive = (tab) => {
    const [tabPath, tabQuery] = tab.to.split('?');
    if (tabPath !== location.pathname) return false;
    if (tabQuery) {
      return location.search.includes(tabQuery);
    }
    if (tab.end) {
      return location.pathname === tabPath && (!location.search || location.search === '');
    }
    return true;
  };

  return (
    <nav
      aria-label="Mobile Navigation"
      className="min-[860px]:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-t border-line px-1 py-1 flex items-center justify-around pb-safe shadow-subtle select-none"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = isTabActive(tab);

        return (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={`relative flex flex-col items-center justify-center min-h-[44px] min-w-[44px] px-2 py-1 rounded-control transition-colors ${
              active
                ? 'text-brand-primary font-semibold'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {/* 3px Primary-Blue bar above active tab icon */}
            {active && (
              <span
                aria-hidden="true"
                className="absolute top-0 w-8 h-[3px] bg-brand-primary rounded-full"
              />
            )}

            <div className="relative mt-1">
              <Icon className="w-5 h-5 stroke-[1.75]" />

              {/* Pulsing red dot for Live tab */}
              {tab.isLive && (
                <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-live animate-pulse" />
              )}

              {/* Small badge if applicable */}
              {tab.badge && !tab.isLive && (
                <span className="absolute -top-1 -right-2 text-[9px] font-mono px-1 rounded-full bg-tint text-brand-primary border border-brand-sky/40">
                  {tab.badge}
                </span>
              )}
            </div>

            <span className="text-[10px] tracking-tight mt-0.5">{tab.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
