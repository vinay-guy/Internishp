import React, { useState } from 'react';
import {
  Sparkles,
  Heart,
  Smile,
  Star,
  Sun,
  Camera,
  Coffee,
  Award,
  Calendar,
  Send,
  CreditCard,
  Printer,
  Download,
  CheckCircle2,
  AlertCircle,
  Clock,
  ChevronRight,
  ShieldCheck,
  Megaphone,
  BookOpen,
  AlertTriangle
} from 'lucide-react';

export const NurseryParentView = ({
  activeTab,
  setActiveTab,
  activeParentStudent,
  state,
  recordPayment,
  submitParentRequest,
  timetableData,
  calendarEvents,
  showToast
}) => {
  // Online Fee Payment Modal State
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [payAmount, setPayAmount] = useState(activeParentStudent?.feeDetails?.balance || 0);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Request Form State
  const [requestType, setRequestType] = useState('Dietary & Allergy Notice');
  const [requestDates, setRequestDates] = useState('Continuous / Ongoing');
  const [requestNote, setRequestNote] = useState('');

  // Certificate Modal State
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);

  const care = activeParentStudent?.careTracker || {
    meal: 'Finished',
    mood: 'Happy',
    nap: 'Took Nap',
    waterCups: 3,
    potty: 'Trained',
    teacherNote: 'Ate all chopped fruits and shared toys nicely.',
    updatedAt: '12:30 PM',
  };

  const milestones = activeParentStudent?.milestones || [];
  const craftPhotos = activeParentStudent?.craftPhotos || [];
  const fee = activeParentStudent?.feeDetails || { tuition: 18000, activityKit: 4500, snackCare: 3000, totalDue: 25500, paidAmount: 25500, balance: 0, status: 'Paid' };
  const isPresent = activeParentStudent?.status === 'Present';

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    if (!requestNote) return;

    submitParentRequest({
      type: requestType,
      dates: requestDates,
      reason: requestNote,
      studentId: activeParentStudent.id,
      studentName: activeParentStudent.name,
      className: activeParentStudent.className,
      wing: 'WING_NURSERY',
    });

    setRequestNote('');
    showToast('Note Sent to Ms. Ananya', 'Your care note has been sent to the Sunshine Room teacher.', 'success');
  };

  const handleMockPay = (e) => {
    e.preventDefault();
    setIsProcessingPayment(true);
    setTimeout(() => {
      recordPayment({
        studentId: activeParentStudent.id,
        amount: payAmount,
        paymentMode: 'Online UPI (Instant)',
        note: 'Pre-Primary Term 1 Tuition & Craft Activity Kit',
      });
      setIsProcessingPayment(false);
      setIsPayModalOpen(false);
      showToast('Fee Payment Confirmed! 💳', 'Digital receipt generated for your records.', 'success');
    }, 1200);
  };

  return (
    <div className="space-y-6 bg-[#FFFDF4] p-2 sm:p-4 rounded-3xl border-2 border-[#FFC700]/60 shadow-xs font-sans">

      {/* ============================================================== */}
      {/* 1. PLAYFUL DOODLE PARENT BANNER */}
      {/* ============================================================== */}
      <div className="bg-gradient-to-r from-[#FFC700]/35 via-[#00BBF9]/20 to-[#FF4D6D]/20 rounded-3xl border-2 border-[#FFC700] p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-black bg-[#FFC700] text-[#1E1B4B] uppercase tracking-wider flex items-center gap-1.5 shadow-xs border border-amber-400">
              <span>☀️</span> Pre-Primary Toddler Feed
            </span>
            <span className="text-xs text-amber-900 font-bold">• Early Childhood Guardian View</span>
          </div>
          <h2 className="text-2xl font-black text-[#1E1B4B] flex items-center gap-2 tracking-tight">
            <span>Welcome, Mr. Sharma!</span>
            <span className="text-xl">🦁</span>
          </h2>
          <p className="text-xs text-[#1E1B4B]/80 font-medium mt-1 max-w-xl leading-relaxed">
            Live updates for <strong>Kabir Sharma</strong> in <strong>Nursery – Sunshine Room</strong>. Track today's meals, nap routine, craft creations, and fun milestone stickers!
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-center z-10">
          <div className="bg-white/95 backdrop-blur-xs border-2 border-[#FFC700] px-4 py-2 rounded-2xl shadow-xs text-right">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 block">Class Lead</span>
            <span className="text-sm font-black text-[#1E1B4B]">Ms. Ananya Roy 🎨</span>
          </div>
        </div>

        {/* Playful Doodles */}
        <div className="absolute right-3 -bottom-4 opacity-15 pointer-events-none select-none text-8xl font-serif">
          ☀️🎨🦁
        </div>
      </div>

      {/* ============================================================== */}
      {/* TAB 1: SUNSHINE FEED & SAFE ARRIVAL (DEFAULT) */}
      {/* ============================================================== */}
      {activeTab === 'feed' && (
        <div className="space-y-6">

          {/* Pop-In Safe Arrival & Attendance Card */}
          <div
            className={`rounded-3xl border-2 p-6 shadow-sm transition-all relative overflow-hidden pop-card ${
              isPresent
                ? 'bg-gradient-to-r from-emerald-100/70 via-teal-50 to-white border-[#06D6A0] shadow-md ring-2 ring-[#06D6A0]/40'
                : 'bg-gradient-to-r from-rose-100/70 via-red-50 to-white border-[#FF4D6D] ring-2 ring-[#FF4D6D]/30'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-sm border-2 ${
                    isPresent ? 'bg-emerald-200 border-emerald-400 text-emerald-950' : 'bg-rose-200 border-rose-400 text-rose-950'
                  }`}
                >
                  {isPresent ? '☀️' : '🏠'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-black text-[#1E1B4B]">
                      {isPresent ? 'Kabir Reached Sunshine Room Safely!' : 'Kabir is Marked Absent Today'}
                    </h3>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        isPresent ? 'bg-[#06D6A0] text-[#064E3B]' : 'bg-[#FF4D6D] text-white'
                      }`}
                    >
                      {isPresent ? 'On Campus' : 'At Home'}
                    </span>
                  </div>
                  <p className="text-xs text-[#1E1B4B]/80 font-medium mt-0.5">
                    {isPresent
                      ? 'Checked in at 8:45 AM by Ms. Ananya Roy with morning greeting song.'
                      : 'Not checked in for morning circle time. Send a doctor note if ill.'}
                  </p>
                </div>
              </div>

              {!isPresent && (
                <button
                  type="button"
                  onClick={() => setActiveTab('requests')}
                  className="px-4 py-2 bg-[#FF4D6D] hover:bg-[#E11D48] text-white rounded-2xl font-black text-xs shadow-xs transition-colors self-start sm:self-auto"
                >
                  Send Doctor / Leave Note
                </button>
              )}
            </div>
          </div>

          {/* Official Toddler Attendance & Care Warning Notice (Live Sync) */}
          {(activeParentStudent.attendanceNotices?.length > 0 || activeParentStudent.lastNoticeSent) && (
            <div className="bg-gradient-to-r from-amber-400/20 via-orange-300/20 to-rose-400/20 border-2 border-[#FF4D6D] rounded-3xl p-6 shadow-md space-y-3 animate-in fade-in pop-card">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-amber-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#FF4D6D] text-white flex items-center justify-center text-2xl shadow-sm border-2 border-rose-300">
                    💌
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-black text-[#1E1B4B] uppercase tracking-tight">
                        Attendance & Health Check-In Notice
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FF4D6D] text-white text-[9px] font-black uppercase tracking-wider animate-pulse">
                        Care Alert
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium">
                      Issued on {activeParentStudent.attendanceNotices?.[0]?.date || activeParentStudent.lastNoticeSent} by{' '}
                      <strong>{activeParentStudent.attendanceNotices?.[0]?.senderRole || 'Ms. Ananya Roy'}</strong>
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 block">
                    Term Attendance Rate
                  </span>
                  <span className="text-lg font-black text-rose-600">
                    {activeParentStudent.attendancePct || '70.8%'}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono block">
                    ({activeParentStudent.daysPresent || 68}/{activeParentStudent.workingDays || 96} days)
                  </span>
                </div>
              </div>

              <div className="bg-white/95 p-4 rounded-2xl border border-amber-200 text-xs text-slate-800 leading-relaxed">
                <p className="font-semibold whitespace-pre-line">
                  {activeParentStudent.attendanceNotices?.[0]?.message ||
                    `Dear Parent, we noticed Kabir has had several consecutive absences recently. Regular circle time and early sensory routines help little ones thrive. Please let us know if he is resting due to illness.`}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-amber-950 font-bold">
                <span className="text-[11px] text-slate-600">
                  Pre-Primary regular attendance recommended: <strong>75.0%+</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('requests')}
                  className="px-4 py-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs shadow-xs transition-colors"
                >
                  Send Dietary / Illness Note →
                </button>
              </div>
            </div>
          )}

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Metric 1: Attendance Record (Sky Blue) */}
            <div className="bg-white p-5 rounded-3xl border-2 border-[#00BBF9] shadow-sm pop-card">
              <span className="text-xs font-black uppercase tracking-wider text-[#0284C7]">Attendance Rate</span>
              <div className="text-3xl font-black text-[#1E1B4B] mt-1">
                {activeParentStudent.attendancePct !== undefined ? `${activeParentStudent.attendancePct}%` : '97.5%'}
              </div>
              <p className={`text-xs font-bold mt-1 ${
                (activeParentStudent.attendancePct || 95) >= 85
                  ? 'text-emerald-600'
                  : (activeParentStudent.attendancePct || 95) >= 75
                  ? 'text-amber-600'
                  : 'text-[#FF4D6D]'
              }`}>
                {activeParentStudent.daysPresent || 94} of {activeParentStudent.workingDays || 96} days attended
              </p>
            </div>

            {/* Metric 2: Today's Mood (Tangy Orange) */}
            <div className="bg-white p-5 rounded-3xl border-2 border-[#FF9F1C] shadow-sm pop-card">
              <span className="text-xs font-black uppercase tracking-wider text-[#C2410C]">Current Mood</span>
              <div className="text-2xl font-black text-[#C2410C] mt-1 flex items-center gap-1.5">
                <span>😊 Happy & Cheerful</span>
              </div>
              <p className="text-xs text-[#1E1B4B]/70 font-medium mt-1">Logged by teacher at 12:30 PM</p>
            </div>

            {/* Metric 3: Fee Status (Mint Green) */}
            <div className="bg-white p-5 rounded-3xl border-2 border-[#06D6A0] shadow-sm pop-card">
              <span className="text-xs font-black uppercase tracking-wider text-[#047857]">Term 1 Dues</span>
              <div className="text-2xl font-black text-[#047857] mt-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>All Fees Cleared</span>
              </div>
              <p className="text-xs text-[#1E1B4B]/70 font-medium mt-1">Tuition + Craft Kit fully paid</p>
            </div>
          </div>

          {/* Playroom Quick Navigation Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('diary')}
              className="p-4 rounded-3xl bg-white border-2 border-[#FF9F1C]/60 hover:border-[#FF9F1C] text-left hover:-translate-y-1 transition-all shadow-xs group pop-card"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#FF9F1C]/20 text-2xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                🎨
              </div>
              <span className="text-xs font-black text-[#1E1B4B] block">Daily Diary</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Crafts & photos</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('fees')}
              className="p-4 rounded-3xl bg-white border-2 border-[#06D6A0]/60 hover:border-[#06D6A0] text-left hover:-translate-y-1 transition-all shadow-xs group pop-card"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#06D6A0]/20 text-2xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                💳
              </div>
              <span className="text-xs font-black text-[#1E1B4B] block">Care Fees</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Online receipts</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('reportCard')}
              className="p-4 rounded-3xl bg-white border-2 border-[#8338EC]/60 hover:border-[#8338EC] text-left hover:-translate-y-1 transition-all shadow-xs group pop-card"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#8338EC]/20 text-2xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                ⭐
              </div>
              <span className="text-xs font-black text-[#1E1B4B] block">Milestones</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Stickers & growth</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('timetable')}
              className="p-4 rounded-3xl bg-white border-2 border-[#3A86FF]/60 hover:border-[#3A86FF] text-left hover:-translate-y-1 transition-all shadow-xs group pop-card"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#3A86FF]/20 text-2xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                🕒
              </div>
              <span className="text-xs font-black text-[#1E1B4B] block">Daily Flow</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Circle & nap time</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('requests')}
              className="p-4 rounded-3xl bg-white border-2 border-[#FF006E]/60 hover:border-[#FF006E] text-left hover:-translate-y-1 transition-all shadow-xs group pop-card col-span-2 sm:col-span-1"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#FF006E]/20 text-2xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                💬
              </div>
              <span className="text-xs font-black text-[#1E1B4B] block">Care Notes</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Dietary & leave</span>
            </button>
          </div>

          {/* Today's Daily Care Tracker Summary */}
          <div className="bg-white rounded-3xl border-2 border-[#FFC700]/70 p-6 shadow-sm space-y-4 pop-card">
            <div className="flex items-center justify-between pb-3 border-b border-amber-100">
              <div className="flex items-center gap-2">
                <Coffee className="w-5 h-5 text-amber-600" />
                <h3 className="text-sm font-black text-[#1E1B4B] uppercase tracking-wide">
                  Today's Nutrition & Care Highlights
                </h3>
              </div>
              <span className="text-[11px] font-bold text-slate-400">Updated: {care.updatedAt}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-center">
                <span className="text-2xl block mb-1">🥣</span>
                <span className="text-[10px] font-black text-slate-500 uppercase block">Tiffin / Meal</span>
                <span className="text-xs font-black text-emerald-900 block mt-0.5">{care.meal}</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-200 text-center">
                <span className="text-2xl block mb-1">😊</span>
                <span className="text-[10px] font-black text-slate-500 uppercase block">Toddler Mood</span>
                <span className="text-xs font-black text-amber-900 block mt-0.5">{care.mood}</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-indigo-50 border-2 border-indigo-200 text-center">
                <span className="text-2xl block mb-1">💤</span>
                <span className="text-[10px] font-black text-slate-500 uppercase block">Nap Time</span>
                <span className="text-xs font-black text-indigo-900 block mt-0.5">{care.nap}</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-sky-50 border-2 border-sky-200 text-center">
                <span className="text-2xl block mb-1">💧</span>
                <span className="text-[10px] font-black text-slate-500 uppercase block">Hydration</span>
                <span className="text-xs font-black text-sky-900 block mt-0.5">{care.waterCups || 3} Cups Water</span>
              </div>
            </div>

            {care.teacherNote && (
              <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs">
                <span className="font-black text-amber-950 block mb-0.5">Teacher Note from Ms. Ananya:</span>
                <p className="text-slate-700 italic">"{care.teacherNote}"</p>
              </div>
            )}
          </div>

          {/* Swipeable / Grid Gallery of Craft Photos */}
          <div className="bg-white rounded-3xl border-2 border-amber-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-amber-100">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-amber-600" />
                <h3 className="text-sm font-black text-navy-950 uppercase tracking-wide">
                  Classroom Craft & Activity Photos
                </h3>
              </div>
              <span className="text-xs font-black text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                {craftPhotos.length} Photos Captured 📸
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {craftPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="rounded-3xl border-2 border-slate-200 p-4 space-y-2.5 bg-slate-50/50 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className={`h-36 rounded-2xl bg-gradient-to-br ${photo.gradient || 'from-amber-200 to-rose-200'} flex items-center justify-center text-4xl shadow-inner border border-white/60 relative`}>
                    <span>🎨</span>
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-white/90 text-navy-900 font-bold text-[10px] shadow-2xs">
                      {photo.tag}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block font-mono">{photo.date}</span>
                    <h4 className="font-black text-navy-950 text-xs mt-0.5">{photo.title}</h4>
                    <p className="text-slate-600 text-[11px] leading-relaxed mt-1">
                      {photo.caption}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-rose-600">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 fill-rose-500" />
                      <span>{photo.likes || 5} Parent Loves</span>
                    </span>
                    <span className="text-[10px] text-slate-400">Sunshine Room</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Highlighted Pre-Primary Official Circulars */}
          <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-blue-500/10 rounded-3xl border-2 border-amber-400 p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-amber-300/60">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-xs">
                  <Megaphone className="w-4 h-4 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-navy-950 flex items-center gap-1.5">
                    <span>Pre-Primary Circulars & Event Broadcasts</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-black uppercase">
                      Official
                    </span>
                  </h3>
                  <span className="text-[11px] text-slate-600 font-medium">Broadcasted for Nursery Parents</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {(state.announcements || [])
                .filter((ann) => ann.targetAudience === 'Nursery Parents' || ann.targetAudience === 'All')
                .map((ann) => (
                  <div
                    key={ann.id}
                    className="p-4 rounded-2xl border-2 border-amber-300 bg-white shadow-xs space-y-1.5 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-black text-navy-950 text-sm">{ann.title}</h4>
                      <span className="text-[10px] font-bold text-slate-400 font-mono whitespace-nowrap">{ann.date}</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed bg-amber-50/40 p-2.5 rounded-xl border border-amber-100">
                      {ann.message}
                    </p>
                    <div className="text-[10px] text-slate-400 pt-1">Issued by: <strong>{ann.author}</strong></div>
                  </div>
                ))}
            </div>
          </div>

        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 2: DAILY CARE & CRAFT BOARD */}
      {/* ============================================================== */}
      {activeTab === 'diary' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('feed')}
                className="flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-black transition-all border border-amber-300 shadow-2xs self-start"
              >
                <span>← Back</span>
              </button>
              <div>
                <h2 className="text-lg font-black text-navy-950">Daily Care Diary & Toddler Activity Feed</h2>
                <p className="text-xs text-slate-600">Review detailed nutritional intake, mood swings, play highlights, and teacher reflections.</p>
              </div>
            </div>
          </div>

          {/* Full Care Card */}
          <div className="bg-white rounded-3xl border-2 border-amber-200 p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-black text-navy-950 uppercase tracking-wide">
              Nutrition, Nap & Wellbeing Log
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200 space-y-1">
                <span className="text-xs font-black text-amber-950 flex items-center gap-1">
                  <span>🥣</span> Tiffin Completion
                </span>
                <div className="text-base font-black text-amber-900">{care.meal}</div>
                <p className="text-[11px] text-slate-600">Chopped seasonal fruits and home-cooked savory snack.</p>
              </div>

              <div className="p-4 rounded-2xl bg-sky-50 border-2 border-sky-200 space-y-1">
                <span className="text-xs font-black text-sky-950 flex items-center gap-1">
                  <span>😊</span> Classroom Mood
                </span>
                <div className="text-base font-black text-sky-900">{care.mood}</div>
                <p className="text-[11px] text-slate-600">Very enthusiastic during songs and block building.</p>
              </div>

              <div className="p-4 rounded-2xl bg-purple-50 border-2 border-purple-200 space-y-1">
                <span className="text-xs font-black text-purple-950 flex items-center gap-1">
                  <span>💤</span> Quiet Nap Hour
                </span>
                <div className="text-base font-black text-purple-900">{care.nap}</div>
                <p className="text-[11px] text-slate-600">Rested peacefully in the quiet sensory tent for 45 minutes.</p>
              </div>
            </div>
          </div>

          {/* Classroom Craft Gallery */}
          <div className="bg-white rounded-3xl border-2 border-amber-200 p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-black text-navy-950 uppercase tracking-wide">
              Craft & Creative Expressions
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {craftPhotos.map((p) => (
                <div key={p.id} className="p-4 rounded-2xl border-2 border-slate-200 bg-slate-50/50 space-y-2">
                  <div className={`h-40 rounded-xl bg-gradient-to-r ${p.gradient || 'from-amber-200 to-rose-200'} flex items-center justify-center text-4xl shadow-inner`}>
                    <span>🎨</span>
                  </div>
                  <h4 className="font-black text-navy-950 text-sm">{p.title}</h4>
                  <p className="text-xs text-slate-600">{p.caption}</p>
                  <span className="text-[10px] font-bold text-slate-400 block">{p.date} • {p.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 3: STICKERS & MILESTONES (REPORT CARD) */}
      {/* ============================================================== */}
      {activeTab === 'reportCard' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('feed')}
                className="flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-purple-100 hover:bg-purple-200 text-purple-900 text-xs font-black transition-all border border-purple-300 shadow-2xs self-start"
              >
                <span>← Back</span>
              </button>
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-purple-100 text-purple-900 border border-purple-300">
                    Pre-Primary Milestone Certificate
                  </span>
                  <span className="text-xs text-slate-400">• Early Learning Badges</span>
                </div>
                <h2 className="text-lg font-black text-navy-950">
                  Kabir's Sticker & Milestone Progress Card
                </h2>
                <p className="text-xs text-slate-600">
                  Pre-primary development is celebrated without stressful letter or numeric grades. Here are Kabir's earned achievement stickers!
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsCertModalOpen(true)}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-2xl shadow-md flex items-center gap-2 text-xs transition-colors self-start sm:self-auto"
            >
              <Award className="w-4 h-4 text-purple-200" />
              <span>Print Milestone Certificate</span>
            </button>
          </div>

          {/* Illustrated Achievement Badges Board */}
          <div className="bg-gradient-to-br from-amber-50 via-yellow-50 to-pink-50 rounded-3xl border-2 border-amber-300 p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-amber-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-600" />
                <h3 className="text-sm font-black text-navy-950 uppercase tracking-wide">
                  Earned Milestone Badges ({milestones.length})
                </h3>
              </div>
              <span className="text-xs font-black text-amber-900 bg-amber-200/80 px-3 py-1 rounded-full border border-amber-300">
                All 5 Early Focus Areas Active ⭐
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {milestones.map((m, idx) => (
                <div
                  key={m.id || idx}
                  className="bg-white rounded-2xl border-2 border-amber-200 p-4 shadow-xs space-y-2 hover:-translate-y-0.5 transition-transform"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-2xl shadow-xs">
                        {m.sticker}
                      </div>
                      <div>
                        <h4 className="font-black text-navy-950 text-xs leading-tight">{m.label}</h4>
                        <span className="text-[10px] text-amber-800 font-bold block">{m.category}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 font-bold">{m.date}</span>
                  </div>

                  <p className="text-slate-600 text-[11px] leading-relaxed bg-amber-50/50 p-2.5 rounded-xl border border-amber-100">
                    "{m.remark}"
                  </p>
                </div>
              ))}
            </div>

            {/* Teacher Overall Developmental Remark */}
            <div className="mt-4 p-4 rounded-2xl bg-white border-2 border-purple-200 space-y-1">
              <span className="text-xs font-black text-purple-900 block flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-purple-600 fill-purple-400" />
                Class Teacher Term 1 Reflection — Ms. Ananya Roy:
              </span>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                "{activeParentStudent?.reportCard?.teacherOverallRemark || 'Kabir is an exceptionally cheerful, affectionate and curious child. He actively engages in song circle and is making wonderful friends in the Sunshine Room.'}"
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 4: NURSERY FEES & CRAFT KIT */}
      {/* ============================================================== */}
      {activeTab === 'fees' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('feed')}
                className="flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-black transition-all border border-emerald-300 shadow-2xs self-start"
              >
                <span>← Back</span>
              </button>
              <div>
                <h2 className="text-lg font-black text-navy-950">Pre-Primary Tuition & Craft Material Kit Fee</h2>
                <p className="text-xs text-slate-600">Breakdown of Term 1 tuition, sensory craft kits, and nutrition care.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="md:col-span-2 bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-black text-navy-950 uppercase tracking-wide pb-2 border-b border-slate-100">
                Fee Particulars Breakdown
              </h3>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">Nursery Term 1 Tuition Fee</span>
                  <span className="font-black text-navy-950">₹{(fee.tuition || 18000).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">Early Childhood Activity & Craft Kit (Sensory dough, clay, paints)</span>
                  <span className="font-black text-navy-950">₹{(fee.activityKit || 4500).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">Supervised Nutrition & Snack Care Support</span>
                  <span className="font-black text-navy-950">₹{(fee.snackCare || 3000).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between pt-3 text-sm font-black text-navy-950">
                  <span>Total Due</span>
                  <span>₹{(fee.totalDue || 25500).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-emerald-700">
                  <span>Paid Amount</span>
                  <span>₹{(fee.paidAmount || 25500).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-navy-950 pt-2 border-t border-slate-200">
                  <span>Outstanding Balance</span>
                  <span className={fee.balance === 0 ? 'text-emerald-600' : 'text-rose-600'}>
                    ₹{(fee.balance || 0).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {fee.balance > 0 && (
                <button
                  type="button"
                  onClick={() => setIsPayModalOpen(true)}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-black rounded-2xl shadow-md text-xs transition-colors"
                >
                  Pay Outstanding Balance (₹{fee.balance.toLocaleString('en-IN')})
                </button>
              )}
            </div>

            {/* Receipt Card */}
            <div className="bg-amber-50/60 rounded-3xl border-2 border-amber-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 block mb-1">Official Fee Receipt</span>
                <h4 className="text-base font-black text-navy-950">REC-NUR-801</h4>
                <p className="text-xs text-slate-600 mt-1">Paid on 05 Nov 2026 via Online UPI</p>
                <div className="mt-4 p-3 rounded-2xl bg-white border border-amber-200 text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Fully Paid & Cleared</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => showToast('Receipt Downloaded', 'Saved REC-NUR-801 as PDF.', 'info')}
                className="w-full mt-4 py-2.5 bg-white hover:bg-amber-100/50 border border-amber-300 text-navy-950 rounded-2xl font-black text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-amber-700" />
                <span>Download PDF Receipt</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 5: TIMETABLE & THEME CALENDAR */}
      {/* ============================================================== */}
      {activeTab === 'timetable' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('feed')}
                className="flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-blue-100 hover:bg-blue-200 text-blue-900 text-xs font-black transition-all border border-blue-300 shadow-2xs self-start"
              >
                <span>← Back</span>
              </button>
              <div>
                <h2 className="text-lg font-black text-navy-950">Sunshine Room Weekly Timetable & Fun Theme Days</h2>
                <p className="text-xs text-slate-600">Daily rhythm of songs, messy art, outdoor playtime, and storytelling.</p>
              </div>
            </div>
          </div>

          {/* Theme Events Calendar */}
          <div className="bg-gradient-to-r from-amber-100/70 to-yellow-50 rounded-3xl border-2 border-amber-300 p-6 shadow-sm space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-amber-950 flex items-center gap-1.5">
              <span>Upcoming Pre-Primary Celebrations & Workshops</span>
              <span>🎉</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(calendarEvents || [])
                .filter((ev) => ev.wing === 'Nursery Wing' || ev.wing === 'All Wings')
                .map((ev) => (
                  <div key={ev.id} className="p-3.5 bg-white rounded-2xl border border-amber-200 shadow-2xs space-y-1">
                    <span className="text-[10px] font-black text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full inline-block">
                      {ev.date}
                    </span>
                    <h4 className="font-black text-navy-950 text-xs">{ev.title}</h4>
                    <span className="text-[10px] text-slate-500 font-medium block">Pre-Primary Activity Pavilion</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Weekly Timetable Table */}
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm space-y-3 overflow-hidden">
            <h3 className="text-sm font-black text-navy-950 uppercase tracking-wide">
              Sunshine Weekly Routine (Monday to Friday)
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">Day</th>
                    {['8:30', '9:15', '10:00', '10:45', '11:30', '12:15', '1:00', '1:45'].map((t, idx) => (
                      <th key={idx} className="py-2.5 px-2 text-center whitespace-nowrap">{t}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-bold">
                  {(timetableData['class-nursery-sunshine']?.days || []).map((row, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/30 transition-colors">
                      <td className="py-3 px-3 font-black text-navy-950 whitespace-nowrap bg-slate-50/40">{row.day}</td>
                      {row.schedule.map((slot, sIdx) => (
                        <td key={sIdx} className="p-1.5 text-center">
                          <div className="p-1.5 rounded-xl border text-[10px] font-extrabold bg-amber-50 border-amber-200 text-amber-950">
                            {slot}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 6: LEAVE & DIETARY CARE NOTES (REQUESTS) */}
      {/* ============================================================== */}
      {activeTab === 'requests' && (
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('feed')}
              className="flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-pink-100 hover:bg-pink-200 text-pink-900 text-xs font-black transition-all border border-pink-300 shadow-2xs self-start"
            >
              <span>← Back</span>
            </button>
            <div>
              <h2 className="text-lg font-black text-navy-950">Submit Toddler Care Notes & Requests</h2>
              <p className="text-xs text-slate-600">Send sick leaves, dietary/allergy instructions, or authorize early gate pickup directly to Ms. Ananya.</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border-2 border-amber-200 p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-black text-navy-950 uppercase tracking-wide">
              New Care Note for Teacher
            </h3>

            <form onSubmit={handleRequestSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-black text-slate-800 mb-1">Note Type</label>
                  <select
                    value={requestType}
                    onChange={(e) => setRequestType(e.target.value)}
                    className="w-full p-2.5 bg-white border-2 border-amber-200 rounded-2xl font-bold text-navy-950"
                  >
                    <option value="Dietary & Allergy Notice">Dietary / Food Allergy Alert</option>
                    <option value="Sick Leave">Sick / Doctor Recommended Rest</option>
                    <option value="Authorized Early Pickup">1-Day Authorized Early Pickup</option>
                    <option value="General Teacher Note">General Message for Teacher</option>
                  </select>
                </div>

                <div>
                  <label className="block font-black text-slate-800 mb-1">Applicable Timing / Duration</label>
                  <input
                    type="text"
                    value={requestDates}
                    onChange={(e) => setRequestDates(e.target.value)}
                    placeholder="e.g. Today only, or 25 Nov to 26 Nov"
                    className="w-full p-2.5 bg-white border-2 border-amber-200 rounded-2xl font-medium"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-800 mb-1">Details for Teacher & Helpers</label>
                <textarea
                  value={requestNote}
                  onChange={(e) => setRequestNote(e.target.value)}
                  rows={3}
                  placeholder="e.g. Kabir has mild rash. Please ensure no strawberries during snack time..."
                  className="w-full p-2.5 bg-white border-2 border-amber-200 rounded-2xl font-medium"
                  required
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-black rounded-2xl shadow-md flex items-center gap-2 transition-colors text-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Care Note</span>
                </button>
              </div>
            </form>
          </div>

          {/* Active Submitted Notes Feed */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
              Submitted Notes & Status
            </h3>
            {(state.approvals || [])
              .filter((a) => a.studentId === activeParentStudent.id)
              .map((appr) => (
                <div key={appr.id} className="p-4 rounded-2xl border-2 border-amber-200 bg-white shadow-2xs space-y-2 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-navy-950 text-sm">{appr.type}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800">
                          {appr.status}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium">Timing: {appr.leaveDates} • Submitted: {appr.date}</span>
                    </div>
                  </div>
                  <p className="text-slate-700 bg-amber-50/50 p-2.5 rounded-xl border border-amber-100 font-medium">
                    "{appr.reason}"
                  </p>
                  {appr.reviewerNote && (
                    <div className="text-[11px] font-bold text-emerald-800 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                      Teacher Note: {appr.reviewerNote}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* PRINTABLE MILESTONE CERTIFICATE MODAL */}
      {/* ============================================================== */}
      {isCertModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-8 shadow-2xl border-4 border-amber-300 space-y-6 relative text-center">
            <button
              type="button"
              onClick={() => setIsCertModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 font-black"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-3xl">🏆</span>
              <h3 className="text-xl font-black text-navy-950 tracking-tight">Delhi Public Academy — Pre-Primary Wing</h3>
              <p className="text-xs font-bold text-amber-800 uppercase tracking-widest">Early Childhood Milestone Achievement Certificate</p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs space-y-2">
              <p className="text-slate-600">This certifies that</p>
              <h2 className="text-2xl font-black text-navy-950">Kabir Sharma</h2>
              <p className="text-slate-600 font-medium">
                has joyfully demonstrated active curiosity, gentle sharing, rhyme rhythm, and motor balance in the <strong>Sunshine Room (Nursery)</strong> during Academic Term 1 (2026–27).
              </p>
            </div>

            {/* Badges Preview */}
            <div className="grid grid-cols-5 gap-2">
              {milestones.slice(0, 5).map((m, idx) => (
                <div key={idx} className="p-2 rounded-xl bg-white border border-amber-200 text-center shadow-2xs">
                  <div className="text-2xl">{m.sticker}</div>
                  <span className="text-[9px] font-black text-navy-950 block mt-1 truncate">{m.label}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-xs font-bold text-slate-600">
              <div>Ms. Ananya Roy<br /><span className="text-[10px] text-slate-400 font-normal">Nursery Class Educator</span></div>
              <div>Dr. V. K. Malhotra<br /><span className="text-[10px] text-slate-400 font-normal">Principal</span></div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  window.print();
                  setIsCertModalOpen(false);
                }}
                className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-black rounded-2xl text-xs flex items-center gap-2 shadow-md transition-all"
              >
                <Printer className="w-4 h-4" />
                <span>Print Certificate</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Online Fee Payment Modal */}
      {isPayModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-2 border-amber-300 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-black text-navy-950 text-sm">Pay Nursery Term Fee</h3>
              <button type="button" onClick={() => setIsPayModalOpen(false)} className="text-slate-400 font-black">✕</button>
            </div>

            <form onSubmit={handleMockPay} className="space-y-4 text-xs">
              <div>
                <label className="block font-black text-slate-700 mb-1">Amount to Pay</label>
                <div className="text-xl font-black text-navy-950">₹{payAmount.toLocaleString('en-IN')}</div>
              </div>

              <div>
                <label className="block font-black text-slate-700 mb-1">Payment Method</label>
                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 font-bold text-amber-950">
                  Instant UPI Simulation (Google Pay / PhonePe)
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessingPayment}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl text-xs shadow-md transition-colors"
              >
                {isProcessingPayment ? 'Processing Checkout...' : 'Confirm Payment & Generate Receipt'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
