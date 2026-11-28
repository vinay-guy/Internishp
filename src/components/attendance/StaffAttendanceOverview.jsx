import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { AttendanceSummaryCards } from './AttendanceSummaryCards';
import { SendNoticeModal } from './SendNoticeModal';
import {
  Users,
  AlertTriangle,
  Send,
  CheckCircle2,
  Calendar,
  Building2,
  Clock,
  Sparkles,
  TrendingDown,
  ChevronRight,
  Filter,
  Check,
  X,
  FileSpreadsheet
} from 'lucide-react';

export const StaffAttendanceOverview = ({ isNursery = false }) => {
  const { currentSession, state, staffSelectedClass, setStaffSelectedClass, sendAttendanceNotice } = useApp();

  // Determine allowed classes for the logged in teacher
  const assignedScope = currentSession?.assignedScope || {};
  const isWing17 = assignedScope.wing === 'WING_1_7';
  const isStaffNursery = isNursery || assignedScope.wing === 'WING_NURSERY';

  // Available classes strictly locked to teacher
  const allowedClasses = useMemo(() => {
    if (isStaffNursery) {
      return (state.classes || []).filter((c) => c.id === 'class-nursery-sunshine');
    }
    if (isWing17) {
      return (state.classes || []).filter((c) => c.id === 'class-3-a');
    }
    // High School Specialist (Mr. Rajesh) - only assigned classes (8-A, 9-B, 10-A)
    const allowedIds = assignedScope.classes || ['class-8-a', 'class-9-b', 'class-10-a'];
    return (state.classes || []).filter((c) => allowedIds.includes(c.id));
  }, [state.classes, isStaffNursery, isWing17, assignedScope]);

  // Active class ID
  const activeClassId = isStaffNursery
    ? 'class-nursery-sunshine'
    : isWing17
    ? 'class-3-a'
    : staffSelectedClass || allowedClasses[0]?.id || 'class-9-b';

  const activeClass =
    (state.classes || []).find((c) => c.id === activeClassId) || allowedClasses[0] || {
      name: 'Class 3-A',
      id: 'class-3-a',
    };

  // View toggle: 'LOW_ONLY' (default) vs 'FULL_REPORT'
  const [viewMode, setViewMode] = useState('LOW_ONLY'); // LOW_ONLY | FULL_REPORT
  const [threshold, setThreshold] = useState(75); // 75 | 80 | 65

  // Table selection for Bulk Notice
  const [selectedStudentIds, setSelectedStudentIds] = useState([]);

  // Modal State
  const [isNoticeModalOpen, setIsNoticeModalOpen] = useState(false);
  const [modalTargetStudents, setModalTargetStudents] = useState([]);

  // Students strictly in the active class
  const classStudents = useMemo(() => {
    return (state.students || []).filter((std) => std.classId === activeClassId);
  }, [state.students, activeClassId]);

  // Filtered list depending on viewMode
  const displayedStudents = useMemo(() => {
    if (viewMode === 'LOW_ONLY') {
      return classStudents
        .filter((s) => (s.attendancePct !== undefined ? s.attendancePct : 85) < threshold)
        .sort((a, b) => (a.attendancePct || 0) - (b.attendancePct || 0)); // Lowest first
    }
    return [...classStudents].sort((a, b) => (a.rollNo || '').localeCompare(b.rollNo || ''));
  }, [classStudents, viewMode, threshold]);

  // KPI Calculations
  const stats = useMemo(() => {
    const total = classStudents.length;
    if (total === 0) {
      return { avgPct: 0, total: 0, lowCount: 0, aboveTarget: 0, noticesSent: 0 };
    }
    const sum = classStudents.reduce((acc, s) => acc + (s.attendancePct || 0), 0);
    const avgPct = parseFloat((sum / total).toFixed(1));
    const lowCount = classStudents.filter((s) => (s.attendancePct || 0) < threshold).length;
    const aboveTarget = total - lowCount;
    const noticesSent = classStudents.filter(
      (s) => s.lastNoticeSent || (s.attendanceNotices && s.attendanceNotices.length > 0)
    ).length;

    return { avgPct, total, lowCount, aboveTarget, noticesSent };
  }, [classStudents, threshold]);

  // Bulk selection
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedStudentIds(displayedStudents.map((s) => s.id));
    } else {
      setSelectedStudentIds([]);
    }
  };

  const handleToggleSelect = (id) => {
    setSelectedStudentIds((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  };

  // Open single notice
  const handleOpenSingleNotice = (student) => {
    setModalTargetStudents([student]);
    setIsNoticeModalOpen(true);
  };

  // Open bulk notice
  const handleOpenBulkNotice = () => {
    const targets = displayedStudents.filter((s) => selectedStudentIds.includes(s.id));
    if (targets.length === 0) return;
    setModalTargetStudents(targets);
    setIsNoticeModalOpen(true);
  };

  const handleConfirmSendNotice = (payload) => {
    sendAttendanceNotice(payload);
    setSelectedStudentIds([]);
  };

  const isAllSelected =
    displayedStudents.length > 0 && selectedStudentIds.length === displayedStudents.length;

  const senderRoleName = `Class Teacher – ${currentSession?.name || 'Class Teacher'}`;

  // ==============================================================
  // NURSERY / PRE-PRIMARY STYLING VARIANT
  // ==============================================================
  if (isStaffNursery) {
    return (
      <div className="space-y-6">
        
        {/* Playful Header Banner */}
        <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 rounded-3xl p-6 sm:p-7 text-white shadow-md relative overflow-hidden border-2 border-amber-300">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] font-black uppercase tracking-wider text-amber-950 bg-white/40 px-2.5 py-0.5 rounded-full">
                  ☀️ Sunshine Room • Pre-Primary Early Care
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2">
                <span>Toddler Attendance & Care Watchlist</span>
                <span>🦁</span>
              </h1>
              <p className="text-xs text-amber-950 font-semibold mt-1 max-w-xl leading-relaxed">
                Track little ones with low attendance or frequent cough/cold absences. Dispatch personalized care check-in notes to parents with instant pop-in notification sync.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start md:self-center">
              <button
                type="button"
                onClick={handleOpenBulkNotice}
                disabled={selectedStudentIds.length === 0}
                className="px-4 py-2.5 rounded-2xl bg-white text-amber-950 hover:bg-amber-50 disabled:opacity-40 font-black text-xs shadow-md border-2 border-amber-300 flex items-center gap-2 transition-all"
              >
                <Send className="w-4 h-4 text-amber-600" />
                <span>Send Care Check-In ({selectedStudentIds.length})</span>
              </button>
            </div>
          </div>
        </div>

        {/* View Toggle & Threshold Bar */}
        <div className="bg-white rounded-3xl border-2 border-amber-200 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-amber-900 uppercase tracking-wide">View Mode:</span>
            <div className="flex items-center gap-1 bg-amber-50 p-1 rounded-2xl border border-amber-200">
              <button
                type="button"
                onClick={() => setViewMode('LOW_ONLY')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                  viewMode === 'LOW_ONLY'
                    ? 'bg-amber-400 text-amber-950 shadow-xs'
                    : 'text-amber-900 hover:bg-amber-100/50'
                }`}
              >
                Care Watchlist (&lt; {threshold}%)
              </button>
              <button
                type="button"
                onClick={() => setViewMode('FULL_REPORT')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                  viewMode === 'FULL_REPORT'
                    ? 'bg-amber-400 text-amber-950 shadow-xs'
                    : 'text-amber-900 hover:bg-amber-100/50'
                }`}
              >
                All Sunshine Toddlers ({classStudents.length})
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Threshold:</span>
            <select
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="bg-amber-50 border border-amber-300 text-amber-950 font-black text-xs rounded-xl px-2.5 py-1.5 focus:outline-none"
            >
              <option value={75}>&lt; 75% (Toddler Benchmark)</option>
              <option value={80}>&lt; 80% (Early Caution)</option>
              <option value={65}>&lt; 65% (High Absence)</option>
            </select>
          </div>
        </div>

        {/* KPI Cards */}
        <AttendanceSummaryCards
          role="STAFF"
          overallPct={stats.avgPct}
          totalStudents={stats.total}
          lowAttendanceCount={stats.lowCount}
          noticesSentCount={stats.noticesSent}
          aboveTargetCount={stats.aboveTarget}
          threshold={threshold}
          isNursery={true}
          className="Nursery – Sunshine Room"
        />

        {/* Nursery Attendance Table */}
        <div className="bg-white rounded-3xl border-2 border-amber-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-amber-100 bg-amber-50/40 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">🎨</span>
              <h3 className="text-sm font-black text-navy-950 uppercase tracking-wide">
                {viewMode === 'LOW_ONLY'
                  ? `Sunshine Room Care Watchlist (< ${threshold}%)`
                  : 'Full Sunshine Room Attendance Roster'}
              </h3>
            </div>
            <span className="text-xs font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              {displayedStudents.length} Toddlers
            </span>
          </div>

          {displayedStudents.length === 0 ? (
            <div className="p-10 text-center text-slate-500">
              <span className="text-4xl block mb-2">🎉</span>
              <h4 className="text-sm font-black text-navy-950">All Toddlers Are Attending Regularly!</h4>
              <p className="text-xs text-slate-500 mt-1">Zero students currently below {threshold}%.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-amber-50/60 border-b border-amber-200 text-amber-900 font-black uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4 w-10 text-center">
                      <input
                        type="checkbox"
                        checked={isAllSelected}
                        onChange={handleSelectAll}
                        className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500 cursor-pointer"
                      />
                    </th>
                    <th className="py-3 px-4">Toddler & Avatar</th>
                    <th className="py-3 px-4 text-center">Days Present</th>
                    <th className="py-3 px-4 text-center">Consecutive Absences</th>
                    <th className="py-3 px-4 text-center">Attendance %</th>
                    <th className="py-3 px-4">Notice Status</th>
                    <th className="py-3 px-4 text-right">Care Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-100 font-semibold text-slate-800">
                  {displayedStudents.map((std) => {
                    const isChecked = selectedStudentIds.includes(std.id);
                    const isLow = (std.attendancePct || 0) < threshold;

                    return (
                      <tr
                        key={std.id}
                        className={`hover:bg-amber-50/30 transition-colors ${
                          isChecked ? 'bg-amber-50/50' : ''
                        }`}
                      >
                        <td className="py-3.5 px-4 text-center">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleToggleSelect(std.id)}
                            className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500 cursor-pointer"
                          />
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-xl shadow-2xs">
                              {std.avatar || '🦁'}
                            </div>
                            <div>
                              <div className="font-black text-navy-950 text-xs">
                                {std.name}{' '}
                                <span className="text-[10px] text-slate-400 font-normal">
                                  (Roll: {std.rollNo})
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-500">
                                Parent: {std.parentName || 'Parent'}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-center font-mono font-bold">
                          {std.daysPresent || 68} / {std.workingDays || 96}d
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          {std.consecutiveAbsences > 0 ? (
                            <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold text-[10px] border border-rose-200">
                              {std.consecutiveAbsences} days off
                            </span>
                          ) : (
                            <span className="text-slate-400 text-[11px]">0</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <span
                            className={`px-2.5 py-1 rounded-xl text-xs font-black border ${
                              isLow
                                ? 'bg-rose-100 text-rose-800 border-rose-300'
                                : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            }`}
                          >
                            {std.attendancePct}%
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          {std.lastNoticeSent ? (
                            <span className="text-emerald-700 font-bold text-[11px] flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Notice Sent: {std.lastNoticeSent}</span>
                            </span>
                          ) : (
                            <span className="text-slate-400 text-[11px]">Not Sent</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleOpenSingleNotice(std)}
                            className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs shadow-xs ml-auto flex items-center gap-1.5 transition-colors"
                          >
                            <Send className="w-3 h-3" />
                            <span>{std.lastNoticeSent ? 'Resend' : 'Send Check-In'}</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Send Notice Modal */}
        <SendNoticeModal
          isOpen={isNoticeModalOpen}
          onClose={() => setIsNoticeModalOpen(false)}
          selectedStudents={modalTargetStudents}
          senderRole="Lead Educator – Ms. Ananya Roy (Sunshine Room)"
          senderName="Ms. Ananya Roy"
          threshold={threshold}
          onConfirmSend={handleConfirmSendNotice}
        />

      </div>
    );
  }

  // ==============================================================
  // CLASSES 1–10 STANDARD STAFF STYLING
  // ==============================================================
  return (
    <div className="space-y-6">
      
      {/* Top Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-navy-900 rounded-3xl p-6 sm:p-7 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-200">
                Homeroom Attendance Oversight
              </span>
              <span className="text-emerald-300">•</span>
              <span className="text-[11px] font-bold text-emerald-100 bg-white/15 px-2 py-0.5 rounded-full">
                Locked to {activeClass.name}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2">
              <span>Class Attendance & Deficit Watchlist</span>
            </h1>
            <p className="text-xs text-emerald-100 font-medium mt-1 max-w-xl leading-relaxed">
              Review cumulative attendance for your assigned section. Immediately flag students below {threshold}% and dispatch official warnings to parents.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-center">
            <button
              type="button"
              onClick={handleOpenBulkNotice}
              disabled={selectedStudentIds.length === 0}
              className="px-4 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white font-extrabold text-xs shadow-md shadow-rose-900/30 flex items-center gap-2 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Send Bulk Notice {selectedStudentIds.length > 0 ? `(${selectedStudentIds.length})` : ''}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scoped Controls Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        
        {/* If High School specialist with multiple sections, show class switcher */}
        <div className="flex items-center gap-3">
          {allowedClasses.length > 1 ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500">Assigned Section:</span>
              <select
                value={activeClassId}
                onChange={(e) => setStaffSelectedClass(e.target.value)}
                className="bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-extrabold rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
              >
                {allowedClasses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500">Homeroom Scope:</span>
              <span className="text-xs font-black text-navy-950 bg-slate-100 px-3 py-1 rounded-xl border border-slate-200">
                {activeClass.name}
              </span>
            </div>
          )}

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200 text-xs font-bold">
            <button
              type="button"
              onClick={() => setViewMode('LOW_ONLY')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                viewMode === 'LOW_ONLY'
                  ? 'bg-white text-navy-950 font-black shadow-xs'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              Watchlist (&lt; {threshold}%)
            </button>
            <button
              type="button"
              onClick={() => setViewMode('FULL_REPORT')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                viewMode === 'FULL_REPORT'
                  ? 'bg-white text-navy-950 font-black shadow-xs'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              Full Roster ({classStudents.length})
            </button>
          </div>
        </div>

        {/* Threshold Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500">Warning Threshold:</span>
          <select
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="bg-rose-50 border border-rose-300 text-rose-900 font-extrabold text-xs rounded-xl px-2.5 py-1.5 focus:outline-none cursor-pointer"
          >
            <option value={75}>&lt; 75% (Mandatory / CBSE)</option>
            <option value={80}>&lt; 80% (Moderate Risk)</option>
            <option value={65}>&lt; 65% (Severe Deficit)</option>
          </select>
        </div>

      </div>

      {/* Top KPI Cards */}
      <AttendanceSummaryCards
        role="STAFF"
        overallPct={stats.avgPct}
        totalStudents={stats.total}
        lowAttendanceCount={stats.lowCount}
        noticesSentCount={stats.noticesSent}
        aboveTargetCount={stats.aboveTarget}
        threshold={threshold}
        className={activeClass.name}
      />

      {/* Class Attendance Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
            </div>
            <div>
              <h3 className="text-sm font-black text-navy-950">
                {viewMode === 'LOW_ONLY'
                  ? `Low Attendance Watchlist for ${activeClass.name} (< ${threshold}%)`
                  : `Full Attendance Roster — ${activeClass.name}`}
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                {viewMode === 'LOW_ONLY'
                  ? 'Sorted by lowest attendance rate first'
                  : 'Alphabetical student attendance report'}
              </p>
            </div>
          </div>

          <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
            {displayedStudents.length} Students Listed
          </span>
        </div>

        {displayedStudents.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h4 className="text-base font-black text-navy-950">No Students in Low-Attendance Watchlist!</h4>
            <p className="text-xs text-slate-500 mt-1">
              All students in {activeClass.name} are currently maintaining attendance above {threshold}%.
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
                  <th className="py-3 px-4">Roll No. & Student</th>
                  <th className="py-3 px-4 text-center">Days Present / Working</th>
                  <th className="py-3 px-4 text-center">Consecutive Absences</th>
                  <th className="py-3 px-4 text-center">Attendance %</th>
                  <th className="py-3 px-4">Notice Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                {displayedStudents.map((std) => {
                  const isChecked = selectedStudentIds.includes(std.id);
                  const isLow = (std.attendancePct || 0) < threshold;

                  return (
                    <tr
                      key={std.id}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isChecked ? 'bg-rose-50/40' : ''
                      }`}
                    >
                      <td className="py-3.5 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleSelect(std.id)}
                          className="w-4 h-4 rounded text-rose-600 focus:ring-rose-500 cursor-pointer"
                        />
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs">
                            {std.avatar || std.rollNo}
                          </div>
                          <div>
                            <div className="font-extrabold text-navy-950 text-xs">
                              {std.name}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              Parent: {std.parentName || 'Parent'} • {std.parentPhone || ''}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-center font-mono font-bold">
                        {std.daysPresent || 68} / {std.workingDays || 96} days
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        {std.consecutiveAbsences > 0 ? (
                          <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold text-[11px] border border-rose-200">
                            {std.consecutiveAbsences} days off
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[11px]">0</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-black border ${
                            isLow
                              ? 'bg-rose-100 text-rose-900 border-rose-300'
                              : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          }`}
                        >
                          {isLow && <TrendingDown className="w-3.5 h-3.5 text-rose-600" />}
                          <span>{std.attendancePct}%</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        {std.lastNoticeSent ? (
                          <div className="text-emerald-700 font-bold text-[11px] flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Sent on {std.lastNoticeSent}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400 text-[11px]">Not Sent</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleOpenSingleNotice(std)}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 ml-auto ${
                            std.lastNoticeSent
                              ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300'
                              : 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs'
                          }`}
                        >
                          <Send className="w-3 h-3" />
                          <span>{std.lastNoticeSent ? 'Resend' : 'Send Notice'}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Send Notice Modal */}
      <SendNoticeModal
        isOpen={isNoticeModalOpen}
        onClose={() => setIsNoticeModalOpen(false)}
        selectedStudents={modalTargetStudents}
        senderRole={senderRoleName}
        senderName={currentSession?.name || 'Class Teacher'}
        threshold={threshold}
        onConfirmSend={handleConfirmSendNotice}
      />

    </div>
  );
};
