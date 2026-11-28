import React from 'react';
import {
  TrendingUp,
  Users,
  AlertTriangle,
  Send,
  CheckCircle2,
  Calendar,
  Sparkles,
  ShieldAlert
} from 'lucide-react';

export const AttendanceSummaryCards = ({
  role = 'ADMIN', // ADMIN | STAFF
  overallPct = 88.5,
  totalStudents = 38,
  lowAttendanceCount = 6,
  noticesSentCount = 3,
  aboveTargetCount = 32,
  threshold = 75,
  isNursery = false,
  className = '',
}) => {
  // Color & Badge configuration
  const pctColor =
    overallPct >= 85
      ? 'text-emerald-600'
      : overallPct >= 75
      ? 'text-amber-600'
      : 'text-rose-600';

  if (isNursery) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Sunshine Attendance */}
        <div className="bg-white rounded-3xl border-2 border-amber-300 p-5 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
              {role === 'ADMIN' ? 'Pre-Primary Rate' : 'Sunshine Attendance'}
            </span>
            <div className="w-9 h-9 rounded-2xl bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center font-bold text-lg">
              ☀️
            </div>
          </div>
          <div className="text-3xl font-black text-navy-950 mt-2 flex items-baseline gap-2">
            <span>{overallPct}%</span>
            <span className="text-xs font-bold text-emerald-600">On Track 🎨</span>
          </div>
          <p className="text-[11px] text-slate-500 font-medium mt-1">
            {role === 'ADMIN' ? 'Across Nursery & Kindergarten' : 'Sunshine Room daily regular presence'}
          </p>
        </div>

        {/* Card 2: Toddlers Tracked */}
        <div className="bg-white rounded-3xl border-2 border-sky-300 p-5 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
              {role === 'ADMIN' ? 'Enrolled Toddlers' : 'Room Students'}
            </span>
            <div className="w-9 h-9 rounded-2xl bg-sky-100 border border-sky-300 text-sky-800 flex items-center justify-center font-bold text-lg">
              🎈
            </div>
          </div>
          <div className="text-3xl font-black text-navy-950 mt-2 flex items-baseline gap-2">
            <span>{totalStudents}</span>
            <span className="text-xs font-semibold text-slate-400">toddlers</span>
          </div>
          <p className="text-[11px] text-slate-500 font-medium mt-1">
            {aboveTargetCount} toddlers meeting &ge;{threshold}% benchmark
          </p>
        </div>

        {/* Card 3: Care Alerts / Low Attendance */}
        <div className="bg-white rounded-3xl border-2 border-rose-300 p-5 shadow-sm hover:shadow-md transition-all relative overflow-hidden group bg-rose-50/20">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
              <span>Care Watchlist</span>
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
            </span>
            <div className="w-9 h-9 rounded-2xl bg-rose-100 border border-rose-300 text-rose-800 flex items-center justify-center font-bold text-lg">
              🚨
            </div>
          </div>
          <div className="text-3xl font-black text-rose-600 mt-2 flex items-baseline gap-2">
            <span>{lowAttendanceCount}</span>
            <span className="text-xs font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full border border-rose-200">
              &lt; {threshold}%
            </span>
          </div>
          <p className="text-[11px] text-slate-500 font-medium mt-1">
            Toddlers needing frequent health & attendance check-ins
          </p>
        </div>

        {/* Card 4: Notices Dispatched */}
        <div className="bg-white rounded-3xl border-2 border-purple-300 p-5 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-800">
              Parent Notices
            </span>
            <div className="w-9 h-9 rounded-2xl bg-purple-100 border border-purple-300 text-purple-800 flex items-center justify-center font-bold text-lg">
              💌
            </div>
          </div>
          <div className="text-3xl font-black text-navy-950 mt-2 flex items-baseline gap-2">
            <span>{noticesSentCount}</span>
            <span className="text-xs font-bold text-purple-600">Dispatched</span>
          </div>
          <p className="text-[11px] text-slate-500 font-medium mt-1">
            Attendance notices synchronized to parent feeds
          </p>
        </div>
      </div>
    );
  }

  // Standard SaaS Theme for Admin & Classes 1–10 Staff
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Overall / Class Attendance Rate */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            {role === 'ADMIN' ? 'Overall School Presence' : 'Class Average Presence'}
          </span>
          <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-slate-700" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className={`text-3xl font-black ${pctColor}`}>{overallPct}%</span>
          <span
            className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              overallPct >= 85
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : overallPct >= 75
                ? 'bg-amber-50 text-amber-700 border border-amber-200'
                : 'bg-rose-50 text-rose-700 border border-rose-200'
            }`}
          >
            {overallPct >= 85 ? 'Healthy' : overallPct >= 75 ? 'Caution' : 'Critical'}
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          {role === 'ADMIN' ? 'Term average across active filter' : `${className || 'Assigned Class'} cumulative average`}
        </p>
      </div>

      {/* 2. Total Students / Target Rate */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            {role === 'ADMIN' ? 'Total Students Tracked' : 'Students Above Target'}
          </span>
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            {role === 'ADMIN' ? <Users className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-3xl font-black text-navy-950">
            {role === 'ADMIN' ? totalStudents : aboveTargetCount}
          </span>
          <span className="text-xs font-semibold text-slate-400">
            {role === 'ADMIN' ? 'enrolled' : `of ${totalStudents} students`}
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          {role === 'ADMIN' ? `${aboveTargetCount} students &ge;${threshold}% requirement` : `Maintained &ge;${threshold}% attendance`}
        </p>
      </div>

      {/* 3. Low-Attendance Students Count (< 75%) */}
      <div className="bg-white rounded-2xl border-2 border-rose-200 bg-rose-50/20 p-5 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
            <span>Low-Attendance Watchlist</span>
            {lowAttendanceCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse"></span>
            )}
          </span>
          <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
            <AlertTriangle className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-3xl font-black text-rose-600">{lowAttendanceCount}</span>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
            &lt; {threshold}% Deficit
          </span>
        </div>
        <p className="text-xs text-rose-900/80 font-medium mt-1">
          {lowAttendanceCount === 0
            ? 'Zero students below critical threshold'
            : 'Immediate warning notice or conference recommended'}
        </p>
      </div>

      {/* 4. Notices Sent This Month */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Notices Sent This Term
          </span>
          <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
            <Send className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-3xl font-black text-navy-950">{noticesSentCount}</span>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
            Delivered
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Synchronized to Parent Dashboards in real-time
        </p>
      </div>
    </div>
  );
};
