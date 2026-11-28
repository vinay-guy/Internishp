import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initialClasses,
  initialStaffMembers,
  initialStudents,
  initialAnnouncements,
  initialApprovals,
  initialDiaryPosts,
  weeklyTimetableData,
  schoolCalendarEvents,
} from '../data/seedData';

const STORE_STORAGE_KEY = 'school_erp_store_v1';
const SESSION_STORAGE_KEY = 'school_erp_session_v1';

const defaultNotifications = [
  { id: 'notif-1', title: 'System Initialized', message: 'Central database active for Classes 1–10. Shared across isolated portals.', timestamp: 'Just now', read: false, type: 'info', targetRole: 'ALL' },
  { id: 'notif-2', title: 'Leave Request Pending', message: 'Mr. Sharma submitted sick leave request for Aarav (3-A).', timestamp: '10m ago', read: false, type: 'warning', targetRole: 'ADMIN', classId: 'class-3-a' },
  { id: 'notif-3', title: 'Term 1 Fee Balance', message: 'Term 1 balance outstanding for Ananya Sharma (9-B).', timestamp: '1h ago', read: false, type: 'alert', targetRole: 'PARENT', studentId: 'std-9b-14' },
];

const defaultInitialData = {
  classes: initialClasses,
  staffMembers: initialStaffMembers,
  students: initialStudents,
  announcements: initialAnnouncements,
  approvals: initialApprovals,
  diaryPosts: initialDiaryPosts,
  notifications: defaultNotifications,
  attendanceNotices: [],
  classSubmissions: {
    'class-3-a': { submitted: true, submittedAt: '08:30 AM', presentCount: 7, absentCount: 1, totalStudents: 8, attendedPct: 87.5 },
    'class-9-b': { submitted: true, submittedAt: '08:45 AM', presentCount: 8, absentCount: 0, totalStudents: 8, attendedPct: 100.0 },
    'class-nursery-sunshine': { submitted: true, submittedAt: '09:00 AM', presentCount: 5, absentCount: 1, totalStudents: 6, attendedPct: 83.3 },
  },
  todayCollectedFees: 148500,
};

