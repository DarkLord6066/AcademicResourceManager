import React, { useState, useRef, useEffect, useMemo } from 'react';
import { NavLink, useLocation, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import SearchField from '../ui/SearchField';
import Badge from '../ui/Badge';
import {
  GraduationCap,
  Bell,
  LogOut,
  ChevronDown,
  UserCheck,
  Search,
  ShieldCheck,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar({ onSearchChange, onStartExamKiosk }) {
  const { currentUser, role, switchRole, logout, college } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  // Gliding underline state and ref
  const navContainerRef = useRef(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });

  // Dynamic Navigation Links based on active user role
  const navLinks = useMemo(() => {
    if (role === 'teacher') {
      return [
        { to: '/', label: 'Home', end: true },
        { to: '/courses', label: 'Courses' },
        { to: '/resources', label: 'Resources' },
        { to: '/resources?upload=true', label: 'Upload' },
        { to: '/live?studio=true', label: 'Studio', isLive: true },
        { to: '/exams?tab=builder', label: 'Builder' },
        { to: '/exams?tab=grading', label: 'Grading' },
        { to: '/settings', label: 'Settings' },
      ];
    }
    if (role === 'admin') {
      return [
        { to: '/', label: 'Council', end: true },
        { to: '/courses', label: 'Courses' },
        { to: '/resources', label: 'Resources' },
        { to: '/exams?tab=proctoring', label: 'Kiosk Hub' },
        { to: '/?section=compliance', label: 'Compliance' },
        { to: '/?section=circulars', label: 'Circulars' },
        { to: '/settings', label: 'Settings' },
      ];
    }
    return [
      { to: '/', label: 'Home', end: true },
      { to: '/courses', label: 'Courses', badge: '5' },
      { to: '/resources', label: 'Resources' },
      { to: '/live', label: 'Live', isLive: true },
      { to: '/exams', label: 'Exams', badge: 'Today' },
      { to: '/settings', label: 'Settings' },
    ];
  }, [role]);

  const isLinkActive = (link) => {
    const [linkPath, linkQuery] = link.to.split('?');
    if (linkPath !== location.pathname) return false;
    if (linkQuery) {
      return location.search.includes(linkQuery);
    }
    if (link.end) {
      return location.pathname === linkPath && (!location.search || location.search === '');
    }
    return true;
  };

  // Update gliding underline position when route changes
  useEffect(() => {
    const updateIndicator = () => {
      if (!navContainerRef.current) return;
      const activeLink = navContainerRef.current.querySelector('a.nav-active');
      if (activeLink) {
        const containerRect = navContainerRef.current.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        setIndicatorStyle({
          left: linkRect.left - containerRect.left,
          width: linkRect.width,
          opacity: 1,
        });
      } else {
        setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
      }
    };

    // Small delay to ensure DOM has updated
    const timer = setTimeout(updateIndicator, 50);
    window.addEventListener('resize', updateIndicator);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [location.pathname, location.search, role]);

  const handleSearch = (val) => {
    setSearchVal(val);
    if (onSearchChange) onSearchChange(val);
  };

  const handleSearchSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/resources?q=${encodeURIComponent(searchVal.trim())}`);
      setIsSearchOpen(false);
    }
  };

  const closeDropdowns = () => {
    setShowRoleMenu(false);
    setShowNotifs(false);
    setShowUserMenu(false);
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-b border-line w-full pt-safe">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-4">
          {/* Left: 36px Primary-Blue Rounded Logo + Wordmark */}
          <Link
            to="/"
            onClick={closeDropdowns}
            className="flex items-center gap-3 shrink-0 select-none group"
          >
            <div className="w-9 h-9 rounded-control logo-badge-blue flex items-center justify-center text-white shadow-subtle group-hover:opacity-90 transition-opacity">
              <GraduationCap className="w-5 h-5 stroke-[1.8] text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-serif font-semibold text-base sm:text-lg text-ink tracking-tight">
                SSM Library
              </span>
              <span className="text-[11px] text-ink-muted font-normal hidden sm:block">
                SSM Polytechnic College
              </span>
            </div>
          </Link>

          {/* Centre/Left: Desktop Navigation Links with Gliding 3px Underline */}
          <nav
            ref={navContainerRef}
            aria-label="Primary Navigation"
            className="hidden min-[860px]:flex items-center gap-1 relative h-full self-stretch"
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={`relative flex items-center gap-1.5 px-3 py-2 text-sm transition-colors duration-150 min-h-[44px] cursor-pointer ${
                    active
                      ? 'nav-active text-ink font-semibold'
                      : 'text-ink-muted hover:text-ink font-normal'
                  }`}
                >
                  <span>{link.label}</span>

                  {/* Pulsing red dot for Live class */}
                  {link.isLive && (
                    <span
                      aria-label="Class in progress"
                      className="live-pulse-dot -mt-0.5 ml-0.5"
                    />
                  )}

                  {/* Small badge for Courses count or Exam Today */}
                  {link.badge && !link.isLive && (
                    <span className="px-1.5 py-0.2 rounded-full font-mono text-[11px] bg-tint text-brand-primary border border-brand-sky/40">
                      {link.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}

            {/* Gliding 3px Primary-Blue Underline (400ms cubic-bezier(0.65, 0, 0.35, 1)) */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 h-[3px] bg-brand-primary rounded-t-sm pointer-events-none transition-all duration-400 ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{
                left: `${indicatorStyle.left}px`,
                width: `${indicatorStyle.width}px`,
                opacity: indicatorStyle.opacity,
              }}
            />
          </nav>

          {/* Right: Quick Search, Role Switcher, Notifications, Avatar */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Quick Search Field (Desktop) */}
            <form onSubmit={handleSearchSubmit} className="hidden xl:block w-52">
              <SearchField
                value={searchVal}
                onChange={handleSearch}
                placeholder="Search catalog..."
              />
            </form>

            {/* Mobile / Tablet Search Icon */}
            <button
              type="button"
              onClick={() => {
                closeDropdowns();
                setIsSearchOpen(!isSearchOpen);
              }}
              className="xl:hidden p-2 rounded-control text-ink-muted hover:text-ink hover:bg-page transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Search resources"
            >
              <Search className="w-4 h-4 stroke-[1.75]" />
            </button>

            {/* Role Switcher Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowNotifs(false);
                  setShowUserMenu(false);
                  setShowRoleMenu(!showRoleMenu);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-control border border-line hover:border-brand-sky/60 bg-surface hover:bg-page text-xs font-medium text-ink transition-colors cursor-pointer min-h-[40px]"
                title="Switch demo persona"
                aria-expanded={showRoleMenu}
              >
                <span className="w-2 h-2 rounded-full bg-brand-primary" />
                <span className="capitalize">{role}</span>
                <ChevronDown className="w-3.5 h-3.5 text-ink-faint stroke-[1.75]" />
              </button>

              <AnimatePresence>
                {showRoleMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowRoleMenu(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-64 rounded-card bg-surface shadow-card-hover border border-line py-1.5 z-50 text-xs"
                    >
                      <div className="px-3.5 py-2 border-b border-line">
                        <p className="text-[11px] font-medium text-ink-faint">
                          Switch user role
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          switchRole('student');
                          setShowRoleMenu(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between hover:bg-page transition-colors cursor-pointer ${
                          role === 'student' ? 'text-brand-primary font-semibold bg-tint/40' : 'text-ink'
                        }`}
                      >
                        <div>
                          <p className="font-medium">Student</p>
                          <p className="text-[11px] text-ink-muted">Arun Kumar (23CS4021)</p>
                        </div>
                        {role === 'student' && <UserCheck className="w-4 h-4 text-brand-primary stroke-[1.75]" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          switchRole('teacher');
                          setShowRoleMenu(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between hover:bg-page transition-colors cursor-pointer ${
                          role === 'teacher' ? 'text-brand-primary font-semibold bg-tint/40' : 'text-ink'
                        }`}
                      >
                        <div>
                          <p className="font-medium">Faculty / Teacher</p>
                          <p className="text-[11px] text-ink-muted">Dr. K. Senthil Nathan (HoD)</p>
                        </div>
                        {role === 'teacher' && <UserCheck className="w-4 h-4 text-brand-primary stroke-[1.75]" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          switchRole('admin');
                          setShowRoleMenu(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between hover:bg-page transition-colors cursor-pointer ${
                          role === 'admin' ? 'text-brand-primary font-semibold bg-tint/40' : 'text-ink'
                        }`}
                      >
                        <div>
                          <p className="font-medium">Academic Council / Admin</p>
                          <p className="text-[11px] text-ink-muted">Dr. P. Rajendran (Principal)</p>
                        </div>
                        {role === 'admin' && <UserCheck className="w-4 h-4 text-brand-primary stroke-[1.75]" />}
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Notifications Bell with Unread Dot */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowRoleMenu(false);
                  setShowUserMenu(false);
                  setShowNotifs(!showNotifs);
                }}
                className="relative p-2 rounded-control text-ink-muted hover:text-ink hover:bg-page transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4 stroke-[1.75]" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-brand-primary rounded-full ring-2 ring-white" />
              </button>

              <AnimatePresence>
                {showNotifs && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="fixed inset-x-3 top-16 sm:inset-x-auto sm:right-0 sm:absolute sm:top-full mt-1.5 sm:w-80 rounded-card bg-surface shadow-card-hover border border-line p-4 z-50 text-xs space-y-3"
                    >
                      <div className="flex items-center justify-between pb-2 border-b border-line">
                        <span className="font-semibold text-ink">Notifications</span>
                        <span className="text-[10px] bg-tint text-brand-primary px-2 py-0.5 rounded-full font-medium">
                          2 unread
                        </span>
                      </div>
                      <div className="divide-y divide-line">
                        <div className="py-2.5 space-y-0.5">
                          <p className="font-medium text-ink">New Study Material Uploaded</p>
                          <p className="text-ink-muted text-[11px]">
                            Dr. K. Senthil Nathan added "Unit 3: Process Synchronization".
                          </p>
                          <span className="text-[10px] text-ink-faint">10m ago</span>
                        </div>
                        <div className="py-2.5 space-y-0.5">
                          <p className="font-medium text-ink">Exam Admit Pass Released</p>
                          <p className="text-ink-muted text-[11px]">
                            Operating Systems Mid-Semester exam scheduled today at 2:00 PM.
                          </p>
                          <span className="text-[10px] text-ink-faint">1h ago</span>
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* User Profile Avatar with Name & Email */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowRoleMenu(false);
                  setShowNotifs(false);
                  setShowUserMenu(!showUserMenu);
                }}
                className="flex items-center gap-2 p-1 rounded-control hover:bg-page transition-colors cursor-pointer min-h-[44px]"
                aria-label="User profile"
              >
                <img
                  src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                  alt={currentUser?.name}
                  className="w-8 h-8 rounded-full object-cover ring-1 ring-line"
                />
                <div className="hidden lg:block text-left leading-tight">
                  <span className="text-xs font-semibold text-ink block truncate max-w-[110px]">
                    {currentUser?.name}
                  </span>
                  <span className="text-[10px] text-ink-muted block truncate max-w-[120px]">
                    {currentUser?.email}
                  </span>
                </div>
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-64 rounded-card bg-surface shadow-card-hover border border-line p-3 z-50 text-xs space-y-3"
                    >
                      <div className="pb-2 border-b border-line flex items-center gap-3">
                        <img
                          src={currentUser?.avatar}
                          alt={currentUser?.name}
                          className="w-10 h-10 rounded-full object-cover ring-1 ring-line"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-ink truncate">{currentUser?.name}</p>
                          <p className="text-[11px] text-ink-muted truncate">{currentUser?.email}</p>
                          <span className="inline-block mt-0.5 px-1.5 py-0.5 rounded text-[10px] bg-tint text-brand-primary">
                            {currentUser?.role === 'student' ? currentUser?.regNo : currentUser?.department}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Link
                          to="/settings"
                          onClick={() => setShowUserMenu(false)}
                          className="block px-2.5 py-1.5 rounded-control text-ink-muted hover:text-ink hover:bg-page transition-colors"
                        >
                          Account & Settings
                        </Link>
                      </div>

                      <div className="pt-2 border-t border-line">
                        <button
                          type="button"
                          onClick={() => {
                            setShowUserMenu(false);
                            logout();
                          }}
                          className="w-full py-2 px-2.5 rounded-control text-live-text hover:bg-live-tint text-left font-medium transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <LogOut className="w-4 h-4 stroke-[1.75]" />
                          <span>Sign out</span>
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Expandable Mobile Search Dropdown */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden pb-3 pt-1 border-t border-line overflow-hidden"
            >
              <form onSubmit={handleSearchSubmit}>
                <SearchField
                  value={searchVal}
                  onChange={handleSearch}
                  placeholder="Search catalog, notes, question papers..."
                  autoFocus
                />
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
