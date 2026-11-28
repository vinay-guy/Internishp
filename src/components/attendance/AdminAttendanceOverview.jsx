import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { AttendanceSummaryCards } from './AttendanceSummaryCards';
import { SendNoticeModal } from './SendNoticeModal';
import {
  Filter,
  Search,
  AlertTriangle,
  Send,
  CheckCircle2,
  Calendar,
  Building2,
  Users,
  ChevronRight,
  TrendingDown,
  Clock,
  Sparkles,
  ArrowUpDown,
  CheckSquare,
  Square
} from 'lucide-react';

export const AdminAttendanceOverview = () => {
  const { state, adminWingFilter, setAdminWingFilter, sendAttendanceNotice } = useApp();

  // Filters
  const [selectedWing, setSelectedWing] = useState('ALL'); // ALL | WING_NURSERY | WING_1_7 | WING_8_10
  const [selectedClassId, setSelectedClassId] = useState('ALL');
  const [dateRange, setDateRange] = useState('TERM_1'); // THIS_MONTH | TERM_1 | ACADEMIC_YEAR
  const [threshold, setThreshold] = useState(75); // 75 | 80 | 65
  const [searchQuery, setSearchQuery] = useState('');

  // Table selection for Bulk Notice
  const [selectedStudentIds, setSelectedStudentIds] = useState([]);

  // Modal State
  const [isNoticeModalOpen, setIsNoticeModalOpen] = useState(false);
  const [modalTargetStudents, setModalTargetStudents] = useState([]);

  // Available classes filtered by wing
  const classesInScope = useMemo(() => {
    return (state.classes || []).filter((cls) => {
      if (selectedWing === 'ALL') return true;
      return cls.wing === selectedWing;
    });
  }, [state.classes, selectedWing]);

  // When wing changes, if currently selected class is not in the new wing, reset to 'ALL'
  const handleWingChange = (wing) => {
    setSelectedWing(wing);
    if (selectedClassId !== 'ALL') {
      const match = (state.classes || []).find((c) => c.id === selectedClassId);
      if (match && wing !== 'ALL' && match.wing !== wing) {
        setSelectedClassId('ALL');
      }
    }
  };

  // Filter students based on wing and selected class
  const studentsInScope = useMemo(() => {
    return (state.students || []).filter((std) => {
      // Wing match
      if (selectedWing !== 'ALL' && std.wing !== selectedWing) return false;
      // Class match
      if (selectedClassId !== 'ALL' && std.classId !== selectedClassId) return false;
      return true;
    });
  }, [state.students, selectedWing, selectedClassId]);

  // Low attendance students (strictly < threshold)
  const lowAttendanceStudents = useMemo(() => {
    return studentsInScope
      .filter((std) => {
        const pct = std.attendancePct !== undefined ? std.attendancePct : 85;
        if (pct >= threshold) return false;
        // Search filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = std.name?.toLowerCase().includes(q);
          const matchId = std.id?.toLowerCase().includes(q);
          const matchClass = std.className?.toLowerCase().includes(q);
          if (!matchName && !matchId && !matchClass) return false;
        }
        return true;
      })
      .sort((a, b) => (a.attendancePct || 0) - (b.attendancePct || 0)); // Ascending: lowest attendance first
  }, [studentsInScope, threshold, searchQuery]);

  // Overall statistics
  const stats = useMemo(() => {
    const total = studentsInScope.length;
    if (total === 0) {
      return { overallPct: 0, total: 0, lowCount: 0, aboveTarget: 0, noticesSent: 0 };
    }
    const sumPct = studentsInScope.reduce((acc, s) => acc + (s.attendancePct || 0), 0);
    const overallPct = parseFloat((sumPct / total).toFixed(1));
    const lowCount = studentsInScope.filter((s) => (s.attendancePct || 0) < threshold).length;
    const aboveTarget = total - lowCount;
    const noticesSent = studentsInScope.filter((s) => s.lastNoticeSent || (s.attendanceNotices && s.attendanceNotices.length > 0)).length;

    return { overallPct, total, lowCount, aboveTarget, noticesSent };
  }, [studentsInScope, threshold]);

  // Class-wise attendance breakdown
  const classBreakdown = useMemo(() => {
    return classesInScope.map((cls) => {
      const clsStudents = (state.students || []).filter((s) => s.classId === cls.id);
      const total = clsStudents.length;
      if (total === 0) {
        return {
          ...cls,
          studentCount: 0,
          avgPct: 0,
          lowCount: 0,
        };
      }
      const sum = clsStudents.reduce((acc, s) => acc + (s.attendancePct || 0), 0);
      const avgPct = parseFloat((sum / total).toFixed(1));
      const lowCount = clsStudents.filter((s) => (s.attendancePct || 0) < threshold).length;
      return {
        ...cls,
        studentCount: total,
        avgPct,
        lowCount,
      };
    });
  }, [classesInScope, state.students, threshold]);

  // Bulk selection handlers
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedStudentIds(lowAttendanceStudents.map((s) => s.id));
    } else {
      setSelectedStudentIds([]);
    }
  };

  const handleToggleSelectStudent = (id) => {
    setSelectedStudentIds((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  };

  // Open modal for single student
  const handleOpenSingleNotice = (student) => {
    setModalTargetStudents([student]);
    setIsNoticeModalOpen(true);
  };

  // Open modal for bulk selected students
  const handleOpenBulkNotice = () => {
    const targets = lowAttendanceStudents.filter((s) => selectedStudentIds.includes(s.id));
    if (targets.length === 0) return;
    setModalTargetStudents(targets);
    setIsNoticeModalOpen(true);
  };

  // Confirm notice dispatch
  const handleConfirmSendNotice = (payload) => {
    sendAttendanceNotice(payload);
    setSelectedStudentIds([]);
  };

  const isAllSelected =
    lowAttendanceStudents.length > 0 &&
    selectedStudentIds.length === lowAttendanceStudents.length;

  return (
    <div className="space-y-6">
      
      {/* Top Header Banner */}
      <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-indigo-900 rounded-3xl p-6 sm:p-7 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-200">
                School-Wide Attendance Surveillance
              </span>
              <span className="text-blue-300">•</span>
              <span className="text-[11px] font-bold text-amber-300 bg-amber-400/20 px-2 py-0.5 rounded-full border border-amber-300/40">
                CBSE Regulation Compliance
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2.5">
              <span>Student Attendance Overview</span>
              <span className="text-xs px-2.5 py-1 rounded-xl bg-white/10 font-mono font-bold text-blue-200">
                Term 1 Active
              </span>
            </h1>
            <p className="text-xs text-blue-100 font-medium mt-1 max-w-2xl leading-relaxed">
              Real-time monitoring across all wings and sections. Identify students falling below minimum academic attendance thresholds and broadcast official parent warning notices with live state sync.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-center">
            <button
              type="button"
              onClick={handleOpenBulkNotice}
              disabled={selectedStudentIds.length === 0}
              className="px-4 py-2.5 rounded-2xl bg-rose-500 hover:bg-rose-600 disabled:opacity-40 disabled:hover:bg-rose-500 text-white font-extrabold text-xs shadow-md shadow-rose-900/30 flex items-center gap-2 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Send Bulk Notice {selectedStudentIds.length > 0 ? `(${selectedStudentIds.length})` : ''}</span>
            </button>
          </div>
        </div>

        {/* Decorative Watermark */}
        <div className="absolute right-6 -bottom-8 opacity-10 pointer-events-none select-none text-9xl font-black">
          %
        </div>
      </div>

      {/* Filter & Control Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Wing Selector Pills */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl border border-slate-200 overflow-x-auto">
            <button
              type="button"
              onClick={() => handleWingChange('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs transition-all whitespace-nowrap ${
                selectedWing === 'ALL'
                  ? 'bg-navy-700 text-white font-extrabold shadow-xs'
                  : 'text-slate-600 hover:text-navy-900 font-semibold'
              }`}
            >
              All Wings
            </button>
            <button
              type="button"
              onClick={() => handleWingChange('WING_NURSERY')}
              className={`px-3 py-1.5 rounded-xl text-xs transition-all flex items-center gap-1.5 whitespace-nowrap ${
                selectedWing === 'WING_NURSERY'
                  ? 'bg-amber-500 text-white font-extrabold shadow-xs'
                  : 'text-amber-900 hover:bg-amber-50 font-semibold'
              }`}
            >
              <span>☀️</span>
              <span>Nursery Wing</span>
            </button>
            <button
              type="button"
              onClick={() => handleWingChange('WING_1_7')}
              className={`px-3 py-1.5 rounded-xl text-xs transition-all whitespace-nowrap ${
                selectedWing === 'WING_1_7'
                  ? 'bg-emerald-600 text-white font-extrabold shadow-xs'
                  : 'text-emerald-900 hover:bg-emerald-50 font-semibold'
              }`}
            >
              Classes 1–7 (Primary)
            </button>
            <button
              type="button"
              onClick={() => handleWingChange('WING_8_10')}
              className={`px-3 py-1.5 rounded-xl text-xs transition-all whitespace-nowrap ${
                selectedWing === 'WING_8_10'
                  ? 'bg-sky-600 text-white font-extrabold shadow-xs'
                  : 'text-sky-900 hover:bg-sky-50 font-semibold'
              }`}
            >
              Classes 8–10 (High School)
            </button>
          </div>

          {/* Right Controls: Class Dropdown, Date Selector, Threshold */}
          <div className="flex flex-wrap items-center gap-2.5">
            
            {/* Dynamic Class Selector */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs font-medium">
              <span className="text-slate-400 font-bold hidden sm:inline">Section:</span>
              <select
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
                className="bg-transparent font-bold text-navy-900 focus:outline-none cursor-pointer"
              >
                <option value="ALL">All Sections ({classesInScope.length})</option>
                {classesInScope.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Range Selector */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs font-medium">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="bg-transparent font-bold text-navy-900 focus:outline-none cursor-pointer"
              >
                <option value="THIS_MONTH">This Month (Nov 2026)</option>
                <option value="TERM_1">Term 1 (Aug – Nov 2026)</option>
                <option value="ACADEMIC_YEAR">Academic Year 2026–27</option>
              </select>
            </div>

            {/* Threshold Selector */}
            <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-300 rounded-xl px-2.5 py-1.5 text-xs font-bold text-rose-900">
              <span className="text-[10px] uppercase tracking-wider text-rose-700">Threshold:</span>
              <select
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="bg-transparent font-extrabold text-rose-900 focus:outline-none cursor-pointer"
              >
                <option value={75}>&lt; 75% (Mandatory / CBSE)</option>
                <option value={80}>&lt; 80% (Moderate Risk)</option>
                <option value={65}>&lt; 65% (Critical Chronic)</option>
              </select>
            </div>

          </div>
        </div>

        {/* Search Bar */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter watchlist by student name, roll number, or class..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700 font-medium"
            />
          </div>

          <div className="text-xs font-semibold text-slate-500 flex items-center gap-2">
            <span>Tracking:</span>
            <span className="font-extrabold text-navy-900">{studentsInScope.length} students</span>
            <span>•</span>
            <span className="text-rose-600 font-extrabold">{lowAttendanceStudents.length} below {threshold}%</span>
          </div>
        </div>
      </div>

      {/* Top KPI Summary Cards */}
      <AttendanceSummaryCards
        role="ADMIN"
        overallPct={stats.overallPct}
        totalStudents={stats.total}
        lowAttendanceCount={stats.lowCount}
        noticesSentCount={stats.noticesSent}
        aboveTargetCount={stats.aboveTarget}
        threshold={threshold}
      />

      {/* Class-Wise Attendance Breakdown */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-navy-100 text-navy-800 flex items-center justify-center font-bold">
              <Building2 className="w-4 h-4 text-navy-700" />
            </div>
            <div>
              <h3 className="text-sm font-black text-navy-950 uppercase tracking-wide">
                Class-Wise Attendance Breakdown
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                Click any section to filter the action watchlist directly
              </p>
            </div>
          </div>

          {selectedClassId !== 'ALL' && (
            <button
              type="button"
              onClick={() => setSelectedClassId('ALL')}
              className="text-xs font-bold text-navy-700 hover:text-navy-900 bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-xl transition-colors"
            >
              Reset Class Filter
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {classBreakdown.map((cls) => {
            const isSelected = selectedClassId === cls.id;
            const isHealthy = cls.avgPct >= 85;
            const isCaution = cls.avgPct >= 75 && cls.avgPct < 85;
            const isCritical = cls.avgPct < 75;

            return (
              <div
                key={cls.id}
                onClick={() => setSelectedClassId(isSelected ? 'ALL' : cls.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer text-left relative flex flex-col justify-between ${
                  isSelected
                    ? 'border-navy-700 bg-navy-50/60 shadow-md ring-2 ring-navy-700/20'
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-xs bg-white'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-1 mb-1">
                    <span className="font-extrabold text-xs text-navy-950 truncate">{cls.name}</span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                        cls.wing === 'WING_NURSERY'
                          ? 'bg-amber-100 text-amber-800'
                          : cls.wing === 'WING_1_7'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-sky-100 text-sky-800'
                      }`}
                    >
                      {cls.wing === 'WING_NURSERY' ? 'Nursery' : cls.wing === 'WING_1_7' ? 'Primary' : 'High School'}
                    </span>
                  </div>

                  <div className="text-[11px] text-slate-500 font-medium">
                    {cls.classTeacherName || 'Faculty Assigned'}
                  </div>

                  <div className="mt-3 flex items-baseline justify-between">
                    <span
                      className={`text-xl font-black ${
                        isHealthy ? 'text-emerald-600' : isCaution ? 'text-amber-600' : 'text-rose-600'
                      }`}
                    >
                      {cls.avgPct}%
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {cls.studentCount} students
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-1.5 rounded-full bg-slate-100 mt-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        isHealthy ? 'bg-emerald-500' : isCaution ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${Math.min(100, cls.avgPct)}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Deficit &lt; {threshold}%:</span>
                  {cls.lowCount > 0 ? (
                    <span className="font-extrabold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                      {cls.lowCount} at risk
                    </span>
                  ) : (
                    <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      None
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Low-Attendance Watchlist Action Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        
        {/* Table Header */}
        <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-navy-950">
                  Low-Attendance Students Watchlist (&lt; {threshold}%)
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-xs font-black border border-rose-200">
                  {lowAttendanceStudents.length} Students
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Students requiring official warning notices to maintain exam eligibility and CBSE compliance
              </p>
            </div>
          </div>

          {/* Bulk Action Button */}
          {selectedStudentIds.length > 0 && (
            <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-xl">
              <span className="text-xs font-extrabold text-rose-900">
                {selectedStudentIds.length} Selected
              </span>
              <button
                type="button"
                onClick={handleOpenBulkNotice}
                className="px-3 py-1 rounded-lg bg-rose-600 text-white font-black text-xs hover:bg-rose-700 shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <Send className="w-3 h-3" />
                <span>Send Bulk Notice</span>
              </button>
            </div>
          )}
        </div>

        {/* Table Content */}
        {lowAttendanceStudents.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h4 className="text-base font-black text-navy-950">All Students Meeting Attendance Threshold</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              No students are currently below the {threshold}% requirement in the selected scope ({selectedWing === 'ALL' ? 'All Wings' : selectedWing}).
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100/70 border-b border-slate-200 text-slate-600 font-extrabold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4 w-10 text-center">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={handleSelectAll}
                      className="w-4 h-4 rounded text-rose-600 focus:ring-rose-500 cursor-pointer"
                    />
                  </th>
                  <th className="py-3 px-4">Student & Guardian</th>
                  <th className="py-3 px-4">Class & Wing</th>
                  <th className="py-3 px-4 text-center">Days Present / Working</th>
                  <th className="py-3 px-4 text-center">Consecutive Absences</th>
                  <th className="py-3 px-4 text-center">Attendance %</th>
                  <th className="py-3 px-4">Last Notice Sent</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                {lowAttendanceStudents.map((std) => {
                  const isChecked = selectedStudentIds.includes(std.id);
                  const isCritical = (std.attendancePct || 0) < 65;
                  const isUrgent = (std.attendancePct || 0) < 75;

                  return (
                    <tr
                      key={std.id}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isChecked ? 'bg-rose-50/40' : ''
                      }`}
                    >
                      {/* Checkbox */}
                      <td className="py-3.5 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleSelectStudent(std.id)}
                          className="w-4 h-4 rounded text-rose-600 focus:ring-rose-500 cursor-pointer"
                        />
                      </td>

                      {/* Student Details */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-sm">
                            {std.avatar || '👤'}
                          </div>
                          <div>
                            <div className="font-extrabold text-navy-950 text-xs flex items-center gap-1.5">
                              <span>{std.name}</span>
                              <span className="text-[10px] text-slate-400 font-mono font-normal">
                                (Roll: {std.rollNo})
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {std.parentName || 'Parent'} • {std.parentPhone || '+91 98xxx'}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Class & Wing */}
                      <td className="py-3.5 px-4">
                        <div className="font-extrabold text-navy-900">{std.className}</div>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.2 rounded-md ${
                            std.wing === 'WING_NURSERY'
                              ? 'bg-amber-100 text-amber-800'
                              : std.wing === 'WING_1_7'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-sky-100 text-sky-800'
                          }`}
                        >
                          {std.wing === 'WING_NURSERY' ? 'Nursery' : std.wing === 'WING_1_7' ? 'Classes 1–7' : 'Classes 8–10'}
                        </span>
                      </td>

                      {/* Days Present / Working Days */}
                      <td className="py-3.5 px-4 text-center">
                        <span className="font-bold text-navy-950 text-xs font-mono">
                          {std.daysPresent || 68}
                        </span>
                        <span className="text-slate-400 font-mono text-[11px]">
                          {' '}
                          / {std.workingDays || 96} days
                        </span>
                      </td>

                      {/* Consecutive Absences */}
                      <td className="py-3.5 px-4 text-center">
                        {std.consecutiveAbsences > 0 ? (
                          <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold text-[11px] border border-rose-200">
                            {std.consecutiveAbsences} days in a row
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[11px]">0</span>
                        )}
                      </td>

                      {/* Attendance % Badge */}
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-black border ${
                            isCritical
                              ? 'bg-rose-100 text-rose-900 border-rose-300 ring-2 ring-rose-200'
                              : isUrgent
                              ? 'bg-rose-50 text-rose-800 border-rose-200'
                              : 'bg-amber-50 text-amber-800 border-amber-200'
                          }`}
                        >
                          <TrendingDown className="w-3.5 h-3.5 text-rose-600" />
                          <span>{std.attendancePct}%</span>
                        </span>
                      </td>

                      {/* Last Notice Sent Date */}
                      <td className="py-3.5 px-4">
                        {std.lastNoticeSent ? (
                          <div className="flex items-center gap-1.5 text-emerald-700 font-bold text-[11px]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Sent on {std.lastNoticeSent}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400 text-[11px] font-normal">
                            Not Sent Yet
                          </span>
                        )}
                      </td>

                      {/* Action Button */}
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleOpenSingleNotice(std)}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 ml-auto ${
                            std.lastNoticeSent
                              ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300'
                              : 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs shadow-rose-600/20'
                          }`}
                        >
                          <Send className="w-3 h-3" />
                          <span>{std.lastNoticeSent ? 'Resend Notice' : 'Send Notice'}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer info */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>
            CBSE Academic Guideline: Students failing to reach 75% attendance require special board condonation.
          </span>
          <span className="font-bold text-navy-900">
            {selectedStudentIds.length} of {lowAttendanceStudents.length} selected
          </span>
        </div>
      </div>

      {/* Send Notice Modal */}
      <SendNoticeModal
        isOpen={isNoticeModalOpen}
        onClose={() => setIsNoticeModalOpen(false)}
        selectedStudents={modalTargetStudents}
        senderRole="Principal / Central Administration"
        senderName="Dr. S. K. Mukherjee"
        threshold={threshold}
        onConfirmSend={handleConfirmSendNotice}
      />

    </div>
  );
};
