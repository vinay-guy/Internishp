import React, { useState } from 'react';
import { StaffAttendanceOverview } from '../attendance/StaffAttendanceOverview';
import { AnimatedCounter } from '../common/AnimatedCounter';
import {
  Sparkles,
  Check,
  X,
  Smile,
  Heart,
  Star,
  Camera,
  Coffee,
  Sun,
  Award,
  Clock,
  Send,
  Calendar,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Plus,
  Palette,
  Baby
} from 'lucide-react';

export const NurseryStaffView = ({
  activeTab,
  setActiveTab,
  currentClass,
  classStudents,
  state,
  updateChildCareTracker,
  awardMilestoneSticker,
  addNurseryCraftPhoto,
  toggleStudentAttendance,
  resolveApproval,
  timetableData,
  showToast
}) => {
  // Craft Photo Posting Form State
  const [craftTitle, setCraftTitle] = useState('Autumn Leaf Handprint Art 🍁');
  const [craftCaption, setCraftCaption] = useState('Toddlers made colorful autumn leaf silhouettes using sponge stamps and finger paints.');
  const [craftTag, setCraftTag] = useState('Finger Painting');
  const [craftGradient, setCraftGradient] = useState('from-amber-200 via-orange-200 to-rose-200');

  // Milestone Sticker Award Form State
  const [selectedChildForMilestone, setSelectedChildForMilestone] = useState(classStudents[0]?.id || 'std-nur-1');
  const [milestoneCategory, setMilestoneCategory] = useState('Rhymes & Songs');
  const [milestoneSticker, setMilestoneSticker] = useState('⭐');
  const [milestoneLabel, setMilestoneLabel] = useState('Little Songbird');
  const [milestoneRemark, setMilestoneRemark] = useState('Recited "Twinkle Twinkle" with enthusiastic hand actions during circle time!');
  const [celebrationBurst, setCelebrationBurst] = useState(false);

  // Active student object for milestone tab
  const activeMilestoneChild = classStudents.find((s) => s.id === selectedChildForMilestone) || classStudents[0];

  // Quick milestone presets
  const milestonePresets = [
    { category: 'Rhymes & Songs', sticker: '⭐', label: 'Little Songbird', defaultRemark: 'Enthusiastically recited rhymes with rhythm and gestures!' },
    { category: 'Colors & Shapes', sticker: '🎨', label: 'Color Explorer', defaultRemark: 'Recognized and sorted colors and geometric shapes accurately.' },
    { category: 'Sharing & Play', sticker: '🤝', label: 'Caring Buddy', defaultRemark: 'Wonderfully shared toys and took turns during cooperative play.' },
    { category: 'Motor Skills', sticker: '🚀', label: 'Active Mover', defaultRemark: 'Displayed excellent gross motor balance and coordination.' },
    { category: 'Neatness & Tidiness', sticker: '✨', label: 'Tidy Champion', defaultRemark: 'Kept water bottle and shoes back in cubby neatly.' },
  ];

  const handlePresetSelect = (preset) => {
    setMilestoneCategory(preset.category);
    setMilestoneSticker(preset.sticker);
    setMilestoneLabel(preset.label);
    setMilestoneRemark(preset.defaultRemark);
  };

  const handleAwardSticker = (e) => {
    e.preventDefault();
    awardMilestoneSticker(selectedChildForMilestone, {
      category: milestoneCategory,
      sticker: milestoneSticker,
      label: milestoneLabel,
      remark: milestoneRemark,
    });
    setCelebrationBurst(true);
    setTimeout(() => setCelebrationBurst(false), 2500);
  };

  const handlePostCraft = (e) => {
    e.preventDefault();
    addNurseryCraftPhoto(currentClass.id, {
      title: craftTitle,
      caption: craftCaption,
      tag: craftTag,
      gradient: craftGradient,
    });
    showToast('Craft Photo Shared! 🎨', 'Sent to Sunshine Room parents gallery.', 'success');
  };

  const presentCount = classStudents.filter((s) => s.status === 'Present').length;
  const absentCount = classStudents.filter((s) => s.status === 'Absent').length;

  return (
    <div className="space-y-6 bg-[#FFFDF4] p-2 sm:p-4 rounded-3xl border-2 border-[#FFC700]/60 shadow-xs">

      {/* ============================================================== */}
      {/* 1. PLAYFUL DOODLE HEADER BANNER */}
      {/* ============================================================== */}
      <div className="bg-gradient-to-r from-[#FFC700]/35 via-[#00BBF9]/20 to-[#FF4D6D]/20 rounded-3xl border-2 border-[#FFC700] p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-black bg-[#FFC700] text-[#1E1B4B] uppercase tracking-wider flex items-center gap-1.5 shadow-xs border border-amber-400">
              <span className="text-sm">☀️</span> Nursery / Pre-Primary Wing
            </span>
            <span className="text-xs text-amber-900 font-bold">• Sunshine Room Lead</span>
          </div>
          <h2 className="text-2xl font-black text-[#1E1B4B] flex items-center gap-2 tracking-tight">
            <span>Good Morning, Ms. Ananya!</span>
            <span className="animate-bounce">🎨</span>
          </h2>
          <p className="text-xs text-[#1E1B4B]/80 font-medium mt-1 max-w-xl leading-relaxed">
            Sunshine Room is buzzing with laughter! One-tap visual roll call, daily nutrition & nap logs, and colorful milestone stickers.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-center z-10">
          <div className="bg-white/95 backdrop-blur-xs border-2 border-[#FFC700] px-4 py-2 rounded-2xl shadow-xs text-right">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 block">Room Attendance</span>
            <span className="text-base font-black text-[#1E1B4B]">{presentCount} Present • {absentCount} Resting</span>
          </div>
        </div>

        {/* Playful Doodle Illustrations */}
        <div className="absolute right-3 -bottom-4 opacity-15 pointer-events-none select-none text-8xl font-serif">
          ☀️🎨🚀
        </div>
      </div>

      {/* ============================================================== */}
      {/* TAB 1: MY ROOM (DEFAULT LANDING OVERVIEW) */}
      {/* ============================================================== */}
      {activeTab === 'section' && (
        <div className="space-y-6">
          {/* 4 Chunky Tactile Pop-in KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Card 1: Enrolled Toddlers (Sunny Yellow) */}
            <div className="bg-white p-5 rounded-3xl border-2 border-[#FFC700] shadow-sm hover:-translate-y-0.5 transition-transform pop-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase tracking-wider text-amber-900">Sunshine Toddlers</span>
                <div className="w-10 h-10 rounded-2xl bg-[#FFC700]/25 text-amber-900 flex items-center justify-center text-lg">
                  🦁
                </div>
              </div>
              <div className="text-3xl font-black text-[#1E1B4B]">
                <AnimatedCounter value={classStudents.length} />
              </div>
              <p className="text-xs text-[#1E1B4B]/70 font-medium mt-1">Enrolled in Sunshine Room</p>
            </div>

            {/* Card 2: Today's Smiles (Mint Green) */}
            <div className="bg-white p-5 rounded-3xl border-2 border-[#06D6A0] shadow-sm hover:-translate-y-0.5 transition-transform pop-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#047857]">Here to Play</span>
                <div className="w-10 h-10 rounded-2xl bg-[#06D6A0]/25 text-[#047857] flex items-center justify-center text-lg">
                  ☀️
                </div>
              </div>
              <div className="text-3xl font-black text-[#047857]">
                <AnimatedCounter value={presentCount} /> Present
              </div>
              <p className="text-xs text-[#047857] font-bold mt-1">One-tap attendance active</p>
            </div>

            {/* Card 3: Meal Time Care (Tangy Orange) */}
            <div className="bg-white p-5 rounded-3xl border-2 border-[#FF9F1C] shadow-sm hover:-translate-y-0.5 transition-transform pop-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#C2410C]">Tiffins Logged</span>
                <div className="w-10 h-10 rounded-2xl bg-[#FF9F1C]/25 text-[#C2410C] flex items-center justify-center text-lg">
                  🥣
                </div>
              </div>
              <div className="text-3xl font-black text-[#C2410C]">
                <AnimatedCounter value={classStudents.filter((s) => s.careTracker?.meal === 'Finished').length} /> / <AnimatedCounter value={classStudents.length} />
              </div>
              <p className="text-xs text-[#1E1B4B]/70 font-medium mt-1">Finished healthy meal box</p>
            </div>

            {/* Card 4: Milestones Awarded (Electric Purple) */}
            <div className="bg-white p-5 rounded-3xl border-2 border-[#8338EC] shadow-sm hover:-translate-y-0.5 transition-transform pop-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#7C3AED]">Milestone Stickers</span>
                <div className="w-10 h-10 rounded-2xl bg-[#8338EC]/20 text-[#7C3AED] flex items-center justify-center text-lg">
                  ⭐
                </div>
              </div>
              <div className="text-3xl font-black text-[#7C3AED]">
                <AnimatedCounter value={12} /> Badges
              </div>
              <p className="text-xs text-[#7C3AED] font-bold mt-1">Celebrated this week</p>
            </div>
          </div>

          {/* Quick Action Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('attendance')}
              className="bg-white p-5 rounded-3xl border-2 border-[#00BBF9] hover:border-[#00BBF9]/80 shadow-sm hover:shadow-md transition-all text-left group pop-card"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#00BBF9]/20 text-[#0284C7] flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform">
                ☀️
              </div>
              <h3 className="text-sm font-black text-[#1E1B4B]">Visual One-Tap Roll Call</h3>
              <p className="text-xs text-[#1E1B4B]/70 mt-1">
                Tap cheerful student cards to mark arrival or absence.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('diary')}
              className="bg-white p-5 rounded-3xl border-2 border-[#FF4D6D] hover:border-[#FF4D6D]/80 shadow-sm hover:shadow-md transition-all text-left group pop-card"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FF4D6D]/20 text-[#E11D48] flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform">
                🥣
              </div>
              <h3 className="text-sm font-black text-[#1E1B4B]">Daily Care & Craft Board</h3>
              <p className="text-xs text-[#1E1B4B]/70 mt-1">
                Log meal completion, toddler mood, nap time & craft photos.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('reportCard')}
              className="bg-white p-5 rounded-3xl border-2 border-[#FFC700] hover:border-[#FFC700]/80 shadow-sm hover:shadow-md transition-all text-left group pop-card"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FFC700]/30 text-amber-900 flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform">
                ⭐
              </div>
              <h3 className="text-sm font-black text-[#1E1B4B]">Sticker Milestone Board</h3>
              <p className="text-xs text-[#1E1B4B]/70 mt-1">
                Award song, motor, sharing & color badges with zero numeric stress.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('timetable')}
              className="bg-white p-5 rounded-3xl border-2 border-[#8338EC] hover:border-[#8338EC]/80 shadow-sm hover:shadow-md transition-all text-left group pop-card"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#8338EC]/20 text-[#7C3AED] flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform">
                📖
              </div>
              <h3 className="text-sm font-black text-[#1E1B4B]">Sunshine Daily Roster</h3>
              <p className="text-xs text-[#1E1B4B]/70 mt-1">
                View your circle time, sensory play, and story hours.
              </p>
            </button>
          </div>

          {/* Today's Schedule Peek */}
          <div className="bg-white rounded-3xl border-2 border-amber-200 p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-amber-100">
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                  <span>Ms. Ananya's Sunshine Room Schedule (Today)</span>
                  <span>✨</span>
                </h3>
                <p className="text-xs text-slate-500">Play, sensory exploration, nutrition, and quiet rest blocks</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('timetable')}
                className="text-xs font-extrabold text-amber-900 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-xl border border-amber-300 transition-colors flex items-center gap-1"
              >
                <span>Full Timetable</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {[
                { time: '8:30', title: 'Circle Time & Songs', icon: '☀️', bg: 'bg-amber-50 border-amber-200' },
                { time: '9:15', title: 'Sensory Blocks', icon: '🧩', bg: 'bg-sky-50 border-sky-200' },
                { time: '10:00', title: 'Fruit & Tiffin 🥪', icon: '🍎', bg: 'bg-emerald-50 border-emerald-200' },
                { time: '10:45', title: 'Finger Painting 🎨', icon: '🎨', bg: 'bg-rose-50 border-rose-200' },
                { time: '11:30', title: 'Sand Pit Fun 🏖️', icon: '🏖️', bg: 'bg-yellow-50 border-yellow-200' },
                { time: '12:15', title: 'Puppet Story Tent', icon: '📖', bg: 'bg-purple-50 border-purple-200' },
                { time: '1:00', title: 'Quiet Nap & Rest 💤', icon: '💤', bg: 'bg-indigo-50 border-indigo-200' },
                { time: '1:45', title: 'Pack Up & Hugs 🎒', icon: '🎒', bg: 'bg-pink-50 border-pink-200' },
              ].map((slot, idx) => (
                <div key={idx} className={`p-3 rounded-2xl border text-center ${slot.bg} shadow-2xs`}>
                  <div className="text-xl mb-1">{slot.icon}</div>
                  <span className="text-[10px] font-bold text-slate-500 block">{slot.time}</span>
                  <span className="text-xs font-black text-navy-950 block truncate mt-0.5">{slot.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 1.5: ATTENDANCE REVIEW & CARE ALERTS WATCHLIST */}
      {/* ============================================================== */}
      {(activeTab === 'attendance-overview' || activeTab === 'attendanceOverview') && (
        <StaffAttendanceOverview isNursery={true} />
      )}

      {/* ============================================================== */}
      {/* TAB 2: VISUAL ONE-TAP ATTENDANCE */}
      {/* ============================================================== */}
      {activeTab === 'attendance' && (
        <div className="space-y-6">
          {/* Quick Jump Banner */}
          <div className="bg-gradient-to-r from-amber-400/20 via-orange-400/20 to-rose-400/20 border-2 border-amber-400 rounded-3xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-xl shadow-xs">
                🚨
              </div>
              <div>
                <div className="text-xs font-black text-amber-950 flex items-center gap-2">
                  <span>Toddler Attendance & Care Watchlist</span>
                  <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-black uppercase">
                    Care Alert
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 font-medium">
                  Review toddlers with low attendance (&lt; 75%) and send care check-in notes to parents.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('attendance-overview')}
              className="px-4 py-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs shadow-xs whitespace-nowrap self-start sm:self-center transition-all"
            >
              Open Care Watchlist →
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('section')}
                className="flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-black transition-all border border-amber-300 shadow-2xs self-start"
              >
                <span>← Back</span>
              </button>
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-900 border border-emerald-300">
                    One-Tap Visual Roll Call
                  </span>
                  <span className="text-xs text-slate-400">• Real-Time Parent Alerts</span>
                </div>
                <h2 className="text-lg font-black text-navy-950">
                  Sunshine Room Toddler Attendance ({classStudents.length} Little Learners)
                </h2>
                <p className="text-xs text-slate-600">
                  Defaulted to Present (Green glow). Tap any child's card to flip to Absent (Coral) with a playful bounce. Instantly sends live arrival / absence alerts to parents.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
              <span className="px-3 py-1.5 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-950 font-black text-xs">
                ☀️ {presentCount} Present
              </span>
              <span className="px-3 py-1.5 rounded-2xl bg-rose-100 border border-rose-300 text-rose-950 font-black text-xs">
                🏠 {absentCount} Absent
              </span>
              <button
                type="button"
                onClick={() => submitClassAttendance('class-nursery-sunshine')}
                className="px-4 py-1.5 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white font-black text-xs shadow-xs transition-transform active:scale-95 flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Submit Roll Call</span>
              </button>
            </div>
          </div>

          {/* Sunshine Room Attendance Metrics Strip */}
          {(() => {
            const todayPct = classStudents.length > 0 ? ((presentCount / classStudents.length) * 100).toFixed(1) : '100.0';
            const roomCumulative = classStudents.length > 0
              ? (classStudents.reduce((acc, s) => acc + (s.attendancePct || 92), 0) / classStudents.length).toFixed(1)
              : '93.5';
            const submission = state.classSubmissions?.['class-nursery-sunshine'];
            const isSubmitted = Boolean(submission?.submitted);

            return (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white p-4 rounded-3xl border-2 border-amber-200 shadow-xs">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-800">Sunshine Strength</span>
                  <div className="text-2xl font-black text-navy-950 mt-1">{classStudents.length} Toddlers</div>
                  <p className="text-[11px] text-slate-500 font-medium mt-0.5">Sunshine Room (Nursery)</p>
                </div>

                <div className="bg-white p-4 rounded-3xl border-2 border-emerald-200 shadow-xs">
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800">Today's Attended %</span>
                  <div className="text-2xl font-black text-emerald-700 mt-1">{todayPct}%</div>
                  <p className="text-[11px] text-emerald-700 font-bold mt-0.5">{presentCount} in morning circle</p>
                </div>

                <div className="bg-white p-4 rounded-3xl border-2 border-sky-200 shadow-xs">
                  <span className="text-[10px] font-black uppercase tracking-wider text-sky-800">Room Cumulative %</span>
                  <div className="text-2xl font-black text-sky-900 mt-1">{roomCumulative}%</div>
                  <p className="text-[11px] text-slate-500 font-medium mt-0.5">Term developmental play</p>
                </div>

                <div className="bg-white p-4 rounded-3xl border-2 border-purple-200 shadow-xs">
                  <span className="text-[10px] font-black uppercase tracking-wider text-purple-800">Roll Call Sync</span>
                  <div className="mt-1">
                    {isSubmitted ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
                        <span>✓ Submitted ({submission.submittedAt})</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-100 text-amber-800 border border-amber-300">
                        <span>⏳ Pending Sync</span>
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium mt-1">Synced to Principal desk</p>
                </div>
              </div>
            );
          })()}

          {/* Cheerful Avatar Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {classStudents.map((child) => {
              const isPresent = child.status === 'Present';
              const pct = child.attendancePct !== undefined ? child.attendancePct : 92;
              const isCritical = pct < 75;

              return (
                <div
                  key={child.id}
                  onClick={() => {
                    const newStatus = isPresent ? 'Absent' : 'Present';
                    toggleStudentAttendance(
                      child.id,
                      newStatus,
                      newStatus === 'Absent' ? 'Marked Absent by Teacher' : ''
                    );
                  }}
                  className={`cursor-pointer rounded-3xl p-5 border-2 transition-all transform active:scale-95 hover:-translate-y-1 select-none relative overflow-hidden ${
                    isPresent
                      ? 'bg-gradient-to-br from-white via-emerald-50/40 to-emerald-100/30 border-emerald-400 shadow-md ring-2 ring-emerald-300/40'
                      : 'bg-gradient-to-br from-white via-rose-50/50 to-rose-100/40 border-rose-300 shadow-sm ring-2 ring-rose-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {/* Avatar */}
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-sm border-2 ${
                        isPresent ? 'bg-amber-100 border-amber-300' : 'bg-slate-100 border-slate-300'
                      }`}>
                        {child.avatar || '🦁'}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 block font-mono">Roll #{child.rollNo}</span>
                        <h4 className="text-base font-black text-navy-950">{child.name}</h4>
                        <span className="text-[11px] text-slate-500 font-medium">Guardian: {child.parentName}</span>
                      </div>
                    </div>

                    {/* Status Pill */}
                    <span className={`px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1 ${
                      isPresent
                        ? 'bg-emerald-500 text-white shadow-xs'
                        : 'bg-rose-500 text-white shadow-xs'
                    }`}>
                      {isPresent ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                      <span>{isPresent ? 'Present' : 'Absent'}</span>
                    </span>
                  </div>

                  {/* Attendance Stats Strip */}
                  <div className="mt-3.5 p-2 rounded-2xl bg-white/90 border border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-bold">
                      Attended: <strong className="text-navy-950">{child.daysPresent || 92}/{child.workingDays || 96} d</strong>
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className={`px-2 py-0.5 rounded-full font-black text-xs ${
                        pct >= 85
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : pct >= 75
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : 'bg-rose-100 text-rose-900 border border-rose-300'
                      }`}>
                        {pct}% Rate
                      </span>
                    </div>
                  </div>

                  {/* Arrival Time & Sub-note */}
                  <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between text-xs font-semibold">
                    <span className={isPresent ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>
                      {isPresent ? `☀️ Arrival: ${child.attendanceTime || '8:45 AM'}` : `🏠 Resting at Home`}
                    </span>
                    {isCritical ? (
                      <span className="text-[10px] font-black text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                        Low Rate
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400 underline">Tap to flip status</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 3: DIARY, CRAFT PHOTOS & DAILY CARE TRACKER */}
      {/* ============================================================== */}
      {activeTab === 'diary' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('section')}
                className="flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-900 text-xs font-black transition-all border border-sky-300 shadow-2xs self-start"
              >
                <span>← Back</span>
              </button>
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-sky-100 text-sky-900 border border-sky-300">
                    Toddler Care & Nutrition Log
                  </span>
                  <span className="text-xs text-slate-400">• Sunshine Room</span>
                </div>
                <h2 className="text-lg font-black text-navy-950">Daily Care Tracker & Activity Photos</h2>
                <p className="text-xs text-slate-600">
                  Tap care indicators for meals, mood, and naps per toddler. Post classroom craft and activity photos directly to the parent gallery.
                </p>
              </div>
            </div>
          </div>

          {/* Section 1: Post Classroom Craft Photo */}
          <div className="bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 rounded-3xl border-2 border-amber-300 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-amber-200">
              <Camera className="w-5 h-5 text-amber-700" />
              <h3 className="text-sm font-black text-navy-950 uppercase tracking-wide">
                Post Class Activity & Craft Photo
              </h3>
            </div>

            <form onSubmit={handlePostCraft} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-black text-slate-800 mb-1">Activity Title</label>
                  <input
                    type="text"
                    value={craftTitle}
                    onChange={(e) => setCraftTitle(e.target.value)}
                    placeholder="e.g. Clay Dough Sculpting 🐛"
                    className="w-full p-2.5 bg-white border-2 border-amber-200 rounded-2xl font-bold text-navy-950"
                    required
                  />
                </div>

                <div>
                  <label className="block font-black text-slate-800 mb-1">Activity Tag</label>
                  <select
                    value={craftTag}
                    onChange={(e) => setCraftTag(e.target.value)}
                    className="w-full p-2.5 bg-white border-2 border-amber-200 rounded-2xl font-bold text-navy-950"
                  >
                    <option value="Finger Painting">Finger Painting</option>
                    <option value="Sensory Play">Sensory Play</option>
                    <option value="Clay Play">Clay Dough Craft</option>
                    <option value="Story Tent">Puppet & Story Tent</option>
                    <option value="Outdoor Games">Outdoor Fun</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-800 mb-1">Encouraging Caption for Parents</label>
                <textarea
                  value={craftCaption}
                  onChange={(e) => setCraftCaption(e.target.value)}
                  rows={2}
                  className="w-full p-2.5 bg-white border-2 border-amber-200 rounded-2xl font-medium text-slate-800"
                  required
                />
              </div>

              {/* Photo Gradient Palette Selector */}
              <div>
                <label className="block font-black text-slate-800 mb-1.5">Art Frame Theme Color</label>
                <div className="flex items-center gap-2">
                  {[
                    { id: 'from-amber-200 via-orange-200 to-rose-200', label: 'Autumn Warmth' },
                    { id: 'from-emerald-200 via-teal-200 to-sky-200', label: 'Mint Garden' },
                    { id: 'from-purple-200 via-pink-200 to-amber-200', label: 'Rainbow Sparkle' },
                    { id: 'from-yellow-200 via-amber-200 to-orange-200', label: 'Sunny Yellow' }
                  ].map((grad) => (
                    <button
                      key={grad.id}
                      type="button"
                      onClick={() => setCraftGradient(grad.id)}
                      className={`px-3 py-1.5 rounded-xl border-2 font-bold text-[11px] bg-gradient-to-r ${grad.id} text-slate-900 transition-all ${
                        craftGradient === grad.id ? 'ring-2 ring-amber-500 scale-105' : 'opacity-70'
                      }`}
                    >
                      {grad.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-black rounded-2xl shadow-md flex items-center gap-2 text-xs transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Publish to Parents Feed</span>
                </button>
              </div>
            </form>
          </div>

          {/* Section 2: Visual Care Tracker Matrix */}
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-black text-navy-950 uppercase tracking-wide">
                Today's Toddler Nutrition & Routine Log
              </h3>
              <span className="text-xs text-slate-400">Click icons to toggle care states</span>
            </div>

            <div className="space-y-3">
              {classStudents.map((child) => {
                const care = child.careTracker || { meal: 'Finished', mood: 'Happy', nap: 'Took Nap' };

                return (
                  <div
                    key={child.id}
                    className="p-4 rounded-2xl border-2 border-slate-200 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    {/* Toddler Info */}
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 border border-amber-300 flex items-center justify-center text-xl font-bold">
                        {child.avatar || '🦁'}
                      </div>
                      <div>
                        <h4 className="font-black text-navy-950 text-sm">{child.name}</h4>
                        <span className="text-[11px] text-slate-500 font-medium">Roll #{child.rollNo} • Water: {care.waterCups || 3} Cups</span>
                      </div>
                    </div>

                    {/* Quick Selectors */}
                    <div className="flex flex-wrap items-center gap-3">
                      {/* 1. Meal / Tiffin */}
                      <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200">
                        <span className="text-[10px] font-bold text-slate-400 px-1">Meal:</span>
                        {[
                          { val: 'Finished', label: 'Finished', icon: '🥣', bg: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
                          { val: 'Half', label: 'Half', icon: '🥪', bg: 'bg-amber-100 text-amber-900 border-amber-300' },
                          { val: 'Untouched', label: 'Untouched', icon: '❌', bg: 'bg-rose-100 text-rose-900 border-rose-300' },
                        ].map((m) => (
                          <button
                            key={m.val}
                            type="button"
                            onClick={() => updateChildCareTracker(child.id, { ...care, meal: m.val })}
                            className={`px-2 py-1 rounded-lg text-xs font-bold border transition-all ${
                              care.meal === m.val ? m.bg + ' shadow-2xs font-black' : 'border-transparent text-slate-500'
                            }`}
                          >
                            <span>{m.icon} {m.label}</span>
                          </button>
                        ))}
                      </div>

                      {/* 2. Mood */}
                      <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200">
                        <span className="text-[10px] font-bold text-slate-400 px-1">Mood:</span>
                        {[
                          { val: 'Happy', label: 'Happy', icon: '😊', bg: 'bg-amber-100 text-amber-900 border-amber-300' },
                          { val: 'Playful', label: 'Playful', icon: '🎨', bg: 'bg-sky-100 text-sky-900 border-sky-300' },
                          { val: 'Sleepy', label: 'Sleepy', icon: '😴', bg: 'bg-purple-100 text-purple-900 border-purple-300' },
                        ].map((md) => (
                          <button
                            key={md.val}
                            type="button"
                            onClick={() => updateChildCareTracker(child.id, { ...care, mood: md.val })}
                            className={`px-2 py-1 rounded-lg text-xs font-bold border transition-all ${
                              care.mood === md.val ? md.bg + ' shadow-2xs font-black' : 'border-transparent text-slate-500'
                            }`}
                          >
                            <span>{md.icon} {md.label}</span>
                          </button>
                        ))}
                      </div>

                      {/* 3. Nap */}
                      <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200">
                        <span className="text-[10px] font-bold text-slate-400 px-1">Nap:</span>
                        {[
                          { val: 'Took Nap', label: 'Took Nap', icon: '💤', bg: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
                          { val: 'Active', label: 'Active', icon: '🏃', bg: 'bg-indigo-100 text-indigo-900 border-indigo-300' },
                        ].map((np) => (
                          <button
                            key={np.val}
                            type="button"
                            onClick={() => updateChildCareTracker(child.id, { ...care, nap: np.val })}
                            className={`px-2 py-1 rounded-lg text-xs font-bold border transition-all ${
                              care.nap === np.val ? np.bg + ' shadow-2xs font-black' : 'border-transparent text-slate-500'
                            }`}
                          >
                            <span>{np.icon} {np.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 4: STICKER & MILESTONE BOARD (NO NUMERIC MARKS) */}
      {/* ============================================================== */}
      {activeTab === 'reportCard' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('section')}
                className="flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-purple-100 hover:bg-purple-200 text-purple-900 text-xs font-black transition-all border border-purple-300 shadow-2xs self-start"
              >
                <span>← Back</span>
              </button>
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-purple-100 text-purple-900 border border-purple-300">
                    Early Childhood Milestones
                  </span>
                  <span className="text-xs text-slate-400">• Non-Competitive Sticker Badges</span>
                </div>
                <h2 className="text-lg font-black text-navy-950">
                  Sticker Milestone Board — Sunshine Room
                </h2>
                <p className="text-xs text-slate-600">
                  Early childhood growth is celebrated through encouragement! Award cute badges across rhymes, sharing, colors, motor agility, and tidiness.
                </p>
              </div>
            </div>

            {/* Child Selector */}
            <div className="flex items-center gap-2 self-start">
              <span className="text-xs font-black text-slate-700">Select Toddler:</span>
              <select
                value={selectedChildForMilestone}
                onChange={(e) => setSelectedChildForMilestone(e.target.value)}
                className="bg-white border-2 border-amber-300 text-xs font-black rounded-2xl px-3.5 py-2 text-navy-950 focus:ring-2 focus:ring-amber-400"
              >
                {classStudents.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.avatar} {c.name} (Roll #{c.rollNo})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Award Sticker Form & Presets */}
          <div className="bg-gradient-to-br from-amber-50 via-yellow-50 to-pink-50 rounded-3xl border-2 border-amber-300 p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-amber-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-600 animate-spin" />
                <h3 className="text-sm font-black text-navy-950 uppercase tracking-wide">
                  Award Milestone Sticker to {activeMilestoneChild.name}
                </h3>
              </div>
              <span className="text-xs font-black text-amber-900 bg-amber-200/80 px-3 py-1 rounded-full border border-amber-300">
                Zero Numeric Stress ⭐
              </span>
            </div>

            {/* Preset Sticker Badges */}
            <div>
              <span className="text-xs font-black text-slate-700 block mb-2">Tap a Milestone Preset:</span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {milestonePresets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handlePresetSelect(preset)}
                    className={`p-3 rounded-2xl border-2 text-center transition-all ${
                      milestoneLabel === preset.label
                        ? 'bg-amber-400 text-amber-950 border-amber-500 shadow-md scale-105 font-black'
                        : 'bg-white hover:bg-amber-100/50 text-slate-800 border-amber-200 font-bold'
                    }`}
                  >
                    <div className="text-2xl mb-1">{preset.sticker}</div>
                    <span className="text-xs block leading-tight">{preset.label}</span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">{preset.category}</span>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleAwardSticker} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-black text-slate-800 mb-1">Category</label>
                  <input
                    type="text"
                    value={milestoneCategory}
                    onChange={(e) => setMilestoneCategory(e.target.value)}
                    className="w-full p-2.5 bg-white border-2 border-amber-200 rounded-2xl font-bold text-navy-950"
                    required
                  />
                </div>

                <div>
                  <label className="block font-black text-slate-800 mb-1">Badge Title</label>
                  <input
                    type="text"
                    value={milestoneLabel}
                    onChange={(e) => setMilestoneLabel(e.target.value)}
                    className="w-full p-2.5 bg-white border-2 border-amber-200 rounded-2xl font-bold text-navy-950"
                    required
                  />
                </div>

                <div>
                  <label className="block font-black text-slate-800 mb-1">Sticker Emoji</label>
                  <select
                    value={milestoneSticker}
                    onChange={(e) => setMilestoneSticker(e.target.value)}
                    className="w-full p-2.5 bg-white border-2 border-amber-200 rounded-2xl font-bold text-navy-950"
                  >
                    <option value="⭐">⭐ Golden Star</option>
                    <option value="🎨">🎨 Color Wizard</option>
                    <option value="🤝">🤝 Sharing Buddy</option>
                    <option value="🚀">🚀 Active Rocket</option>
                    <option value="✨">✨ Sparkle Tidy</option>
                    <option value="🏆">🏆 Little Champion</option>
                    <option value="🌈">🌈 Rainbow Smile</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-800 mb-1">Teacher Encouraging Remark</label>
                <textarea
                  value={milestoneRemark}
                  onChange={(e) => setMilestoneRemark(e.target.value)}
                  rows={2}
                  className="w-full p-2.5 bg-white border-2 border-amber-200 rounded-2xl font-medium text-slate-800"
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-slate-500 text-[11px] font-medium">
                  Sticker immediately synchronizes to {activeMilestoneChild.name}'s Parent Certificate.
                </span>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-2xl shadow-md flex items-center gap-2 text-xs transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-purple-200" />
                  <span>Award Sticker to {activeMilestoneChild.name}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Already Earned Badges Board */}
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-black text-navy-950 uppercase tracking-wide flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Earned Milestone Badges — {activeMilestoneChild.name}</span>
            </h3>

            {(activeMilestoneChild.milestones || []).length === 0 ? (
              <p className="text-xs text-slate-400 italic">No stickers awarded yet. Award the first one above!</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {(activeMilestoneChild.milestones || []).map((m, idx) => (
                  <div
                    key={m.id || idx}
                    className="p-4 rounded-2xl border-2 border-amber-200 bg-amber-50/40 space-y-1.5 text-xs relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{m.sticker}</span>
                        <div>
                          <span className="font-black text-navy-950 text-sm block">{m.label}</span>
                          <span className="text-[10px] text-amber-800 font-bold block">{m.category}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 font-mono">{m.date}</span>
                    </div>
                    <p className="text-slate-600 text-[11px] leading-relaxed bg-white/80 p-2 rounded-xl border border-amber-100">
                      "{m.remark}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 5: MY TIMETABLE (PERSONAL NURSERY ROSTER ONLY) */}
      {/* ============================================================== */}
      {activeTab === 'timetable' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('section')}
                className="flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-black transition-all border border-amber-300 shadow-2xs self-start"
              >
                <span>← Back</span>
              </button>
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-900 border border-amber-300">
                    Individual Early Educator Schedule
                  </span>
                  <span className="text-xs text-slate-400">• Sunshine Room</span>
                </div>
                <h2 className="text-lg font-black text-navy-950">
                  Ms. Ananya Roy — Personal Nursery Schedule
                </h2>
                <p className="text-xs text-slate-600">
                  Exclusively displays your daily play-based blocks: Circle Time, Rhymes, Fruit Break, Finger Painting, Outdoor Fun, and Story Tent.
                </p>
              </div>
            </div>

            <span className="px-3.5 py-1.5 rounded-2xl bg-amber-100 border border-amber-300 text-amber-950 font-black text-xs">
              8 Activity Blocks / Day
            </span>
          </div>

          <div className="bg-white rounded-3xl border-2 border-amber-200 shadow-sm overflow-hidden">
            <div className="p-4 bg-amber-50/80 border-b border-amber-200 flex items-center justify-between text-xs">
              <span className="font-black text-amber-950">
                Weekly Play-Based Schedule (Monday to Friday)
              </span>
              <span className="text-slate-500 font-bold">Sunshine Room • Ages 3–4</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 text-slate-500 uppercase font-extrabold text-[10px] border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4 w-28">Day</th>
                    {(timetableData['staff-ananya']?.periods || ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8']).map((p, idx) => (
                      <th key={idx} className="py-3 px-2 text-center whitespace-nowrap">{p}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-bold">
                  {(timetableData['staff-ananya']?.days || []).map((row, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/40 transition-colors">
                      <td className="py-3.5 px-4 font-black text-navy-950 whitespace-nowrap bg-slate-50/40">
                        {row.day}
                      </td>
                      {row.schedule.map((slot, sIdx) => (
                        <td key={sIdx} className="p-1.5 text-center">
                          <div className="p-2 rounded-xl border text-[11px] leading-tight bg-gradient-to-br from-amber-50 to-orange-50/40 border-amber-200 text-amber-950 shadow-2xs font-extrabold">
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
      {/* TAB 6: SECTION APPROVALS */}
      {/* ============================================================== */}
      {activeTab === 'approvals' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('section')}
                className="flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-900 text-xs font-black transition-all border border-sky-300 shadow-2xs self-start"
              >
                <span>← Back</span>
              </button>
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-sky-100 text-sky-900 border border-sky-300">
                    Sunshine Room Approvals
                  </span>
                  <span className="text-xs text-slate-400">• Toddler Care Notes</span>
                </div>
                <h2 className="text-lg font-black text-navy-950">
                  Parent Notes, Dietary Allergic Alerts & Leave Requests
                </h2>
                <p className="text-xs text-slate-600">
                  Review and approve dietary preferences, sick rest notes, and 1-day authorized pickup passes.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3.5">
            {(state.approvals || [])
              .filter((appr) => appr.className === currentClass.name || appr.wing === 'WING_NURSERY')
              .map((appr) => {
                const isPending = appr.status === 'Pending';
                const isApproved = appr.status === 'Approved';

                return (
                  <div
                    key={appr.id}
                    className="bg-white rounded-3xl border-2 border-amber-200 p-5 shadow-sm space-y-2 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-navy-950 text-sm">{appr.studentName}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-900 border border-amber-300">
                            {appr.type}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">Submitted by: {appr.submittedBy} • Date: {appr.date}</p>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                          isPending
                            ? 'bg-amber-100 text-amber-800'
                            : isApproved
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        Status: {appr.status}
                      </span>
                    </div>

                    <p className="text-slate-700 bg-amber-50/50 p-3 rounded-2xl border border-amber-100 leading-relaxed font-medium">
                      "{appr.reason}"
                    </p>

                    {appr.reviewerNote && (
                      <div className="text-[11px] text-emerald-800 bg-emerald-50 p-2 rounded-xl border border-emerald-200 font-bold">
                        Decision Note: {appr.reviewerNote}
                      </div>
                    )}

                    {isPending && (
                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => resolveApproval(appr.id, 'Approved', 'Noted and acknowledged by Sunshine Room teacher.')}
                          className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-xs transition-colors"
                        >
                          Acknowledge Note
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </div>
      )}

    </div>
  );
};