const ensureAttendanceFields = (std) => {
  const workingDays = std.workingDays || 96;
  let daysPresent = std.daysPresent;
  if (daysPresent === undefined) {
    if (std.reportCard?.attendancePercentage) {
      const pct = parseFloat(std.reportCard.attendancePercentage);
      daysPresent = Math.round((pct / 100) * workingDays);
    } else {
      daysPresent = std.status === 'Absent' ? 68 : 92;
    }
  }
  const attendancePct =
    std.attendancePct !== undefined
      ? std.attendancePct
      : parseFloat(((daysPresent / workingDays) * 100).toFixed(1));
  const consecutiveAbsences =
    std.consecutiveAbsences !== undefined
      ? std.consecutiveAbsences
      : std.status === 'Absent'
        ? 2
        : 0;
  const lastNoticeSent = std.lastNoticeSent || null;
  const attendanceNotices = Array.isArray(std.attendanceNotices) ? std.attendanceNotices : [];

  return {
    ...std,
    workingDays,
    daysPresent,
    attendancePct,
    consecutiveAbsences,
    lastNoticeSent,
    attendanceNotices,
  };
};

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  // 1. Centralized Data Store (shared across all logins)
  const loadInitialData = () => {
    try {
      const saved = localStorage.getItem(STORE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          let classes = Array.isArray(parsed.classes) && parsed.classes.length > 0 ? parsed.classes : defaultInitialData.classes;
          if (!classes.some(c => c.id === 'class-nursery-sunshine')) {
            classes = [...defaultInitialData.classes.filter(c => c.wing === 'WING_NURSERY'), ...classes];
          }

          let staffMembers = Array.isArray(parsed.staffMembers) && parsed.staffMembers.length > 0 ? parsed.staffMembers : defaultInitialData.staffMembers;
          if (!staffMembers.some(s => s.id === 'staff-ananya')) {
            staffMembers = [...defaultInitialData.staffMembers.filter(s => s.wing === 'WING_NURSERY'), ...staffMembers];
          }

          let students = Array.isArray(parsed.students) && parsed.students.length > 0 ? parsed.students : defaultInitialData.students;
          if (!students.some(s => s.id === 'std-nur-1')) {
            students = [...defaultInitialData.students.filter(s => s.wing === 'WING_NURSERY'), ...students];
          }
          students = students.map(ensureAttendanceFields);

          let announcements = Array.isArray(parsed.announcements) && parsed.announcements.length > 0 ? parsed.announcements : defaultInitialData.announcements;
          if (!announcements.some(a => a.id === 'ann-nur-1')) {
            announcements = [...defaultInitialData.announcements.filter(a => a.id.startsWith('ann-nur')), ...announcements];
          }

          let approvals = Array.isArray(parsed.approvals) ? parsed.approvals : defaultInitialData.approvals;
          if (!approvals.some(a => a.id === 'appr-nur-1')) {
            approvals = [...defaultInitialData.approvals.filter(a => a.id.startsWith('appr-nur')), ...approvals];
          }

          return {
            classes,
            staffMembers,
            students,
            announcements,
            approvals,
            diaryPosts: Array.isArray(parsed.diaryPosts) ? parsed.diaryPosts : defaultInitialData.diaryPosts,
            notifications: Array.isArray(parsed.notifications) ? parsed.notifications : defaultInitialData.notifications,
            attendanceNotices: Array.isArray(parsed.attendanceNotices) ? parsed.attendanceNotices : [],
            classSubmissions: (parsed.classSubmissions && typeof parsed.classSubmissions === 'object') ? parsed.classSubmissions : defaultInitialData.classSubmissions,
            todayCollectedFees: typeof parsed.todayCollectedFees === 'number' ? parsed.todayCollectedFees : defaultInitialData.todayCollectedFees,
          };
        }
      }
    } catch (e) {
      console.error('Failed to load shared store from localStorage', e);
    }
    return {
      ...defaultInitialData,
      students: defaultInitialData.students.map(ensureAttendanceFields),
    };
  };

  const [state, setState] = useState(loadInitialData);

  // 2. Active Session Store ({ userId, name, role, email, phone, assignedScope })
  const loadInitialSession = () => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load session', e);
    }
    return null; // Null means unauthenticated; lands on Role Login Gateway
  };

  const [currentSession, setCurrentSession] = useState(loadInitialSession);

  // Scoped working filters
  const [adminWingFilter, setAdminWingFilter] = useState('ALL'); // 'ALL' | 'WING_1_7' | 'WING_8_10'
  const [staffSelectedClass, setStaffSelectedClass] = useState('class-9-b'); // For Mr. Rajesh (8-A, 9-B, 10-A)
  const [parentActiveChildId, setParentActiveChildId] = useState('std-3a-1'); // Aarav (Class 3-A) vs std-9b-14 Ananya (Class 9-B)

  // Modals & UI Micro-states
  const [absentDrawerClassId, setAbsentDrawerClassId] = useState(null);
  const [activeReceipt, setActiveReceipt] = useState(null);
  const [toast, setToast] = useState(null);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Persist shared data store to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save store to localStorage', e);
    }
  }, [state]);

  // Persist session to localStorage
  useEffect(() => {
    try {
      if (currentSession) {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentSession));
      } else {
        localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch (e) {
      console.error('Failed to save session to localStorage', e);
    }
  }, [currentSession]);

  // Toast feedback helper
  const showToast = (title, message = '', type = 'success') => {
    setToast({ title, message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Push notification helper
  const addNotification = (title, message, type = 'info', targetRole = 'ALL', meta = {}) => {
    setState((prev) => ({
      ...prev,
      notifications: [
        {
          id: 'notif-' + Date.now(),
          title,
          message,
          timestamp: 'Just now',
          read: false,
          type,
          targetRole,
          ...meta,
        },
        ...prev.notifications,
      ],
    }));
  };

  // Reset demo data to initial seed
  const resetDemoData = () => {
    localStorage.removeItem(STORE_STORAGE_KEY);
    setState({
      classes: initialClasses,
      staffMembers: initialStaffMembers,
      students: initialStudents,
      announcements: initialAnnouncements,
      approvals: initialApprovals,
      diaryPosts: initialDiaryPosts,
      notifications: [
        { id: 'notif-init', title: 'Data Store Reset', message: 'All student, fee, attendance, and approval records reset to initial state.', timestamp: 'Just now', read: false, type: 'info', targetRole: 'ALL' }
      ],
      attendanceNotices: [],
      classSubmissions: defaultInitialData.classSubmissions,
      todayCollectedFees: 148500,
    });
    setParentActiveChildId('std-3a-1');
    setStaffSelectedClass('class-9-b');
    setAdminWingFilter('ALL');
    showToast('Demo Data Reset', 'All records restored to fresh prototype state.', 'info');
  };

  // Session Login
  const login = (sessionData) => {
    setCurrentSession(sessionData);
    if (sessionData.role === 'STAFF') {
      if (sessionData.assignedScope?.wing === 'WING_NURSERY') {
        setStaffSelectedClass('class-nursery-sunshine');
      } else if (sessionData.assignedScope?.wing === 'WING_1_7') {
        setStaffSelectedClass('class-3-a');
      } else {
        setStaffSelectedClass('class-9-b');
      }
    } else if (sessionData.role === 'PARENT') {
      setParentActiveChildId('std-nur-1');
    }
    showToast(`Signed In as ${sessionData.name}`, `Authorized scope: ${sessionData.role}`, 'success');
  };

  // Session Logout
  const logout = () => {
    setCurrentSession(null);
    showToast('Signed Out', 'Returned to Role Login Gateway.', 'info');
  };

  // Student Attendance Roll Call Toggle (Syncs daysPresent, attendancePct, reportCard, consecutiveAbsences)
  const toggleStudentAttendance = (studentId, newStatus, absentReason = '') => {
    setState((prev) => {
      const updatedStudents = prev.students.map((std) => {
        if (std.id === studentId) {
          const oldStatus = std.status;
          const workingDays = std.workingDays || 96;
          let daysPresent = std.daysPresent !== undefined ? std.daysPresent : (oldStatus === 'Absent' ? 68 : 92);
          let consecutiveAbsences = std.consecutiveAbsences || 0;

          if (oldStatus !== newStatus) {
            if (oldStatus === 'Present' && newStatus !== 'Present') {
              daysPresent = Math.max(0, daysPresent - 1);
              consecutiveAbsences = newStatus === 'Absent' ? consecutiveAbsences + 1 : consecutiveAbsences;
            } else if (oldStatus !== 'Present' && newStatus === 'Present') {
              daysPresent = Math.min(workingDays, daysPresent + 1);
              consecutiveAbsences = 0;
            } else if (oldStatus === 'Leave' && newStatus === 'Absent') {
              consecutiveAbsences += 1;
            }
          }

          const attendancePct = parseFloat(((daysPresent / workingDays) * 100).toFixed(1));
          const attendanceTime = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date());

          return {
            ...std,
            status: newStatus,
            daysPresent,
            workingDays,
            attendancePct,
            consecutiveAbsences,
            absentReason: newStatus === 'Absent' ? (absentReason || 'Unnotified / Marked by Teacher') : (newStatus === 'Leave' ? 'Approved Leave' : ''),
            attendanceTime,
            reportCard: {
              ...(std.reportCard || {}),
              attendancePercentage: `${attendancePct}%`,
            },
          };
        }
        return std;
      });
      return { ...prev, students: updatedStudents };
    });
  };

  // Wing 8-10 Period-wise attendance
  const updatePeriodAttendance = (studentId, periodKey, status) => {
    setState((prev) => {
      const updatedStudents = prev.students.map((std) => {
        if (std.id === studentId) {
          const currentPeriods = std.periodAttendance || {};
          return {
            ...std,
            periodAttendance: {
              ...currentPeriods,
              [periodKey]: status,
            },
          };
        }
        return std;
      });
      return { ...prev, students: updatedStudents };
    });
  };

  // Staff Submits Attendance Roll Call (Records separate class submission timestamp & stats)
  const submitClassAttendance = (classId, period = null) => {
    const targetClass = state.classes.find((c) => c.id === classId);
    const className = targetClass ? targetClass.name : classId;
    const classStudents = state.students.filter((s) => s.classId === classId);
    const absentCount = classStudents.filter((s) => s.status === 'Absent').length;
    const leaveCount = classStudents.filter((s) => s.status === 'Leave').length;
    const presentCount = classStudents.filter((s) => s.status === 'Present').length;
    const totalCount = classStudents.length || targetClass?.totalStudents || 30;
    const attendedPct = totalCount > 0 ? parseFloat(((presentCount / totalCount) * 100).toFixed(1)) : 100;
    const nowTime = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date());

    setState((prev) => ({
      ...prev,
      classSubmissions: {
        ...(prev.classSubmissions || {}),
        [classId]: {
          submitted: true,
          submittedAt: nowTime,
          presentCount,
          absentCount,
          leaveCount,
          totalStudents: totalCount,
          attendedPct,
          period: period || 'Daily Homeroom',
        },
      },
    }));

    // Check if Aarav or Ananya are absent
    const aarav = classStudents.find((s) => s.id === 'std-3a-1');
    const ananya = classStudents.find((s) => s.id === 'std-9b-14');

    if (aarav && aarav.status === 'Absent') {
      addNotification('Attendance Alert: Aarav Marked Absent', `Class Teacher marked Aarav Absent at ${aarav.attendanceTime || '09:10 AM'}`, 'alert', 'PARENT', { studentId: 'std-3a-1' });
    }
    if (ananya && ananya.status === 'Absent') {
      addNotification('Attendance Alert: Ananya Marked Absent', 'Science Specialist marked Ananya Absent today.', 'alert', 'PARENT', { studentId: 'std-9b-14' });
    }

    addNotification('Attendance Submitted', `${className}: ${presentCount} Present, ${absentCount} Absent (${attendedPct}%). Admin monitor updated.`, 'success', 'ADMIN');
    showToast(`Attendance Submitted for ${className}`, `${presentCount} Present, ${absentCount} Absent (${attendedPct}% attended).`, 'success');
  };

  // Staff Attendance & Proxy Assignment
  const toggleStaffStatus = (staffId, newStatus, proxyStaffId = null) => {
    setState((prev) => {
      const updatedStaff = prev.staffMembers.map((staff) => {
        if (staff.id === staffId) {
          return {
            ...staff,
            status: newStatus,
            proxyAssigned: newStatus === 'On Leave' ? proxyStaffId : null,
          };
        }
        return staff;
      });
      return { ...prev, staffMembers: updatedStaff };
    });

    const staffObj = state.staffMembers.find((s) => s.id === staffId);
    const staffName = staffObj ? staffObj.name : 'Teacher';
    if (newStatus === 'On Leave' && proxyStaffId) {
      const proxyObj = state.staffMembers.find((s) => s.id === proxyStaffId);
      const proxyName = proxyObj ? proxyObj.name : 'Substitute';
      addNotification('Staff Proxy Assigned', `${staffName} marked On Leave. Proxy assigned to ${proxyName}.`, 'warning', 'STAFF');
      showToast('Staff Marked On Leave', `Proxy assigned to ${proxyName}. Timetable updated.`, 'info');
    } else {
      showToast(`${staffName} Status Updated`, `Marked as ${newStatus}.`, 'info');
    }
  };

  // Fee Payment Action
  const recordPayment = ({ studentId, amount, paymentMode = 'Online UPI', note = 'Term Dues Payment' }) => {
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) return;

    let receiptObj = null;

    setState((prev) => {
      const updatedStudents = prev.students.map((std) => {
        if (std.id === studentId) {
          const prevBalance = std.feeDetails.balance || 0;
          const newBalance = Math.max(0, prevBalance - numAmount);
          const newPaid = (std.feeDetails.paidAmount || 0) + numAmount;
          const receiptId = `REC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

          receiptObj = {
            id: receiptId,
            studentId: std.id,
            studentName: std.name,
            rollNo: std.rollNo,
            className: std.className,
            wing: std.wing,
            amount: numAmount,
            date: new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date()),
            time: new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date()),
            mode: paymentMode,
            ref: `${paymentMode.includes('UPI') ? 'UPI' : 'TXN'}/${Math.floor(10000000 + Math.random() * 90000000)}`,
            note: note,
            balanceRemaining: newBalance,
          };

          return {
            ...std,
            feeDetails: {
              ...std.feeDetails,
              paidAmount: newPaid,
              balance: newBalance,
              status: newBalance === 0 ? 'Paid' : 'Partial',
              receipts: [receiptObj, ...(std.feeDetails.receipts || [])],
            },
          };
        }
        return std;
      });

      return {
        ...prev,
        students: updatedStudents,
        todayCollectedFees: (prev.todayCollectedFees || 0) + numAmount,
      };
    });

    if (receiptObj) {
      setActiveReceipt(receiptObj);
      addNotification('Fee Payment Realized', `₹${numAmount.toLocaleString('en-IN')} received for ${receiptObj.studentName}. Receipt #${receiptObj.id} issued.`, 'success', 'ADMIN');
      showToast('Payment Successful', `₹${numAmount.toLocaleString('en-IN')} paid. Balance updated in ledger.`, 'success');
    }
  };

  // Approvals Action
  const resolveApproval = (approvalId, status, reviewerNote = '') => {
    setState((prev) => {
      const updatedApprovals = prev.approvals.map((appr) => {
        if (appr.id === approvalId) {
          return {
            ...appr,
            status,
            reviewerNote: reviewerNote || (status === 'Approved' ? 'Approved by Authority' : 'Rejected after review'),
            resolvedAt: new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date()),
          };
        }
        return appr;
      });

      // If approved parent leave, sync student status
      const targetAppr = prev.approvals.find((a) => a.id === approvalId);
      let updatedStudents = prev.students;
      if (targetAppr && targetAppr.studentId && status === 'Approved') {
        updatedStudents = prev.students.map((s) => {
          if (s.id === targetAppr.studentId) {
            return {
              ...s,
              status: 'Leave',
              leaveReason: `Approved Leave: ${targetAppr.reason}`,
            };
          }
          return s;
        });
      }

      return {
        ...prev,
        approvals: updatedApprovals,
        students: updatedStudents,
      };
    });

    addNotification(`Approval ${status}`, `Request #${approvalId} marked as ${status}.`, status === 'Approved' ? 'success' : 'alert', 'PARENT');
    showToast(`Request ${status}`, `Status updated across Admin, Staff, and Parent views.`, status === 'Approved' ? 'success' : 'alert');
  };

  // Submit Parent Request
  const submitParentRequest = ({ studentId, type, dates, note }) => {
    const student = state.students.find((s) => s.id === studentId);
    const newRequest = {
      id: `appr-${Date.now().toString().slice(-4)}`,
      type,
      studentId,
      studentName: student ? student.name : 'Student',
      className: student ? student.className : 'Class',
      wing: student ? student.wing : 'WING_1_7',
      submittedBy: currentSession?.name || 'Mr. Sharma (Parent)',
      date: new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date()),
      leaveDates: dates,
      reason: note,
      status: 'Pending',
      reviewerNote: '',
    };

    setState((prev) => ({
      ...prev,
      approvals: [newRequest, ...prev.approvals],
    }));

    addNotification('New Leave Application', `${type} for ${newRequest.studentName} pending approval.`, 'info', 'ADMIN');
    showToast('Request Submitted', 'Your application is now visible in the Approvals queue.', 'success');
  };

  // Announcements Action
  const publishAnnouncement = ({ title, message, targetAudience = 'All', priority = 'Normal' }) => {
    const newAnn = {
      id: `ann-${Date.now()}`,
      title,
      message,
      targetAudience,
      priority,
      author: currentSession?.name || 'Principal Office',
      date: new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date()),
      pinned: priority === 'High',
    };

    setState((prev) => ({
      ...prev,
      announcements: [newAnn, ...prev.announcements],
    }));

    addNotification('Official Circular Broadcasted', `[${targetAudience}] ${title}`, 'info', 'ALL');
    showToast('Notice Published', `Broadcasted to target audience: ${targetAudience}.`, 'success');
  };

  // Diary & Homework Post
  const addDiaryPost = ({ classId, title, subject, description, dueDate, attachmentName = '' }) => {
    const targetClass = state.classes.find((c) => c.id === classId);
    const newPost = {
      id: `diary-${Date.now()}`,
      classId,
      className: targetClass ? targetClass.name : 'Class',
      wing: targetClass ? targetClass.wing : 'WING_1_7',
      title,
      subject,
      description,
      dueDate,
      postedBy: currentSession?.name || 'Faculty Member',
      date: new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date()),
      attachmentName,
      hasAttachment: Boolean(attachmentName),
      submissionStatus: 'Pending Review',
    };

    setState((prev) => ({
      ...prev,
      diaryPosts: [newPost, ...prev.diaryPosts],
    }));

    addNotification('New Homework Assigned', `${subject}: ${title} for ${newPost.className}.`, 'info', 'PARENT', { classId });
    showToast('Diary Posted', `Assigned to ${newPost.className}. Visible in Parent Diary immediately.`, 'success');
  };

  // Report Card Publishing
  const saveAndPublishReportCard = (studentId, reportCardData) => {
    setState((prev) => {
      const updatedStudents = prev.students.map((std) => {
        if (std.id === studentId) {
          return {
            ...std,
            reportCard: {
              ...std.reportCard,
              ...reportCardData,
              published: true,
              publishedAt: new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date()),
            },
          };
        }
        return std;
      });
      return { ...prev, students: updatedStudents };
    });

    const student = state.students.find((s) => s.id === studentId);
    const studentName = student ? student.name : 'Student';
    addNotification('Report Card Published', `Report card for ${studentName} is now published and accessible.`, 'success', 'PARENT', { studentId });
    showToast('Report Card Published', `Grades and marks unlocked for ${studentName}.`, 'success');
  };

  // Nursery Daily Care Tracker Update
  const updateChildCareTracker = (studentId, careUpdates) => {
    setState((prev) => {
      const updatedStudents = (prev.students || []).map((std) => {
        if (std.id === studentId) {
          const existing = std.careTracker || {};
          return {
            ...std,
            careTracker: {
              ...existing,
              ...careUpdates,
              updatedAt: new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date()),
            },
          };
        }
        return std;
      });
      return { ...prev, students: updatedStudents };
    });

    const std = (state.students || []).find((s) => s.id === studentId);
    const name = std ? std.name : 'Toddler';
    addNotification(
      `Care Update: ${name} 🍼`,
      `${name}'s care log updated: Meal (${careUpdates.meal || 'Logged'}), Mood (${careUpdates.mood || 'Active'}).`,
      'info',
      'PARENT',
      { studentId }
    );
    showToast('Care Log Updated', `Saved daily tracker for ${name}. Parent notified.`, 'success');
  };

  // Nursery Milestone Sticker Award
  const awardMilestoneSticker = (studentId, milestoneData) => {
    const newMilestone = {
      id: `m-${Date.now()}`,
      category: milestoneData.category || 'General Milestone',
      sticker: milestoneData.sticker || '⭐',
      label: milestoneData.label || 'Star Learner',
      date: new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short' }).format(new Date()),
      remark: milestoneData.remark || 'Well done today!',
    };

    setState((prev) => {
      const updatedStudents = (prev.students || []).map((std) => {
        if (std.id === studentId) {
          const existingList = std.milestones || [];
          return {
            ...std,
            milestones: [newMilestone, ...existingList],
          };
        }
        return std;
      });
      return { ...prev, students: updatedStudents };
    });

    const std = (state.students || []).find((s) => s.id === studentId);
    const name = std ? std.name : 'Toddler';
    addNotification(
      `New Milestone Sticker: ${name}! 🎉`,
      `Awarded "${newMilestone.label}" (${newMilestone.sticker}) in ${newMilestone.category}.`,
      'success',
      'PARENT',
      { studentId }
    );
    showToast(`Sticker Awarded to ${name}`, `Added to ${name}'s Milestone Certificate.`, 'success');
  };

  // Nursery Craft Photo Upload
  const addNurseryCraftPhoto = (classId, craftData) => {
    const newCraft = {
      id: `craft-${Date.now()}`,
      title: craftData.title,
      date: 'Today, ' + new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date()),
      caption: craftData.caption,
      tag: craftData.tag || 'Craft Activity',
      likes: 1,
      gradient: craftData.gradient || 'from-amber-200 via-orange-200 to-rose-200'
    };

    setState((prev) => {
      const updatedStudents = (prev.students || []).map((std) => {
        if (std.classId === classId) {
          const existing = std.craftPhotos || [];
          return {
            ...std,
            craftPhotos: [newCraft, ...existing],
          };
        }
        return std;
      });
      return { ...prev, students: updatedStudents };
    });

    addNotification(
      'New Craft Photo Posted! 🎨',
      `Ms. Ananya posted "${craftData.title}" in Sunshine Room craft feed.`,
      'info',
      'PARENT',
      { classId }
    );
    showToast('Craft Photo Published', 'Shared with all Nursery Sunshine parents.', 'success');
  };

  // Student Attendance Notice Dispatch (Admin & Staff)
  const sendAttendanceNotice = ({ studentIds, message, senderName, senderRole, threshold = 75 }) => {
    const today = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date());
    const nowTime = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date());

    const noticeRecords = [];

    setState((prev) => {
      const updatedStudents = (prev.students || []).map((std) => {
        if (studentIds.includes(std.id)) {
          const noticeObj = {
            id: `att-notice-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
            studentId: std.id,
            studentName: std.name,
            className: std.className,
            wing: std.wing,
            attendancePct: std.attendancePct !== undefined ? std.attendancePct : 70,
            daysPresent: std.daysPresent || 68,
            workingDays: std.workingDays || 96,
            senderName,
            senderRole,
            date: today,
            time: nowTime,
            message,
            threshold,
            status: 'Delivered',
          };
          noticeRecords.push(noticeObj);

          return {
            ...std,
            lastNoticeSent: today,
            attendanceNotices: [noticeObj, ...(std.attendanceNotices || [])],
          };
        }
        return std;
      });

      return {
        ...prev,
        students: updatedStudents,
        attendanceNotices: [...noticeRecords, ...(prev.attendanceNotices || [])],
      };
    });

    studentIds.forEach((id) => {
      const std = (state.students || []).find((s) => s.id === id);
      if (std) {
        addNotification(
          `Attendance Warning Dispatched: ${std.name}`,
          `Warning notice delivered to parent for ${std.name} (${std.className}) — Attendance is ${std.attendancePct}%.`,
          'warning',
          'ADMIN'
        );
        addNotification(
          `Official Attendance Notice: ${std.name}`,
          `Official attendance alert from ${senderRole}: ${std.attendancePct}% attendance (${std.daysPresent || 68}/${std.workingDays || 96}d). Please contact school.`,
          'alert',
          'PARENT',
          { studentId: std.id }
        );
      }
    });

    showToast(
      'Attendance Notice(s) Sent',
      `${studentIds.length} notice(s) synchronized directly to parent feeds.`,
      'success'
    );
  };

  // Class & Section Builder
  const addClassSection = (newClassData) => {
    setState((prev) => ({
      ...prev,
      classes: [...prev.classes, newClassData],
    }));
    showToast('Class Section Created', `${newClassData.name} added to school structure.`, 'success');
  };

  const updateClassTeacherAssignment = (classId, updates) => {
    setState((prev) => ({
      ...prev,
      classes: prev.classes.map((c) => (c.id === classId ? { ...c, ...updates } : c)),
    }));
    showToast('Teacher Assignment Saved', 'Class mapping updated successfully.', 'success');
  };

  // Calculations for Admin KPIs
  const getFilteredStudents = () => {
    const list = state.students || [];
    if (adminWingFilter === 'WING_NURSERY') {
      return list.filter((s) => s.wing === 'WING_NURSERY');
    }
    if (adminWingFilter === 'WING_1_7') {
      return list.filter((s) => s.wing === 'WING_1_7');
    }
    if (adminWingFilter === 'WING_8_10') {
      return list.filter((s) => s.wing === 'WING_8_10');
    }
    return list;
  };

  const getFilteredStaff = () => {
    const list = state.staffMembers || [];
    if (adminWingFilter === 'WING_NURSERY') {
      return list.filter((s) => s.wing === 'WING_NURSERY');
    }
    if (adminWingFilter === 'WING_1_7') {
      return list.filter((s) => s.wing === 'WING_1_7');
    }
    if (adminWingFilter === 'WING_8_10') {
      return list.filter((s) => s.wing === 'WING_8_10');
    }
    return list;
  };

  const filteredStudents = getFilteredStudents();
  const presentStudentsCount = filteredStudents.filter((s) => s.status === 'Present').length;
  const totalStudentsFiltered = filteredStudents.length;
  const overallAttendancePct = totalStudentsFiltered > 0
    ? ((presentStudentsCount / totalStudentsFiltered) * 100).toFixed(1)
    : '94.2';

  const filteredStaff = getFilteredStaff();
  const presentStaffCount = filteredStaff.filter((s) => s.status === 'Present').length;
  const totalStaffFiltered = filteredStaff.length;

  const pendingApprovalsCount = (state.approvals || []).filter((a) => {
    if (a.status !== 'Pending') return false;
    if (adminWingFilter === 'WING_NURSERY') return a.wing === 'WING_NURSERY';
    if (adminWingFilter === 'WING_1_7') return a.wing === 'WING_1_7';
    if (adminWingFilter === 'WING_8_10') return a.wing === 'WING_8_10';
    return true;
  }).length;

  // Filtered notifications scoped to current logged-in role
  const scopedNotifications = (state.notifications || []).filter((n) => {
    if (!currentSession) return false;
    if (n.targetRole === 'ALL') return true;
    if (n.targetRole === currentSession.role) return true;
    return false;
  });

  const unreadNotifsCount = scopedNotifications.filter((n) => !n.read).length;

  const markNotifsAsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: (prev.notifications || []).map((n) => ({ ...n, read: true })),
    }));
  };

  // Active student object for Parent view (scoped to Mr. Sharma's children)
  const activeParentStudent = (state.students || []).find((s) => s.id === parentActiveChildId) || (state.students || [])[0] || initialStudents[0];

  return (
    <AppContext.Provider
      value={{
        // State
        state,
        classSubmissions: state.classSubmissions || {},
        currentSession,
        adminWingFilter,
        staffSelectedClass,
        parentActiveChildId,
        activeParentStudent,
        absentDrawerClassId,
        activeReceipt,
        toast,
        isNotifOpen,
        isMobileMenuOpen,
        isCommandPaletteOpen,
        scopedNotifications,
        unreadNotifsCount,

        // KPIs
        overallAttendancePct,
        presentStaffCount,
        totalStaffFiltered,
        pendingApprovalsCount,
        timetableData: weeklyTimetableData,
        calendarEvents: schoolCalendarEvents,

        // Auth & Navigation
        login,
        logout,
        setAdminWingFilter,
        setStaffSelectedClass,
        setParentActiveChildId,
        setAbsentDrawerClassId,
        setActiveReceipt,
        setIsNotifOpen,
        setIsMobileMenuOpen,
        setIsCommandPaletteOpen,
        markNotifsAsRead,
        resetDemoData,
        showToast,
        addNotification,

        // Mutations
        toggleStudentAttendance,
        updatePeriodAttendance,
        submitClassAttendance,
        toggleStaffStatus,
        recordPayment,
        resolveApproval,
        submitParentRequest,
        publishAnnouncement,
        addDiaryPost,
        saveAndPublishReportCard,
        addClassSection,
        updateClassTeacherAssignment,
        updateChildCareTracker,
        awardMilestoneSticker,
        addNurseryCraftPhoto,
        sendAttendanceNotice,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
