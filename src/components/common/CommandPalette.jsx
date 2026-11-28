import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  Search,
  LayoutDashboard,
  Users,
  ClipboardCheck,
  AlertTriangle,
  CreditCard,
  CheckSquare,
  Building2,
  Megaphone,
  BookOpen,
  Sparkles,
  Clock,
  FileSpreadsheet,
  CalendarDays,
  Send,
  RefreshCw,
  ArrowRight,
  Shield,
  Layers,
  Baby
} from 'lucide-react';

export const CommandPalette = () => {
  const navigate = useNavigate();
  const {
    currentSession,
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    setAdminWingFilter,
    setParentActiveChildId,
    setStaffSelectedClass,
    resetDemoData,
    activeParentStudent,
    staffSelectedClass
  } = useApp();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  // Global Keyboard Listener: Ctrl+K / Cmd+K / / / Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      const isInput = /INPUT|TEXTAREA|SELECT/.test(e.target?.tagName || '');

      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      } else if (e.key === '/' && !isInput && !isCommandPaletteOpen) {
        e.preventDefault();
        setIsCommandPaletteOpen(true);
      } else if (e.key === 'Escape' && isCommandPaletteOpen) {
        e.preventDefault();
        setIsCommandPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setIsCommandPaletteOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isCommandPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isCommandPaletteOpen]);

  // Generate commands pool based on role
  const commands = useMemo(() => {
    if (!currentSession) return [];

    const role = currentSession.role;
    const isNurseryStaff = role === 'STAFF' && currentSession.assignedScope?.wing === 'WING_NURSERY';
    const isNurseryParent = role === 'PARENT' && activeParentStudent?.wing === 'WING_NURSERY';

    const items = [];

    // 1. Navigation Modules
    if (role === 'ADMIN') {
      items.push(
        { id: 'admin-overview', title: 'Executive Cockpit', description: 'Institutional overview, KPIs, and section roll call status', path: '/admin/overview', category: 'Modules', icon: LayoutDashboard },
        { id: 'admin-staff', title: 'Staff Directory & Workload Matrix', description: 'Faculty attendance regularization, syllabus pacing, and proxy coverage', path: '/admin/staff', category: 'Modules', icon: Users },
        { id: 'admin-attendance', title: 'Daily Roll Call Operations Monitor', description: 'Track morning class submissions, absent counts, and verification badges', path: '/admin/attendance', category: 'Modules', icon: ClipboardCheck },
        { id: 'admin-alerts', title: 'Student Attendance & Academic Alerts', description: 'Chronic absenteeism monitor (< 75%) and warning notice dispatch', path: '/admin/attendance-overview', category: 'Modules', icon: AlertTriangle },
        { id: 'admin-fees', title: 'Fee Collection & Financial Ledgers', description: 'Student fee status, cash/UPI collection desk, and verified receipt issuing', path: '/admin/fees', category: 'Modules', icon: CreditCard },
        { id: 'admin-approvals', title: 'Unified Approvals Queue', description: 'Authorize student sick leaves, doctor certificates, and staff duty leaves', path: '/admin/approvals', category: 'Modules', icon: CheckSquare },
        { id: 'admin-classes', title: 'Class & Section Builder', description: 'Configure classroom room allocations, section capacity, and class teachers', path: '/admin/classes', category: 'Modules', icon: Building2 },
        { id: 'admin-circulars', title: 'Official Circulars & Broadcast Hub', description: 'Author and dispatch school notices, exam schedules, and emergency SMS', path: '/admin/announcements', category: 'Modules', icon: Megaphone }
      );

      // Quick Filters for Admin
      items.push(
        { id: 'filter-all', title: 'Scope: All Academic Wings', description: 'View institutional aggregate data across Nursery to Class 10', action: () => setAdminWingFilter('ALL'), category: 'Filter Scopes', icon: Layers },
        { id: 'filter-nursery', title: 'Scope: Pre-Primary (Nursery)', description: 'Filter executive views to early childhood sunshine rooms', action: () => setAdminWingFilter('WING_NURSERY'), category: 'Filter Scopes', icon: Baby },
        { id: 'filter-primary', title: 'Scope: Primary Wing (Classes 1–7)', description: 'Filter views to junior primary homerooms and teachers', action: () => setAdminWingFilter('WING_1_7'), category: 'Filter Scopes', icon: Shield },
        { id: 'filter-senior', title: 'Scope: Senior Secondary (Classes 8–10)', description: 'Filter views to senior secondary and CBSE board classes', action: () => setAdminWingFilter('WING_8_10'), category: 'Filter Scopes', icon: Building2 }
      );
    } else if (role === 'STAFF') {
      if (isNurseryStaff) {
        items.push(
          { id: 'staff-room', title: 'Sunshine Room Cockpit', description: 'Pre-primary homeroom dashboard, enrolled toddlers, and daily care board', path: '/staff/section', category: 'Modules', icon: LayoutDashboard },
          { id: 'staff-students-nur', title: 'Sunshine Room Scholars Directory', description: 'Toddler profiles, developmental records, attendance, and guardian contacts', path: '/staff/students', category: 'Modules', icon: Users },
          { id: 'staff-att-nur', title: 'One-Tap Toddler Roll Call', description: 'Instant present, absent, or sick leave registration', path: '/staff/attendance', category: 'Modules', icon: ClipboardCheck },
          { id: 'staff-diary-nur', title: 'Nap, Meal & Daily Diary Log', description: 'Post daily routine logs and toddler activity updates', path: '/staff/diary', category: 'Modules', icon: BookOpen },
          { id: 'staff-milestones', title: 'Toddler Milestone Stickers & Awards', description: 'Award Clean Plate, Gold Star, and Best Napper badges', path: '/staff/report-card', category: 'Modules', icon: Sparkles },
          { id: 'staff-tt-nur', title: 'Weekly Sunshine Schedule', description: 'Circle time, sensory play, and storybook sessions', path: '/staff/timetable', category: 'Modules', icon: Clock },
          { id: 'staff-app-nur', title: 'Parent Leave & Dietary Notes', description: 'Review absence requests and notes from nursery guardians', path: '/staff/approvals', category: 'Modules', icon: CheckSquare }
        );
      } else {
        items.push(
          { id: 'staff-section', title: 'Assigned Homeroom / Specialist Section', description: 'Manage classroom roster, student attendance rates, and notices', path: '/staff/section', category: 'Modules', icon: LayoutDashboard },
          { id: 'staff-students', title: 'Student Directory & 360° Profiles', description: 'Holistic student dossiers, CBSE grades, attendance telemetry, and parent contacts', path: '/staff/students', category: 'Modules', icon: Users },
          { id: 'staff-attendance', title: 'Student Attendance Register', description: 'Daily period or morning roll call submission', path: '/staff/attendance', category: 'Modules', icon: ClipboardCheck },
          { id: 'staff-alerts', title: 'Section Attendance Alerts', description: 'Review low-attendance scholars (< 75%) and send formal notices', path: '/staff/attendance-overview', category: 'Modules', icon: AlertTriangle },
          { id: 'staff-diary', title: 'Homework & Class Diary Composer', description: 'Assign subject homework, instructions, and due dates', path: '/staff/diary', category: 'Modules', icon: BookOpen },
          { id: 'staff-report-card', title: 'CBSE Continuous Assessment & Gradebook', description: 'Enter theory marks, practical scores, and co-scholastic letter grades', path: '/staff/report-card', category: 'Modules', icon: FileSpreadsheet },
          { id: 'staff-timetable', title: 'Teaching Timetable Matrix', description: 'Assigned periods, lab sessions, and proxy substitutions', path: '/staff/timetable', category: 'Modules', icon: Clock },
          { id: 'staff-approvals', title: 'Section Leave Approvals', description: 'Review student medical notes and parent travel authorizations', path: '/staff/approvals', category: 'Modules', icon: CheckSquare },
          { id: 'staff-circulars', title: 'Faculty Announcements Feed', description: 'Read broadcasted administrative circulars and faculty notices', path: '/staff/announcements', category: 'Modules', icon: Megaphone }
        );

        if (currentSession.assignedScope?.wing === 'WING_8_10') {
          items.push(
            { id: 'switch-8a', title: 'Switch Active Section: Class 8-A', description: 'Science specialist lecture and lab roster', action: () => setStaffSelectedClass('class-8-a'), category: 'Section Switcher', icon: Layers },
            { id: 'switch-9b', title: 'Switch Active Section: Class 9-B', description: 'Science specialist lecture and lab roster', action: () => setStaffSelectedClass('class-9-b'), category: 'Section Switcher', icon: Layers },
            { id: 'switch-10a', title: 'Switch Active Section: Class 10-A', description: 'Senior CBSE board candidate science roster', action: () => setStaffSelectedClass('class-10-a'), category: 'Section Switcher', icon: Layers }
          );
        }
      }
    } else if (role === 'PARENT') {
      items.push(
        { id: 'parent-feed', title: 'Family Feed & Arrival Alerts', description: 'Real-time school arrival banner, bus status, and principal circulars', path: '/parent/feed', category: 'Modules', icon: LayoutDashboard },
        { id: 'parent-diary', title: 'Daily Homework & Class Diary', description: 'Review assigned homework, teacher instructions, and attachments', path: '/parent/diary', category: 'Modules', icon: BookOpen },
        { id: 'parent-fees', title: 'Fee Ledgers & Online Payment Desk', description: 'Outstanding dues breakdown, 1-click UPI checkout, and verified receipts', path: '/parent/fees', category: 'Modules', icon: CreditCard },
        { id: 'parent-reports', title: 'Official CBSE Academic Report Card', description: 'Term-wise subject grades, theory/practical breakdown, and teacher remarks', path: '/parent/report-card', category: 'Modules', icon: FileSpreadsheet },
        { id: 'parent-timetable', title: 'Class Timetable & School Calendar', description: 'Weekly period timings and upcoming examination schedules', path: '/parent/timetable', category: 'Modules', icon: CalendarDays },
        { id: 'parent-requests', title: 'Submit Leave Application', description: 'Apply for sick leave, doctor appointment, or planned family absence', path: '/parent/requests', category: 'Modules', icon: Send }
      );

      // Multi-Child Switcher for Parent
      items.push(
        { id: 'child-kabir', title: 'Switch Ward: Kabir Sharma (Nursery)', description: 'Early childhood Sunshine Room playful doodle feed', action: () => setParentActiveChildId('std-nur-1'), category: 'Child Profile Switcher', icon: Baby },
        { id: 'child-aarav', title: 'Switch Ward: Aarav Sharma (Class 3-A)', description: 'Primary wing scholar profile, homework and CCE evaluation', action: () => setParentActiveChildId('std-3a-1'), category: 'Child Profile Switcher', icon: Shield },
        { id: 'child-ananya', title: 'Switch Ward: Ananya Sharma (Class 9-B)', description: 'Senior secondary high school profile, CBSE marks and lab logs', action: () => setParentActiveChildId('std-9b-14'), category: 'Child Profile Switcher', icon: Building2 }
      );
    }

    // Common Action: Reset Demo Data
    items.push({
      id: 'action-reset-data',
      title: 'Reset ERP Prototype Demo Data',
      description: 'Restore all attendance, fee ledgers, and approval records to fresh seed state',
      action: resetDemoData,
      category: 'System Actions',
      icon: RefreshCw
    });

    return items;
  }, [currentSession, activeParentStudent, setAdminWingFilter, setParentActiveChildId, setStaffSelectedClass, resetDemoData]);

  // Filtered Results
  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.title.toLowerCase().includes(q) ||
        cmd.description.toLowerCase().includes(q) ||
        cmd.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  // Keyboard navigation inside list
  const handleListKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const selected = filteredCommands[selectedIndex];
      if (selected) {
        executeCommand(selected);
      }
    }
  };

  const executeCommand = (cmd) => {
    setIsCommandPaletteOpen(false);
    if (cmd.path) {
      navigate(cmd.path);
    } else if (cmd.action) {
      cmd.action();
    }
  };

  if (!isCommandPaletteOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4 animate-in fade-in duration-150">
      {/* Click-outside backdrop */}
      <div className="fixed inset-0 -z-10" onClick={() => setIsCommandPaletteOpen(false)} />

      {/* Palette Card */}
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-150">
        
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 bg-slate-50/50">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleListKeyDown}
            placeholder="Type a module, scholar name, or action... (Esc to exit)"
            className="w-full bg-transparent text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center text-[10px] font-bold text-slate-400 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredCommands.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-sm">
              <Search className="w-8 h-8 mx-auto mb-2 text-slate-300 stroke-[1.5]" />
              <p className="font-semibold text-slate-600">No matching commands found</p>
              <p className="text-xs text-slate-400 mt-0.5">Try searching for "attendance", "fees", "staff", or "timetable"</p>
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === selectedIndex;

              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-left transition-all ${
                    isSelected
                      ? 'bg-blue-50 text-blue-900 border border-blue-200 shadow-xs'
                      : 'hover:bg-slate-50 text-slate-700 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#C2652A] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 truncate">
                          {cmd.title}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 shrink-0">
                          {cmd.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        {cmd.description}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected
                        ? 'text-[#C2652A] translate-x-0.5'
                        : 'text-slate-300 opacity-0 group-hover:opacity-100'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Footer Shortcut Bar */}
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-medium">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold">↑↓</kbd> Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold">↵</kbd> Select
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold">ESC</kbd> Close
            </span>
          </div>
          <div className="text-[10px] text-slate-400 font-semibold hidden sm:block">
            Delhi Public Academy ERP Navigation Hub
          </div>
        </div>

      </div>
    </div>
  );
};
