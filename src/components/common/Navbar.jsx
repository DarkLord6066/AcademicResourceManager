import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  GraduationCap,
  ShieldCheck,
  Bell,
  LogOut,
  ChevronDown,
  UserCheck,
  Search,
  BookOpen,
  Sparkles,
  Menu,
  X,
  Home,
  Video,
  FileSpreadsheet,
  Settings,
  UploadCloud,
  FilePlus,
  Radio,
  BarChart3,
  Shield,
  FolderLock,
  User
} from 'lucide-react';

export default function Navbar({ onSearchChange, onStartExamKiosk, onNavigate }) {
  const { currentUser, role, switchRole, logout, college, activeTab, setActiveTab } = useAuth();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [showMobileUserMenu, setShowMobileUserMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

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

  const handleMobileNavClick = (tabId) => {
    if (onNavigate) {
      onNavigate(tabId);
    } else {
      setActiveTab(tabId);
    }
    setIsMobileMenuOpen(false);
  };

  const closeAllMenus = () => {
    setShowRoleMenu(false);
    setShowNotifs(false);
    setShowMobileUserMenu(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs w-full">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
            {/* Left: Mobile Menu Trigger + Logo */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Mobile Hamburger Button */}
              <button
                onClick={() => {
                  closeAllMenus();
                  setIsMobileMenuOpen(true);
                }}
                className="md:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none cursor-pointer"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* Logo & Portal Identity */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-academic-800 via-academic-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-academic-600/20 shrink-0">
                <GraduationCap className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-bold text-slate-900 tracking-tight text-sm sm:text-base md:text-lg">
                    SSM Polytechnic
                  </span>
                  <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-academic-50 text-academic-700 border border-academic-200">
                    ARM Portal
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium hidden md:block">
                  Academic Resource Management • {college.currentSemester}
                </p>
              </div>
            </div>

            {/* Desktop Center Search bar */}
            <div className="flex-1 max-w-md hidden md:block">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search syllabi, notes, exams, or courses..."
                  onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-academic-500/20 focus:border-academic-500 transition-all placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Right Controls: Streamlined & Adaptive for PC and Mobile */}
            <div className="flex items-center gap-1 sm:gap-3 shrink-0">
              {/* Mobile Search Icon Toggle (Mobile only) */}
              <button
                onClick={() => {
                  closeAllMenus();
                  setIsMobileSearchOpen(!isMobileSearchOpen);
                }}
                className="md:hidden p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Toggle search"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* 
                DESKTOP-ONLY Role Switcher
                Hidden on mobile to eliminate overcrowding and layout blowout 
              */}
              <div className="relative hidden sm:block">
                <button
                  onClick={() => {
                    setShowNotifs(false);
                    setShowRoleMenu(!showRoleMenu);
                  }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-academic-300 bg-slate-50/80 hover:bg-academic-50/50 text-xs font-semibold text-slate-700 transition-all cursor-pointer"
                  title="Switch active role for testing"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="capitalize">{role} View</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {showRoleMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowRoleMenu(false)} />
                    <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white shadow-2xl border border-slate-200 py-1.5 z-50 animate-fade-in">
                      <div className="px-3.5 py-2 border-b border-slate-100">
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                          Switch Active Role
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          switchRole('student');
                          setShowRoleMenu(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer ${
                          role === 'student' ? 'text-academic-700 font-bold bg-academic-50/60' : 'text-slate-700'
                        }`}
                      >
                        <div>
                          <p className="font-semibold">Student View</p>
                          <p className="text-[10px] text-slate-400">Arun Kumar (23CS4021)</p>
                        </div>
                        {role === 'student' && <UserCheck className="w-4 h-4 text-academic-600" />}
                      </button>
                      <button
                        onClick={() => {
                          switchRole('teacher');
                          setShowRoleMenu(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer ${
                          role === 'teacher' ? 'text-academic-700 font-bold bg-academic-50/60' : 'text-slate-700'
                        }`}
                      >
                        <div>
                          <p className="font-semibold">Teacher View</p>
                          <p className="text-[10px] text-slate-400">Dr. K. Senthil Nathan (HoD)</p>
                        </div>
                        {role === 'teacher' && <UserCheck className="w-4 h-4 text-academic-600" />}
                      </button>
                      <button
                        onClick={() => {
                          switchRole('admin');
                          setShowRoleMenu(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer ${
                          role === 'admin' ? 'text-academic-700 font-bold bg-academic-50/60' : 'text-slate-700'
                        }`}
                      >
                        <div>
                          <p className="font-semibold">Admin View</p>
                          <p className="text-[10px] text-slate-400">Principal & Academic Council</p>
                        </div>
                        {role === 'admin' && <UserCheck className="w-4 h-4 text-academic-600" />}
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Notifications Bell (Both PC and Mobile, with responsive popover) */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowRoleMenu(false);
                    setShowMobileUserMenu(false);
                    setShowNotifs(!showNotifs);
                  }}
                  className="relative p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                  title="Notifications"
                >
                  <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
                </button>

                {showNotifs && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />
                    {/* Fixed centered on mobile, right-anchored on desktop */}
                    <div className="fixed inset-x-3 top-16 sm:inset-x-auto sm:right-0 sm:absolute sm:top-full mt-1 sm:w-80 rounded-2xl bg-white shadow-2xl border border-slate-200 p-3.5 z-50 animate-fade-in text-xs">
                      <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                        <span className="font-bold text-slate-800">Notifications</span>
                        <span className="text-[10px] bg-academic-100 text-academic-800 px-2 py-0.5 rounded-full font-bold">2 New</span>
                      </div>
                      <div className="divide-y divide-slate-100 mt-1">
                        <div className="py-2.5">
                          <p className="font-semibold text-slate-800">New Study Material Uploaded</p>
                          <p className="text-slate-500 text-[11px] mt-0.5">Dr. K. Senthil Nathan added "Unit 3: Process Synchronization".</p>
                          <span className="text-[10px] text-slate-400">10m ago</span>
                        </div>
                        <div className="py-2.5">
                          <p className="font-semibold text-slate-800">Exam Hall Ticket Released</p>
                          <p className="text-slate-500 text-[11px] mt-0.5">Operating Systems Mid-Semester exam scheduled today at 2:00 PM.</p>
                          <span className="text-[10px] text-slate-400">1h ago</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* 
                DESKTOP User Profile + Dedicated Logout Button
                Visible on sm: and up (spacious and clear)
              */}
              <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-slate-200">
                <img
                  src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                  alt={currentUser?.name}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl object-cover ring-2 ring-slate-100"
                />
                <div className="hidden lg:block text-left">
                  <div className="flex items-center gap-1">
                    <p className="text-xs font-bold text-slate-800 leading-tight truncate max-w-[120px]">
                      {currentUser?.name}
                    </p>
                    {currentUser?.isVerified && (
                      <ShieldCheck className="w-3.5 h-3.5 text-academic-600 shrink-0" title="Verified Faculty" />
                    )}
                  </div>
                  <p className="text-[10px] text-slate-500 leading-tight truncate max-w-[130px]">
                    {currentUser?.email}
                  </p>
                </div>

                {/* Standalone Desktop Logout button */}
                <button
                  onClick={logout}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                  title="Sign out of portal"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>

              {/* 
                MOBILE User Avatar Button
                Single touch target that opens unified Role Switcher + Logout Sheet
                Eliminates all horizontal gaps, crowding, and layout breakages on mobile!
              */}
              <div className="sm:hidden relative">
                <button
                  onClick={() => {
                    setShowNotifs(false);
                    setShowMobileUserMenu(!showMobileUserMenu);
                  }}
                  className="flex items-center p-1 rounded-xl hover:bg-slate-100 transition-colors focus:outline-none cursor-pointer"
                  aria-label="User menu"
                >
                  <img
                    src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                    alt={currentUser?.name}
                    className="w-8 h-8 rounded-xl object-cover ring-2 ring-academic-200"
                  />
                </button>

                {/* Mobile User & Role Switcher Popover */}
                {showMobileUserMenu && (
                  <>
                    <div className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-xs" onClick={() => setShowMobileUserMenu(false)} />
                    <div className="fixed inset-x-3 top-16 z-50 rounded-2xl bg-white shadow-2xl border border-slate-200 p-4 space-y-4 animate-fade-in text-xs">
                      {/* User Identity Info */}
                      <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                        <img
                          src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                          alt={currentUser?.name}
                          className="w-11 h-11 rounded-xl object-cover ring-2 ring-academic-200 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-bold text-slate-900 truncate">{currentUser?.name}</p>
                            <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-academic-100 text-academic-700 capitalize">
                              {role}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 truncate">{currentUser?.email}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">{currentUser?.department}</p>
                        </div>
                      </div>

                      {/* Role Switcher Options */}
                      <div className="space-y-1.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Switch Active View Mode
                        </p>
                        <div className="grid grid-cols-3 gap-1.5">
                          <button
                            onClick={() => {
                              switchRole('student');
                              setShowMobileUserMenu(false);
                            }}
                            className={`py-2 px-1 rounded-xl text-center font-bold text-[11px] transition-all cursor-pointer ${
                              role === 'student'
                                ? 'bg-academic-600 text-white shadow-xs'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            Student
                          </button>
                          <button
                            onClick={() => {
                              switchRole('teacher');
                              setShowMobileUserMenu(false);
                            }}
                            className={`py-2 px-1 rounded-xl text-center font-bold text-[11px] transition-all cursor-pointer ${
                              role === 'teacher'
                                ? 'bg-academic-600 text-white shadow-xs'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            Teacher
                          </button>
                          <button
                            onClick={() => {
                              switchRole('admin');
                              setShowMobileUserMenu(false);
                            }}
                            className={`py-2 px-1 rounded-xl text-center font-bold text-[11px] transition-all cursor-pointer ${
                              role === 'admin'
                                ? 'bg-academic-600 text-white shadow-xs'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            Admin
                          </button>
                        </div>
                      </div>

                      {/* Prominent Mobile Logout Button */}
                      <div className="pt-2 border-t border-slate-100">
                        <button
                          onClick={() => {
                            setShowMobileUserMenu(false);
                            logout();
                          }}
                          className="w-full py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center justify-center gap-2 border border-rose-200 transition-colors cursor-pointer"
                        >
                          <LogOut className="w-4 h-4 text-rose-600" />
                          <span>Sign Out of Portal</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Search Bar Expansion */}
          {isMobileSearchOpen && (
            <div className="md:hidden pb-3 pt-1 border-t border-slate-100 animate-fade-in">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search syllabi, notes, exams, or courses..."
                  onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-academic-500/20 focus:border-academic-500"
                  autoFocus
                />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden overflow-hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fade-in"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer Body */}
          <div className="fixed inset-y-0 left-0 max-w-[280px] w-full bg-white shadow-2xl flex flex-col justify-between p-5 z-10 animate-fade-in overflow-y-auto">
            <div className="space-y-4">
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-academic-600 text-white flex items-center justify-center font-bold">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">SSM Polytechnic</p>
                    <p className="text-[10px] text-slate-500 capitalize">{role} Portal</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* User Identity Card */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <div className="flex items-center gap-2.5">
                  <img
                    src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                    alt="User Avatar"
                    className="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-200"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-900 truncate">{currentUser?.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{currentUser?.email}</p>
                  </div>
                </div>
              </div>

              {/* Role Switcher inside Drawer */}
              <div className="space-y-1">
                <p className="px-1 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  Active Role Mode
                </p>
                <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                  <button
                    onClick={() => {
                      switchRole('student');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`py-1.5 rounded-lg text-center font-bold text-[10px] transition-all cursor-pointer ${
                      role === 'student' ? 'bg-academic-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Student
                  </button>
                  <button
                    onClick={() => {
                      switchRole('teacher');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`py-1.5 rounded-lg text-center font-bold text-[10px] transition-all cursor-pointer ${
                      role === 'teacher' ? 'bg-academic-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Teacher
                  </button>
                  <button
                    onClick={() => {
                      switchRole('admin');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`py-1.5 rounded-lg text-center font-bold text-[10px] transition-all cursor-pointer ${
                      role === 'admin' ? 'bg-academic-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Admin
                  </button>
                </div>
              </div>

              {/* Navigation Links */}
              <nav className="space-y-1 pt-1">
                <p className="px-1 text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">
                  Navigation
                </p>
                {links.map((link) => {
                  const Icon = link.icon;
                  const isActive = activeTab === link.id;

                  return (
                    <button
                      key={link.id}
                      onClick={() => handleMobileNavClick(link.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-academic-600 text-white shadow-xs'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                        <span>{link.label}</span>
                      </div>
                      {link.badge && (
                        <span
                          className={`px-2 py-0.5 text-[9px] font-bold rounded-full ${
                            link.isLiveBadge
                              ? isActive
                                ? 'bg-red-500 text-white'
                                : 'bg-red-100 text-red-700'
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

              {/* Quick Launch Anti-Cheat Kiosk */}
              <div className="pt-1">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    if (onStartExamKiosk) onStartExamKiosk();
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-400 font-bold text-xs flex items-center justify-center gap-2 border border-slate-800 shadow-sm cursor-pointer"
                >
                  <FolderLock className="w-4 h-4 text-emerald-400" />
                  <span>Launch Exam Kiosk</span>
                </button>
              </div>
            </div>

            {/* Drawer Footer with Sign Out */}
            <div className="pt-4 border-t border-slate-100 space-y-2 text-center">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  logout();
                }}
                className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center justify-center gap-2 border border-rose-200 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-rose-600" />
                <span>Sign Out</span>
              </button>
              <p className="text-[10px] text-slate-400">{college.code} • {college.academicYear}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
