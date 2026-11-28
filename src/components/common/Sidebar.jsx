import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  ClipboardCheck,
  CreditCard,
  CheckSquare,
  Building2,
  Megaphone,
  BookOpen,
  CalendarDays,
  FileSpreadsheet,
  Clock,
  Send,
  Sparkles,
  Users,
  AlertTriangle,
  Pin,
  PinOff,
  ChevronRight,
  X
} from 'lucide-react';

export const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    currentSession,
    pendingApprovalsCount,
    activeParentStudent,
    isMobileMenuOpen,
    setIsMobileMenuOpen
  } = useApp();

  // Desktop Pinning State (Persists across sessions via localStorage)
  const [isPinned, setIsPinned] = useState(() => {
    try {
      return localStorage.getItem('dpa-sidebar-wide') === '1';
    } catch {
      return false;
    }
  });

  // Desktop Hover Expansion State (Debounced for smooth feel)
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimeoutRef = useRef(null);

  const handleMouseEnter = () => {
    window.clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = window.setTimeout(() => setIsHovered(true), 60);
  };

  const handleMouseLeave = () => {
    window.clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = window.setTimeout(() => setIsHovered(false), 120);
  };

  useEffect(() => {
    return () => window.clearTimeout(hoverTimeoutRef.current);
  }, []);

  // Lock mobile body scroll when drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isMobileMenuOpen]);

  const togglePin = () => {
    setIsPinned((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('dpa-sidebar-wide', next ? '1' : '0');
      } catch {}
      return next;
    });
  };

  if (!currentSession) return null;

  const role = currentSession.role;
  const isNurseryStaff = role === 'STAFF' && currentSession.assignedScope?.wing === 'WING_NURSERY';
  const isNurseryParent = role === 'PARENT' && activeParentStudent?.wing === 'WING_NURSERY';
  const isNursery = isNurseryStaff || isNurseryParent;

  // Active expansion state on desktop
  const isExpanded = isPinned || isHovered;

  // Navigation Configs by Role
  const navConfigs = {
    ADMIN: {
      primary: [
        { path: '/admin/overview', label: 'Cockpit', icon: LayoutDashboard },
        { path: '/admin/attendance', label: 'Roll Call', icon: ClipboardCheck },
        { path: '/admin/attendance-overview', label: 'Alerts', icon: AlertTriangle },
        { path: '/admin/staff', label: 'Faculty', icon: Users },
        { path: '/admin/fees', label: 'Ledgers', icon: CreditCard },
        { path: '/admin/approvals', label: 'Approvals', icon: CheckSquare, badge: pendingApprovalsCount },
      ],
      secondary: [
        { path: '/admin/classes', label: 'Classes', icon: Building2 },
        { path: '/admin/announcements', label: 'Circulars', icon: Megaphone },
      ]
    },
    STAFF: isNurseryStaff
      ? {
          primary: [
            { path: '/staff/section', label: 'Sunshine', icon: LayoutDashboard },
            { path: '/staff/students', label: 'Scholars', icon: Users },
            { path: '/staff/attendance', label: 'Roll Call', icon: ClipboardCheck },
            { path: '/staff/diary', label: 'Routine', icon: BookOpen },
            { path: '/staff/report-card', label: 'Stickers', icon: Sparkles },
          ],
          secondary: [
            { path: '/staff/timetable', label: 'Schedule', icon: Clock },
            { path: '/staff/approvals', label: 'Notes', icon: CheckSquare },
          ]
        }
      : {
          primary: [
            { path: '/staff/section', label: 'Homeroom', icon: LayoutDashboard },
            { path: '/staff/students', label: 'Students', icon: Users },
            { path: '/staff/attendance', label: 'Roll Call', icon: ClipboardCheck },
            { path: '/staff/diary', label: 'Homework', icon: BookOpen },
            { path: '/staff/report-card', label: 'Gradebook', icon: FileSpreadsheet },
          ],
          secondary: [
            { path: '/staff/timetable', label: 'Timetable', icon: Clock },
            { path: '/staff/approvals', label: 'Approvals', icon: CheckSquare },
            { path: '/staff/announcements', label: 'Circulars', icon: Megaphone },
          ]
        },
    PARENT: isNurseryParent
      ? {
          primary: [
            { path: '/parent/feed', label: 'Arrival Feed', icon: LayoutDashboard },
            { path: '/parent/diary', label: 'Care Board', icon: BookOpen },
            { path: '/parent/report-card', label: 'Milestones', icon: Sparkles },
            { path: '/parent/fees', label: 'School Kit', icon: CreditCard },
          ],
          secondary: [
            { path: '/parent/timetable', label: 'Activities', icon: CalendarDays },
            { path: '/parent/requests', label: 'Leave Note', icon: Send },
          ]
        }
      : {
          primary: [
            { path: '/parent/feed', label: 'Daily Feed', icon: LayoutDashboard },
            { path: '/parent/diary', label: 'Homework', icon: BookOpen },
            { path: '/parent/fees', label: 'Fee Dues', icon: CreditCard },
            { path: '/parent/report-card', label: 'Report Card', icon: FileSpreadsheet },
          ],
          secondary: [
            { path: '/parent/timetable', label: 'Timetable', icon: CalendarDays },
            { path: '/parent/requests', label: 'Requests', icon: Send },
          ]
        }
  };

  const currentNav = navConfigs[role] || navConfigs.ADMIN;

  const handleNavigate = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const renderNavTile = (item, isSecondary = false) => {
    const Icon = item.icon;
    const isActive = location.pathname.startsWith(item.path);

    if (isNursery) {
      return (
        <button
          key={item.path}
          type="button"
          onClick={() => handleNavigate(item.path)}
          title={item.label}
          className={`w-full flex flex-col items-center gap-1 py-1.5 px-1 rounded-2xl transition-all group relative ${
            isActive
              ? 'bg-gradient-to-r from-[#00BBF9] to-[#8338EC] text-white shadow-md shadow-[#8338EC]/25 font-black scale-[1.02]'
              : 'text-[#1E1B4B] hover:bg-amber-100/70 font-bold'
          }`}
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 shrink-0 ${
              isActive
                ? 'bg-white/20 text-white'
                : 'bg-white shadow-xs border border-amber-200 text-amber-900'
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>

          <span
            className={`text-[10px] font-black leading-tight text-center line-clamp-2 px-0.5 transition-opacity duration-200 ${
              isExpanded ? 'opacity-100' : 'md:opacity-0 md:h-0 overflow-hidden'
            }`}
          >
            {item.label}
          </span>

          {item.badge !== undefined && item.badge > 0 && (
            <span className="absolute top-1 right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#FF4D6D] text-white text-[9px] font-black flex items-center justify-center ring-2 ring-white">
              {item.badge}
            </span>
          )}
        </button>
      );
    }

    return (
      <button
        key={item.path}
        type="button"
        onClick={() => handleNavigate(item.path)}
        title={item.label}
        className={`w-full flex flex-col items-center gap-1 py-2 px-1 rounded-xl transition-all group relative ${
          isActive
            ? 'bg-[#C2652A] text-white shadow-md shadow-[#C2652A]/20 font-bold'
            : 'text-[#605850] hover:text-[#3A302A] hover:bg-[#ECE6DC] font-medium'
        }`}
      >
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 shrink-0 ${
            isActive
              ? 'bg-white/20 text-white'
              : 'bg-white border border-[#D8D0C8] shadow-2xs text-[#78706A]'
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>

        <span
          className={`text-[11px] font-semibold leading-tight text-center line-clamp-2 px-0.5 transition-opacity duration-200 ${
            isExpanded ? 'opacity-100' : 'md:opacity-0 md:h-0 overflow-hidden'
          }`}
        >
          {item.label}
        </span>

        {item.badge !== undefined && item.badge > 0 && (
          <span className="absolute top-1.5 right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#8C3C3C] text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white">
            {item.badge}
          </span>
        )}
      </button>
    );
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 md:hidden animate-in fade-in duration-200"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <div
        className={`md:relative md:shrink-0 transition-[width] duration-300 ease-in-out ${
          isPinned ? 'md:w-28' : 'md:w-[68px]'
        }`}
      >
        <aside
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className={`
            fixed md:absolute top-0 left-0 h-screen md:h-full z-50
            w-28 ${isExpanded ? 'md:w-28' : 'md:w-[68px]'}
            overflow-y-auto overflow-x-hidden md:transition-[width] md:duration-300
            flex flex-col select-none border-r py-3 px-2
            transform transition-transform duration-300 ease-out
            ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
            bg-[#FAF5EE] border-[#D8D0C8] shadow-xs
          `}
        >
          {/* Top Pin / Close Header */}
          <div className="flex items-center justify-between pb-2 mb-1 px-1 border-b border-[#D8D0C8]/60">
            {/* Mobile close button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              className="md:hidden p-1.5 rounded-lg text-[#605850] hover:bg-[#F2ECE4] transition"
              aria-label="Close navigation"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Desktop Pin Toggle */}
            <button
              type="button"
              onClick={togglePin}
              title={isPinned ? 'Collapse sidebar names' : 'Keep sidebar names pinned'}
              aria-label="Toggle sidebar expansion pin"
              className={`hidden md:inline-flex mx-auto p-1.5 rounded-lg transition ${
                isPinned
                  ? 'bg-[#FBE8D8] text-[#C2652A] hover:bg-[#F0A878]/40'
                  : 'text-[#9A9088] hover:text-[#3A302A] hover:bg-[#ECE6DC]'
              }`}
            >
              {isPinned ? <Pin className="w-3.5 h-3.5" /> : <PinOff className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Primary Nav Tiles */}
          <nav className="space-y-1.5 flex-1">
            {currentNav.primary.map((item) => renderNavTile(item, false))}

            {/* Secondary "More Tools" Section */}
            {currentNav.secondary && currentNav.secondary.length > 0 && (
              <div className="pt-2 mt-2 border-t border-[#D8D0C8]/80">
                <div
                  className={`pb-1 text-center text-[9px] font-bold uppercase tracking-wider text-[#9A9088] transition-opacity ${
                    isExpanded ? 'opacity-100' : 'md:hidden'
                  }`}
                >
                  More
                </div>
                <div className="space-y-1.5">
                  {currentNav.secondary.map((item) => renderNavTile(item, true))}
                </div>
              </div>
            )}
          </nav>

          {/* Compact Institutional Badge Footer */}
          <div className="mt-auto pt-2 border-t border-[#D8D0C8]/60 text-center">
            <span
              className={`text-[9px] font-bold text-[#9A9088] transition-opacity ${
                isExpanded ? 'opacity-100' : 'md:opacity-0 md:h-0 overflow-hidden'
              }`}
            >
              DPA ERP
            </span>
          </div>
        </aside>
      </div>
    </>
  );
};
