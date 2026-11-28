import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { NurseryStaffView } from './NurseryStaffView';
import { StaffAttendanceOverview } from '../attendance/StaffAttendanceOverview';
import { StaffStudentOverview } from './StaffStudentOverview';
import { AnimatedCounter } from '../common/AnimatedCounter';
import { ModuleHeader } from '../common/ModuleHeader';
import { WorkspaceCardGrid } from '../common/WorkspaceCardGrid';
import {
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  BookOpen,
  FileSpreadsheet,
  Calendar,
  CheckSquare,
  Sparkles,
  Paperclip,
  Send,
  AlertCircle,
  ChevronRight,
  Filter,
  Check,
  X,
  FileText,
  UploadCloud,
  Award,
  Megaphone,
  Bell,
  ClipboardCheck,
  AlertTriangle
} from 'lucide-react';

export const StaffDashboard = ({ activeTab: propTab, setActiveTab: propSetTab }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const rawTab = location.pathname.split('/')[2] || 'section';
  const routeTab = rawTab === 'report-card' ? 'reportCard' : rawTab;
  const activeTab = propTab || routeTab;
  const setActiveTab = propSetTab || ((tab) => navigate(`/staff/${tab === 'reportCard' ? 'report-card' : tab}`));

  const {
    currentSession,
    state,
    staffSelectedClass,
    setStaffSelectedClass,
    toggleStudentAttendance,
    updatePeriodAttendance,
    submitClassAttendance,
    addDiaryPost,
    saveAndPublishReportCard,
    resolveApproval,
    timetableData,
    updateChildCareTracker,
    awardMilestoneSticker,
    addNurseryCraftPhoto,
    showToast,
  } = useApp();

  const isNursery = currentSession?.assignedScope?.wing === 'WING_NURSERY' || staffSelectedClass === 'class-nursery-sunshine';
  const isWing17 = !isNursery && (currentSession?.assignedScope?.wing === 'WING_1_7' || staffSelectedClass === 'class-3-a');
  const isWing810 = !isNursery && !isWing17;

  // Selected class logic
  const currentClassId = isNursery ? 'class-nursery-sunshine' : isWing17 ? 'class-3-a' : staffSelectedClass;
  const currentClass = (state.classes || []).find((c) => c.id === currentClassId) || (state.classes || [])[0] || { name: 'Nursery – Sunshine', id: 'class-nursery-sunshine', wing: 'WING_NURSERY' };
  const classStudents = (state.students || []).filter((s) => s.classId === currentClassId);

  // Wing 8-10 Period Selector
  const [selectedPeriod, setSelectedPeriod] = useState('Period 2 (Science)');
  const [electiveFilter, setElectiveFilter] = useState('ALL'); // ALL | Computer Applications | Sanskrit

  // Staff Announcements state & filtering (NOT shown for Nursery staff)
  const [staffAnnFilter, setStaffAnnFilter] = useState('ALL'); // ALL | STAFF_ONLY | WING
  const relevantAnnouncements = (state.announcements || []).filter((ann) => {
    if (isNursery) return false; // Strict Constraint: No Announcements Tab/Feed in Nursery Staff
    if (ann.targetAudience === 'All' || ann.targetAudience === 'Staff Only') return true;
    if (isWing17 && ann.targetAudience === 'Classes 1-7') return true;
    if (!isWing17 && ann.targetAudience === 'Classes 8-10') return true;
    return false;
  });

  // Nursery Specific State
  const [nurseryCraftTitle, setNurseryCraftTitle] = useState('Autumn Leaf Handprint Art 🍁');
  const [nurseryCraftCaption, setNurseryCraftCaption] = useState('Toddlers made colorful autumn leaf silhouettes using sponge stamps and finger paints.');
  const [nurseryCraftTag, setNurseryCraftTag] = useState('Finger Painting');
  const [nurserySelectedChild, setNurserySelectedChild] = useState('std-nur-1');
  const [nurseryCategory, setNurseryCategory] = useState('Rhymes & Songs');
  const [nurserySticker, setNurserySticker] = useState('⭐');
  const [nurseryLabel, setNurseryLabel] = useState('Little Songbird');
  const [nurseryRemark, setNurseryRemark] = useState('Recited "Twinkle Star" with cute actions during morning circle time!');
  const [nurseryCelebration, setNurseryCelebration] = useState(false);

  // Diary Form State
  const [diaryTitle, setDiaryTitle] = useState('');
  const [diarySubject, setDiarySubject] = useState(isWing17 ? 'Environmental Studies (EVS)' : 'Science');
  const [diaryDesc, setDiaryDesc] = useState('');
  const [diaryDueDate, setDiaryDueDate] = useState('24 Nov 2026');
  const [mockAttachment, setMockAttachment] = useState(true);

  // Report Card Selected Student & Editing State
  const [selectedStudentForReport, setSelectedStudentForReport] = useState(classStudents[0]?.id || 'std-3a-1');

  // Grade-only state for Wing 1-7
  const [wing17Grades, setWing17Grades] = useState({
    'English': 'A+',
    'Hindi': 'A',
    'Mathematics': 'A+',
    'Environmental Studies (EVS)': 'A',
    'Art & Craft': 'A+',
    'Physical Education': 'A',
  });
  const [wing17Remark, setWing17Remark] = useState('Outstanding academic curiosity and consistent engagement in class activities.');

  // Numeric marks state for Wing 8-10 (Theory 80 + Practical 20)
  const [wing810Marks, setWing810Marks] = useState({
    'Science': { theory: 76, practical: 19 },
    'Mathematics': { theory: 78, practical: 20 },
    'English': { theory: 72, practical: 19 },
    'Social Science': { theory: 70, practical: 18 },
    'Computer Applications': { theory: 75, practical: 20 },
  });

  // Calculate High School totals
  const computeBoardGrade = (total) => {
    if (total >= 91) return 'A1';
    if (total >= 81) return 'A2';
    if (total >= 71) return 'B1';
    if (total >= 61) return 'B2';
    if (total >= 51) return 'C1';
    return 'C2';
  };

  const handlePublishReportCard = (e) => {
    e.preventDefault();
    if (isWing17) {
      saveAndPublishReportCard(selectedStudentForReport, {
        grades: wing17Grades,
        classTeacherRemark: wing17Remark,
        coScholastic: {
          'Curiosity & Inquiry': 'Outstanding',
          'Discipline & Politeness': 'Excellent',
          'Teamwork & Sharing': 'Outstanding',
        },
      });
    } else {
      const subjectArray = Object.keys(wing810Marks).map((subj) => {
        const item = wing810Marks[subj];
        const tot = Number(item.theory) + Number(item.practical);
        return {
          subject: subj,
          theory: Number(item.theory),
          practical: Number(item.practical),
          total: tot,
          percentage: tot,
          grade: computeBoardGrade(tot),
        };
      });
      const grandTot = subjectArray.reduce((acc, s) => acc + s.total, 0);
      const overallPct = (grandTot / subjectArray.length).toFixed(1);

      saveAndPublishReportCard(selectedStudentForReport, {
        subjects: subjectArray,
        grandTotal: grandTot,
        overallPercentage: Number(overallPct),
        boardGrade: computeBoardGrade(Number(overallPct)),
        remarks: 'Excellent comprehension of experimental lab work and theoretical reasoning.',
      });
    }
  };

  // Nursery Early Childhood Specialist View
  if (isNursery) {
    if (activeTab === 'students') {
      return (
        <StaffStudentOverview isNursery={true} onBackToOverview={() => setActiveTab('section')} />
      );
    }
    return (
      <NurseryStaffView
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentClass={currentClass}
        classStudents={classStudents}
        state={state}
        updateChildCareTracker={updateChildCareTracker}
        awardMilestoneSticker={awardMilestoneSticker}
        addNurseryCraftPhoto={addNurseryCraftPhoto}
        toggleStudentAttendance={toggleStudentAttendance}
        resolveApproval={resolveApproval}
        timetableData={timetableData}
        showToast={showToast}
      />
    );
  }

  return (
    <div className="space-y-6">

      {/* Top Banner / Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold ${isWing17
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-sky-50 text-sky-800 border border-sky-200'
                }`}
            >
              {isWing17 ? 'Primary Wing (Classes 1–7)' : 'High School Wing (Classes 8–10)'}
            </span>
            <span className="text-xs text-slate-400">• Faculty Console</span>
          </div>
          <h2 className="text-lg font-extrabold text-navy-900">
            {isWing17 ? 'Mrs. Priya Sharma — Class 3-A Homeroom Teacher' : 'Mr. Rajesh Kumar — Science Subject Specialist'}
          </h2>
          <p className="text-xs text-slate-500">
            {isWing17
              ? 'Class-teacher centric reporting: Single roll call, daily activity diary, grade-only matrix'
              : 'Subject specialist routing: Period-wise attendance, elective filters, Theory (80) + Practical (20) marks'}
          </p>
        </div>

        {/* Wing 8-10 Class Switcher */}
        {!isWing17 && (
          <div className="flex items-center gap-2 bg-sky-50 p-2 rounded-xl border border-sky-200">
            <span className="text-xs font-bold text-sky-900">Assigned Section:</span>
            <select
              value={staffSelectedClass}
              onChange={(e) => setStaffSelectedClass(e.target.value)}
              className="bg-white border border-sky-300 text-sky-900 text-xs font-bold rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-sky-500"
            >
              <option value="class-8-a">Class 8-A • General Science</option>
              <option value="class-9-b">Class 9-B • Physics & Chemistry</option>
              <option value="class-10-a">Class 10-A • Senior Board Science</option>
            </select>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 1. ASSIGNED SECTION / CLASSES (DEFAULT LANDING) */}
      {/* ============================================================== */}
      {activeTab === 'section' && (
        <div className="space-y-6">

          {/* Highlighted Official Staff & School Circulars Banner */}
          {relevantAnnouncements.length > 0 && (
            <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-blue-500/10 border-2 border-amber-400 rounded-2xl p-5 shadow-sm space-y-3 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-300/60 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
                    <Megaphone className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-extrabold text-navy-950 uppercase tracking-wide">
                        Official Circulars & Priority Staff Notices
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-black uppercase tracking-wider animate-pulse">
                        Highlighted
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 font-medium">
                      Campus administration broadcasts for faculty & {isWing17 ? 'Primary Wing (Classes 1–7)' : 'High School Wing (Classes 8–10)'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('announcements')}
                  className="text-xs font-bold text-amber-900 hover:text-amber-950 bg-amber-200/90 hover:bg-amber-300 px-3 py-1.5 rounded-xl border border-amber-400 flex items-center gap-1.5 transition-colors self-start sm:self-auto shadow-xs"
                >
                  <span>View All Circulars ({relevantAnnouncements.length})</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Highlighted Notices Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {relevantAnnouncements.slice(0, 2).map((ann) => {
                  const isUrgent = ann.priority === 'High' || ann.pinned;
                  return (
                    <div
                      key={ann.id}
                      className={`p-4 rounded-xl border transition-all ${isUrgent
                        ? 'bg-white border-amber-400 shadow-sm border-l-4 border-l-amber-500'
                        : 'bg-white border-blue-200 shadow-xs border-l-4 border-l-blue-600'
                        }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-extrabold text-slate-900 text-xs">{ann.title}</span>
                          {isUrgent && (
                            <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 font-black text-[9px] uppercase tracking-wider">
                              Action Required
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 font-mono whitespace-nowrap">{ann.date}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                        {ann.message}
                      </p>
                      <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-slate-100 text-[10px]">
                        <span className="font-bold text-navy-800 bg-slate-100 px-2 py-0.5 rounded">
                          Audience: {ann.targetAudience}
                        </span>
                        <span className="text-slate-500 font-medium">By: {ann.author}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Section Strength</span>
              <div className="text-3xl font-black text-navy-900 mt-2">
                <AnimatedCounter value={classStudents.length} />
              </div>
              <p className="text-xs text-slate-500 mt-1">Enrolled students in {currentClass.name}</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Today's Present</span>
              <div className="text-3xl font-black text-emerald-600 mt-2">
                <AnimatedCounter value={classStudents.filter((s) => s.status === 'Present').length} />
              </div>
              <p className="text-xs text-slate-500 mt-1">Roll call marked on time</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Pending Leaves</span>
              <div className="text-3xl font-black text-amber-600 mt-2">
                <AnimatedCounter value={state.approvals.filter((a) => a.className === currentClass.name && a.status === 'Pending').length} />
              </div>
              <p className="text-xs text-slate-500 mt-1">Awaiting your approval</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Today's Periods</span>
              <div className="text-3xl font-black text-navy-900 mt-2">
                {isWing17 ? <><AnimatedCounter value={6} /> Periods</> : <><AnimatedCounter value={4} /> Classes</>}
              </div>
              <p className="text-xs text-slate-500 mt-1">{isWing17 ? 'Homeroom + Core Subjects' : 'Labs & Lectures'}</p>
            </div>
          </div>

          {/* ManchesterTech-Inspired Faculty Workspace Grid */}
          <WorkspaceCardGrid
            title="Faculty Class Workspaces"
            subtitle={`Daily teaching routines and academic management for ${currentClass.name}`}
            modules={
              isWing17
                ? [
                    { path: '/staff/students', title: 'Student Directory & 360°', description: 'Holistic student dossiers, CBSE grades, attendance telemetry, and parent contacts', icon: Users, badge: `${classStudents.length} Students`, badgeColor: 'blue' },
                    { path: '/staff/attendance', title: 'Morning Roll Call', description: 'Mark Present, Absent, or Leave for Class 3-A scholars', icon: ClipboardCheck },
                    { path: '/staff/attendance-overview', title: 'Attendance Alerts', description: 'Monitor low attendance (< 75%) and dispatch official parent warnings', icon: AlertTriangle },
                    { path: '/staff/diary', title: 'Homework & Class Diary', description: 'Assign daily homework in Mathematics, EVS, English, and Hindi', icon: BookOpen },
                    { path: '/staff/report-card', title: 'Evaluation Gradebook', description: 'Enter marks and co-scholastic letter grades (A+ to C)', icon: FileSpreadsheet },
                    { path: '/staff/timetable', title: 'Homeroom Timetable', description: 'Class 3-A Room 104 weekly period schedule and substitutions', icon: Clock },
                    { path: '/staff/approvals', title: 'Parent Approvals', description: 'Review absence notes and doctor certificates', icon: CheckSquare },
                    { path: '/staff/announcements', title: 'School Circulars', description: 'Administrative notices and academic advisories', icon: Megaphone },
                  ]
                : [
                    { path: '/staff/students', title: 'Student Directory & 360°', description: 'Holistic student dossiers, CBSE grades, attendance telemetry, and parent contacts', icon: Users, badge: `${classStudents.length} Students`, badgeColor: 'blue' },
                    { path: '/staff/attendance', title: 'Period Roll Call', description: 'Take subject attendance across classes 8-A, 9-B, and 10-A', icon: ClipboardCheck },
                    { path: '/staff/attendance-overview', title: 'Specialist Alerts', description: 'Track chronic absentees across senior teaching sections', icon: AlertTriangle },
                    { path: '/staff/diary', title: 'Homework Composer', description: 'Post physics lab reports, chemistry assignments, and problem sets', icon: BookOpen },
                    { path: '/staff/report-card', title: 'CBSE Marks Matrix', description: 'Enter theory marks (80) and practical lab scores (20)', icon: FileSpreadsheet },
                    { path: '/staff/timetable', title: 'Master Timetable', description: 'Physics lectures, lab practical slots, and substitution periods', icon: Clock },
                    { path: '/staff/approvals', title: 'Duty Leave Reviews', description: 'Review science tournament requests and student applications', icon: CheckSquare },
                    { path: '/staff/announcements', title: 'Faculty Notices', description: 'Read circulars and syllabus audit advisories', icon: Megaphone },
                  ]
            }
          />

          {/* Today's Schedule Overview (Perspective Subjects) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Today's Teaching Schedule (Friday) — Perspective Subject Slots
                </h3>
                <p className="text-xs text-slate-500">
                  {isWing17
                    ? 'Mrs. Priya Sharma: English, Mathematics, EVS & Homeroom review'
                    : 'Mr. Rajesh Kumar: Science lectures & Physics/Chemistry lab blocks'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('timetable')}
                className="text-xs font-bold text-navy-700 hover:underline flex items-center gap-1"
              >
                <span>Full Weekly Schedule</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {(isWing17 ? [
                { p: 'P1', time: '8:15', subj: 'Class 3-A (English)', room: 'Room 104', type: 'subject' },
                { p: 'P2', time: '9:00', subj: 'Class 3-A (Maths)', room: 'Room 104', type: 'subject' },
                { p: 'P3', time: '10:00', subj: 'Free / Planning (Hindi Slot)', room: 'Staff Room', type: 'free' },
                { p: 'P4', time: '10:45', subj: 'Class 3-A (EVS)', room: 'Room 104', type: 'subject' },
                { p: 'P5', time: '12:15', subj: 'Class 3-A (Value Ed)', room: 'Audio-Visual', type: 'subject' },
                { p: 'P6', time: '1:00', subj: 'Free / Lesson Prep', room: 'Staff Room', type: 'free' },
                { p: 'P7', time: '1:45', subj: 'Activity Club Mentoring', room: 'Activity Rm', type: 'subject' },
                { p: 'P8', time: '2:30', subj: 'Class Teacher Weekly Review', room: 'Room 104', type: 'subject' },
              ] : [
                { p: 'P1', time: '8:15', subj: 'Class 10-A (Physics)', room: 'Physics Lab', type: 'subject' },
                { p: 'P2', time: '9:00', subj: 'Free / Lab Prep Slot', room: 'Science Desk', type: 'free' },
                { p: 'P3', time: '10:00', subj: 'Class 9-B (Chemistry)', room: 'Chem Lab', type: 'subject' },
                { p: 'P4', time: '10:45', subj: 'Class 8-A (Science)', room: 'Room 305', type: 'subject' },
                { p: 'P5', time: '12:15', subj: 'Senior Science Seminar', room: 'AV Hall', type: 'subject' },
                { p: 'P6', time: '1:00', subj: 'Free / Test Evaluation', room: 'Science Desk', type: 'free' },
                { p: 'P7', time: '1:45', subj: 'CBSE Project Viva', room: 'Physics Lab', type: 'subject' },
                { p: 'P8', time: '2:30', subj: 'Senior Assembly Duty', room: 'Ground', type: 'duty' },
              ]).map((slot, idx) => (
                <div key={idx} className={`p-3 rounded-xl border text-center transition-all ${slot.type === 'subject'
                  ? 'bg-blue-50/70 border-blue-200 text-blue-900 shadow-xs'
                  : slot.type === 'duty'
                    ? 'bg-amber-50/70 border-amber-200 text-amber-900 shadow-xs'
                    : 'bg-slate-50 border-dashed border-slate-200 text-slate-400'
                  }`}>
                  <span className="text-[10px] font-bold block opacity-75">{slot.p} • {slot.time}</span>
                  <span className={`text-xs block mt-1 truncate ${slot.type === 'subject' ? 'font-extrabold text-navy-950' : 'font-semibold'}`}>
                    {slot.subj}
                  </span>
                  <span className="text-[10px] block opacity-80 truncate">{slot.room}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 1.4 FACULTY STUDENT DIRECTORY & 360 COMPREHENSIVE PROFILES     */}
      {/* ============================================================== */}
      {activeTab === 'students' && (
        <StaffStudentOverview isNursery={isNursery} />
      )}

      {/* ============================================================== */}
      {/* 1.5 STUDENT ATTENDANCE REVIEW & LOW-ATTENDANCE WATCHLIST */}
      {/* ============================================================== */}
      {(activeTab === 'attendance-overview' || activeTab === 'attendanceOverview') && (
        <StaffAttendanceOverview isNursery={false} />
      )}

      {/* ============================================================== */}
      {/* 2. STUDENT ATTENDANCE TAB */}
      {/* ============================================================== */}
      {activeTab === 'attendance' && (
        <div className="space-y-6">
          {/* Quick link banner to Attendance Deficit Review */}
          <div className="bg-gradient-to-r from-rose-500/10 via-amber-500/10 to-emerald-500/10 border-2 border-rose-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-bold">
                <AlertCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs font-black text-navy-950 flex items-center gap-2">
                  <span>Class Cumulative Attendance & Low-Attendance Watchlist</span>
                  <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-black uppercase">
                    Alerts
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 font-medium">
                  Review students with attendance &lt; 75% in {currentClass.name} and dispatch direct parent warning notices.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('attendance-overview')}
              className="px-4 py-2 rounded-xl bg-navy-900 text-white hover:bg-navy-800 text-xs font-black shadow-xs whitespace-nowrap self-start sm:self-center transition-all"
            >
              Open Deficit Watchlist →
            </button>
          </div>

          <ModuleHeader
            title={`Student Roll Call — ${currentClass.name}`}
            subtitle={
              isWing17
                ? 'Single daily morning roll call. Tapping toggles status.'
                : 'Period-wise roll call with elective enrollment splits.'
            }
            category="Faculty Workspace"
            backPath="/staff/section"
          >
            {/* Wing 8-10 Period Selector & Elective Filter */}
            {!isWing17 && (
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="bg-sky-50 border border-sky-300 text-sky-900 text-xs font-bold rounded-xl px-3 py-1.5 focus:ring-2 focus:ring-sky-500"
                >
                  <option value="Period 1 (Maths)">Period 1 (8:15 AM - Maths)</option>
                  <option value="Period 2 (Science)">Period 2 (9:00 AM - Science)</option>
                  <option value="Period 3 (English)">Period 3 (10:00 AM - English)</option>
                  <option value="Period 4 (Electives)">Period 4 (10:45 AM - Electives Split)</option>
                  <option value="Period 5 (Social Sci)">Period 5 (12:15 PM - Social Sci)</option>
                  <option value="Period 6 (Science Lab)">Period 6 (1:00 PM - Science Lab)</option>
                </select>

                <select
                  value={electiveFilter}
                  onChange={(e) => setElectiveFilter(e.target.value)}
                  className="bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold rounded-xl px-3 py-1.5"
                >
                  <option value="ALL">All Electives</option>
                  <option value="Computer Applications">Computer Applications Roster</option>
                  <option value="Sanskrit">Sanskrit Roster</option>
                </select>
              </div>
            )}
          </ModuleHeader>

          {/* Section Attendance Summary KPIs */}
          {(() => {
            const classPresent = classStudents.filter((s) => s.status === 'Present').length;
            const classAbsent = classStudents.filter((s) => s.status === 'Absent').length;
            const classLeave = classStudents.filter((s) => s.status === 'Leave').length;
            const todayPct = classStudents.length > 0 ? ((classPresent / classStudents.length) * 100).toFixed(1) : '100.0';
            const cumulativeAvg = classStudents.length > 0
              ? (classStudents.reduce((acc, s) => acc + (s.attendancePct || 92), 0) / classStudents.length).toFixed(1)
              : '94.0';

            const submission = state.classSubmissions?.[currentClassId];
            const isSubmitted = Boolean(submission?.submitted);

            return (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Section Strength</span>
                  <div className="text-2xl font-black text-navy-950 mt-1">{classStudents.length} Students</div>
                  <p className="text-[11px] text-slate-500 mt-0.5">{currentClass.name}</p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Present Today</span>
                  <div className="text-2xl font-black text-emerald-600 mt-1">{classPresent}</div>
                  <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">Roll call marked</p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Absent & Leaves</span>
                  <div className="text-2xl font-black text-rose-600 mt-1 flex items-baseline gap-1">
                    <span>{classAbsent}</span>
                    {classLeave > 0 && <span className="text-xs font-semibold text-amber-600">+{classLeave}L</span>}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">Alerts synced live</p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Today's Attended %</span>
                  <div className="text-2xl font-black text-navy-900 mt-1">{todayPct}%</div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full mt-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        parseFloat(todayPct) >= 85 ? 'bg-emerald-500' : parseFloat(todayPct) >= 75 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${todayPct}%` }}
                    />
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs col-span-2 sm:col-span-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Roll Call Status</span>
                  <div className="mt-1">
                    {isSubmitted ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Submitted</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black bg-amber-100 text-amber-800 border border-amber-300">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        <span>Pending</span>
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">Cumul. Avg: <strong className="text-navy-900">{cumulativeAvg}%</strong></p>
                </div>
              </div>
            );
          })()}

          {/* Roster Cards / Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700">
                {currentClass.name} Roster ({classStudents.length} Students) • Individual Attended Percentage
              </span>
              <span className="text-[11px] text-slate-500">
                Tap button to toggle: Present (P) / Absent (A) / Leave (L)
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {classStudents
                .filter((std) => {
                  if (electiveFilter === 'ALL' || !std.elective) return true;
                  return std.elective === electiveFilter;
                })
                .map((std) => {
                  const isPresent = std.status === 'Present';
                  const isAbsent = std.status === 'Absent';
                  const isLeave = std.status === 'Leave';
                  const pct = std.attendancePct !== undefined ? std.attendancePct : 90;

                  return (
                    <div
                      key={std.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-slate-400 w-8">
                          #{std.rollNo}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-extrabold text-navy-900">{std.name}</span>
                            {std.elective && (
                              <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                                {std.elective}
                              </span>
                            )}
                            {std.lastNoticeSent && (
                              <span className="text-[9px] bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded-full border border-rose-300">
                                Notice Sent ({std.lastNoticeSent})
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                            <span>Guardian: {std.parentName} ({std.parentPhone})</span>
                            <span>•</span>
                            <span>Attended: <strong className="text-slate-800">{std.daysPresent || 92}/{std.workingDays || 96} days</strong></span>
                          </div>
                          {isAbsent && std.absentReason && (
                            <span className="text-[11px] text-rose-600 font-semibold block mt-0.5">
                              Absence Note: {std.absentReason}
                            </span>
                          )}
                          {isLeave && (
                            <span className="text-[11px] text-amber-700 font-medium bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 block mt-0.5">
                              Approved Leave Active
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Right: Attended % and Toggle Buttons */}
                      <div className="flex items-center justify-between sm:justify-end gap-3 self-end sm:self-center">
                        <div className="text-right">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-black ${
                              pct >= 85
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                : pct >= 75
                                ? 'bg-amber-100 text-amber-800 border border-amber-300'
                                : 'bg-rose-100 text-rose-800 border border-rose-300'
                            }`}
                          >
                            {pct}%
                          </span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">Attended Rate</span>
                        </div>

                        {/* Attendance Toggle Buttons */}
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleStudentAttendance(std.id, 'Present')}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
                              isPresent
                                ? 'bg-emerald-600 text-white shadow-xs'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>P</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleStudentAttendance(std.id, 'Absent', 'Marked absent by teacher')}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
                              isAbsent
                                ? 'bg-rose-600 text-white shadow-xs'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>A</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleStudentAttendance(std.id, 'Leave', 'Duty/Medical leave')}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
                              isLeave
                                ? 'bg-amber-500 text-white shadow-xs'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            <span>Leave</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>

            {/* Bottom Submit Attendance Button */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-slate-500">
                Clicking <strong>Submit Attendance</strong> updates Admin KPIs and immediately alerts parents of absent students.
              </div>
              <button
                type="button"
                onClick={() => submitClassAttendance(currentClassId, selectedPeriod)}
                className="px-6 py-2.5 bg-navy-700 hover:bg-navy-800 text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-2 self-end sm:self-auto transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Submit Attendance for {currentClass.name}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 3. DIARY & HOMEWORK TAB */}
      {/* ============================================================== */}
      {activeTab === 'diary' && (
        <div className="space-y-6">
          <ModuleHeader
            title={`Homework & Class Diary — ${currentClass.name}`}
            subtitle="Post daily homework or classwork. Updates are instantly published to the Parent's Diary view"
            category="Faculty Workspace"
            backPath="/staff/section"
          />

          {/* Composer Form Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy-800 mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <span>Create Daily Diary Post</span>
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!diaryTitle || !diaryDesc) return;
                addDiaryPost({
                  classId: currentClassId,
                  title: diaryTitle,
                  subject: diarySubject,
                  description: diaryDesc,
                  dueDate: diaryDueDate,
                  attachmentName: mockAttachment ? `${diarySubject.replace(/\s+/g, '_')}_Assignment.pdf` : '',
                });
                setDiaryTitle('');
                setDiaryDesc('');
              }}
              className="space-y-4 text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">Homework / Diary Title</label>
                <input
                  type="text"
                  value={diaryTitle}
                  onChange={(e) => setDiaryTitle(e.target.value)}
                  placeholder="e.g. Chapter 4 Practice Problems & Diagram Sketch"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-navy-700/20 font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Subject</label>
                  {isWing17 ? (
                    <select
                      value={diarySubject}
                      onChange={(e) => setDiarySubject(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white font-bold"
                    >
                      <option value="English">English</option>
                      <option value="Hindi">Hindi</option>
                      <option value="Mathematics">Mathematics</option>
                      <option value="Environmental Studies (EVS)">Environmental Studies (EVS)</option>
                      <option value="Art & Craft">Art & Craft</option>
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={diarySubject}
                      readOnly
                      className="w-full px-3 py-2 border border-slate-200 bg-slate-100 rounded-xl font-bold text-navy-900 cursor-not-allowed"
                    />
                  )}
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Submission Due Date</label>
                  <input
                    type="text"
                    value={diaryDueDate}
                    onChange={(e) => setDiaryDueDate(e.target.value)}
                    placeholder="e.g. 24 Nov 2026"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Instructions & Description</label>
                <textarea
                  value={diaryDesc}
                  onChange={(e) => setDiaryDesc(e.target.value)}
                  rows={3}
                  placeholder="Provide detailed instructions for students and parents..."
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-navy-700/20 font-medium"
                  required
                />
              </div>

              {/* Mock Attachment Toggle */}
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setMockAttachment(!mockAttachment)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-all ${mockAttachment
                    ? 'bg-blue-50 border-blue-300 text-blue-800'
                    : 'bg-slate-50 border-slate-200 text-slate-500'
                    }`}
                >
                  <Paperclip className="w-3.5 h-3.5" />
                  <span>{mockAttachment ? 'Attachment Attached: Worksheet.pdf' : 'Attach Photo/Worksheet'}</span>
                </button>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-navy-700 hover:bg-navy-800 text-white rounded-xl font-bold shadow-md flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publish to Class Feed</span>
                </button>
              </div>
            </form>
          </div>

          {/* Section Feed List */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Existing Posts for {currentClass.name}
            </h3>
            {state.diaryPosts
              .filter((p) => p.classId === currentClassId)
              .map((post) => (
                <div key={post.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-navy-900 text-sm">{post.title}</span>
                        <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-bold text-[10px]">
                          {post.subject}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">Due: {post.dueDate} • Posted by {post.postedBy}</p>
                    </div>
                    <span className="text-[11px] text-slate-400">{post.date}</span>
                  </div>

                  <p className="text-slate-600 leading-relaxed">{post.description}</p>

                  {post.hasAttachment && (
                    <div className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg border border-slate-200 text-[11px] text-slate-700">
                      <Paperclip className="w-3.5 h-3.5 text-blue-600" />
                      <span>{post.attachmentName || 'Assignment_Resource.pdf'}</span>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 4. REPORT CARD TAB */}
      {/* ============================================================== */}
      {activeTab === 'reportCard' && (
        <div className="space-y-6">
          <ModuleHeader
            title="Term Evaluation & CBSE Report Card Gradebook"
            subtitle={
              isWing17
                ? 'Wing 1–7: Grade-only matrix (A+, A, B+, B, C) + Co-scholastic indicators + Remarks'
                : 'Wing 8–10: Numeric entry with Theory (80) + Practical/Internal (20), auto-calculating Percentage & Board Grade'
            }
            category="Faculty Workspace"
            backPath="/staff/section"
          >
            {/* Student Picker */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600">Select Student:</span>
              <select
                value={selectedStudentForReport}
                onChange={(e) => setSelectedStudentForReport(e.target.value)}
                className="bg-white border border-slate-300 text-xs font-bold rounded-xl px-3 py-1.5 focus:ring-2 focus:ring-navy-700/20"
              >
                {classStudents.map((s) => (
                  <option key={s.id} value={s.id}>
                    Roll #{s.rollNo} — {s.name}
                  </option>
                ))}
              </select>
            </div>
          </ModuleHeader>

          {/* Evaluation Matrix Form */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
              <div>
                <h3 className="text-sm font-extrabold text-navy-900">
                  Assessment Entry Sheet: {classStudents.find((s) => s.id === selectedStudentForReport)?.name}
                </h3>
                <p className="text-xs text-slate-500">
                  {currentClass.name} • {isWing17 ? 'Primary Wing Grading Policy' : 'CBSE Secondary Grading Standard'}
                </p>
              </div>
              <span className="px-3 py-1 bg-blue-50 text-blue-800 rounded-full text-xs font-bold">
                Term 1 Examination
              </span>
            </div>

            <form onSubmit={handlePublishReportCard} className="space-y-6">
              {/* Form Option 1: Wing 1-7 Grade-Only Dropdown Matrix */}
              {isWing17 ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {['English', 'Hindi', 'Mathematics', 'Environmental Studies (EVS)', 'Art & Craft', 'Physical Education'].map((subject) => (
                      <div key={subject} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                        <label className="block text-xs font-bold text-slate-800 mb-1.5">{subject}</label>
                        <select
                          value={wing17Grades[subject] || 'A'}
                          onChange={(e) => setWing17Grades({ ...wing17Grades, [subject]: e.target.value })}
                          className="w-full p-2 text-xs font-extrabold bg-white border border-slate-300 rounded-lg text-navy-900"
                        >
                          <option value="A+">A+ (Outstanding)</option>
                          <option value="A">A (Excellent)</option>
                          <option value="B+">B+ (Very Good)</option>
                          <option value="B">B (Good)</option>
                          <option value="C">C (Needs Improvement)</option>
                        </select>
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1.5">
                      Class Teacher Developmental Remark
                    </label>
                    <select
                      value={wing17Remark}
                      onChange={(e) => setWing17Remark(e.target.value)}
                      className="w-full p-2.5 text-xs font-medium bg-white border border-slate-300 rounded-xl text-slate-800"
                    >
                      <option value="Aarav is an exceptionally curious and polite child. Consistently active in classroom discussions and hands-on projects.">
                        Aarav is an exceptionally curious and polite child. Consistently active in classroom discussions and hands-on projects.
                      </option>
                      <option value="Natural leader with high analytical acumen and wonderful teamwork.">
                        Natural leader with high analytical acumen and wonderful teamwork.
                      </option>
                      <option value="Creative and cheerful student. Shows commendable progress in language and science.">
                        Creative and cheerful student. Shows commendable progress in language and science.
                      </option>
                    </select>
                  </div>
                </div>
              ) : (
                /* Form Option 2: Wing 8-10 Theory (80) + Practical (20) Grid */
                <div className="space-y-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200">
                        <tr>
                          <th className="py-2.5 px-3">Subject</th>
                          <th className="py-2.5 px-3 text-center">Theory (Max 80)</th>
                          <th className="py-2.5 px-3 text-center">Internal/Practical (Max 20)</th>
                          <th className="py-2.5 px-3 text-center">Total (Max 100)</th>
                          <th className="py-2.5 px-3 text-center">Board Grade</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium">
                        {Object.keys(wing810Marks).map((subj) => {
                          const item = wing810Marks[subj];
                          const total = Number(item.theory) + Number(item.practical);
                          const grade = computeBoardGrade(total);

                          return (
                            <tr key={subj} className="hover:bg-slate-50">
                              <td className="py-3 px-3 font-bold text-navy-900">{subj}</td>
                              <td className="py-3 px-3 text-center">
                                <input
                                  type="number"
                                  max="80"
                                  min="0"
                                  value={item.theory}
                                  onChange={(e) =>
                                    setWing810Marks({
                                      ...wing810Marks,
                                      [subj]: { ...item, theory: Number(e.target.value) },
                                    })
                                  }
                                  className="w-20 text-center font-bold px-2 py-1 border border-slate-300 rounded-lg text-xs"
                                />
                              </td>
                              <td className="py-3 px-3 text-center">
                                <input
                                  type="number"
                                  max="20"
                                  min="0"
                                  value={item.practical}
                                  onChange={(e) =>
                                    setWing810Marks({
                                      ...wing810Marks,
                                      [subj]: { ...item, practical: Number(e.target.value) },
                                    })
                                  }
                                  className="w-20 text-center font-bold px-2 py-1 border border-slate-300 rounded-lg text-xs"
                                />
                              </td>
                              <td className="py-3 px-3 text-center font-extrabold text-navy-900 text-sm font-mono">
                                {total} / 100
                              </td>
                              <td className="py-3 px-3 text-center">
                                <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-blue-100 text-blue-900">
                                  {grade}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Publish Button */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Publishing unlocks the report card in the Parent Dashboard.
                </span>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center gap-2 transition-colors"
                >
                  <Award className="w-4 h-4 text-emerald-200" />
                  <span>Publish Report Card</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 5. TIMETABLE TAB */}
      {/* ============================================================== */}
      {activeTab === 'timetable' && (
        <div className="space-y-6">
          <ModuleHeader
            title={
              isWing17
                ? 'Mrs. Priya Sharma — Class 3-A Homeroom & Core Subjects Schedule'
                : 'Mr. Rajesh Kumar — Science Specialist Teaching Schedule'
            }
            subtitle={
              isWing17
                ? 'Exclusively displays your assigned teaching subjects (English, Mathematics, EVS) & homeroom review. Non-teaching periods marked as preparation slots.'
                : 'Exclusively displays your Science subject lectures & lab sessions across Classes 8-A, 9-B, 10-A, plus assigned substitute proxy duty.'
            }
            category="Faculty Workspace"
            backPath="/staff/section"
          >
            {!isWing17 && (
              <span className="px-3 py-1 bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs">
                <Clock className="w-4 h-4 text-amber-600 animate-pulse" />
                <span>1 Proxy Duty Period Assigned</span>
              </span>
            )}
          </ModuleHeader>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-700 flex items-center gap-2">
                <span>Weekly Subject Perspective Schedule (Monday to Friday)</span>
                <span className="text-[11px] font-normal text-slate-500">• 8 Periods / Day</span>
              </span>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-blue-100 border border-blue-300"></span>
                  <span className="font-semibold text-slate-700">Teaching Subject Slot</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-amber-100 border border-amber-400"></span>
                  <span className="font-semibold text-amber-800">Proxy Duty Slot</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-slate-100 border border-dashed border-slate-300"></span>
                  <span className="text-slate-400">Free / Planning Slot</span>
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Day</th>
                    {['P1 (8:15)', 'P2 (9:00)', 'P3 (10:00)', 'P4 (10:45)', 'P5 (12:15)', 'P6 (1:00)', 'P7 (1:45)', 'P8 (2:30)'].map((p) => (
                      <th key={p} className="py-3 px-3 text-center">{p}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {(timetableData[isWing17 ? 'staff-priya' : 'staff-rajesh']?.days || []).map((row, idx) => (
                    <tr key={row.day} className={`hover:bg-slate-50 ${idx === 4 ? 'bg-blue-50/30' : ''}`}>
                      <td className="py-3.5 px-4 font-bold text-navy-900 flex items-center gap-1.5">
                        <span>{row.day}</span>
                        {idx === 4 && (
                          <span className="text-[9px] bg-blue-600 text-white px-1.5 py-0.2 rounded font-bold">
                            Today
                          </span>
                        )}
                      </td>
                      {row.schedule.map((item, i) => {
                        const isProxy = item.includes('Proxy');
                        const isFreeOrPrep = item.includes('Free') || item.includes('Planning') || item.includes('Prep') || item.includes('Evaluation') || item.includes('Duty') || item.includes('Self Study');

                        return (
                          <td key={i} className="py-3 px-2 text-center">
                            {isProxy ? (
                              <span className="inline-block px-2.5 py-1.5 rounded-xl text-[10px] font-black bg-amber-100 text-amber-900 border-2 border-amber-400 shadow-xs animate-pulse-subtle">
                                {item}
                              </span>
                            ) : isFreeOrPrep ? (
                              <span className="inline-block px-2 py-1 rounded-lg text-[10px] font-medium bg-slate-50 text-slate-400 border border-dashed border-slate-200">
                                {item}
                              </span>
                            ) : (
                              <span className="inline-block px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold bg-blue-50 text-blue-900 border border-blue-200 shadow-xs">
                                {item}
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 6. APPROVALS TAB */}
      {/* ============================================================== */}
      {activeTab === 'approvals' && (
        <div className="space-y-6">
          <ModuleHeader
            title={`Section Leave Inbox — ${currentClass.name}`}
            subtitle="Review, approve, or reject student leave requests submitted by parents for your class."
            category="Faculty Workspace"
            backPath="/staff/section"
          />

          <div className="space-y-3.5">
            {state.approvals
              .filter((a) => a.className === currentClass.name)
              .map((appr) => (
                <div
                  key={appr.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-navy-900 text-sm">{appr.studentName}</span>
                      <span className="text-slate-500">• {appr.type}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${appr.status === 'Pending' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                          }`}
                      >
                        {appr.status}
                      </span>
                    </div>
                    <p className="text-slate-700 font-medium">Dates: {appr.leaveDates}</p>
                    <p className="text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100">
                      "{appr.reason}"
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-center">
                    {appr.status === 'Pending' ? (
                      <>
                        <button
                          type="button"
                          onClick={() => resolveApproval(appr.id, 'Approved', 'Approved by Class Teacher')}
                          className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => resolveApproval(appr.id, 'Rejected', 'Please discuss with teacher')}
                          className="px-4 py-2 bg-slate-100 text-rose-600 rounded-xl font-bold"
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span className="font-bold text-slate-400">Resolved</span>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 7. ANNOUNCEMENTS TAB (DEDICATED STAFF NOTICES VIEW) */}
      {/* ============================================================== */}
      {activeTab === 'announcements' && (
        <div className="space-y-6">
          <ModuleHeader
            title="Staff Announcements & Official Notices"
            subtitle="Administrative memos, meeting agendas, and institutional announcements targeted for faculty."
            category="Faculty Workspace"
            backPath="/staff/section"
          >
            {/* Filter Pills */}
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold self-start">
              <button
                type="button"
                onClick={() => setStaffAnnFilter('ALL')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  staffAnnFilter === 'ALL' ? 'bg-white text-navy-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                All Notices ({relevantAnnouncements.length})
              </button>
              <button
                type="button"
                onClick={() => setStaffAnnFilter('STAFF_ONLY')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  staffAnnFilter === 'STAFF_ONLY' ? 'bg-white text-navy-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Staff Only
              </button>
              <button
                type="button"
                onClick={() => setStaffAnnFilter('WING')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  staffAnnFilter === 'WING' ? 'bg-white text-navy-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                {isWing17 ? 'Classes 1–7' : 'Classes 8–10'}
              </button>
            </div>
          </ModuleHeader>

          {/* Highlighted Notices List */}
          <div className="space-y-4">
            {relevantAnnouncements
              .filter((ann) => {
                if (staffAnnFilter === 'STAFF_ONLY') return ann.targetAudience === 'Staff Only';
                if (staffAnnFilter === 'WING') return isWing17 ? ann.targetAudience === 'Classes 1-7' : ann.targetAudience === 'Classes 8-10';
                return true;
              })
              .map((ann) => {
                const isUrgent = ann.priority === 'High' || ann.pinned;

                return (
                  <div
                    key={ann.id}
                    className={`rounded-2xl border-2 p-6 shadow-sm transition-all relative ${isUrgent
                      ? 'bg-amber-50/40 border-amber-400 shadow-md ring-1 ring-amber-300'
                      : 'bg-white border-blue-200 hover:border-blue-300'
                      }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-base font-extrabold text-navy-950">{ann.title}</span>
                          {isUrgent && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white font-black text-[10px] uppercase tracking-wider animate-pulse flex items-center gap-1">
                              <Sparkles className="w-3 h-3" /> Priority Notice
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-900 font-bold text-[10px]">
                            Audience: {ann.targetAudience}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">
                          Issued by {ann.author} • Date: {ann.date}
                        </p>
                      </div>

                      <span className="text-[11px] font-mono text-slate-400 bg-white px-2.5 py-1 rounded-lg border border-slate-200 self-start">
                        Ref: {ann.id.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed bg-white/80 backdrop-blur-xs p-4 rounded-xl border border-slate-200/80">
                      {ann.message}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs">
                      <span className="text-slate-500 text-[11px]">
                        Please ensure compliance and timely coordination.
                      </span>
                      <button
                        type="button"
                        onClick={() => showToast('Notice Acknowledged', `You acknowledged: "${ann.title}"`, 'info')}
                        className="px-3.5 py-1.5 bg-navy-700 hover:bg-navy-800 text-white font-bold rounded-lg text-xs shadow-xs transition-colors"
                      >
                        Acknowledge Circular
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

    </div>
  );
};
