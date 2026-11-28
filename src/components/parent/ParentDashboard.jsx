import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { NurseryParentView } from './NurseryParentView';
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  BookOpen,
  CreditCard,
  FileSpreadsheet,
  CalendarDays,
  Send,
  Printer,
  Download,
  School,
  Award,
  Paperclip,
  Check,
  ShieldCheck,
  ChevronRight,
  Info,
  Megaphone,
  AlertTriangle
} from 'lucide-react';
import { ModuleHeader } from '../common/ModuleHeader';
import { WorkspaceCardGrid } from '../common/WorkspaceCardGrid';
import { AnimatedCounter } from '../common/AnimatedCounter';

export const ParentDashboard = ({ activeTab: propTab, setActiveTab: propSetTab }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const rawTab = location.pathname.split('/')[2] || 'feed';
  const routeTab = rawTab === 'report-card' ? 'reportCard' : rawTab;
  const activeTab = propTab || routeTab;
  const setActiveTab = propSetTab || ((tab) => navigate(`/parent/${tab === 'reportCard' ? 'report-card' : tab}`));

  const {
    state,
    parentActiveChildId,
    setParentActiveChildId,
    activeParentStudent,
    recordPayment,
    submitParentRequest,
    timetableData,
    calendarEvents,
    showToast,
  } = useApp();

  const isWing17 = activeParentStudent?.wing === 'WING_1_7';
  const isNursery = activeParentStudent?.wing === 'WING_NURSERY';
  const childName = activeParentStudent?.name || 'Student';
  const className = activeParentStudent?.className || 'Class 3-A';

  // Online Fee Payment Modal / Flow
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [selectedPayMethod, setSelectedPayMethod] = useState('UPI');

  // Request Form State
  const [requestType, setRequestType] = useState('Sick Leave');
  const [requestDates, setRequestDates] = useState('25 Nov 2026 to 26 Nov 2026');
  const [requestNote, setRequestNote] = useState('');

  // Calendar toggle
  const [calendarSubTab, setCalendarSubTab] = useState('TIMETABLE'); // TIMETABLE | CALENDAR

  // Mock Pay Online Now handler (1-second mock confirmation)
  const handlePayOnline = () => {
    setPaymentProcessing(true);
    setTimeout(() => {
      const balance = activeParentStudent.feeDetails?.balance || 0;
      recordPayment({
        studentId: activeParentStudent.id,
        amount: balance,
        paymentMode: `Parent Online Portal (${selectedPayMethod})`,
        note: `Clearance of Pending Dues for ${childName}`,
      });
      setPaymentProcessing(false);
      setIsPayModalOpen(false);
    }, 1000);
  };

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    if (!requestNote) return;
    submitParentRequest({
      studentId: activeParentStudent.id,
      type: requestType,
      dates: requestDates,
      note: requestNote,
    });
    setRequestNote('');
  };

  // Status for Attendance Alert Banner
  const stdStatus = activeParentStudent?.status || 'Present';
  const isPresent = stdStatus === 'Present';
  const isAbsent = stdStatus === 'Absent';
  const isLeave = stdStatus === 'Leave';

  const parentWorkspaceModules = [
    {
      path: '/parent/diary',
      title: 'Daily Class Diary',
      description: `Homework, worksheets, and teacher notes for ${childName}`,
      icon: BookOpen,
      badge: 'Daily',
      badgeColor: 'blue',
    },
    {
      path: '/parent/fees',
      title: 'School Fee Ledgers',
      description:
        (activeParentStudent?.feeDetails?.balance || 0) > 0
          ? `Pending dues: ₹${(activeParentStudent?.feeDetails?.balance || 0).toLocaleString('en-IN')}`
          : 'All term dues fully cleared',
      icon: CreditCard,
      badge: (activeParentStudent?.feeDetails?.balance || 0) > 0 ? 'Dues Pending' : 'Paid',
      badgeColor: (activeParentStudent?.feeDetails?.balance || 0) > 0 ? 'amber' : 'emerald',
    },
    {
      path: '/parent/report-card',
      title: 'CBSE Report Card',
      description: `Comprehensive scholastic marks and official remarks for ${childName}`,
      icon: FileSpreadsheet,
      badge: 'Term 1',
      badgeColor: 'purple',
    },
    {
      path: '/parent/timetable',
      title: 'Timetable & Calendar',
      description: `Weekly schedule for ${className} plus academic holidays & PTMs`,
      icon: CalendarDays,
    },
    {
      path: '/parent/requests',
      title: 'Leave & Petitions',
      description: 'Submit medical leaves, early pickup, or certificate applications',
      icon: Send,
    },
  ];

  // If viewing Nursery student (Kabir), switch to dedicated colorful doodle UI
  if (isNursery) {
    return (
      <div className="space-y-6">
        {/* Prominent Multi-Profile Switcher Banner */}
        <div className="bg-white/95 rounded-3xl border-2 border-[#FFC700] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-black text-amber-900">Parent Portal Context</span>
              <span className="text-xs text-amber-300">•</span>
              <span className="text-xs font-semibold text-[#1E1B4B]">Mr. Sharma (Guardian ID: PR-9921)</span>
            </div>
            <h2 className="text-lg font-black text-[#1E1B4B] tracking-tight flex items-center gap-2">
              <span>Active Student Profile:</span>
              <span className="text-[#8338EC]">{childName}</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FFC700]/25 text-[#1E1B4B] border border-[#FFC700]/70 font-black">
                ☀️ Nursery – Sunshine Room
              </span>
            </h2>
            <p className="text-xs text-[#1E1B4B]/80 font-medium mt-0.5">
              Pre-Primary Early Childhood Wing: Play-based learning, visual care tracker, and non-numeric milestone badges.
            </p>
          </div>

          {/* Profile Switcher Pills */}
          <div className="flex items-center gap-2 bg-amber-50/80 p-1.5 rounded-2xl border border-amber-200 self-start sm:self-center">
            <button
              type="button"
              onClick={() => setParentActiveChildId('std-nur-1')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs transition-all ${parentActiveChildId === 'std-nur-1'
                ? 'bg-[#FFC700] text-[#1E1B4B] font-black shadow-xs border-2 border-[#FFC700]'
                : 'text-[#64748B] hover:text-[#1E1B4B] font-semibold'
                }`}
            >
              <div className="w-5 h-5 rounded-full bg-white text-amber-900 font-bold flex items-center justify-center text-xs">
                🦁
              </div>
              <div className="text-left">
                <span className="block leading-tight font-black">Kabir</span>
                <span className="block text-[10px] text-[#1E1B4B]/80 leading-tight font-bold">Nursery (Sunshine)</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setParentActiveChildId('std-3a-1')}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs text-[#3A302A] bg-white hover:bg-slate-50 font-bold border border-[#D8D0C8] hover:border-[#C2652A] transition-all shadow-2xs"
            >
              <div className="w-5 h-5 rounded-full bg-[#EDF7ED] text-[#2E7D32] font-bold flex items-center justify-center text-[10px]">
                A
              </div>
              <div className="text-left">
                <span className="block leading-tight font-bold">Aarav</span>
                <span className="block text-[10px] text-[#605850] leading-tight font-normal">Class 3-A (Primary)</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setParentActiveChildId('std-9b-14')}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs text-[#3A302A] bg-white hover:bg-slate-50 font-bold border border-[#D8D0C8] hover:border-[#C2652A] transition-all shadow-2xs"
            >
              <div className="w-5 h-5 rounded-full bg-[#FBE8D8] text-[#C2652A] font-bold flex items-center justify-center text-[10px]">
                A
              </div>
              <div className="text-left">
                <span className="block leading-tight font-bold">Ananya</span>
                <span className="block text-[10px] text-[#605850] leading-tight font-normal">Class 9-B (High School)</span>
              </div>
            </button>
          </div>
        </div>

        <NurseryParentView
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          activeParentStudent={activeParentStudent}
          state={state}
          recordPayment={recordPayment}
          submitParentRequest={submitParentRequest}
          timetableData={timetableData}
          calendarEvents={calendarEvents}
          showToast={showToast}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Prominent Multi-Profile Switcher Banner */}
      <div className="bg-white rounded-2xl border border-[#D8D0C8] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-[#605850]">Parent Portal Context</span>
            <span className="text-xs text-[#D8D0C8]">•</span>
            <span className="text-xs font-semibold text-[#3A302A]">Mr. Sharma (Guardian ID: PR-9921)</span>
          </div>
          <h2 className="text-lg font-black text-[#3A302A] tracking-tight">
            Active Student Profile: <span className="text-[#C2652A]">{childName}</span> ({className})
          </h2>
          <p className="text-xs text-[#605850]">
            {isWing17
              ? 'Primary Wing (1–7): Single class teacher, co-scholastic grades, daily diary feed'
              : 'High School Wing (8–10): Subject specialists, period-wise attendance, Theory/Practical marks'}
          </p>
        </div>

        {/* Profile Switcher Pills */}
        <div className="flex items-center gap-2 bg-[#FAF5EE] p-1.5 rounded-2xl border border-[#D8D0C8] self-start sm:self-center">
          <button
            type="button"
            onClick={() => setParentActiveChildId('std-nur-1')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs transition-all ${parentActiveChildId === 'std-nur-1'
              ? 'bg-[#E6A23C] text-[#2A2420] font-black shadow-xs border-2 border-[#E6A23C]'
              : 'bg-amber-50 text-[#3A302A] hover:bg-amber-100 font-extrabold border border-amber-300'
              }`}
          >
            <div className="w-5 h-5 rounded-full bg-white text-amber-900 font-bold flex items-center justify-center text-xs shadow-2xs">
              🦁
            </div>
            <div className="text-left">
              <span className="block leading-tight font-black">Kabir</span>
              <span className="block text-[10px] text-[#3A302A]/80 leading-tight font-bold">Nursery (Sunshine)</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setParentActiveChildId('std-3a-1')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs transition-all ${parentActiveChildId === 'std-3a-1'
              ? 'bg-[#C2652A] text-white font-bold shadow-xs border border-[#C2652A]'
              : 'bg-white text-[#605850] hover:text-[#3A302A] font-semibold border border-[#D8D0C8]'
              }`}
          >
            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${parentActiveChildId === 'std-3a-1' ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-800'
              }`}>
              A
            </div>
            <div className="text-left">
              <span className="block leading-tight font-bold">Aarav</span>
              <span className={`block text-[10px] leading-tight font-normal ${parentActiveChildId === 'std-3a-1' ? 'text-amber-100' : 'text-[#605850]'}`}>
                Class 3-A (Primary)
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setParentActiveChildId('std-9b-14')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs transition-all ${parentActiveChildId === 'std-9b-14'
              ? 'bg-[#E08850] text-white font-bold shadow-xs border border-[#E08850]'
              : 'bg-white text-[#605850] hover:text-[#3A302A] font-semibold border border-[#D8D0C8]'
              }`}
          >
            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${parentActiveChildId === 'std-9b-14' ? 'bg-white/20 text-white' : 'bg-[#FBE8D8] text-[#C2652A]'
              }`}>
              A
            </div>
            <div className="text-left">
              <span className="block leading-tight font-bold">Ananya</span>
              <span className={`block text-[10px] leading-tight font-normal ${parentActiveChildId === 'std-9b-14' ? 'text-orange-100' : 'text-[#605850]'}`}>
                Class 9-B (High School)
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 1. DAILY FEED & ALERTS TAB */}
      {/* ============================================================== */}
      {activeTab === 'feed' && (
        <div className="space-y-6">

          {/* Daily Attendance Alert Banner (Driven directly by Staff Attendance action) */}
          <div
            className={`rounded-2xl p-5 border text-xs transition-all shadow-sm ${isAbsent
              ? 'bg-rose-50 border-rose-300 text-rose-900'
              : isLeave
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-emerald-50 border-emerald-300 text-emerald-900'
              }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div
                  className={`p-2 rounded-xl ${isAbsent ? 'bg-rose-200 text-rose-800' : isLeave ? 'bg-amber-200 text-amber-800' : 'bg-emerald-200 text-emerald-800'
                    }`}
                >
                  {isAbsent ? <AlertCircle className="w-5 h-5" /> : isLeave ? <Clock className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm sm:text-base">
                      {isPresent && `Daily Attendance: Present Today (${activeParentStudent.attendanceTime || '08:15 AM'})`}
                      {isAbsent && `ATTENDANCE ALERT: Absent Today — Marked at ${activeParentStudent.attendanceTime || '09:10 AM'}`}
                      {isLeave && `Daily Attendance: Approved Leave Active`}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white font-bold text-[10px] border">
                      Live Sync
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed opacity-90">
                    {isPresent && `${childName} is present and marked on time in ${className}.`}
                    {isAbsent && `Attention: ${childName} was marked Absent by the teacher. If this is an oversight or illness, please file a leave request.`}
                    {isLeave && `Leave granted: ${activeParentStudent.leaveReason || 'Pre-authorized parent application'}.`}
                  </p>
                </div>
              </div>

              {/* If Class 9-B (Wing 8-10), show period-wise breakdown preview */}
              {!isWing17 && activeParentStudent.periodAttendance && (
                <div className="bg-white/80 backdrop-blur-xs p-2.5 rounded-xl border border-slate-200/60 self-start sm:self-center">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Period-wise Tracking (9-B)
                  </div>
                  <div className="flex items-center gap-1">
                    {['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8'].map((p, idx) => (
                      <span
                        key={p}
                        title={`Period ${idx + 1}`}
                        className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-[10px] ${isAbsent ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                          }`}
                      >
                        {isAbsent ? 'A' : 'P'}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Official Low-Attendance Warning Notice Card (Live Sync from Admin / Staff Notice action) */}
          {(activeParentStudent.attendanceNotices?.length > 0 || activeParentStudent.lastNoticeSent) && (
            <div className="bg-gradient-to-r from-rose-500/15 via-rose-500/10 to-amber-500/10 border-2 border-rose-500 rounded-2xl p-5 shadow-md space-y-3 animate-in fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-rose-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-bold shadow-md shadow-rose-600/30">
                    <AlertTriangle className="w-5 h-5 text-amber-200 animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-black text-rose-950 uppercase tracking-tight">
                        Official Attendance Warning Notice
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-black uppercase tracking-wider animate-pulse">
                        Action Required
                      </span>
                    </div>
                    <p className="text-xs text-rose-800 font-medium">
                      Issued on {activeParentStudent.attendanceNotices?.[0]?.date || activeParentStudent.lastNoticeSent} by{' '}
                      <strong>{activeParentStudent.attendanceNotices?.[0]?.senderRole || 'School Administration'}</strong>
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-700 block">Current Status</span>
                  <span className="text-lg font-black text-rose-700">
                    {activeParentStudent.attendancePct || activeParentStudent.reportCard?.attendancePercentage || '71.5%'}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono block">
                    ({activeParentStudent.daysPresent || 68}/{activeParentStudent.workingDays || 96} days)
                  </span>
                </div>
              </div>

              {/* Message Content */}
              <div className="bg-white/90 p-4 rounded-xl border border-rose-200/80 text-xs text-slate-800 leading-relaxed space-y-2">
                <p className="font-medium whitespace-pre-line">
                  {activeParentStudent.attendanceNotices?.[0]?.message ||
                    `Dear Parent, ${childName}'s attendance has dropped below our mandatory 75% academic requirement. Regular attendance is required to maintain CBSE registration and exam eligibility. Please contact the class teacher or school office.`}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-rose-900 font-semibold">
                <span className="text-[11px] text-rose-700">
                  Minimum required for term examination: <strong>75.0%</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('requests')}
                  className="px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs transition-colors"
                >
                  Submit Medical Certificate / Leave Note →
                </button>
              </div>
            </div>
          )}

          {/* Interactive Workspace Module Navigation Grid */}
          <WorkspaceCardGrid
            title={`${childName}'s Student Workspace Modules`}
            subtitle="1-click access to daily homework, online fee payment, official CBSE report card, and timetables"
            modules={parentWorkspaceModules}
          />

          {/* Quick Summary Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Attendance Rate</span>
              <div className="text-3xl font-black text-navy-900 mt-2">
                <AnimatedCounter
                  value={activeParentStudent.attendancePct !== undefined ? activeParentStudent.attendancePct : 96.2}
                />%
              </div>
              <p className={`text-xs font-bold mt-1 ${(activeParentStudent.attendancePct || 90) >= 85
                ? 'text-emerald-600'
                : (activeParentStudent.attendancePct || 90) >= 75
                  ? 'text-amber-600'
                  : 'text-rose-600'
                }`}>
                {activeParentStudent.daysPresent || 92} of {activeParentStudent.workingDays || 96} days attended
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Pending Fee Balance</span>
              <div className="text-3xl font-black text-navy-900 mt-2">
                ₹<AnimatedCounter value={activeParentStudent.feeDetails?.balance || 0} />
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {(activeParentStudent.feeDetails?.balance || 0) === 0 ? 'All term dues cleared' : 'Term 1 installment balance'}
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Upcoming Assessment</span>
              <div className="text-xl font-black text-navy-900 mt-2">
                {isWing17 ? 'Unit Test (EVS)' : 'CBSE Pre-Board Lab'}
              </div>
              <p className="text-xs text-slate-500 mt-1">Scheduled for December 1st</p>
            </div>
          </div>

          {/* Highlighted Official School Circulars & Pinned Announcements */}
          <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-blue-500/10 rounded-2xl border-2 border-amber-400 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-amber-300/60">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-xs">
                  <Megaphone className="w-4 h-4 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-black uppercase tracking-wider text-navy-950 flex items-center gap-1.5">
                      <span>Official Circulars & School Announcements</span>
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-black uppercase tracking-wider animate-pulse">
                      Highlighted
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-600 font-medium">Targeted for {className} ({isWing17 ? 'Primary Wing' : 'High School Wing'})</span>
                </div>
              </div>
              <span className="text-xs font-bold text-amber-900 bg-amber-100 px-2.5 py-1 rounded-lg border border-amber-300">
                Live Broadcasts
              </span>
            </div>

            <div className="space-y-3">
              {(state.announcements || [])
                .filter((ann) => {
                  if (ann.targetAudience === 'Staff Only') return false;
                  if (isWing17 && ann.targetAudience === 'Classes 8-10') return false;
                  if (!isWing17 && ann.targetAudience === 'Classes 1-7') return false;
                  return true;
                })
                .map((ann) => {
                  const isUrgent = ann.priority === 'High' || ann.pinned;
                  return (
                    <div
                      key={ann.id}
                      className={`p-4 rounded-xl border transition-all text-xs ${isUrgent
                        ? 'bg-white border-amber-400 shadow-sm border-l-4 border-l-amber-500'
                        : 'bg-white border-blue-200 shadow-xs border-l-4 border-l-blue-600'
                        }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-extrabold text-navy-900 text-sm">{ann.title}</span>
                          {isUrgent && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px] flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-amber-600" />
                              Priority / Pinned
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] font-mono text-slate-400 font-bold whitespace-nowrap">{ann.date}</span>
                      </div>
                      <p className="text-slate-700 leading-relaxed bg-slate-50/60 p-2.5 rounded-lg border border-slate-100">{ann.message}</p>
                      <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-100 text-[11px] text-slate-500">
                        <span>Issued by: <strong className="text-navy-900">{ann.author}</strong></span>
                        <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold text-[10px]">
                          Audience: {ann.targetAudience}
                        </span>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 2. DIARY & HOMEWORK TAB */}
      {/* ============================================================== */}
      {activeTab === 'diary' && (
        <div className="space-y-6">
          <ModuleHeader
            title={`Daily Class Diary & Homework — ${childName} (${className})`}
            subtitle="Review tasks, worksheets, and teacher notes posted directly from staff console."
            category="Parent Guardian Portal"
            backPath="/parent/feed"
          />

          <div className="space-y-4">
            {(state.diaryPosts || [])
              .filter((p) => p.classId === activeParentStudent?.classId)
              .map((post) => (
                <div
                  key={post.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow space-y-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-extrabold text-navy-900 text-base">{post.title}</h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 font-bold text-xs">
                          {post.subject}
                        </span>
                        {!isWing17 && post.submissionStatus && (
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${post.submissionStatus === 'Submitted'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                              }`}
                          >
                            Status: {post.submissionStatus}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Posted by {post.postedBy} • Assigned on {post.date}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Due Date</span>
                      <span className="text-xs font-bold text-rose-600 block mt-0.5">{post.dueDate}</span>
                    </div>
                  </div>

                  <p className="text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                    {post.description}
                  </p>

                  {post.hasAttachment && (
                    <div className="flex items-center justify-between p-3 bg-blue-50/60 border border-blue-200 rounded-xl">
                      <div className="flex items-center gap-2 text-blue-900 font-medium">
                        <Paperclip className="w-4 h-4 text-blue-600" />
                        <span>Attached Worksheet: {post.attachmentName || 'Study_Resource.pdf'}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => alert(`Simulated downloading: ${post.attachmentName}`)}
                        className="px-3 py-1 bg-white hover:bg-blue-100 text-blue-800 font-bold rounded-lg border border-blue-300 text-xs shadow-xs"
                      >
                        Download PDF
                      </button>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 3. ONLINE FEE BALANCE TAB */}
      {/* ============================================================== */}
      {activeTab === 'fees' && (
        <div className="space-y-6">
          <ModuleHeader
            title={`School Fee Ledger & Online Payments — ${childName}`}
            subtitle="Itemized breakdown of tuition, sports, library, and specialized lab/board fees."
            category="Parent Guardian Portal"
            backPath="/parent/feed"
          >
            {(activeParentStudent.feeDetails?.balance || 0) > 0 && (
              <button
                type="button"
                onClick={() => setIsPayModalOpen(true)}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-extrabold shadow-md flex items-center gap-2 transition-colors"
              >
                <CreditCard className="w-4 h-4" />
                <span>Pay Online Now (₹{(activeParentStudent.feeDetails?.balance || 0).toLocaleString('en-IN')})</span>
              </button>
            )}
          </ModuleHeader>

          {/* Ledger Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Fee Breakdown Card */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Term 1 Itemized Assessment Breakdown
              </h3>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-600">Quarterly Tuition Fee</span>
                  <span className="font-mono font-bold text-slate-900">₹{(activeParentStudent.feeDetails?.tuition || 22000).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-600">Library & E-Resources</span>
                  <span className="font-mono font-bold text-slate-900">₹{(activeParentStudent.feeDetails?.library || 1500).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-600">Sports & Activity Development</span>
                  <span className="font-mono font-bold text-slate-900">₹{(activeParentStudent.feeDetails?.sports || 2000).toLocaleString('en-IN')}</span>
                </div>
                {!isWing17 && (
                  <div className="flex justify-between py-2 border-b border-slate-100 bg-sky-50/50 px-2 rounded-lg text-sky-900">
                    <span className="font-semibold">Senior Lab & CBSE Board Registration</span>
                    <span className="font-mono font-bold">₹{(activeParentStudent.feeDetails?.labBoard || 6500).toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between py-2.5 border-b-2 border-slate-200 font-extrabold text-navy-900">
                  <span>Gross Term Dues:</span>
                  <span className="font-mono text-sm">₹{(activeParentStudent.feeDetails?.totalDue || 25500).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-2 text-emerald-700 font-bold">
                  <span>Amount Paid to Date:</span>
                  <span className="font-mono">₹{(activeParentStudent.feeDetails?.paidAmount || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-3 bg-slate-50 px-3 rounded-xl border border-slate-200 text-sm font-black text-navy-900">
                  <span>Outstanding Dues Balance:</span>
                  <span className={`font-mono ${(activeParentStudent.feeDetails?.balance || 0) === 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    ₹{(activeParentStudent.feeDetails?.balance || 0).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            {/* Paid Receipts History */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Payment History & Receipts
              </h3>

              <div className="space-y-3">
                {(activeParentStudent.feeDetails?.receipts || []).map((rec) => (
                  <div key={rec.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-navy-900">Receipt #{rec.id}</span>
                      <span className="font-mono font-extrabold text-emerald-700">₹{rec.amount.toLocaleString('en-IN')}</span>
                    </div>
                    <p className="text-[11px] text-slate-500">{rec.date} • {rec.mode}</p>
                    <p className="text-[10px] text-slate-400 font-mono truncate">{rec.ref}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pay Online Now Simulation Modal */}
          {isPayModalOpen && (
            <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-navy-900 text-sm">Secure Online School Fee Gateway</h3>
                      <p className="text-[11px] text-slate-500">256-Bit SSL Encrypted Transaction</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-4 text-xs space-y-1">
                  <div className="text-slate-500">Fee Payment for:</div>
                  <div className="font-extrabold text-navy-900 text-sm">{childName} ({className})</div>
                  <div className="text-lg font-black text-emerald-700 font-mono pt-1">
                    Amount to Pay: ₹{(activeParentStudent.feeDetails?.balance || 0).toLocaleString('en-IN')}
                  </div>
                </div>

                <div className="space-y-3 mb-5 text-xs">
                  <label className="block font-bold text-slate-700">Select Payment Instrument</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['UPI', 'NetBanking', 'Card'].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setSelectedPayMethod(m)}
                        className={`p-2.5 rounded-xl border text-center font-bold text-xs transition-all ${selectedPayMethod === m
                          ? 'bg-navy-700 text-white border-navy-700 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                          }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    disabled={paymentProcessing}
                    onClick={() => setIsPayModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={paymentProcessing}
                    onClick={handlePayOnline}
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-2"
                  >
                    {paymentProcessing ? (
                      <>
                        <Clock className="w-4 h-4 animate-spin" />
                        <span>Authorizing with Bank (1s)...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Authorize Payment</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* 4. REPORT CARD TAB */}
      {/* ============================================================== */}
      {activeTab === 'reportCard' && (
        <div className="space-y-6">
          <ModuleHeader
            title={`Academic Progress & Term Report Card — ${childName}`}
            subtitle={
              isWing17
                ? 'Primary Wing: Five-tier Grade matrix (A+, A, B+, B, C) + Co-scholastic indicators'
                : 'High School Wing: Subject-wise Theory (80) + Practical (20) marks & Board Grade'
            }
            category="Parent Guardian Portal"
            backPath="/parent/feed"
          >
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-navy-900 shadow-xs flex items-center gap-2 no-print"
            >
              <Printer className="w-4 h-4 text-slate-500" />
              <span>Print Official Report Card</span>
            </button>
          </ModuleHeader>

          {/* Printable Official Report Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 printable-area">
            {/* Header */}
            <div className="text-center pb-6 border-b-2 border-slate-900">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-navy-700 text-white mb-2 shadow-sm">
                <School className="w-6 h-6 text-blue-200" />
              </div>
              <h2 className="text-xl font-black text-navy-900 tracking-tight">DELHI PUBLIC ACADEMY</h2>
              <p className="text-xs text-slate-500 font-medium">Affiliated to CBSE, New Delhi • Senior Secondary</p>
              <h3 className="text-sm font-bold text-navy-800 uppercase tracking-wider mt-3">
                Term 1 Comprehensive Assessment Progress Report (2026-27)
              </h3>
            </div>

            {/* Student Profile Info Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-b border-slate-200 text-xs">
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Student Name</span>
                <span className="font-extrabold text-navy-900 text-sm mt-0.5 block">{childName}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Class & Section</span>
                <span className="font-bold text-slate-800 text-xs mt-0.5 block">{className}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Roll Number</span>
                <span className="font-bold text-slate-800 text-xs mt-0.5 block">#{activeParentStudent.rollNo}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Term Attendance</span>
                <span className="font-bold text-emerald-700 text-xs mt-0.5 block">
                  {activeParentStudent.reportCard?.attendancePercentage || '96.2%'}
                </span>
              </div>
            </div>

            {/* Assessment Body (Wing-Aware) */}
            <div className="py-6">
              {isWing17 ? (
                /* Primary Wing Grade Matrix */
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Part 1: Scholastic Learning Areas (Grade Only)
                    </h4>
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-200">
                        <tr>
                          <th className="py-2.5 px-3">Subject / Learning Domain</th>
                          <th className="py-2.5 px-3 text-center">Grade Achieved</th>
                          <th className="py-2.5 px-3">Qualitative Interpretation</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium">
                        {Object.entries(activeParentStudent.reportCard?.grades || {
                          'English': 'A+',
                          'Hindi': 'A',
                          'Mathematics': 'A+',
                          'Environmental Studies (EVS)': 'A',
                          'Art & Craft': 'A+',
                          'Physical Education': 'A',
                        }).map(([subj, grd]) => (
                          <tr key={subj}>
                            <td className="py-2.5 px-3 font-bold text-navy-900">{subj}</td>
                            <td className="py-2.5 px-3 text-center font-extrabold text-navy-900 text-sm">
                              <span className="px-3 py-0.5 rounded-full bg-blue-100 text-blue-900">
                                {grd}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-slate-600 text-[11px]">
                              {grd === 'A+' ? 'Demonstrates mastery of concepts and creative application' : 'Consistently understands concepts and participates actively'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Part 2: Co-Scholastic & Social Competencies
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      {Object.entries(activeParentStudent.reportCard?.coScholastic || {
                        'Curiosity & Inquiry': 'Outstanding',
                        'Discipline & Politeness': 'Excellent',
                        'Teamwork & Sharing': 'Outstanding',
                      }).map(([skill, val]) => (
                        <div key={skill} className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                          <span className="text-[10px] text-slate-400 font-bold block uppercase">{skill}</span>
                          <span className="text-xs font-extrabold text-navy-900 mt-0.5 block">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-200 text-xs">
                    <span className="font-bold text-navy-900 block mb-1">Class Teacher's Remark:</span>
                    <p className="text-slate-700 leading-relaxed italic">
                      "{activeParentStudent.reportCard?.classTeacherRemark || 'Aarav is an exceptionally curious and polite child. Consistently active in classroom discussions and hands-on projects.'}"
                    </p>
                  </div>
                </div>
              ) : (
                /* High School Wing Theory (80) + Practical (20) Matrix */
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Scholastic Performance: Theory (80) + Practical / Internal (20)
                    </h4>
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-200">
                        <tr>
                          <th className="py-2.5 px-3">Subject</th>
                          <th className="py-2.5 px-3 text-center">Theory (80)</th>
                          <th className="py-2.5 px-3 text-center">Practical (20)</th>
                          <th className="py-2.5 px-3 text-center">Total (100)</th>
                          <th className="py-2.5 px-3 text-center">Percentage</th>
                          <th className="py-2.5 px-3 text-center">Board Grade</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium">
                        {(activeParentStudent.reportCard?.subjects || [
                          { subject: 'Science (Theory + Practical)', theory: 76, practical: 19, total: 95, percentage: 95.0, grade: 'A1' },
                          { subject: 'Mathematics (Standard)', theory: 78, practical: 20, total: 98, percentage: 98.0, grade: 'A1' },
                          { subject: 'English Communicative', theory: 72, practical: 19, total: 91, percentage: 91.0, grade: 'A1' },
                          { subject: 'Social Science', theory: 70, practical: 18, total: 88, percentage: 88.0, grade: 'A2' },
                          { subject: 'Computer Applications', theory: 75, practical: 20, total: 95, percentage: 95.0, grade: 'A1' },
                        ]).map((row) => (
                          <tr key={row.subject}>
                            <td className="py-3 px-3 font-bold text-navy-900">{row.subject}</td>
                            <td className="py-3 px-3 text-center font-mono">{row.theory}</td>
                            <td className="py-3 px-3 text-center font-mono">{row.practical}</td>
                            <td className="py-3 px-3 text-center font-mono font-extrabold text-navy-900">{row.total}</td>
                            <td className="py-3 px-3 text-center font-mono">{row.percentage}%</td>
                            <td className="py-3 px-3 text-center">
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-blue-100 text-blue-900">
                                {row.grade}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="border-t-2 border-slate-900 font-extrabold text-navy-900 text-xs">
                          <td className="py-3 px-3">OVERALL PERFORMANCE</td>
                          <td colSpan={2} className="py-3 px-3 text-right">Aggregate Percentage:</td>
                          <td className="py-3 px-3 text-center text-sm font-mono text-emerald-700">
                            {activeParentStudent.reportCard?.overallPercentage || '93.4'}%
                          </td>
                          <td colSpan={2} className="py-3 px-3 text-center">
                            <span className="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full font-black text-xs">
                              CBSE Grade: {activeParentStudent.reportCard?.boardGrade || 'A1'}
                            </span>
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                    <span className="font-bold text-navy-900 block mb-1">Academic Supervisor Remark:</span>
                    <p className="text-slate-700 leading-relaxed italic">
                      "{activeParentStudent.reportCard?.remarks || 'Outstanding analytical acumen. Excellent lab work in Chemistry and Physics experiments.'}"
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Official Signatures */}
            <div className="pt-8 border-t border-dashed border-slate-300 grid grid-cols-3 gap-4 text-center text-xs text-slate-500">
              <div>
                <div className="w-32 border-b border-slate-400 mx-auto mb-1"></div>
                <span>Class Teacher</span>
              </div>
              <div>
                <div className="w-32 border-b border-slate-400 mx-auto mb-1"></div>
                <span>Academic Coordinator</span>
              </div>
              <div>
                <div className="w-32 border-b border-slate-400 mx-auto mb-1"></div>
                <span>Principal Stamp</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 5. TIMETABLE & CALENDAR TAB */}
      {/* ============================================================== */}
      {activeTab === 'timetable' && (
        <div className="space-y-6">
          <ModuleHeader
            title={`Weekly Class Timetable & School Calendar — ${childName}`}
            subtitle={`Schedule for ${className} alongside institutional holidays, PTMs, and exam dates.`}
            category="Parent Guardian Portal"
            backPath="/parent/feed"
          >
            {/* Sub-tab toggle */}
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold self-start">
              <button
                type="button"
                onClick={() => setCalendarSubTab('TIMETABLE')}
                className={`px-4 py-1.5 rounded-lg transition-all ${calendarSubTab === 'TIMETABLE' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600'
                  }`}
              >
                Weekly Timetable
              </button>
              <button
                type="button"
                onClick={() => setCalendarSubTab('CALENDAR')}
                className={`px-4 py-1.5 rounded-lg transition-all ${calendarSubTab === 'CALENDAR' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600'
                  }`}
              >
                School Calendar & Events
              </button>
            </div>
          </ModuleHeader>

          {calendarSubTab === 'TIMETABLE' ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Day</th>
                      {['P1 (8:15)', 'P2 (9:00)', 'P3 (10:00)', 'P4 (10:45)', 'P5 (12:15)', 'P6 (1:00)', 'P7 (1:45)', 'P8 (2:30)'].map((p) => (
                        <th key={p} className="py-3 px-2 text-center">{p}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {(timetableData[activeParentStudent.classId]?.days || []).map((row, idx) => (
                      <tr key={row.day} className={`hover:bg-slate-50 ${idx === 4 ? 'bg-blue-50/30' : ''}`}>
                        <td className="py-3 px-4 font-bold text-navy-900">
                          {row.day}
                          {idx === 4 && <span className="ml-1 text-[9px] bg-blue-600 text-white px-1 rounded">Today</span>}
                        </td>
                        {row.schedule.map((item, i) => (
                          <td key={i} className="py-3 px-2 text-center">
                            <span className="inline-block px-2 py-1 rounded bg-slate-100 text-slate-800 text-[10px] font-bold">
                              {item}
                            </span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Official School Academic Calendar 2026-27
              </h3>
              <div className="divide-y divide-slate-100">
                {calendarEvents.map((ev) => (
                  <div key={ev.id} className="py-3.5 flex items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-navy-900 text-sm">{ev.title}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-800">
                          {ev.wing}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">Category: {ev.type}</p>
                    </div>
                    <span className="font-bold text-navy-900 bg-slate-100 px-3 py-1 rounded-xl">
                      {ev.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* 6. REQUESTS TAB */}
      {/* ============================================================== */}
      {activeTab === 'requests' && (
        <div className="space-y-6">
          <ModuleHeader
            title={`Submit Leave & Special Requests — ${childName}`}
            subtitle="Apply for sick leaves, planned absence, early pickup, or Bonafide certificates with live tracking."
            category="Parent Guardian Portal"
            backPath="/parent/feed"
          />

          {/* Submission Form */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy-800 mb-4 flex items-center gap-2">
              <Send className="w-4 h-4 text-blue-600" />
              <span>New Formal Application</span>
            </h3>

            <form onSubmit={handleRequestSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Application Type</label>
                  <select
                    value={requestType}
                    onChange={(e) => setRequestType(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl bg-white font-bold"
                  >
                    <option value="Sick Leave">Sick / Medical Leave</option>
                    <option value="Early Pickup">Emergency Early Gate Pickup</option>
                    <option value="Bonafide Certificate">Bonafide / Character Certificate</option>
                    <option value="Fee Concession Query">Fee Concession / Query</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Applicable Date / Timing</label>
                  <input
                    type="text"
                    value={requestDates}
                    onChange={(e) => setRequestDates(e.target.value)}
                    placeholder="e.g. 25 Nov 2026 to 26 Nov 2026"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl font-medium"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Reason / Notes for Authority</label>
                <textarea
                  value={requestNote}
                  onChange={(e) => setRequestNote(e.target.value)}
                  rows={3}
                  placeholder="Explain reason for leave or details of request..."
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-navy-700/20 font-medium"
                  required
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-navy-700 hover:bg-navy-800 text-white rounded-xl font-bold shadow-md flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit to Staff / Admin Queue</span>
                </button>
              </div>
            </form>
          </div>

          {/* Live Request Tracking Feed */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Submitted Requests & Live Status Tracking
            </h3>

            {(state.approvals || [])
              .filter((a) => a.studentId === activeParentStudent?.id)
              .map((appr) => (
                <div key={appr.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-navy-900 text-sm">{appr.type}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${appr.status === 'Pending'
                            ? 'bg-amber-100 text-amber-800'
                            : appr.status === 'Approved'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                            }`}
                        >
                          Status: {appr.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">Dates: {appr.leaveDates} • Submitted on {appr.date}</p>
                    </div>
                  </div>

                  <p className="text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    "{appr.reason}"
                  </p>

                  {appr.reviewerNote && (
                    <div className="text-[11px] text-emerald-800 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                      <strong>Authority Decision:</strong> {appr.reviewerNote}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}

    </div>
  );
};
