import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, UserX, Phone, Clock, AlertTriangle, CheckCircle, FileText, Users, Check, AlertCircle } from 'lucide-react';

export const AbsentDrawer = () => {
  const { absentDrawerClassId, setAbsentDrawerClassId, state, toggleStudentAttendance } = useApp();
  const [drawerTab, setDrawerTab] = useState('ABSENT'); // 'ABSENT' | 'ROSTER'

  if (!absentDrawerClassId) return null;

  const currentClass = (state.classes || []).find((c) => c.id === absentDrawerClassId);
  const className = currentClass ? currentClass.name : absentDrawerClassId;
  const classStudents = (state.students || []).filter((s) => s.classId === absentDrawerClassId);
  const absentStudents = classStudents.filter((s) => s.status === 'Absent');
  const leaveStudents = classStudents.filter((s) => s.status === 'Leave');
  const presentStudents = classStudents.filter((s) => s.status === 'Present');

  const enrolledCount = classStudents.length || currentClass?.totalStudents || 30;
  const todayAttendedPct = enrolledCount > 0 ? ((presentStudents.length / enrolledCount) * 100).toFixed(1) : '100.0';
  const cumulativePct = classStudents.length > 0
    ? (classStudents.reduce((acc, s) => acc + (s.attendancePct || 92), 0) / classStudents.length).toFixed(1)
    : '94.0';

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        onClick={() => setAbsentDrawerClassId(null)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-xl bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-slate-200 bg-slate-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-100 text-blue-800 rounded-xl">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-navy-950">
                    {className}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {currentClass?.room || 'Assigned Room'} • Faculty Incharge: {currentClass?.classTeacherName || 'Class Teacher'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAbsentDrawerClassId(null)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Metrics KPI Strip */}
            <div className="grid grid-cols-4 gap-2 mt-4 pt-3 border-t border-slate-200/80 text-center">
              <div className="p-2 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Enrolled</span>
                <span className="text-sm font-black text-navy-900 block mt-0.5">{enrolledCount}</span>
              </div>
              <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="text-[10px] font-bold text-emerald-700 block uppercase">Present</span>
                <span className="text-sm font-black text-emerald-700 block mt-0.5">{presentStudents.length}</span>
              </div>
              <div className="p-2 rounded-xl bg-rose-50 border border-rose-200">
                <span className="text-[10px] font-bold text-rose-700 block uppercase">Absent</span>
                <span className="text-sm font-black text-rose-700 block mt-0.5">{absentStudents.length}</span>
              </div>
              <div className="p-2 rounded-xl bg-blue-50 border border-blue-200">
                <span className="text-[10px] font-bold text-blue-700 block uppercase">Today %</span>
                <span className="text-sm font-black text-blue-900 block mt-0.5">{todayAttendedPct}%</span>
              </div>
            </div>

            {/* Tab Switcher */}
            <div className="flex bg-slate-200/70 p-1 rounded-xl mt-4 text-xs font-bold">
              <button
                type="button"
                onClick={() => setDrawerTab('ABSENT')}
                className={`flex-1 py-1.5 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                  drawerTab === 'ABSENT'
                    ? 'bg-white text-navy-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <UserX className="w-3.5 h-3.5 text-rose-600" />
                <span>Absentees & Leaves ({absentStudents.length + leaveStudents.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setDrawerTab('ROSTER')}
                className={`flex-1 py-1.5 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                  drawerTab === 'ROSTER'
                    ? 'bg-white text-navy-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Users className="w-3.5 h-3.5 text-blue-600" />
                <span>Full Section Roster ({classStudents.length})</span>
              </button>
            </div>
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* VIEW 1: ABSENT & LEAVE ROSTER */}
            {drawerTab === 'ABSENT' && (
              <div className="space-y-6">
                {/* Section 1: Absent Students */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-black uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                      <span>Unexcused / Absent Today ({absentStudents.length})</span>
                    </h4>
                  </div>

                  {absentStudents.length === 0 ? (
                    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center text-xs text-emerald-800 font-medium">
                      🎉 Excellent! Zero unexcused absences in {className} today.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {absentStudents.map((std) => (
                        <div
                          key={std.id}
                          className="p-4 rounded-2xl border border-rose-200 bg-rose-50/50 hover:bg-rose-50 transition-all text-xs space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-extrabold text-slate-900 text-sm">{std.name}</span>
                                <span className="px-1.5 py-0.5 rounded bg-rose-200/80 text-rose-800 font-bold text-[10px]">
                                  Roll #{std.rollNo}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 mt-0.5">Parent: {std.parentName}</p>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleStudentAttendance(std.id, 'Present')}
                              className="px-3 py-1 bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-emerald-700 font-black rounded-xl shadow-2xs text-[11px] transition-colors"
                            >
                              Mark Present
                            </button>
                          </div>

                          {/* Attendance Percentage & Working Days */}
                          <div className="flex items-center justify-between bg-white/80 p-2 rounded-xl border border-rose-100 text-[11px]">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-600">Attended:</span>
                              <span className="font-extrabold text-navy-900">{std.daysPresent || 68}/{std.workingDays || 96} days</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-slate-500 font-medium">Rate:</span>
                              <span className={`px-2 py-0.5 rounded-full font-black text-[11px] ${
                                (std.attendancePct || 70) >= 75
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}>
                                {std.attendancePct || 70.8}%
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-rose-100/80 text-[11px]">
                            <div className="flex items-center gap-1.5 text-slate-600">
                              <Clock className="w-3.5 h-3.5 text-slate-400" />
                              <span>Marked at: {std.attendanceTime || '09:10 AM'}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-600">
                              <Phone className="w-3.5 h-3.5 text-slate-400" />
                              <span className="font-mono">{std.parentPhone}</span>
                            </div>
                          </div>

                          {std.absentReason && (
                            <div className="text-[11px] bg-white p-2.5 rounded-xl border border-rose-100 text-rose-900">
                              <span className="font-bold text-rose-700">Reason / Note:</span> {std.absentReason}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Section 2: Approved Leaves */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-black uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      <span>Approved Leaves ({leaveStudents.length})</span>
                    </h4>
                  </div>

                  {leaveStudents.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No approved leaves recorded for {className} today.</p>
                  ) : (
                    <div className="space-y-3">
                      {leaveStudents.map((std) => (
                        <div
                          key={std.id}
                          className="p-4 rounded-2xl border border-amber-200 bg-amber-50/50 text-xs space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="font-bold text-slate-900">{std.name}</span>
                              <span className="ml-2 text-[10px] font-bold text-amber-800 bg-amber-200/80 px-1.5 py-0.5 rounded">
                                Roll #{std.rollNo}
                              </span>
                            </div>
                            <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300">
                              Leave Authorized
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600">
                            {std.leaveReason || 'Pre-approved medical or authorized leave.'}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* VIEW 2: FULL SECTION ATTENDANCE ROSTER */}
            {drawerTab === 'ROSTER' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs">
                  <span className="font-black text-navy-950">
                    Individual Student Attendance Data ({classStudents.length} Students)
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">
                    Section Cumulative: <strong className="text-navy-900">{cumulativePct}%</strong>
                  </span>
                </div>

                {classStudents.map((std) => {
                  const isPresent = std.status === 'Present';
                  const isAbsent = std.status === 'Absent';
                  const isLeave = std.status === 'Leave';
                  const pct = std.attendancePct !== undefined ? std.attendancePct : 90;

                  return (
                    <div
                      key={std.id}
                      className="p-3.5 rounded-2xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50/70 transition-all text-xs flex items-center justify-between gap-3 shadow-2xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-slate-400 w-7">
                          #{std.rollNo}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-navy-950">{std.name}</span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                                isPresent
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : isAbsent
                                  ? 'bg-rose-100 text-rose-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {std.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-0.5">
                            <span>Attended: <strong className="text-slate-800">{std.daysPresent || 92}/{std.workingDays || 96} d</strong></span>
                            <span>•</span>
                            <span>Phone: <strong className="font-mono text-slate-700">{std.parentPhone}</strong></span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Attended % and Toggle Action */}
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className={`px-2 py-0.5 rounded-full font-black text-xs ${
                            pct >= 85
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              : pct >= 75
                              ? 'bg-amber-100 text-amber-800 border border-amber-200'
                              : 'bg-rose-100 text-rose-800 border border-rose-200'
                          }`}>
                            {pct}%
                          </span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">Cumulative</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const targetStatus = isPresent ? 'Absent' : 'Present';
                            toggleStudentAttendance(std.id, targetStatus, targetStatus === 'Absent' ? 'Marked by Principal in drawer' : '');
                          }}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
                            isPresent
                              ? 'bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-700'
                              : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs'
                          }`}
                        >
                          {isPresent ? 'Mark Absent' : 'Mark Present'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">
              Attendance changes sync live to Staff & Parent dashboards.
            </span>
            <button
              type="button"
              onClick={() => setAbsentDrawerClassId(null)}
              className="px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold rounded-xl shadow-xs"
            >
              Done & Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
