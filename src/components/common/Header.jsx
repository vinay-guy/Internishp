import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  School,
  Bell,
  LogOut,
  Shield,
  UserCheck,
  Users,
  CheckCircle2,
  Menu,
  Search
} from 'lucide-react';

export const Header = () => {
  const navigate = useNavigate();
  const {
    currentSession,
    logout,
    adminWingFilter,
    setAdminWingFilter,
    staffSelectedClass,
    setStaffSelectedClass,
    parentActiveChildId,
    setParentActiveChildId,
    unreadNotifsCount,
    isNotifOpen,
    setIsNotifOpen,
    activeParentStudent,
    setIsMobileMenuOpen,
    setIsCommandPaletteOpen,
  } = useApp();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!currentSession) return null;

  const isRoleAdmin = currentSession.role === 'ADMIN';
  const isRoleStaff = currentSession.role === 'STAFF';
  const isRoleParent = currentSession.role === 'PARENT';
  const isStaffNursery = isRoleStaff && currentSession.assignedScope?.wing === 'WING_NURSERY';
  const isStaffWing17 = isRoleStaff && currentSession.assignedScope?.wing === 'WING_1_7';
  const isParentNursery = isRoleParent && activeParentStudent?.wing === 'WING_NURSERY';
  const isNurseryTheme = isStaffNursery || isParentNursery;

  return (
    <header className={`sticky top-0 z-30 transition-colors duration-200 ${
      isNurseryTheme
        ? 'bg-[#FAF5EE]/95 border-b-2 border-[#D8D0C8] shadow-xs'
        : 'bg-[#FAF5EE]/95 backdrop-blur-md border-b border-[#D8D0C8] shadow-xs'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">

          {/* Left: School Crest + Active Context Filter */}
          <div className="flex items-center gap-3 lg:gap-6 min-w-0">
            {/* Mobile Menu Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 -ml-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition shrink-0"
              aria-label="Open navigation drawer"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* School Crest */}
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <div className={`w-10 h-10 flex items-center justify-center font-bold text-lg transition-all ${
                isNurseryTheme
                  ? 'rounded-2xl bg-gradient-to-br from-[#E6A23C] via-[#C2652A] to-[#8C3C3C] text-white shadow-md border border-[#F0A878]'
                  : 'rounded-xl bg-[#2A2420] text-white shadow-sm'
              }`}>
                <School className={`w-5 h-5 ${isNurseryTheme ? 'text-white' : 'text-[#FBE8D8]'}`} />
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center gap-1.5">
                  <h1 className="text-base font-black tracking-tight leading-none text-[#3A302A]">
                    Delhi Public Academy
                  </h1>
                  <span className={`text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded transition-all ${
                    isNurseryTheme
                      ? 'bg-[#FBE8D8] text-[#C2652A] border border-[#F0A878] font-black'
                      : 'bg-[#FBE8D8] text-[#C2652A] border border-[#F0A878] font-bold'
                  }`}>
                    {isNurseryTheme ? '☀️ Nursery Portal' : 'ERP Live'}
                  </span>
                </div>
                <p className="text-[11px] text-[#605850] font-medium">CBSE Affiliation #213089 • Est. 1994</p>
              </div>
            </div>

            <div className="h-6 w-px bg-[#D8D0C8] hidden md:block" />

            {/* Context-Specific Scoped Controls */}
            {/* 1. Admin: Wing Filter Pills */}
            {isRoleAdmin && (
              <div className="flex items-center bg-[#F2ECE4] p-1 rounded-xl border border-[#D8D0C8] text-xs font-semibold overflow-x-auto">
                <button
                  type="button"
                  onClick={() => setAdminWingFilter('ALL')}
                  className={`px-2.5 py-1.5 rounded-lg transition-all ${adminWingFilter === 'ALL'
                    ? 'bg-[#C2652A] text-white shadow-xs font-bold'
                    : 'text-[#605850] hover:text-[#3A302A]'
                    }`}
                >
                  All Wings
                </button>
                <button
                  type="button"
                  onClick={() => setAdminWingFilter('WING_NURSERY')}
                  className={`px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${adminWingFilter === 'WING_NURSERY'
                    ? 'bg-[#E6A23C] text-[#2A2420] font-black shadow-xs'
                    : 'text-[#605850] hover:text-[#3A302A] hover:bg-[#ECE6DC]'
                    }`}
                >
                  <span className="text-xs">☀️</span>
                  <span>Nursery Wing</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAdminWingFilter('WING_1_7')}
                  className={`px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${adminWingFilter === 'WING_1_7'
                    ? 'bg-[#C2652A] text-white shadow-xs font-bold'
                    : 'text-[#605850] hover:text-[#3A302A]'
                    }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F0A878]"></span>
                  Classes 1–7
                </button>
                <button
                  type="button"
                  onClick={() => setAdminWingFilter('WING_8_10')}
                  className={`px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${adminWingFilter === 'WING_8_10'
                    ? 'bg-[#8C3C3C] text-white shadow-xs font-bold'
                    : 'text-[#605850] hover:text-[#3A302A]'
                    }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FBE8D8]"></span>
                  Classes 8–10
                </button>
              </div>
            )}

            {/* 2. Staff: If Nursery Wing */}
            {isRoleStaff && isStaffNursery && (
              <div className="flex items-center gap-2 bg-gradient-to-r from-amber-100/80 via-yellow-100/70 to-orange-100/80 border-2 border-[#FFC700] px-3 py-1.5 rounded-2xl text-xs font-black text-[#1E1B4B] shadow-xs">
                <span className="text-sm">☀️</span>
                <span>Assigned: <strong>Nursery – Sunshine Room</strong> (Pre-Primary)</span>
              </div>
            )}

            {/* 3. Staff: If Wing 1-7, locked into Class 3-A */}
            {isRoleStaff && isStaffWing17 && (
              <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Assigned: <strong>Class 3-A</strong> (Primary Wing • Room 104)</span>
              </div>
            )}

            {/* 4. Staff: If Wing 8-10, Subject & Class Switcher Dropdown */}
            {isRoleStaff && !isStaffWing17 && !isStaffNursery && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-[#64748B] hidden lg:inline">Active Section:</span>
                <select
                  value={staffSelectedClass}
                  onChange={(e) => setStaffSelectedClass(e.target.value)}
                  className="bg-sky-50 border border-sky-300 text-sky-900 text-xs font-bold rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-[#2563EB] focus:outline-none cursor-pointer"
                >
                  <option value="class-8-a">Class 8-A • Science Specialist</option>
                  <option value="class-9-b">Class 9-B • Science Specialist</option>
                  <option value="class-10-a">Class 10-A • Science Specialist</option>
                </select>
              </div>
            )}

            {/* 5. Parent: Multi-Child Profile Switcher (Kabir - Nursery vs Aarav - 3A vs Ananya - 9B) */}
            {isRoleParent && (
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl border border-[#E2E8F0]">
                {/* Child 1: Kabir (Nursery) */}
                <button
                  type="button"
                  onClick={() => setParentActiveChildId('std-nur-1')}
                  className={`flex items-center gap-2 px-2.5 py-1 rounded-xl text-xs transition-all ${parentActiveChildId === 'std-nur-1'
                    ? 'bg-[#FFC700] text-[#1E1B4B] font-black shadow-xs border-2 border-[#FFC700]'
                    : 'text-[#64748B] hover:text-[#1E1B4B] font-semibold'
                    }`}
                >
                  <div className="w-6 h-6 rounded-lg bg-white/80 text-amber-900 flex items-center justify-center font-bold text-xs shadow-2xs">
                    🦁
                  </div>
                  <div className="text-left">
                    <span className="leading-tight block font-black">Kabir</span>
                    <span className="text-[10px] text-[#1E1B4B]/80 block leading-tight font-bold">Nursery</span>
                  </div>
                </button>

                {/* Child 2: Aarav (Class 3-A) */}
                <button
                  type="button"
                  onClick={() => setParentActiveChildId('std-3a-1')}
                  className={`flex items-center gap-2 px-2.5 py-1 rounded-xl text-xs transition-all ${parentActiveChildId === 'std-3a-1'
                    ? 'bg-white text-[#0F172A] font-black shadow-xs border-2 border-[#2563EB]'
                    : 'text-[#64748B] hover:text-[#0F172A] font-medium'
                    }`}
                >
                  <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">
                    🎒
                  </div>
                  <div className="text-left">
                    <span className="leading-tight block font-bold">Aarav</span>
                    <span className="text-[10px] text-[#64748B] block leading-tight font-normal">Class 3-A</span>
                  </div>
                </button>

                {/* Child 3: Ananya (Class 9-B) */}
                <button
                  type="button"
                  onClick={() => setParentActiveChildId('std-9b-14')}
                  className={`flex items-center gap-2 px-2.5 py-1 rounded-xl text-xs transition-all ${parentActiveChildId === 'std-9b-14'
                    ? 'bg-white text-[#0F172A] font-black shadow-xs border-2 border-[#0D9488]'
                    : 'text-[#64748B] hover:text-[#0F172A] font-medium'
                    }`}
                >
                  <div className="w-6 h-6 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-[10px]">
                    🔬
                  </div>
                  <div className="text-left">
                    <span className="leading-tight block font-bold">Ananya</span>
                    <span className="text-[10px] text-[#64748B] block leading-tight font-normal">Class 9-B</span>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Right: Search, Notifications, User Badge & Log Out Button */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Quick Search Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setIsCommandPaletteOpen(true)}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#D8D0C8] bg-[#F6F0E8] hover:bg-[#F2ECE4] text-[#605850] hover:text-[#3A302A] text-xs font-medium transition shadow-2xs"
              aria-label="Quick search pages"
              title="Search modules and actions (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-[#9A9088]" />
              <span>Search...</span>
              <kbd className="text-[10px] font-bold border border-[#D8D0C8] bg-white px-1.5 py-0.5 rounded text-[#605850] shadow-2xs">
                Ctrl K
              </kbd>
            </button>

            {/* Scoped Notification Bell */}
            <button
              type="button"
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="relative p-2 text-[#605850] hover:text-[#3A302A] hover:bg-[#F2ECE4] rounded-lg transition-colors"
              title="Audit Log & Live Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#C0392B] text-[10px] font-bold text-white ring-2 ring-white">
                  {unreadNotifsCount}
                </span>
              )}
            </button>

            {/* Logged-In User Badge */}
            <div className="flex items-center gap-2 bg-[#F6F0E8] border border-[#D8D0C8] pl-2.5 pr-3 py-1.5 rounded-xl">
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white shadow-xs ${isRoleAdmin ? 'bg-[#C2652A]' : isRoleStaff ? 'bg-[#2E7D32]' : 'bg-[#E08850]'
                }`}>
                {currentSession.name.charAt(0)}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-[#3A302A] leading-tight">
                  {currentSession.name}
                </div>
                <div className="text-[10px] text-[#605850] leading-tight">
                  {currentSession.title || currentSession.role}
                </div>
              </div>
            </div>

            {/* Log Out Button (Returns to Role Login Gateway) */}
            <button
              type="button"
              onClick={handleLogout}
              title="Sign out and return to the Role Login Gateway"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#8C3C3C] hover:text-white hover:bg-[#8C3C3C] bg-[#FCE4E0] border border-[#F0A878]/50 rounded-xl transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Log Out</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
