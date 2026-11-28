import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { AdminAttendanceOverview } from '../attendance/AdminAttendanceOverview';
import { ModuleHeader } from '../common/ModuleHeader';
import { WorkspaceCardGrid } from '../common/WorkspaceCardGrid';
import { AnimatedCounter } from '../common/AnimatedCounter';
import { AnimatedBarChart } from '../common/AnimatedBarChart';
import {
  Users,
  UserCheck,
  CreditCard,
  CheckSquare,
  Search,
  Filter,
  ArrowUpRight,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Building2,
  Megaphone,
  UserPlus,
  Plus,
  FileText,
  DollarSign,
  Send,
  HelpCircle,
  Eye,
  Check,
  X,
  Clock,
  Sparkles,
  BookOpen,
  Award,
  ClipboardCheck,
  AlertTriangle
} from 'lucide-react';

export const AdminDashboard = ({ activeTab: propTab, setActiveTab: propSetTab }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const routeTab = location.pathname.split('/')[2] || 'overview';
  const activeTab = propTab || routeTab;
  const setActiveTab = propSetTab || ((tab) => navigate(`/admin/${tab}`));

  const {
    state,
    adminWingFilter,
    setAdminWingFilter,
    overallAttendancePct,
    presentStaffCount,
    totalStaffFiltered,
    pendingApprovalsCount,
    setAbsentDrawerClassId,
    recordPayment,
    resolveApproval,
    publishAnnouncement,
    toggleStaffStatus,
    addClassSection,
    updateClassTeacherAssignment,
    showToast,
  } = useApp();

  // Search & Filter States
  const [studentSearchQuery, setStudentSearchQuery] = useState('');
  const [selectedStudentForPayment, setSelectedStudentForPayment] = useState(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('Online UPI');
  const [paymentNote, setPaymentNote] = useState('Full Term Dues Clearance');

  // Approval filter
  const [approvalTabFilter, setApprovalTabFilter] = useState('ALL'); // ALL, PARENT, STAFF

  // Announcement Form State
  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [annAudience, setAnnAudience] = useState('All');
  const [annPriority, setAnnPriority] = useState('Normal');

  // Class Builder Form State
  const [isAddClassModalOpen, setIsAddClassModalOpen] = useState(false);
  const [newGrade, setNewGrade] = useState('6');
  const [newSection, setNewSection] = useState('C');
  const [newTeacherName, setNewTeacherName] = useState('Ms. Anita Desai');

  // Staff Overview & Performance States
  const [staffSearchQuery, setStaffSearchQuery] = useState('');
  const [staffViewMode, setStaffViewMode] = useState('PERFORMANCE'); // 'PERFORMANCE' | 'ATTENDANCE'
  const [staffWingFilter, setStaffWingFilter] = useState('ALL'); // 'ALL' | 'WING_NURSERY' | 'WING_1_7' | 'WING_8_10'

  // Wing Filtered calculations for Fee Chart & Overview
  const filteredStudents = (state.students || []).filter((s) => {
    if (adminWingFilter === 'WING_NURSERY') return s.wing === 'WING_NURSERY';
    if (adminWingFilter === 'WING_1_7') return s.wing === 'WING_1_7';
    if (adminWingFilter === 'WING_8_10') return s.wing === 'WING_8_10';
    return true;
  });

  const totalFeeCollectedToday = state.todayCollectedFees || 148500;
  // Dynamic wing fee adjustment for chart
  const wingMultiplier = adminWingFilter === 'WING_NURSERY' ? 0.35 : adminWingFilter === 'WING_1_7' ? 0.45 : adminWingFilter === 'WING_8_10' ? 0.55 : 1.0;
  const displayFeeToday = Math.round(totalFeeCollectedToday * wingMultiplier);

  // Tab 2 Attendance monitor sub-tab
  const [attendanceSubTab, setAttendanceSubTab] = useState('STUDENT'); // STUDENT | STAFF

  // Admin Modules Directory for ManchesterTech Workspace Grid
  const adminWorkspaceModules = [
    { path: '/admin/attendance', title: 'Daily Roll Call Monitor', description: 'Real-time morning class submissions, absent counts, and verification badges', icon: ClipboardCheck },
    { path: '/admin/attendance-overview', title: 'Student Attendance Alerts', description: 'CBSE threshold compliance (< 75%), chronic absentees, and official notices', icon: AlertTriangle },
    { path: '/admin/staff', title: 'Faculty & Staff Directory', description: 'Faculty attendance regularization, syllabus pacing, and proxy timetable assignments', icon: Users },
    { path: '/admin/fees', title: 'Fee Collection Ledgers', description: 'Student fee status, cash/UPI collection desk, and instant verified receipts', icon: CreditCard },
    { path: '/admin/approvals', title: 'Unified Approvals Queue', description: 'Review student medical leaves, parent absence notes, and faculty duty leaves', icon: CheckSquare, badge: pendingApprovalsCount },
    { path: '/admin/classes', title: 'Class & Section Architecture', description: 'Configure classroom room allocations, section capacity limits, and class teachers', icon: Building2 },
    { path: '/admin/announcements', title: 'Circulars & Broadcast Hub', description: 'Compose and dispatch official school circulars, exam dates, and SMS alerts', icon: Megaphone },
  ];

  // Handle Record Payment Submission
  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (!selectedStudentForPayment || !paymentAmount) return;
    recordPayment({
      studentId: selectedStudentForPayment.id,
      amount: Number(paymentAmount),
      paymentMode,
      note: paymentNote,
    });
    setSelectedStudentForPayment(null);
    setPaymentAmount('');
  };

  return (
    <div className="space-y-6">

      {/* ============================================================== */}
      {/* 1. OVERVIEW TAB */}
      {/* ============================================================== */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Top Banner with Wing Switcher */}
          <div className="bg-gradient-to-r from-navy-800 to-navy-900 rounded-2xl p-6 text-white shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-200 border border-blue-400/30 font-mono text-[10px] font-bold">
                  ACADEMIC SESSION 2026-27
                </span>
                <span className="text-xs text-slate-300">• Institutional Executive Desk</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Dr. V. K. Malhotra — Principal Console
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-xl">
                Global monitoring dashboard covering Nursery Pre-Primary, Primary & Middle Wing (1–7), and High School Wing (8–10).
              </p>
            </div>

            {/* Quick Wing Selector within Banner */}
            <div className="bg-white/10 backdrop-blur-md p-1.5 rounded-xl border border-white/15 flex items-center gap-1 self-start md:self-center flex-wrap">
              <span className="text-[11px] font-semibold text-slate-300 px-2">Wing Scope:</span>
              <button
                type="button"
                onClick={() => setAdminWingFilter('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  adminWingFilter === 'ALL' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-200 hover:text-white'
                }`}
              >
                All Wings
              </button>
              <button
                type="button"
                onClick={() => setAdminWingFilter('WING_NURSERY')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                  adminWingFilter === 'WING_NURSERY' ? 'bg-amber-300 text-amber-950 shadow-sm' : 'text-slate-200 hover:text-white'
                }`}
              >
                <span>☀️</span> Nursery Wing
              </button>
              <button
                type="button"
                onClick={() => setAdminWingFilter('WING_1_7')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  adminWingFilter === 'WING_1_7' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-200 hover:text-white'
                }`}
              >
                Primary (1–7)
              </button>
              <button
                type="button"
                onClick={() => setAdminWingFilter('WING_8_10')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  adminWingFilter === 'WING_8_10' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-200 hover:text-white'
                }`}
              >
                High School (8–10)
              </button>
            </div>
          </div>

          {/* 4 Top KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* KPI 1: Students Overall Attendance % */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Students Attendance</span>
                <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
                  <Users className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-navy-900">
                  <AnimatedCounter value={overallAttendancePct} />%
                </span>
                <span className="text-[11px] font-bold text-emerald-600 flex items-center">
                  <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +1.4%
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                {adminWingFilter === 'ALL' ? 'Across all 10 grades' : adminWingFilter === 'WING_1_7' ? 'Classes 1–7 cohort' : 'Classes 8–10 cohort'}
              </p>
            </div>

            {/* KPI 2: Staff Attendance & Performance Link */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Staff Attendance & Work</span>
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                  <UserCheck className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-navy-900">
                  <AnimatedCounter value={presentStaffCount} /> / <AnimatedCounter value={totalStaffFiltered} />
                </span>
                <span className="text-[11px] font-bold text-slate-500">Present</span>
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                <span className="text-[11px] text-slate-500">
                  {totalStaffFiltered - presentStaffCount > 0 ? `${totalStaffFiltered - presentStaffCount} on leave (proxy covered)` : '100% staff active'}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('staff')}
                  className="text-[11px] font-bold text-navy-700 hover:text-navy-900 hover:underline flex items-center gap-0.5"
                >
                  <span>Staff Matrix</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* KPI 3: Today's Fee Collection (₹) */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Today's Fee Collection</span>
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                  <CreditCard className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-navy-900">
                  ₹<AnimatedCounter value={displayFeeToday} />
                </span>
              </div>
              <p className="text-[11px] text-emerald-600 font-bold mt-2 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Synchronized with receipts
              </p>
            </div>

            {/* KPI 4: Pending Approvals Count */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Pending Approvals</span>
                <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
                  <CheckSquare className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-navy-900">
                  <AnimatedCounter value={pendingApprovalsCount} />
                </span>
                <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                  Action Required
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Parent leaves & staff duty requests
              </p>
            </div>

          </div>

          {/* ManchesterTech-Inspired Executive Workspace Grid */}
          <WorkspaceCardGrid
            title="Institutional Management Workspaces"
            subtitle="Quick launch to all 7 administrative control centers"
            modules={adminWorkspaceModules}
          />

          {/* Class-wise Fee Collection Bar Chart & Activity Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Class-wise Fee Collection Bar Chart (Recalculates with Wing Toggle) */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div>
                  <h3 className="text-sm font-bold text-navy-900">
                    Class-wise Fee Collection Performance
                  </h3>
                  <p className="text-xs text-slate-500">
                    Term 1 dues realization across classes ({adminWingFilter === 'ALL' ? 'Classes 1 to 10' : adminWingFilter === 'WING_1_7' ? 'Classes 1–7' : 'Classes 8–10'})
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className="flex items-center gap-1 text-slate-600">
                    <span className="w-3 h-3 rounded-xs bg-navy-700"></span> Realized
                  </span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <span className="w-3 h-3 rounded-xs bg-slate-200"></span> Outstanding
                  </span>
                </div>
              </div>

              {/* Animated Interactive Chart */}
              <AnimatedBarChart
                data={[
                  { name: 'Nursery – Sunshine', wing: 'WING_NURSERY', percentage: 100, collected: 100, totalTarget: '₹1,53,000' },
                  { name: 'LKG – Butterflies', wing: 'WING_NURSERY', percentage: 94, collected: 94, totalTarget: '₹4,59,000' },
                  { name: 'UKG – Rainbows', wing: 'WING_NURSERY', percentage: 96, collected: 96, totalTarget: '₹5,10,000' },
                  { name: 'Class 3-A', wing: 'WING_1_7', percentage: 92, collected: 92, totalTarget: '₹2,04,000' },
                  { name: 'Class 5-B', wing: 'WING_1_7', percentage: 86, collected: 86, totalTarget: '₹1,96,000' },
                  { name: 'Class 8-A', wing: 'WING_8_10', percentage: 79, collected: 79, totalTarget: '₹2,69,500' },
                  { name: 'Class 9-B', wing: 'WING_8_10', percentage: 84, collected: 84, totalTarget: '₹3,84,000' },
                  { name: 'Class 10-A', wing: 'WING_8_10', percentage: 95, collected: 95, totalTarget: '₹4,12,000' },
                ].filter((item) => {
                  if (adminWingFilter === 'WING_NURSERY') return item.wing === 'WING_NURSERY';
                  if (adminWingFilter === 'WING_1_7') return item.wing === 'WING_1_7';
                  if (adminWingFilter === 'WING_8_10') return item.wing === 'WING_8_10';
                  return true;
                })}
              />

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Fee collections sync immediately with Parent payment portal.</span>
                <button
                  type="button"
                  onClick={() => setActiveTab('fees')}
                  className="text-blue-700 font-bold hover:underline flex items-center gap-1"
                >
                  Open Fee Ledger <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Real-time Telemetry & Critical Watchlist */}
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Attendance Deficit Watchlist
                  </h4>
                  <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-black uppercase">
                    &lt; 75% Risk
                  </span>
                </div>
                <p className="text-xs text-slate-600 mb-3">
                  Instant detection of scholars requiring mandatory CBSE Rule 14.ii caution notices and guardian conferences.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('attendance-overview')}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-navy-700 hover:bg-slate-100 flex items-center justify-between text-left transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-rose-50 text-rose-600 group-hover:scale-105 transition-transform">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-navy-950">Review Deficit Watchlist</div>
                      <div className="text-[10px] text-slate-500">Cross-wing attendance radar</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-navy-900 transition-colors" />
                </button>
              </div>

              {/* System Health */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-xs text-emerald-900">
                <div className="flex items-center gap-2 font-bold mb-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Central Store Synced</span>
                </div>
                <p className="text-[11px] text-emerald-800 leading-relaxed">
                  Real-time updates active across Admin, Staff, and Parent views. Changes persist to localStorage.
                </p>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 2. STAFF DIRECTORY, ATTENDANCE & WORKING PROGRESS TAB */}
      {/* ============================================================== */}
      {activeTab === 'staff' && (
        <div className="space-y-6">
          <ModuleHeader
            title="Faculty Directory & Workload Allocation"
            subtitle="Live faculty roster, proxy allocations, syllabus completion tracking, and evaluation publishing"
            category="Administration Desk"
            backPath="/admin/overview"
          >
            {/* View Mode Switcher */}
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
              <button
                type="button"
                onClick={() => setStaffViewMode('PERFORMANCE')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  staffViewMode === 'PERFORMANCE' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
                <span>Working Progress & Delivery</span>
              </button>
              <button
                type="button"
                onClick={() => setStaffViewMode('ATTENDANCE')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  staffViewMode === 'ATTENDANCE' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Attendance & Proxy Roster</span>
              </button>
            </div>
          </ModuleHeader>

          {/* 4 KPI Cards for Staff */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Teaching Faculty</span>
              <div className="text-3xl font-black text-navy-900 mt-2">
                {(state.staffMembers || []).length}
              </div>
              <p className="text-xs text-slate-500 mt-1">Across Nursery, Primary & High School</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">On Campus Today</span>
              <div className="text-3xl font-black text-emerald-600 mt-2">
                {(state.staffMembers || []).filter((s) => s.status === 'Present').length} / {(state.staffMembers || []).length}
              </div>
              <p className="text-xs text-emerald-700 font-bold mt-1">
                {(((state.staffMembers || []).filter((s) => s.status === 'Present').length / ((state.staffMembers || []).length || 1)) * 100).toFixed(0)}% faculty presence
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Leave & Proxies</span>
              <div className="text-3xl font-black text-amber-600 mt-2">
                {(state.staffMembers || []).filter((s) => s.status === 'On Leave').length}
              </div>
              <p className="text-xs text-slate-500 mt-1">100% substitute duty assigned</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Avg Curriculum Delivery</span>
              <div className="text-3xl font-black text-blue-600 mt-2">92.4%</div>
              <p className="text-xs text-emerald-600 font-bold mt-1">On track for Term examinations</p>
            </div>
          </div>

          {/* Search & Wing Filter Controls */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={staffSearchQuery}
                onChange={(e) => setStaffSearchQuery(e.target.value)}
                placeholder="Search faculty by name, role, or subject specialization..."
                className="w-full text-xs pl-9 pr-3.5 py-2.5 border border-slate-300 rounded-xl font-medium focus:ring-2 focus:ring-navy-700/20"
              />
            </div>

            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold overflow-x-auto">
              <button
                type="button"
                onClick={() => setStaffWingFilter('ALL')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  staffWingFilter === 'ALL' ? 'bg-white text-navy-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                All Wings
              </button>
              <button
                type="button"
                onClick={() => setStaffWingFilter('WING_NURSERY')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
                  staffWingFilter === 'WING_NURSERY' ? 'bg-amber-100 text-amber-950 shadow-xs border border-amber-300' : 'text-slate-600'
                }`}
              >
                <span>☀️</span> Nursery
              </button>
              <button
                type="button"
                onClick={() => setStaffWingFilter('WING_1_7')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  staffWingFilter === 'WING_1_7' ? 'bg-white text-navy-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Classes 1–7
              </button>
              <button
                type="button"
                onClick={() => setStaffWingFilter('WING_8_10')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  staffWingFilter === 'WING_8_10' ? 'bg-white text-navy-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Classes 8–10
              </button>
            </div>
          </div>

          {/* VIEW 1: WORKING PROGRESS & ACADEMIC DELIVERY MATRIX */}
          {staffViewMode === 'PERFORMANCE' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-extrabold text-navy-900">Faculty Working Progress & Academic Performance Matrix</span>
                  <p className="text-[11px] text-slate-500">Curriculum delivery pace, homework logs, assessment publishing, and workload distribution</p>
                </div>
                <span className="px-3 py-1 bg-blue-50 text-blue-800 rounded-full font-bold text-[11px]">
                  Term 1 Active Review
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Faculty Member</th>
                      <th className="py-3 px-4">Wing & Assignment</th>
                      <th className="py-3 px-4 text-center">Attendance On-Time</th>
                      <th className="py-3 px-4">Syllabus Progress</th>
                      <th className="py-3 px-4 text-center">Daily Diary / Craft</th>
                      <th className="py-3 px-4 text-center">Assessment Reports</th>
                      <th className="py-3 px-4 text-center">Weekly Load</th>
                      <th className="py-3 px-4 text-center">Daily Roll Call</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {(state.staffMembers || [])
                      .filter((staff) => {
                        if (staffWingFilter !== 'ALL' && staff.wing !== staffWingFilter) return false;
                        if (staffSearchQuery.trim()) {
                          const query = staffSearchQuery.toLowerCase();
                          return (
                            staff.name.toLowerCase().includes(query) ||
                            staff.role.toLowerCase().includes(query) ||
                            (staff.specialization && staff.specialization.toLowerCase().includes(query))
                          );
                        }
                        return true;
                      })
                      .map((staff) => {
                        const isNursery = staff.wing === 'WING_NURSERY';
                        const isPrimary = staff.wing === 'WING_1_7';
                        const progress = staff.syllabusProgress || 90;

                        return (
                          <tr key={staff.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-2.5">
                                <div
                                  className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                                    isNursery
                                      ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                      : isPrimary
                                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                      : 'bg-blue-100 text-blue-800 border border-blue-200'
                                  }`}
                                >
                                  {isNursery ? '☀️' : staff.name.charAt(4) || 'T'}
                                </div>
                                <div>
                                  <div className="font-extrabold text-navy-900 text-xs">{staff.name}</div>
                                  <div className="text-[10px] text-slate-400 font-mono">{staff.email}</div>
                                </div>
                              </div>
                            </td>

                            <td className="py-3.5 px-4">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold block w-fit ${
                                  isNursery
                                    ? 'bg-amber-50 text-amber-900 border border-amber-200'
                                    : isPrimary
                                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                    : 'bg-sky-50 text-sky-800 border border-sky-200'
                                }`}
                              >
                                {isNursery ? 'Nursery Wing' : isPrimary ? 'Primary Wing' : 'High School Wing'}
                              </span>
                              <span className="text-[11px] text-slate-600 block mt-0.5 font-semibold">
                                {staff.role}
                              </span>
                            </td>

                            <td className="py-3.5 px-4 text-center">
                              <span className="font-extrabold text-navy-900 text-xs">{staff.attendanceRate || '96%'}</span>
                              <span className="text-[10px] text-emerald-600 block font-semibold">Consistent</span>
                            </td>

                            <td className="py-3.5 px-4 w-44">
                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-[11px] font-bold">
                                  <span className="text-slate-700">{progress}% Covered</span>
                                  <span className={progress >= 90 ? 'text-emerald-600' : 'text-amber-600'}>
                                    {progress >= 90 ? 'On Track' : 'Review'}
                                  </span>
                                </div>
                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                  <div
                                    className={`h-full rounded-full transition-all duration-500 ${
                                      isNursery ? 'bg-amber-500' : progress >= 90 ? 'bg-emerald-500' : 'bg-amber-500'
                                    }`}
                                    style={{ width: `${progress}%` }}
                                  />
                                </div>
                              </div>
                            </td>

                            <td className="py-3.5 px-4 text-center">
                              <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 font-bold text-[10px] block w-fit mx-auto">
                                {staff.diaryCountWeek || 5} Posts / Wk
                              </span>
                              <span className="text-[10px] text-emerald-600 font-semibold block mt-0.5">
                                {staff.diaryPostedToday ? '✓ Posted Today' : 'Pending'}
                              </span>
                            </td>

                            <td className="py-3.5 px-4 text-center">
                              <div className="font-bold text-navy-900 text-xs">
                                {isNursery ? '100% Stickers' : `${staff.reportCardsPublishedPct || 88}% Published`}
                              </div>
                              <span className="text-[10px] text-slate-400">
                                {isNursery ? 'Milestone Badges' : 'Term 1 Marks'}
                              </span>
                            </td>

                            <td className="py-3.5 px-4 text-center font-bold text-slate-700">
                              <div>{staff.weeklyHours || 28} Hrs / Wk</div>
                              {staff.proxyHours > 0 && (
                                <span className="text-[10px] text-amber-700 font-bold block">
                                  +{staff.proxyHours}h Proxy Duty
                                </span>
                              )}
                            </td>

                            <td className="py-3.5 px-4 text-center">
                              {staff.attendanceSubmittedOnTime !== false ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                                  <Check className="w-3.5 h-3.5" /> Marked
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                                  <Clock className="w-3.5 h-3.5" /> Pending
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* VIEW 2: STAFF DAILY ATTENDANCE & PROXY ROSTER */}
          {staffViewMode === 'ATTENDANCE' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-sm font-extrabold text-navy-900">
                    Faculty Daily Attendance Status & Substitute Proxy Allocations
                  </h3>
                  <p className="text-xs text-slate-500">
                    Click "Toggle Status" to instantly switch between Present and On Leave. Assign substitute proxy coverage for automated timetable routing.
                  </p>
                </div>
                <span className="text-xs font-bold text-slate-400">
                  {presentStaffCount} Present • {totalStaffFiltered - presentStaffCount} On Leave
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {(state.staffMembers || [])
                  .filter((staff) => {
                    if (staffWingFilter !== 'ALL' && staff.wing !== staffWingFilter) return false;
                    if (staffSearchQuery.trim()) {
                      const query = staffSearchQuery.toLowerCase();
                      return (
                        staff.name.toLowerCase().includes(query) ||
                        staff.role.toLowerCase().includes(query)
                      );
                    }
                    return true;
                  })
                  .map((staff) => {
                    const isPresent = staff.status === 'Present';
                    const isNursery = staff.wing === 'WING_NURSERY';
                    const proxyStaffObj = (state.staffMembers || []).find((s) => s.id === staff.proxyAssigned);

                    return (
                      <div
                        key={staff.id}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          isPresent
                            ? 'bg-white border-slate-200 hover:border-slate-300'
                            : 'bg-amber-50/40 border-amber-300 shadow-sm'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-extrabold text-navy-900 text-xs">{staff.name}</span>
                              {isNursery && (
                                <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-bold">
                                  Pre-Primary
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-500 block">{staff.role}</span>
                          </div>

                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                              isPresent
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {staff.status}
                          </span>
                        </div>

                        {/* Leave & Proxy Details */}
                        {!isPresent && (
                          <div className="my-2.5 p-2.5 bg-amber-100/60 rounded-lg border border-amber-300 text-xs space-y-1">
                            <div className="font-bold text-amber-900 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                              <span>Substitute Proxy Active</span>
                            </div>
                            <p className="text-[11px] text-amber-800">
                              Covered by: <strong>{proxyStaffObj ? proxyStaffObj.name : 'Mr. Rajesh Kumar'}</strong>
                            </p>
                          </div>
                        )}

                        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                          <button
                            type="button"
                            onClick={() => {
                              const newStatus = isPresent ? 'On Leave' : 'Present';
                              const proxyId = isPresent ? 'staff-rajesh' : null;
                              toggleStaffStatus(staff.id, newStatus, proxyId);
                            }}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                              isPresent
                                ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200'
                                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                            }`}
                          >
                            {isPresent ? 'Mark On Leave' : 'Mark Present'}
                          </button>

                          <span className="text-[10px] font-mono text-slate-400">
                            {staff.phone}
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* 2.5 STUDENT ATTENDANCE OVERVIEW & LOW-ATTENDANCE WATCHLIST */}
      {/* ============================================================== */}
      {(activeTab === 'attendance-overview' || activeTab === 'attendanceOverview') && (
        <AdminAttendanceOverview />
      )}

      {/* ============================================================== */}
      {/* 3. ATTENDANCE MONITOR (STAFF & STUDENT) */}
      {/* ============================================================== */}
      {activeTab === 'attendance' && (
        <div className="space-y-6">
          {/* Quick Nav Banner to Student Attendance Overview */}
          <div className="bg-gradient-to-r from-rose-500/10 via-amber-500/10 to-indigo-500/10 border-2 border-rose-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-bold shadow-xs">
                <AlertCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs font-black text-navy-950 flex items-center gap-2">
                  <span>Student Attendance Overview & Low-Attendance Watchlist</span>
                  <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-black uppercase">
                    New Feature
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 font-medium">
                  Monitor cumulative term attendance, filter &lt; 75% deficits, and broadcast warning notices to parents.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('attendance-overview')}
              className="px-4 py-2 rounded-xl bg-navy-900 text-white hover:bg-navy-800 text-xs font-black shadow-xs whitespace-nowrap self-start sm:self-center transition-all"
            >
              Open Student Attendance Overview →
            </button>
          </div>

          <ModuleHeader
            title="Daily Roll Call Operations Monitor"
            subtitle="Monitor student roll call across classes (Nursery to 10th) and manage staff daily roster & proxies"
            category="Administration Desk"
            backPath="/admin/overview"
          >
            {/* Sub-Tabs: Student vs Staff */}
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setAttendanceSubTab('STUDENT')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  attendanceSubTab === 'STUDENT' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Student Roll Call
              </button>
              <button
                type="button"
                onClick={() => setAttendanceSubTab('STAFF')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  attendanceSubTab === 'STAFF' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Staff Biometric & Proxy
              </button>
            </div>
          </ModuleHeader>

          {/* Sub-Tab 1: Student Attendance Table */}
          {attendanceSubTab === 'STUDENT' && (
            <div className="space-y-4">
              {/* Top High-Level Campus Attendance Summary Strip */}
              {(() => {
                const allTrackedStudents = state.students || [];
                const totalEnrolled = allTrackedStudents.length;
                const totalPresent = allTrackedStudents.filter((s) => s.status === 'Present').length;
                const totalAbsent = allTrackedStudents.filter((s) => s.status === 'Absent').length;
                const totalLeave = allTrackedStudents.filter((s) => s.status === 'Leave').length;
                const schoolTodayPct = totalEnrolled > 0 ? ((totalPresent / totalEnrolled) * 100).toFixed(1) : '94.0';
                const schoolCumulativePct = totalEnrolled > 0
                  ? (allTrackedStudents.reduce((acc, s) => acc + (s.attendancePct || 90), 0) / totalEnrolled).toFixed(1)
                  : '92.5';

                return (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Campus Enrolled</span>
                      <div className="text-2xl font-black text-navy-900 mt-1">{totalEnrolled} Students</div>
                      <p className="text-[11px] text-slate-500 mt-0.5">Across all 3 wings & 13 sections</p>
                    </div>

                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Today's Present & Attended %</span>
                      <div className="text-2xl font-black text-emerald-600 mt-1 flex items-baseline gap-1.5">
                        <span>{totalPresent}</span>
                        <span className="text-sm font-bold text-slate-600">({schoolTodayPct}%)</span>
                      </div>
                      <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">Roll call active</p>
                    </div>

                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Today's Absent & Leaves</span>
                      <div className="text-2xl font-black text-rose-600 mt-1 flex items-baseline gap-1.5">
                        <span>{totalAbsent}</span>
                        <span className="text-xs font-semibold text-amber-700 font-mono">+{totalLeave} leave</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">Automated SMS/app alerts dispatched</p>
                    </div>

                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Cumulative School Attended %</span>
                      <div className="text-2xl font-black text-navy-950 mt-1">{schoolCumulativePct}%</div>
                      <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">Academic benchmark target &gt;= 75%</p>
                    </div>
                  </div>
                );
              })()}

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-extrabold text-navy-900">
                      Separate Section Attendance Monitor • Pre-Primary, Primary & High School
                    </span>
                    <p className="text-[11px] text-slate-500">
                      Click any row or &quot;View Roster&quot; to inspect section breakdown, student attended percentages, and roll calls
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-white border border-slate-200 text-slate-600 rounded-full font-bold text-[11px] shadow-2xs">
                    Today: {new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date())}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-4">Class & Section</th>
                        <th className="py-3 px-4">Wing</th>
                        <th className="py-3 px-4">Class Teacher / Incharge</th>
                        <th className="py-3 px-4 text-center">Enrolled</th>
                        <th className="py-3 px-4 text-center">Present</th>
                        <th className="py-3 px-4 text-center">Absent</th>
                        <th className="py-3 px-4 text-center">Today Attended %</th>
                        <th className="py-3 px-4 text-center">Cumulative Term %</th>
                        <th className="py-3 px-4 text-center">Roll Call Status</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {state.classes.map((cls) => {
                        const classStudents = state.students.filter((s) => s.classId === cls.id);
                        const hasSeedStudents = classStudents.length > 0;
                        const enrolled = hasSeedStudents ? classStudents.length : cls.totalStudents || 30;
                        const absent = hasSeedStudents
                          ? classStudents.filter((s) => s.status === 'Absent').length
                          : 2;
                        const present = enrolled - absent;
                        const todayPct = Math.round((present / enrolled) * 100);

                        const cumulativePct = hasSeedStudents
                          ? (classStudents.reduce((acc, s) => acc + (s.attendancePct || 92), 0) / classStudents.length).toFixed(1)
                          : '94.2';

                        const submission = state.classSubmissions?.[cls.id];
                        const isSubmitted = Boolean(submission?.submitted);

                        const isNursery = cls.wing === 'WING_NURSERY';
                        const isPrimary = cls.wing === 'WING_1_7';

                        return (
                          <tr
                            key={cls.id}
                            onClick={() => setAbsentDrawerClassId(cls.id)}
                            className="hover:bg-blue-50/60 cursor-pointer transition-colors group"
                          >
                            <td className="py-3.5 px-4 font-bold text-navy-900 flex items-center gap-2">
                              <span>{cls.name}</span>
                              <span className="text-[10px] text-slate-400 font-normal">({cls.room})</span>
                            </td>

                            <td className="py-3.5 px-4">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  isNursery
                                    ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                    : isPrimary
                                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                    : 'bg-sky-50 text-sky-800 border border-sky-200'
                                }`}
                              >
                                {isNursery ? '☀️ Pre-Primary' : isPrimary ? 'Primary (1–7)' : 'High School (8–10)'}
                              </span>
                            </td>

                            <td className="py-3.5 px-4 text-slate-700">
                              {cls.classTeacherName || 'Faculty Assigned'}
                            </td>

                            <td className="py-3.5 px-4 text-center font-bold text-slate-800">{enrolled}</td>
                            <td className="py-3.5 px-4 text-center font-bold text-emerald-700">{present}</td>
                            <td className="py-3.5 px-4 text-center font-bold text-rose-600">
                              {absent > 0 ? (
                                <span className="px-2 py-0.5 bg-rose-100 text-rose-800 rounded-full text-[11px]">
                                  {absent}
                                </span>
                              ) : (
                                '0'
                              )}
                            </td>

                            <td className="py-3.5 px-4 text-center">
                              <span className={`px-2 py-0.5 rounded-full font-black text-xs ${
                                todayPct >= 85
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                  : todayPct >= 75
                                  ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                  : 'bg-rose-50 text-rose-800 border border-rose-200'
                              }`}>
                                {todayPct}%
                              </span>
                            </td>

                            <td className="py-3.5 px-4 text-center">
                              <span className={`font-extrabold text-xs ${
                                parseFloat(cumulativePct) >= 85
                                  ? 'text-emerald-700'
                                  : parseFloat(cumulativePct) >= 75
                                  ? 'text-amber-700'
                                  : 'text-rose-600'
                              }`}>
                                {cumulativePct}%
                              </span>
                            </td>

                            <td className="py-3.5 px-4 text-center">
                              {isSubmitted ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                  <span>Marked ({submission.submittedAt})</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                                  <Clock className="w-3 h-3 text-amber-600" />
                                  <span>Pending</span>
                                </span>
                              )}
                            </td>

                            <td className="py-3.5 px-4 text-right">
                              <button
                                type="button"
                                className="px-2.5 py-1 rounded-lg text-xs font-bold text-blue-700 bg-blue-50 group-hover:bg-blue-600 group-hover:text-white transition-colors"
                              >
                                View Roster →
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Sub-Tab 2: Staff Attendance Table with Inline Assign Proxy */}
          {attendanceSubTab === 'STAFF' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-200 bg-slate-50/60 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-800">
                    Staff Daily Attendance Roster & Substitute Proxy Assignment
                  </span>
                  <p className="text-[11px] text-slate-500">
                    Marking a teacher "On Leave" reveals an inline dropdown to assign an available proxy teacher.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs">
                    {state.staffMembers.filter((s) => s.status === 'Present').length} Present
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-xs">
                    {state.staffMembers.filter((s) => s.status === 'On Leave').length} On Leave
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Faculty Member</th>
                      <th className="py-3 px-4">Designation & Responsibilities</th>
                      <th className="py-3 px-4">Wing</th>
                      <th className="py-3 px-4">Contact</th>
                      <th className="py-3 px-4 text-center">Daily Status</th>
                      <th className="py-3 px-4">Proxy Assignment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {state.staffMembers.map((staff) => {
                      const isOnLeave = staff.status === 'On Leave';
                      const availableProxies = state.staffMembers.filter(
                        (s) => s.id !== staff.id && s.status === 'Present'
                      );

                      return (
                        <tr key={staff.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="font-extrabold text-navy-900">{staff.name}</div>
                            <div className="text-[10px] text-slate-400">{staff.email}</div>
                          </td>
                          <td className="py-3.5 px-4 text-slate-700">{staff.role}</td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                staff.wing === 'WING_1_7'
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                  : 'bg-sky-50 text-sky-800 border border-sky-200'
                              }`}
                            >
                              {staff.wing === 'WING_1_7' ? 'Primary' : 'High School'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 font-mono text-[11px]">{staff.phone}</td>
                          <td className="py-3.5 px-4 text-center">
                            <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-100">
                              <button
                                type="button"
                                onClick={() => toggleStaffStatus(staff.id, 'Present')}
                                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                                  !isOnLeave
                                    ? 'bg-emerald-600 text-white shadow-xs'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                Present
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleStaffStatus(staff.id, 'On Leave', availableProxies[0]?.id)}
                                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                                  isOnLeave
                                    ? 'bg-amber-600 text-white shadow-xs'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                On Leave
                              </button>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            {isOnLeave ? (
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold text-amber-700 whitespace-nowrap">
                                  Assign Proxy:
                                </span>
                                <select
                                  value={staff.proxyAssigned || ''}
                                  onChange={(e) => toggleStaffStatus(staff.id, 'On Leave', e.target.value)}
                                  className="text-xs font-bold text-navy-900 bg-amber-50 border border-amber-300 rounded-lg px-2.5 py-1 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                                >
                                  <option value="">-- Select Proxy Faculty --</option>
                                  {availableProxies.map((p) => (
                                    <option key={p.id} value={p.id}>
                                      {p.name} ({p.role.split('(')[0].trim()})
                                    </option>
                                  ))}
                                </select>
                              </div>
                            ) : (
                              <span className="text-[11px] text-slate-400 italic">Duty regular</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      )}

      {/* ============================================================== */}
      {/* 3. FEE COLLECTION TAB */}
      {/* ============================================================== */}
      {activeTab === 'fees' && (
        <div className="space-y-6">
          <ModuleHeader
            title="Fee Collection & Student Financial Ledgers"
            subtitle="Search student by name/ID, inspect itemized ledger, record payments, and print official verified receipts"
            category="Administration Desk"
            backPath="/admin/overview"
          >
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-xl text-xs font-bold text-emerald-800">
              <DollarSign className="w-4 h-4 text-emerald-600" />
              <span>Today's Collection: ₹{(state.todayCollectedFees || 0).toLocaleString('en-IN')}</span>
            </div>
          </ModuleHeader>

          {/* Search Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
            <Search className="w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={studentSearchQuery}
              onChange={(e) => setStudentSearchQuery(e.target.value)}
              placeholder="Search student by Name or Student ID (e.g., 'Aarav', 'Ananya', 'Divya', 'std-3a-1')..."
              className="w-full text-xs bg-transparent focus:outline-none font-medium text-slate-800 placeholder-slate-400"
            />
            {studentSearchQuery && (
              <button
                type="button"
                onClick={() => setStudentSearchQuery('')}
                className="text-xs text-slate-400 hover:text-slate-600 font-bold px-2"
              >
                Clear
              </button>
            )}
          </div>

          {/* Students Fee Ledger Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.students
              .filter((std) => {
                if (!studentSearchQuery) return true;
                const query = studentSearchQuery.toLowerCase();
                return (
                  std.name.toLowerCase().includes(query) ||
                  std.id.toLowerCase().includes(query) ||
                  std.className.toLowerCase().includes(query)
                );
              })
              .map((std) => {
                const fee = std.feeDetails || {};
                const isPaid = (fee.balance || 0) === 0;

                return (
                  <div
                    key={std.id}
                    className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition-shadow flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div>
                          <h4 className="font-extrabold text-navy-900 text-sm">{std.name}</h4>
                          <p className="text-[11px] text-slate-500">
                            {std.className} • Roll #{std.rollNo} • {std.wing === 'WING_1_7' ? 'Primary' : 'High School'}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            isPaid
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {isPaid ? 'Fully Paid' : `Due: ₹${(fee.balance || 0).toLocaleString('en-IN')}`}
                        </span>
                      </div>

                      {/* Fee Breakdown Breakdown */}
                      <div className="bg-slate-50 rounded-xl p-3 space-y-1.5 text-xs mb-4">
                        <div className="flex justify-between text-slate-600">
                          <span>Term Tuition & Activities:</span>
                          <span className="font-bold font-mono">₹{(fee.termDues || fee.tuition || 25000).toLocaleString('en-IN')}</span>
                        </div>
                        {std.wing === 'WING_8_10' && (
                          <div className="flex justify-between text-sky-800 font-medium">
                            <span>Lab & Board Registration:</span>
                            <span className="font-bold font-mono">₹{(fee.labBoard || 6500).toLocaleString('en-IN')}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-slate-600">
                          <span>Total Dues:</span>
                          <span className="font-bold font-mono text-slate-800">₹{(fee.totalDue || 25500).toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between text-emerald-700">
                          <span>Total Paid:</span>
                          <span className="font-bold font-mono">₹{(fee.paidAmount || 0).toLocaleString('en-IN')}</span>
                        </div>
                        <div className="pt-1.5 border-t border-slate-200 flex justify-between font-extrabold text-navy-900">
                          <span>Outstanding Balance:</span>
                          <span className={`font-mono text-sm ${isPaid ? 'text-emerald-600' : 'text-rose-600'}`}>
                            ₹{(fee.balance || 0).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action */}
                    <div>
                      {isPaid ? (
                        <div className="flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-emerald-700 bg-emerald-50 rounded-xl">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>No Dues Pending</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedStudentForPayment(std);
                            setPaymentAmount(std.feeDetails.balance || 5000);
                          }}
                          className="w-full py-2.5 px-3 bg-navy-700 hover:bg-navy-800 text-white font-bold rounded-xl text-xs shadow-sm flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <CreditCard className="w-4 h-4" />
                          <span>Record Payment</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Record Payment Inline Modal */}
          {selectedStudentForPayment && (
            <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-navy-100 text-navy-800 rounded-lg">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-navy-900 text-sm">Record Fee Collection</h3>
                      <p className="text-[11px] text-slate-500">Official Institutional Desk Payment</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedStudentForPayment(null)}
                    className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 mb-4 text-xs">
                  <div className="font-bold text-navy-900">{selectedStudentForPayment.name}</div>
                  <div className="text-[11px] text-slate-500">
                    {selectedStudentForPayment.className} • Roll #{selectedStudentForPayment.rollNo} • Parent: {selectedStudentForPayment.parentName}
                  </div>
                  <div className="mt-2 text-rose-700 font-extrabold flex justify-between">
                    <span>Current Outstanding Balance:</span>
                    <span className="font-mono text-sm">₹{(selectedStudentForPayment.feeDetails.balance || 0).toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <form onSubmit={handlePaymentSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Payment Amount (₹)
                    </label>
                    <input
                      type="number"
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(e.target.value)}
                      max={selectedStudentForPayment.feeDetails.balance}
                      min="1"
                      className="w-full text-sm font-extrabold px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700"
                      required
                    />
                    <div className="flex gap-2 mt-1.5">
                      <button
                        type="button"
                        onClick={() => setPaymentAmount(selectedStudentForPayment.feeDetails.balance)}
                        className="text-[11px] text-blue-700 font-bold hover:underline"
                      >
                        Clear Full Balance (₹{selectedStudentForPayment.feeDetails.balance})
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Payment Method
                    </label>
                    <select
                      value={paymentMode}
                      onChange={(e) => setPaymentMode(e.target.value)}
                      className="w-full text-xs font-bold px-3 py-2 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-navy-700/20"
                    >
                      <option value="Online UPI">Online UPI / QR Code</option>
                      <option value="NetBanking">NetBanking (NEFT / RTGS)</option>
                      <option value="Debit/Credit Card">Debit / Credit Card POS</option>
                      <option value="Bank Cheque / DD">Bank Cheque / DD</option>
                      <option value="Cash Counter">School Cash Counter</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Transaction Note / Particulars
                    </label>
                    <input
                      type="text"
                      value={paymentNote}
                      onChange={(e) => setPaymentNote(e.target.value)}
                      placeholder="e.g. Term 1 Tuition + Activity Fee"
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedStudentForPayment(null)}
                      className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-navy-700 hover:bg-navy-800 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5"
                    >
                      <Check className="w-4 h-4" />
                      <span>Confirm & Issue Receipt</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* 4. APPROVALS TAB */}
      {/* ============================================================== */}
      {activeTab === 'approvals' && (
        <div className="space-y-6">
          <ModuleHeader
            title="Institutional Approvals & Leave Authorizations"
            subtitle="Centralized authorization workflow for student medical leaves, parent travel, and faculty duty leaves"
            category="Administration Desk"
            backPath="/admin/overview"
          >
            {/* Filter Pills */}
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
              <button
                type="button"
                onClick={() => setApprovalTabFilter('ALL')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  approvalTabFilter === 'ALL' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                All Requests ({state.approvals.length})
              </button>
              <button
                type="button"
                onClick={() => setApprovalTabFilter('PARENT')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  approvalTabFilter === 'PARENT' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Parent Requests
              </button>
              <button
                type="button"
                onClick={() => setApprovalTabFilter('STAFF')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  approvalTabFilter === 'STAFF' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Staff Requests
              </button>
            </div>
          </ModuleHeader>

          <div className="space-y-3.5">
            {(state.approvals || [])
              .filter((appr) => {
                if (approvalTabFilter === 'PARENT') return appr.type.includes('Parent');
                if (approvalTabFilter === 'STAFF') return appr.type.includes('Staff');
                return true;
              })
              .map((appr) => {
                const isPending = appr.status === 'Pending';
                const isApproved = appr.status === 'Approved';

                return (
                  <div
                    key={appr.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 max-w-2xl">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            appr.type.includes('Parent')
                              ? 'bg-blue-50 text-blue-800 border border-blue-200'
                              : 'bg-purple-50 text-purple-800 border border-purple-200'
                          }`}
                        >
                          {appr.type}
                        </span>
                        <span className="text-xs font-bold text-navy-900">
                          {appr.studentName || appr.staffName}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          ({appr.className || appr.role})
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                            isPending
                              ? 'bg-amber-100 text-amber-800'
                              : isApproved
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {appr.status}
                        </span>
                      </div>

                      <div className="text-xs text-slate-700">
                        <span className="font-semibold text-slate-900">Requested Dates:</span>{' '}
                        <span className="font-medium text-navy-800">{appr.leaveDates}</span>
                      </div>

                      <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        "{appr.reason}"
                      </p>

                      <div className="text-[11px] text-slate-400 flex items-center gap-3">
                        <span>Submitted by: {appr.submittedBy}</span>
                        <span>•</span>
                        <span>Date: {appr.date}</span>
                      </div>

                      {appr.reviewerNote && (
                        <div className="text-[11px] text-emerald-800 bg-emerald-50/70 p-2 rounded-lg border border-emerald-200 font-medium">
                          Note: {appr.reviewerNote}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 self-end md:self-center">
                      {isPending ? (
                        <>
                          <button
                            type="button"
                            onClick={() => resolveApproval(appr.id, 'Approved', 'Approved by Principal Office')}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5 transition-colors"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => resolveApproval(appr.id, 'Rejected', 'Declined per attendance guidelines')}
                            className="px-4 py-2 bg-slate-100 hover:bg-rose-50 text-rose-600 border border-slate-200 hover:border-rose-200 rounded-xl text-xs font-bold transition-colors"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        </>
                      ) : (
                        <span className="text-xs font-bold text-slate-500">Resolved</span>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 5. CLASS & SECTION BUILDER TAB */}
      {/* ============================================================== */}
      {activeTab === 'classes' && (
        <div className="space-y-6">
          <ModuleHeader
            title="Academic Class & Section Architecture"
            subtitle="Configure classroom room allocations, section capacity limits, and class teachers across all wings"
            category="Administration Desk"
            backPath="/admin/overview"
          >
            <button
              type="button"
              onClick={() => setIsAddClassModalOpen(true)}
              className="px-4 py-2 bg-[#C2652A] hover:bg-[#A34F19] text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Section</span>
            </button>
          </ModuleHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {state.classes.map((cls) => {
              const isWing17 = cls.wing === 'WING_1_7';

              return (
                <div
                  key={cls.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-extrabold text-navy-900 text-base">{cls.name}</h3>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            isWing17 ? 'bg-emerald-50 text-emerald-800' : 'bg-sky-50 text-sky-800'
                          }`}
                        >
                          {isWing17 ? 'Primary Wing (1–7)' : 'High School Wing (8–10)'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{cls.room} • Capacity: 35 students</p>
                    </div>
                    <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-700 font-mono">
                      {cls.totalStudents || 8} Enrolled
                    </span>
                  </div>

                  {/* Teacher Assignment Mapping */}
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    {isWing17 ? (
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">
                          Single Class Teacher Assignment (Wing 1–7 Model)
                        </span>
                        <div className="flex items-center justify-between p-2.5 bg-emerald-50/60 border border-emerald-200 rounded-xl">
                          <span className="text-xs font-bold text-emerald-900">
                            {cls.classTeacherName || 'Mrs. Priya Sharma'}
                          </span>
                          <span className="text-[10px] text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md font-bold">
                            Homeroom Head
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1.5">
                          Subject-Specialist Faculty Mapping (Wing 8–10 Model)
                        </span>
                        <div className="space-y-1.5 text-xs">
                          {(cls.subjectTeachers || [
                            { subject: 'Science', teacherName: 'Mr. Rajesh Kumar' },
                            { subject: 'Mathematics', teacherName: 'Mrs. Sunita Verma' },
                            { subject: 'English', teacherName: 'Ms. Kavita Sen' },
                            { subject: 'Electives (CS/Sanskrit)', teacherName: 'Mr. Rahul Roy' },
                          ]).map((st, idx) => (
                            <div
                              key={idx}
                              className="flex items-center justify-between p-2 bg-slate-50 rounded-lg border border-slate-200"
                            >
                              <span className="font-semibold text-slate-800">{st.subject}:</span>
                              <span className="font-bold text-navy-800 text-[11px]">{st.teacherName}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add Class Modal */}
          {isAddClassModalOpen && (
            <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                  <h3 className="font-bold text-navy-900 text-sm">Add New Section</h3>
                  <button
                    type="button"
                    onClick={() => setIsAddClassModalOpen(false)}
                    className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Class Grade / Level</label>
                    <select
                      value={newGrade}
                      onChange={(e) => setNewGrade(e.target.value)}
                      className="w-full p-2 border border-slate-300 rounded-xl"
                    >
                      <option value="Nursery">Nursery (Pre-Primary)</option>
                      <option value="LKG">LKG (Pre-Primary)</option>
                      <option value="UKG">UKG (Pre-Primary)</option>
                      {[1,2,3,4,5,6,7,8,9,10].map((g) => (
                        <option key={g} value={g}>Class {g}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Section Identifier / Room Name</label>
                    <input
                      type="text"
                      value={newSection}
                      onChange={(e) => setNewSection(e.target.value)}
                      placeholder="e.g. A, B, or Sunshine"
                      className="w-full p-2 border border-slate-300 rounded-xl font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      {newGrade === 'Nursery' || newGrade === 'LKG' || newGrade === 'UKG'
                        ? 'Assigned Early Educator'
                        : Number(newGrade) <= 7
                        ? 'Assigned Class Teacher'
                        : 'Lead Class Coordinator'}
                    </label>
                    <input
                      type="text"
                      value={newTeacherName}
                      onChange={(e) => setNewTeacherName(e.target.value)}
                      className="w-full p-2 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div className="pt-3 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddClassModalOpen(false)}
                      className="px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const isPrePrimary = newGrade === 'Nursery' || newGrade === 'LKG' || newGrade === 'UKG';
                        const wing = isPrePrimary
                          ? 'WING_NURSERY'
                          : Number(newGrade) <= 7
                          ? 'WING_1_7'
                          : 'WING_8_10';
                        const className = isPrePrimary
                          ? `${newGrade} – ${newSection} Room`
                          : `Class ${newGrade}-${newSection}`;

                        addClassSection({
                          id: `class-${newGrade.toLowerCase()}-${newSection.toLowerCase().replace(/\s+/g, '-')}`,
                          wing,
                          grade: isPrePrimary ? 0 : Number(newGrade),
                          section: newSection,
                          name: className,
                          room: isPrePrimary ? 'Early Childhood Block' : `Room ${Number(newGrade) * 100 + 1}`,
                          classTeacherName: newTeacherName,
                          totalStudents: isPrePrimary ? 18 : 30,
                        });
                        setIsAddClassModalOpen(false);
                      }}
                      className="px-4 py-2 bg-navy-700 text-white rounded-xl font-bold shadow-sm"
                    >
                      Create Section
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* 6. ANNOUNCEMENTS TAB */}
      {/* ============================================================== */}
      {activeTab === 'announcements' && (
        <div className="space-y-6">
          <ModuleHeader
            title="Official Circulars & Broadcast Hub"
            subtitle="Author and dispatch official school notices, examination schedules, and emergency SMS"
            category="Administration Desk"
            backPath="/admin/overview"
          />

          {/* Composer Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy-800 mb-4 flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-blue-600" />
              <span>Compose Official Circular</span>
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!annTitle || !annMessage) return;
                publishAnnouncement({
                  title: annTitle,
                  message: annMessage,
                  targetAudience: annAudience,
                  priority: annPriority,
                });
                setAnnTitle('');
                setAnnMessage('');
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Circular Title
                </label>
                <input
                  type="text"
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="e.g., Annual Science Fair Registration / Winter Timing Update"
                  className="w-full text-xs px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-navy-700/20 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Notice Details / Message
                </label>
                <textarea
                  value={annMessage}
                  onChange={(e) => setAnnMessage(e.target.value)}
                  rows={3}
                  placeholder="Type official communication text here..."
                  className="w-full text-xs px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-navy-700/20 font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Target Audience
                  </label>
                  <select
                    value={annAudience}
                    onChange={(e) => setAnnAudience(e.target.value)}
                    className="w-full text-xs font-bold px-3 py-2 border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="All">All School Community (All Wings + Staff)</option>
                    <option value="Nursery Parents">Pre-Primary Parents (Nursery, LKG, UKG)</option>
                    <option value="Classes 1-7">Primary Wing (Classes 1–7 Only)</option>
                    <option value="Classes 8-10">High School Wing (Classes 8–10 Only)</option>
                    <option value="Staff Only">Faculty & Staff Only</option>
                  </select>
                  <p className="text-[10px] text-slate-400 mt-1">Pre-Primary circulars are broadcasted directly to Parent feeds.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Priority / Pin
                  </label>
                  <select
                    value={annPriority}
                    onChange={(e) => setAnnPriority(e.target.value)}
                    className="w-full text-xs font-bold px-3 py-2 border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="Normal">Normal Notice</option>
                    <option value="High">High Priority (Pinned at Top of Feeds)</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-navy-700 hover:bg-navy-800 text-white rounded-xl text-xs font-bold shadow-md flex items-center gap-2 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publish Notice Immediately</span>
                </button>
              </div>
            </form>
          </div>

          {/* Active Notices Feed */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Published Circulars ({(state.announcements || []).length})
            </h3>
            {(state.announcements || []).map((ann) => (
              <div
                key={ann.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-navy-900 text-sm">{ann.title}</h4>
                    {ann.pinned && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                        Pinned
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-400">{ann.date}</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{ann.message}</p>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100 text-[11px]">
                  <span className="font-semibold text-slate-500">Audience:</span>
                  <span className="px-2 py-0.5 bg-blue-50 text-blue-800 rounded font-bold text-[10px]">
                    {ann.targetAudience}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-500">Issued by: {ann.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
