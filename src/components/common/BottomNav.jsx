import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  ClipboardCheck,
  CreditCard,
  CheckSquare,
  BookOpen,
  CalendarDays,
  FileSpreadsheet,
  Send,
  Megaphone
} from 'lucide-react';

export const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentSession, pendingApprovalsCount, activeParentStudent } = useApp();

  if (!currentSession) return null;

  const role = currentSession.role;
  const isNurseryStaff = role === 'STAFF' && currentSession.assignedScope?.wing === 'WING_NURSERY';
  const isNurseryParent = role === 'PARENT' && activeParentStudent?.wing === 'WING_NURSERY';
  const isNursery = isNurseryStaff || isNurseryParent;

  const nurseryIcons = {
    '/staff/section': 'bg-[#FFC700]/25 text-amber-900',
    '/staff/attendance': 'bg-[#00BBF9]/20 text-[#0284C7]',
    '/staff/diary': 'bg-[#8338EC]/20 text-[#7C3AED]',
    '/staff/report-card': 'bg-[#FFC700]/30 text-amber-900',
    '/staff/timetable': 'bg-[#FF9F1C]/25 text-[#C2410C]',
    '/parent/feed': 'bg-[#FFC700]/25 text-amber-900',
    '/parent/diary': 'bg-[#8338EC]/20 text-[#7C3AED]',
    '/parent/report-card': 'bg-[#FFC700]/30 text-amber-900',
    '/parent/fees': 'bg-[#06D6A0]/25 text-[#047857]',
    '/parent/requests': 'bg-[#00BBF9]/20 text-[#0284C7]',
  };

  // Mobile navigation configs (max 5 items)
  const navConfigs = {
    ADMIN: [
      { path: '/admin/overview', label: 'Overview', icon: LayoutDashboard },
      { path: '/admin/staff', label: 'Staff', icon: Megaphone },
      { path: '/admin/attendance', label: 'Attendance', icon: ClipboardCheck },
      { path: '/admin/fees', label: 'Fees', icon: CreditCard },
      { path: '/admin/approvals', label: 'Approvals', icon: CheckSquare, badge: pendingApprovalsCount },
    ],
    STAFF: isNurseryStaff
      ? [
          { path: '/staff/section', label: 'My Room', icon: LayoutDashboard },
          { path: '/staff/attendance', label: 'Roll Call', icon: ClipboardCheck },
          { path: '/staff/diary', label: 'Care & Art', icon: BookOpen },
          { path: '/staff/report-card', label: 'Stickers', icon: FileSpreadsheet },
          { path: '/staff/timetable', label: 'Roster', icon: CalendarDays },
        ]
      : [
          { path: '/staff/section', label: 'Section', icon: LayoutDashboard },
          { path: '/staff/attendance', label: 'Attendance', icon: ClipboardCheck },
          { path: '/staff/diary', label: 'Diary', icon: BookOpen },
          { path: '/staff/report-card', label: 'Marks', icon: FileSpreadsheet },
          { path: '/staff/timetable', label: 'Timetable', icon: CalendarDays },
        ],
    PARENT: isNurseryParent
      ? [
          { path: '/parent/feed', label: 'Sunshine', icon: LayoutDashboard },
          { path: '/parent/diary', label: 'Care & Art', icon: BookOpen },
          { path: '/parent/report-card', label: 'Stickers', icon: FileSpreadsheet },
          { path: '/parent/fees', label: 'Fees', icon: CreditCard },
          { path: '/parent/requests', label: 'Notes', icon: Send },
        ]
      : [
          { path: '/parent/feed', label: 'Daily Feed', icon: LayoutDashboard },
          { path: '/parent/diary', label: 'Diary', icon: BookOpen },
          { path: '/parent/fees', label: 'Fees', icon: CreditCard },
          { path: '/parent/report-card', label: 'Report', icon: FileSpreadsheet },
          { path: '/parent/requests', label: 'Requests', icon: Send },
        ],
  };

  const navItems = navConfigs[role] || navConfigs.ADMIN;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-2 py-1.5 flex items-center justify-around safe-area-bottom transition-colors duration-200 bg-[#FAF5EE]/95 backdrop-blur-md border-t border-[#D8D0C8] shadow-md">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname.startsWith(item.path);

        if (isNursery) {
          const iconBadge = nurseryIcons[item.path] || 'bg-[#FBE8D8] text-[#C2652A]';
          return (
            <button
              key={item.path}
              type="button"
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[10px] relative transition-all ${
                isActive ? 'text-[#C2652A] font-black' : 'text-[#605850] font-bold hover:text-[#3A302A]'
              }`}
            >
              <div className={`p-1 rounded-lg transition-transform ${
                isActive ? 'bg-[#C2652A] text-white shadow-xs scale-110' : iconBadge
              }`}>
                <Icon className={`w-4 h-4 ${isActive ? 'text-white stroke-[2.5]' : ''}`} />
              </div>
              <span className="truncate max-w-[64px] mt-0.5">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute top-0.5 right-1.5 w-4 h-4 rounded-full bg-[#8C3C3C] text-white font-black text-[9px] flex items-center justify-center shadow-xs">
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
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg text-[10px] font-semibold relative transition-all ${
              isActive ? 'text-[#C2652A] font-bold' : 'text-[#605850] hover:text-[#3A302A]'
            }`}
          >
            <div className={`p-1 rounded-md transition-colors ${isActive ? 'bg-[#FBE8D8]' : ''}`}>
              <Icon className={`w-5 h-5 ${isActive ? 'text-[#C2652A] stroke-[2.5]' : 'text-[#605850]'}`} />
            </div>
            <span className="truncate max-w-[64px]">{item.label}</span>
            {item.badge !== undefined && item.badge > 0 && (
              <span className="absolute top-0.5 right-2 w-4 h-4 rounded-full bg-[#8C3C3C] text-white font-bold text-[9px] flex items-center justify-center">
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
};
