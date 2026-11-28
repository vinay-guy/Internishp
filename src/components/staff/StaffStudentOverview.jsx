import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { AnimatedCounter } from '../common/AnimatedCounter';
import { ModuleHeader } from '../common/ModuleHeader';
import {
  Users,
  Search,
  Filter,
  ArrowUpDown,
  CheckCircle2,
  AlertCircle,
  Clock,
  BookOpen,
  CreditCard,
  FileSpreadsheet,
  Calendar,
  Send,
  Phone,
  Mail,
  Printer,
  ChevronRight,
  ArrowLeft,
  Sparkles,
  ShieldAlert,
  Paperclip,
  Check,
  AlertTriangle,
  Award,
  Download,
  LayoutGrid,
  Table as TableIcon
} from 'lucide-react';

export const StaffStudentOverview = ({ isNursery = false, initialStudentId = null, onBackToOverview = null }) => {
  const { currentSession, state, timetableData, showToast } = useApp();

  // Teacher scope
  const assignedScope = currentSession?.assignedScope || {};
  const isWing17 = assignedScope.wing === 'WING_1_7';
  const isWing810 = assignedScope.wing === 'WING_8_10';
  const isStaffNursery = isNursery || assignedScope.wing === 'WING_NURSERY';

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClassId, setSelectedClassId] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL'); // ALL | PRESENT | ABSENT | LEAVE | RISK
  const [sortBy, setSortBy] = useState('ROLL_ASC'); // ROLL_ASC | ROLL_DESC | NAME_ASC | ATT_DESC | ATT_ASC | DUES_DESC
  const [viewMode, setViewMode] = useState('GRID'); // GRID | TABLE

  // Selected student for 360 profile
  const [selectedStudentId, setSelectedStudentId] = useState(initialStudentId);
  const [profileTab, setProfileTab] = useState('ACADEMIC'); // ACADEMIC | ATTENDANCE | DIARY | FEES | GUARDIAN

  // Available classes for this teacher
  const allowedClasses = useMemo(() => {
    if (isStaffNursery) {
      return (state.classes || []).filter((c) => c.id === 'class-nursery-sunshine');
    }
    if (isWing17) {
      return (state.classes || []).filter((c) => c.id === 'class-3-a');
    }
    const allowedIds = assignedScope.classes || ['class-8-a', 'class-9-b', 'class-10-a'];
    return (state.classes || []).filter((c) => allowedIds.includes(c.id));
  }, [state.classes, isStaffNursery, isWing17, assignedScope]);

  // Students in teacher scope
  const scopedStudents = useMemo(() => {
    const allowedClassIds = allowedClasses.map((c) => c.id);
    return (state.students || []).filter((s) => allowedClassIds.includes(s.classId));
  }, [state.students, allowedClasses]);

  // Telemetry KPIs
  const totalScholars = scopedStudents.length;
  const presentCount = scopedStudents.filter((s) => s.status === 'Present').length;
  const absentOrLeaveCount = scopedStudents.filter((s) => s.status === 'Absent' || s.status === 'Leave').length;
  const riskCount = scopedStudents.filter((s) => {
    const pct = s.attendancePct !== undefined ? s.attendancePct : (parseFloat(s.reportCard?.attendancePercentage) || 90);
    return pct < 75;
  }).length;
  const attendanceRate = totalScholars > 0 ? ((presentCount / totalScholars) * 100).toFixed(1) : 0;

  // Filtered & Sorted Students
  const filteredStudents = useMemo(() => {
    return scopedStudents
      .filter((s) => {
        // Class filter
        if (selectedClassId !== 'ALL' && s.classId !== selectedClassId) return false;

        // Status filter
        const pct = s.attendancePct !== undefined ? s.attendancePct : (parseFloat(s.reportCard?.attendancePercentage) || 90);
        if (statusFilter === 'PRESENT' && s.status !== 'Present') return false;
        if (statusFilter === 'ABSENT' && s.status !== 'Absent') return false;
        if (statusFilter === 'LEAVE' && s.status !== 'Leave') return false;
        if (statusFilter === 'RISK' && pct >= 75) return false;

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesName = s.name.toLowerCase().includes(q);
          const matchesRoll = s.rollNo.includes(q);
          const matchesId = (s.id || '').toLowerCase().includes(q) || (s.admissionNo || '').toLowerCase().includes(q);
          const matchesParent = (s.parentName || '').toLowerCase().includes(q);
          const matchesClass = (s.className || '').toLowerCase().includes(q);
          return matchesName || matchesRoll || matchesId || matchesParent || matchesClass;
        }
        return true;
      })
      .sort((a, b) => {
        const pctA = a.attendancePct !== undefined ? a.attendancePct : (parseFloat(a.reportCard?.attendancePercentage) || 90);
        const pctB = b.attendancePct !== undefined ? b.attendancePct : (parseFloat(b.reportCard?.attendancePercentage) || 90);
        const duesA = a.feeDetails?.balance || 0;
        const duesB = b.feeDetails?.balance || 0;

        if (sortBy === 'ROLL_ASC') return parseInt(a.rollNo || 0, 10) - parseInt(b.rollNo || 0, 10);
        if (sortBy === 'ROLL_DESC') return parseInt(b.rollNo || 0, 10) - parseInt(a.rollNo || 0, 10);
        if (sortBy === 'NAME_ASC') return a.name.localeCompare(b.name);
        if (sortBy === 'ATT_DESC') return pctB - pctA;
        if (sortBy === 'ATT_ASC') return pctA - pctB;
        if (sortBy === 'DUES_DESC') return duesB - duesA;
        return 0;
      });
  }, [scopedStudents, selectedClassId, statusFilter, searchQuery, sortBy]);

  // Selected student object
  const activeStudent = useMemo(() => {
    if (!selectedStudentId) return null;
    return (state.students || []).find((s) => s.id === selectedStudentId);
  }, [selectedStudentId, state.students]);

  // Homework diary posts for active student's class
  const studentDiaryPosts = useMemo(() => {
    if (!activeStudent) return [];
    return (state.diaryPosts || []).filter((p) => p.classId === activeStudent.classId);
  }, [activeStudent, state.diaryPosts]);

  // Leave petitions for active student
  const studentApprovals = useMemo(() => {
    if (!activeStudent) return [];
    return (state.approvals || []).filter((a) => a.studentId === activeStudent.id);
  }, [activeStudent, state.approvals]);

  // Quick Action simulation
  const handleQuickContact = (type) => {
    if (!activeStudent) return;
    if (type === 'call') {
      showToast(`Initiating call to ${activeStudent.parentName} (${activeStudent.parentPhone || '+91 98111 22334'})`, 'info');
    } else if (type === 'sms') {
      showToast(`Simulated WhatsApp / SMS sent to ${activeStudent.parentName}`, 'success');
    } else if (type === 'print') {
      window.print();
    }
  };

  // If a student 360 profile is open:
  if (activeStudent) {
    const studentPct = activeStudent.attendancePct !== undefined
      ? activeStudent.attendancePct
      : (parseFloat(activeStudent.reportCard?.attendancePercentage) || 92.5);
    const isBelowRisk = studentPct < 75;
    const studentWing = activeStudent.wing;
    const isPrimary = studentWing === 'WING_1_7';
    const isNurseryStd = studentWing === 'WING_NURSERY';
    const feeBalance = activeStudent.feeDetails?.balance || 0;
    const feeStatus = feeBalance === 0 ? 'Cleared' : `₹${feeBalance.toLocaleString('en-IN')} Due`;

    return (
      <div className="space-y-6 animate-in fade-in-50 duration-200">
        {/* Module Header with Back to Directory */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedStudentId(null)}
              className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-navy-700 hover:bg-slate-50 text-slate-700 hover:text-navy-900 transition-all shadow-xs flex items-center gap-1.5 font-bold text-xs"
            >
              <ArrowLeft className="w-4 h-4 text-navy-700" />
              <span>Back to Directory</span>
            </button>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-navy-100 text-navy-800 border border-navy-200">
                  Student 360 Dossier
                </span>
                <span className="text-xs text-slate-400">• Scholar Telemetry</span>
              </div>
              <h2 className="text-xl font-black text-navy-900">
                {activeStudent.name} (Roll #{activeStudent.rollNo})
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto no-print">
            <button
              type="button"
              onClick={() => handleQuickContact('call')}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold text-xs shadow-xs flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              <span>Call Guardian</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickContact('sms')}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold text-xs shadow-xs flex items-center gap-1.5 transition-colors"
            >
              <Send className="w-3.5 h-3.5 text-emerald-600" />
              <span>Send SMS Alert</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickContact('print')}
              className="px-3.5 py-2 rounded-xl bg-navy-700 hover:bg-navy-800 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-blue-200" />
              <span>Print Dossier</span>
            </button>
          </div>
        </div>

        {/* Master Identity Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-navy-700 to-blue-600 text-white flex items-center justify-center font-black text-2xl shadow-md border-2 border-white">
                {isNurseryStd ? (activeStudent.avatar || '🦁') : activeStudent.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-xl font-extrabold text-navy-900">{activeStudent.name}</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">
                    {activeStudent.className}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200">
                    ID: {activeStudent.admissionNo || `DPA-2026-${activeStudent.rollNo.padStart(4, '0')}`}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-3 flex-wrap">
                  <span>Guardian: <strong className="text-slate-800">{activeStudent.parentName || 'Mr. Sharma'}</strong></span>
                  <span>•</span>
                  <span>Contact: <strong className="text-slate-800 font-mono">{activeStudent.parentPhone || '+91 98111 22334'}</strong></span>
                  <span>•</span>
                  <span>House: <strong className="text-slate-800">{activeStudent.house || 'Tagore'}</strong></span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 self-start md:self-auto flex-wrap">
              <div className="text-left md:text-right">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Today's Status</span>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold mt-0.5 ${
                    activeStudent.status === 'Present'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : activeStudent.status === 'Absent'
                      ? 'bg-rose-100 text-rose-800 border border-rose-300'
                      : 'bg-amber-100 text-amber-800 border border-amber-300'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-current animate-pulse"></span>
                  <span>{activeStudent.status} Today ({activeStudent.attendanceTime || '08:15 AM'})</span>
                </span>
              </div>

              <div className="text-left md:text-right border-l pl-4 border-slate-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Attendance Rate</span>
                <span className={`text-xl font-black block tabular-nums ${isBelowRisk ? 'text-rose-600' : 'text-emerald-700'}`}>
                  {studentPct}%
                </span>
                <span className="text-[10px] text-slate-400">
                  ({activeStudent.daysPresent || 92}/{activeStudent.workingDays || 96} days)
                </span>
              </div>
            </div>
          </div>

          {/* Critical Risk Banner if Attendance < 75% */}
          {isBelowRisk && (
            <div className="mt-5 p-4 rounded-xl bg-gradient-to-r from-rose-500/15 via-rose-500/10 to-amber-500/10 border-2 border-rose-400 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold shrink-0">
                  <AlertTriangle className="w-4 h-4 text-amber-200 animate-pulse" />
                </div>
                <div>
                  <span className="font-extrabold text-rose-950 block">
                    CBSE Rule 14.ii Attendance Risk Alert (<AnimatedCounter value={studentPct} suffix="%" decimals={1} />)
                  </span>
                  <p className="text-rose-800 text-[11px] mt-0.5">
                    This scholar's attendance is below the mandatory 75% requirement. Academic coordinator caution notices have been logged.
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 bg-rose-600 text-white font-bold rounded-lg text-[10px] shrink-0 uppercase tracking-wider self-start sm:self-auto">
                Action Required
              </span>
            </div>
          )}

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Term 1 Dues</span>
              <span className={`text-sm font-black mt-0.5 block ${feeBalance === 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                {feeStatus}
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Scholastic Aggregate</span>
              <span className="text-sm font-black text-navy-900 mt-0.5 block">
                {activeStudent.reportCard?.overallPercentage ? `${activeStudent.reportCard.overallPercentage}%` : 'Grade A+'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Diary Submissions</span>
              <span className="text-sm font-black text-blue-700 mt-0.5 block">
                {studentDiaryPosts.length} Tasks Active
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Leave Applications</span>
              <span className="text-sm font-black text-amber-800 mt-0.5 block">
                {studentApprovals.length} Logged
              </span>
            </div>
          </div>
        </div>

        {/* 360 Section Navigation Tabs */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 gap-1 overflow-x-auto text-xs font-bold no-print">
          <button
            type="button"
            onClick={() => setProfileTab('ACADEMIC')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 whitespace-nowrap ${
              profileTab === 'ACADEMIC'
                ? 'bg-white text-navy-900 shadow-xs border border-slate-200/80 font-extrabold'
                : 'text-slate-600 hover:text-navy-900 hover:bg-slate-200/50'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 text-blue-600" />
            <span>Academic Gradebook</span>
          </button>

          <button
            type="button"
            onClick={() => setProfileTab('ATTENDANCE')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 whitespace-nowrap ${
              profileTab === 'ATTENDANCE'
                ? 'bg-white text-navy-900 shadow-xs border border-slate-200/80 font-extrabold'
                : 'text-slate-600 hover:text-navy-900 hover:bg-slate-200/50'
            }`}
          >
            <Clock className="w-4 h-4 text-amber-600" />
            <span>Attendance Telemetry</span>
          </button>

          <button
            type="button"
            onClick={() => setProfileTab('DIARY')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 whitespace-nowrap ${
              profileTab === 'DIARY'
                ? 'bg-white text-navy-900 shadow-xs border border-slate-200/80 font-extrabold'
                : 'text-slate-600 hover:text-navy-900 hover:bg-slate-200/50'
            }`}
          >
            <BookOpen className="w-4 h-4 text-emerald-600" />
            <span>Homework & Diary ({studentDiaryPosts.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setProfileTab('FEES')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 whitespace-nowrap ${
              profileTab === 'FEES'
                ? 'bg-white text-navy-900 shadow-xs border border-slate-200/80 font-extrabold'
                : 'text-slate-600 hover:text-navy-900 hover:bg-slate-200/50'
            }`}
          >
            <CreditCard className="w-4 h-4 text-purple-600" />
            <span>Financial Ledger</span>
          </button>

          <button
            type="button"
            onClick={() => setProfileTab('GUARDIAN')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 whitespace-nowrap ${
              profileTab === 'GUARDIAN'
                ? 'bg-white text-navy-900 shadow-xs border border-slate-200/80 font-extrabold'
                : 'text-slate-600 hover:text-navy-900 hover:bg-slate-200/50'
            }`}
          >
            <Users className="w-4 h-4 text-sky-600" />
            <span>Guardian & Petitions ({studentApprovals.length})</span>
          </button>
        </div>

        {/* Tab 1: Academic Gradebook & Marks Matrix */}
        {profileTab === 'ACADEMIC' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-sm font-black text-navy-900">
                  Term 1 Scholastic Assessment & Evaluation Matrix
                </h4>
                <p className="text-xs text-slate-500">
                  {isPrimary
                    ? 'Primary Wing (Classes 1–7): CCE Grade-only matrix + Co-scholastic indicators'
                    : isNurseryStd
                    ? 'Early Childhood Wing: Play-based non-numeric milestone badges'
                    : 'Secondary Wing (Classes 8–10): Numeric Theory (80) + Practical (20) CBSE matrix'}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-900 border border-blue-200">
                Term 1 Verified
              </span>
            </div>

            {isPrimary ? (
              <div className="space-y-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-4">Subject / Learning Domain</th>
                        <th className="py-3 px-3 text-center">Grade Achieved</th>
                        <th className="py-3 px-4">Qualitative Teacher Interpretation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {Object.entries(activeStudent.reportCard?.grades || {
                        'English': 'A+',
                        'Hindi': 'A',
                        'Mathematics': 'A+',
                        'Environmental Studies (EVS)': 'A',
                        'Art & Craft': 'A+',
                        'Physical Education': 'A',
                      }).map(([subject, grade]) => (
                        <tr key={subject} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4 font-bold text-navy-900">{subject}</td>
                          <td className="py-3.5 px-3 text-center">
                            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-900 font-black text-xs">
                              {grade}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">
                            {grade === 'A+' ? 'Demonstrates mastery of concepts and creative problem-solving' : 'Consistently understands concepts and participates actively'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <span className="font-bold text-navy-900 block mb-1">Class Teacher Developmental Remarks:</span>
                  <p className="text-slate-700 italic leading-relaxed">
                    "{activeStudent.reportCard?.classTeacherRemark || 'Consistently attentive, polite, and eager to explore hands-on projects.'}"
                  </p>
                </div>
              </div>
            ) : isNurseryStd ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {(activeStudent.milestones || [
                    { category: 'Rhymes & Songs', sticker: '⭐', label: 'Little Songbird', remark: 'Clear recitation with great rhythm!' },
                    { category: 'Colors & Shapes', sticker: '🎨', label: 'Color Explorer', remark: 'Accurately sorted primary and secondary colors.' },
                    { category: 'Sharing & Play', sticker: '🤝', label: 'Caring Buddy', remark: 'Wonderfully shared toys in circle time.' },
                  ]).map((m, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 text-xs space-y-1">
                      <div className="text-2xl">{m.sticker || '⭐'}</div>
                      <span className="font-black text-amber-950 block">{m.label}</span>
                      <span className="text-[10px] text-slate-400 block font-semibold">{m.category}</span>
                      <p className="text-slate-600 text-[11px] pt-1 italic">{m.remark}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-4">Subject</th>
                        <th className="py-3 px-3 text-center">Theory (80)</th>
                        <th className="py-3 px-3 text-center">Practical (20)</th>
                        <th className="py-3 px-3 text-center">Total (100)</th>
                        <th className="py-3 px-3 text-center">Percentage</th>
                        <th className="py-3 px-3 text-center">Board Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {(activeStudent.reportCard?.subjects || [
                        { subject: 'Science (Theory + Practical)', theory: 76, practical: 19, total: 95, percentage: 95.0, grade: 'A1' },
                        { subject: 'Mathematics (Standard)', theory: 78, practical: 20, total: 98, percentage: 98.0, grade: 'A1' },
                        { subject: 'English Communicative', theory: 72, practical: 19, total: 91, percentage: 91.0, grade: 'A1' },
                        { subject: 'Social Science', theory: 70, practical: 18, total: 88, percentage: 88.0, grade: 'A2' },
                        { subject: 'Computer Applications', theory: 75, practical: 20, total: 95, percentage: 95.0, grade: 'A1' },
                      ]).map((row) => (
                        <tr key={row.subject} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-bold text-navy-900">{row.subject}</td>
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
                  </table>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <span className="font-bold text-navy-900 block mb-1">Academic Supervisor Remark:</span>
                  <p className="text-slate-700 italic leading-relaxed">
                    "{activeStudent.reportCard?.remarks || 'Outstanding analytical acumen. Excellent lab work in Chemistry and Physics experiments.'}"
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Attendance Telemetry & Alerts History */}
        {profileTab === 'ATTENDANCE' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-sm font-black text-navy-900">Session Attendance Telemetry & Audit Logs</h4>
                <p className="text-xs text-slate-500">Biometric daily arrival telemetry and cumulative compliance history</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-black ${isBelowRisk ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                {studentPct}% Cumulative
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Days Present</span>
                <span className="text-2xl font-black text-navy-900 mt-1 block">
                  <AnimatedCounter value={activeStudent.daysPresent || 92} />
                </span>
                <span className="text-slate-500 text-[11px]">of {activeStudent.workingDays || 96} total working days</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Consecutive Absences</span>
                <span className={`text-2xl font-black mt-1 block ${(activeStudent.consecutiveAbsences || 0) > 1 ? 'text-rose-600' : 'text-slate-700'}`}>
                  {activeStudent.consecutiveAbsences || 0} Days
                </span>
                <span className="text-slate-500 text-[11px]">Recent absence streak</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Official Caution Notices</span>
                <span className="text-2xl font-black text-amber-700 mt-1 block">
                  {(activeStudent.attendanceNotices || []).length} Dispatched
                </span>
                <span className="text-slate-500 text-[11px]">Logged in academic office</span>
              </div>
            </div>

            {/* Official Notices Dispatched List */}
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Official Attendance Caution Notices Sent to Parent
              </h5>
              {(activeStudent.attendanceNotices || []).length === 0 ? (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 text-center">
                  No attendance warning notices have been issued for this scholar.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {(activeStudent.attendanceNotices || []).map((notice, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl border border-rose-200 bg-rose-50/50 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-rose-950">{notice.title || 'Official Attendance Warning Notice'}</span>
                        <span className="text-[11px] font-mono text-slate-500">{notice.date}</span>
                      </div>
                      <p className="text-slate-700 leading-relaxed text-[11px]">{notice.message}</p>
                      <div className="text-[10px] text-slate-500 pt-1">
                        Issued by: <strong>{notice.senderRole || 'School Administration'}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Homework & Class Diary */}
        {profileTab === 'DIARY' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-sm font-black text-navy-900">Assigned Homework & Class Diary</h4>
                <p className="text-xs text-slate-500">Academic assignments and worksheets assigned to {activeStudent.className}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                {studentDiaryPosts.length} Assignments
              </span>
            </div>

            <div className="space-y-3.5">
              {studentDiaryPosts.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  No active assignments currently posted for this class.
                </div>
              ) : (
                studentDiaryPosts.map((post) => (
                  <div key={post.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 text-xs space-y-2 transition-colors">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="font-bold text-navy-900 text-sm">{post.title}</h5>
                          <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 font-bold text-[10px]">
                            {post.subject}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">Assigned by {post.postedBy} • {post.date}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Due Date</span>
                        <span className="text-xs font-bold text-rose-600 block">{post.dueDate}</span>
                      </div>
                    </div>

                    <p className="text-slate-700 leading-relaxed text-[11px] bg-white p-3 rounded-lg border border-slate-100">
                      {post.description}
                    </p>

                    {post.hasAttachment && (
                      <div className="flex items-center justify-between p-2 bg-blue-50/60 rounded-lg border border-blue-200 text-[11px]">
                        <div className="flex items-center gap-1.5 text-blue-900 font-medium">
                          <Paperclip className="w-3.5 h-3.5 text-blue-600" />
                          <span>{post.attachmentName || 'Assignment_Resource.pdf'}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => showToast(`Simulated download: ${post.attachmentName}`, 'info')}
                          className="px-2.5 py-1 bg-white hover:bg-blue-100 text-blue-800 font-bold rounded border border-blue-300 text-[10px] shadow-2xs"
                        >
                          Download
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Financial Ledger & Receipts */}
        {profileTab === 'FEES' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-sm font-black text-navy-900">Term Fee Assessment & Payment Ledger (View-Only)</h4>
                <p className="text-xs text-slate-500">Synchronized institutional financial ledger and verified payment slips</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-black ${feeBalance === 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                {feeStatus}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Fee Breakdown */}
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3 text-xs">
                <h5 className="font-bold text-navy-900 uppercase text-[10px] tracking-wider">
                  Assessment Particulars (Term 1)
                </h5>
                <div className="space-y-2">
                  <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                    <span className="text-slate-600">Quarterly Tuition Fee</span>
                    <span className="font-mono font-bold text-slate-900">₹{(activeStudent.feeDetails?.tuition || 22000).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                    <span className="text-slate-600">Library & Laboratory</span>
                    <span className="font-mono font-bold text-slate-900">₹{(activeStudent.feeDetails?.library || 1500).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                    <span className="text-slate-600">Sports & Activity Development</span>
                    <span className="font-mono font-bold text-slate-900">₹{(activeStudent.feeDetails?.sports || 2000).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b-2 border-slate-300 font-extrabold text-navy-900">
                    <span>Total Assessed Dues:</span>
                    <span className="font-mono">₹{(activeStudent.feeDetails?.totalDue || 25500).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between py-1.5 text-emerald-700 font-bold">
                    <span>Amount Paid to Date:</span>
                    <span className="font-mono">₹{(activeStudent.feeDetails?.paidAmount || 0).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between py-2.5 bg-white px-3 rounded-xl border border-slate-200 font-black text-sm text-navy-900">
                    <span>Outstanding Balance:</span>
                    <span className={`font-mono ${feeBalance === 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      ₹{feeBalance.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Receipts Log */}
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3 text-xs">
                <h5 className="font-bold text-navy-900 uppercase text-[10px] tracking-wider">
                  Payment History & Official Receipts
                </h5>
                {(activeStudent.feeDetails?.receipts || []).length === 0 ? (
                  <p className="text-slate-400 italic text-center py-4">No receipts on record.</p>
                ) : (
                  <div className="space-y-2.5">
                    {(activeStudent.feeDetails?.receipts || []).map((rec) => (
                      <div key={rec.id} className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-navy-900">Receipt #{rec.id}</span>
                          <span className="font-mono font-black text-emerald-700">₹{rec.amount.toLocaleString('en-IN')}</span>
                        </div>
                        <p className="text-[11px] text-slate-500">{rec.date} • {rec.mode}</p>
                        <p className="text-[10px] text-slate-400 font-mono truncate">{rec.ref}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Guardian & Leave Petitions */}
        {profileTab === 'GUARDIAN' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-sm font-black text-navy-900">Guardian Contact & Leave Petitions</h4>
                <p className="text-xs text-slate-500">Emergency guardian details and parent leave applications</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-50 text-sky-800 border border-sky-200">
                {studentApprovals.length} Petitions Logged
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Guardian Info Card */}
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3 text-xs">
                <h5 className="font-bold text-navy-900 uppercase text-[10px] tracking-wider">
                  Primary Guardian Information
                </h5>
                <div className="space-y-2">
                  <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                    <span className="text-slate-500">Father / Primary Contact:</span>
                    <span className="font-bold text-slate-900">{activeStudent.parentName || 'Mr. Sharma'}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                    <span className="text-slate-500">Emergency Phone:</span>
                    <span className="font-mono font-bold text-blue-700">{activeStudent.parentPhone || '+91 98111 22334'}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                    <span className="text-slate-500">Registered Email:</span>
                    <span className="font-mono text-slate-800">guardian.{activeStudent.rollNo}@dpa.edu</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-500">Residence Address:</span>
                    <span className="text-slate-800 text-right">Civil Lines, New Delhi</span>
                  </div>
                </div>
              </div>

              {/* Leave Applications */}
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3 text-xs">
                <h5 className="font-bold text-navy-900 uppercase text-[10px] tracking-wider">
                  Submitted Leave Petitions
                </h5>
                {studentApprovals.length === 0 ? (
                  <p className="text-slate-400 italic text-center py-4">No leave petitions submitted yet.</p>
                ) : (
                  <div className="space-y-2.5">
                    {studentApprovals.map((appr) => (
                      <div key={appr.id} className="p-3 bg-white rounded-lg border border-slate-200 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-navy-900">{appr.type}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                              appr.status === 'Approved'
                                ? 'bg-emerald-100 text-emerald-800'
                                : appr.status === 'Pending'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {appr.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">{appr.leaveDates} • Submitted on {appr.date}</p>
                        <p className="text-[11px] text-slate-700 italic">"{appr.reason}"</p>
                        {appr.reviewerNote && (
                          <p className="text-[10px] text-emerald-800 font-semibold pt-1">
                            Decided: {appr.reviewerNote}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // MAIN STUDENT DIRECTORY VIEW
  // =========================================================================
  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* Module Header */}
      <ModuleHeader
        title="Faculty Student Directory & 360° Profiles"
        subtitle={`Roster management, individual performance telemetry, and attendance tracking across assigned sections`}
        category="Faculty Workspace"
        backPath="/staff/section"
      >
        <div className="flex items-center gap-2">
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
            <button
              type="button"
              onClick={() => setViewMode('GRID')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'GRID' ? 'bg-white text-navy-900 shadow-xs' : 'text-slate-500 hover:text-navy-900'}`}
              title="Card Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('TABLE')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'TABLE' ? 'bg-white text-navy-900 shadow-xs' : 'text-slate-500 hover:text-navy-900'}`}
              title="Data Table View"
            >
              <TableIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </ModuleHeader>

      {/* Operational Telemetry Cards with Animated Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Total Enrolled */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Enrolled</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-navy-900">
            <AnimatedCounter value={totalScholars} />
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Across {allowedClasses.length} assigned {allowedClasses.length === 1 ? 'class section' : 'class sections'}
          </p>
        </div>

        {/* Metric 2: Present Today */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Present Today</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-navy-900 flex items-baseline gap-2">
            <AnimatedCounter value={presentCount} />
            <span className="text-xs font-extrabold text-emerald-600">
              (<AnimatedCounter value={attendanceRate} suffix="%" decimals={1} />)
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">On-time classroom attendance</p>
        </div>

        {/* Metric 3: Absent / Leave */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Absent / Leave</span>
            <div className="p-2 rounded-xl bg-rose-50 text-rose-700">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-navy-900">
            <AnimatedCounter value={absentOrLeaveCount} />
          </div>
          <p className="text-xs text-slate-500 mt-1">Pending parent leave slips</p>
        </div>

        {/* Metric 4: Low Attendance Risk (<75%) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">CBSE Risk (&lt;75%)</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
              <AlertTriangle className="w-4 h-4 text-amber-600 animate-pulse" />
            </div>
          </div>
          <div className="text-3xl font-black text-rose-600">
            <AnimatedCounter value={riskCount} />
          </div>
          <p className="text-xs text-slate-500 mt-1">Below mandatory CBSE threshold</p>
        </div>
      </div>

      {/* Multi-Parameter Search & Filter Strip */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Box */}
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by student name, roll number, admission ID, parent..."
              className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700 bg-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>

          {/* Class Dropdown */}
          <div className="w-full md:w-56">
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold bg-white text-navy-900 focus:ring-2 focus:ring-navy-700/20"
            >
              <option value="ALL">All Assigned Classes ({allowedClasses.length})</option>
              {allowedClasses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="w-full md:w-52">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold bg-white text-slate-700 focus:ring-2 focus:ring-navy-700/20"
            >
              <option value="ROLL_ASC">Roll Number (Asc)</option>
              <option value="ROLL_DESC">Roll Number (Desc)</option>
              <option value="NAME_ASC">Name (A-Z)</option>
              <option value="ATT_DESC">Attendance Rate (High to Low)</option>
              <option value="ATT_ASC">Attendance Rate (Low to High)</option>
              <option value="DUES_DESC">Pending Fee Dues</option>
            </select>
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-bold text-slate-400 mr-1">Filter by Status:</span>
            {[
              { id: 'ALL', label: `All Scholars (${scopedStudents.length})` },
              { id: 'PRESENT', label: `Present Today (${presentCount})`, color: 'text-emerald-700' },
              { id: 'ABSENT', label: `Absent (${scopedStudents.filter((s) => s.status === 'Absent').length})`, color: 'text-rose-700' },
              { id: 'LEAVE', label: `On Leave (${scopedStudents.filter((s) => s.status === 'Leave').length})`, color: 'text-amber-700' },
              { id: 'RISK', label: `CBSE Alert < 75% (${riskCount})`, color: 'text-rose-600 font-extrabold' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setStatusFilter(pill.id)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  statusFilter === pill.id
                    ? 'bg-navy-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-400 font-medium">
            Showing <strong className="text-navy-900">{filteredStudents.length}</strong> scholars
          </span>
        </div>
      </div>

      {/* Directory Grid View */}
      {viewMode === 'GRID' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStudents.length === 0 ? (
            <div className="col-span-full p-12 text-center bg-white rounded-2xl border border-dashed border-slate-300 text-slate-500">
              <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="font-bold text-sm text-navy-900">No scholars match your search criteria</p>
              <p className="text-xs text-slate-400 mt-1">Try clearing your filters or search keywords.</p>
            </div>
          ) : (
            filteredStudents.map((std) => {
              const stdPct = std.attendancePct !== undefined
                ? std.attendancePct
                : (parseFloat(std.reportCard?.attendancePercentage) || 92.5);
              const isRisk = stdPct < 75;
              const feeDue = std.feeDetails?.balance || 0;

              return (
                <div
                  key={std.id}
                  onClick={() => setSelectedStudentId(std.id)}
                  className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-navy-700 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between text-xs space-y-3 relative overflow-hidden"
                >
                  {/* Top Row: Avatar & Identity */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-navy-900 text-navy-900 group-hover:text-white flex items-center justify-center font-extrabold text-sm transition-colors shadow-2xs border border-blue-200/60">
                        {isStaffNursery ? (std.avatar || '🦁') : std.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-extrabold text-navy-900 text-sm group-hover:text-blue-700 transition-colors">
                            {std.name}
                          </h4>
                          <span className="font-mono text-[10px] text-slate-400 font-bold">
                            #{std.rollNo}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">{std.className}</p>
                      </div>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        std.status === 'Present'
                          ? 'bg-emerald-100 text-emerald-800'
                          : std.status === 'Absent'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {std.status}
                    </span>
                  </div>

                  {/* Attendance Gauge */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-500">Attendance Rate:</span>
                      <span className={`tabular-nums ${isRisk ? 'text-rose-600 font-extrabold' : 'text-emerald-700'}`}>
                        {stdPct}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden flex">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${isRisk ? 'bg-rose-500' : 'bg-emerald-600'}`}
                        style={{ width: `${stdPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Bottom Meta & Card Button */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className={`font-bold ${feeDue === 0 ? 'text-emerald-700' : 'text-slate-600'}`}>
                      {feeDue === 0 ? 'Fees Cleared' : `₹${feeDue.toLocaleString('en-IN')} Due`}
                    </span>
                    <span className="font-extrabold text-navy-700 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-all flex items-center gap-1">
                      <span>View 360° Profile</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        /* Data Table View */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Roll</th>
                  <th className="py-3 px-4">Scholar Name</th>
                  <th className="py-3 px-3">Class</th>
                  <th className="py-3 px-3 text-center">Today</th>
                  <th className="py-3 px-3 text-center">Attendance %</th>
                  <th className="py-3 px-4">Guardian Contact</th>
                  <th className="py-3 px-3 text-center">Fee Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredStudents.map((std) => {
                  const stdPct = std.attendancePct !== undefined
                    ? std.attendancePct
                    : (parseFloat(std.reportCard?.attendancePercentage) || 92.5);
                  const isRisk = stdPct < 75;
                  const feeDue = std.feeDetails?.balance || 0;

                  return (
                    <tr
                      key={std.id}
                      onClick={() => setSelectedStudentId(std.id)}
                      className="hover:bg-blue-50/40 cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-4 font-mono font-bold text-slate-400">#{std.rollNo}</td>
                      <td className="py-3 px-4 font-extrabold text-navy-900">{std.name}</td>
                      <td className="py-3 px-3 text-slate-600">{std.className}</td>
                      <td className="py-3 px-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            std.status === 'Present'
                              ? 'bg-emerald-100 text-emerald-800'
                              : std.status === 'Absent'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {std.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center font-bold font-mono">
                        <span className={isRisk ? 'text-rose-600 font-extrabold' : 'text-emerald-700'}>
                          {stdPct}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {std.parentName || 'Guardian'} ({std.parentPhone || '+91 98111 22334'})
                      </td>
                      <td className="py-3 px-3 text-center font-mono">
                        {feeDue === 0 ? (
                          <span className="text-emerald-700 font-bold">Cleared</span>
                        ) : (
                          <span className="text-rose-600 font-bold">₹{feeDue.toLocaleString('en-IN')}</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          className="px-2.5 py-1 rounded-lg bg-navy-100 hover:bg-navy-200 text-navy-900 font-bold text-[11px] transition-colors"
                        >
                          360° Profile
                        </button>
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
  );
};
