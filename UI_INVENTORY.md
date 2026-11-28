# School ERP Frontend Prototype — Comprehensive UI Inventory

> **Document Purpose**: This document establishes the definitive baseline inventory of every page, route, UI component, user interaction, responsive behavior, and backend/state dependency in the Delhi Public Academy School ERP application. All documented features and functional contracts must be strictly preserved during the Google Stitch MCP UI redesign.
>
> **Project Version**: 1.0.0 • **Frontend Architecture**: React 18 + Vite 6 + Tailwind CSS 3.4 + React Router v7 • **Backend Mode**: Pure Client-Side Reactive Simulation with `localStorage` Persistence.

---

## Table of Contents
1. [Architecture & Technology Stack Overview](#1-architecture--technology-stack-overview)
2. [Global Application Shell & Micro-State Modals](#2-global-application-shell--micro-state-modals)
3. [Authentication & Gateway Routes](#3-authentication--gateway-routes)
4. [Administration Workspace (`/admin/*`)](#4-administration-workspace-admin)
5. [Staff & Faculty Workspace (`/staff/*`)](#5-staff--faculty-workspace-staff)
6. [Parent & Guardian Workspace (`/parent/*`)](#6-parent--guardian-workspace-parent)
7. [Cross-Portal Reactive State & Mutation Inventory](#7-cross-portal-reactive-state--mutation-inventory)
8. [Responsive Behavior & Visual Design System](#8-responsive-behavior--visual-design-system)
9. [Google Stitch Redesign Preservation Checklist](#9-google-stitch-redesign-preservation-checklist)

---

## 1. Architecture & Technology Stack Overview

### 1.1 Technical Stack
* **Framework**: React 18.3.1 (Single-Page Application).
* **Build System & Bundler**: Vite 6.0.7 (`@vitejs/plugin-react`).
* **Routing**: React Router DOM 7.18.6 (`BrowserRouter`, `Routes`, `Route`, `Navigate`, `useNavigate`, `useLocation`).
* **Styling**: Tailwind CSS 3.4.17 with PostCSS and Autoprefixer, extending custom core & nursery palettes, custom drop-shadows, animations, and typography tokens.
* **Icons**: `lucide-react` 1.16.0.
* **Helper Utilities**: `clsx` 2.1.1, `tailwind-merge` 2.6.0.
* **Tunneling Utility**: Cloudflare Quick Tunnels (`cloudflared.exe`) on port `3000`.

### 1.2 Data & State Architecture
The application runs on a **pure client-side reactive store** backed by browser `localStorage`:
* **Data Key**: `school_erp_store_v1` — Persists classes, staff members, students, announcements, approvals, diary posts, attendance submissions, fees collected, and sent notices.
* **Session Key**: `school_erp_session_v1` — Persists the currently authenticated user (`userId`, `name`, `role`, `email`, `phone`, `assignedScope`).
* **Context Engine**: `AppContext.jsx` exposes all global state, computed Key Performance Indicators (KPIs), scoped filters, and mutation handlers. Any action performed in one view (e.g. marking a student absent in Staff or recording a payment in Admin) updates the centralized store and immediately updates other views without requiring page reloads or an external database.

---

## 2. Global Application Shell & Micro-State Modals

### 2.1 Layout Wrapper (`DashboardLayout` in `App.jsx`)
* **Role**: Houses all authenticated routes under `/admin/*`, `/staff/*`, and `/parent/*`.
* **Dynamic Theme Switcher**: Automatically attaches `data-theme="nursery"` to the root container whenever the active session or selected child belongs to `WING_NURSERY`; otherwise defaults to `data-theme="core"`.
* **Visual Shell**:
  * Top sticky `<Header />` (64px height).
  * Main flex layout: `<Sidebar />` (desktop) + `<main>` scrollable content area (`max-w-7xl mx-auto`).
  * Bottom `<BottomNav />` (mobile only, hidden on `md:` breakpoint).
  * Persistent global micro-state components: `<AbsentDrawer />`, `<NotificationDrawer />`, `<ReceiptModal />`, and `<Toast />`.

### 2.2 Global Header (`src/components/common/Header.jsx`)
* **Functionality**:
  * Displays School Crest, institution title ("Delhi Public Academy"), CBSE affiliation badge (#213089), and portal status badge.
  * **Admin Context**: Displays Wing Scope Selector pills (`ALL`, `WING_NURSERY`, `WING_1_7`, `WING_8_10`).
  * **Staff Context**:
    * Nursery: Displays assigned room badge (`Nursery – Sunshine Room`).
    * Wing 1–7: Displays assigned section badge (`Class 3-A`).
    * Wing 8–10: Displays Section dropdown switcher (`Class 8-A`, `Class 9-B`, `Class 10-A`).
  * **Parent Context**: Displays multi-child switcher pills:
    * Kabir Sharma (🦁 Nursery – Sunshine Room)
    * Aarav Sharma (🎒 Class 3-A – Primary Wing)
    * Ananya Sharma (🔬 Class 9-B – High School Wing)
  * Right Controls: Live notification bell with unread badge counter, and authenticated user profile chip with "Log Out" button.
* **Interactions**:
  * Switch active wing, active section, or active child.
  * Click Notification Bell to open `NotificationDrawer`.
  * Click "Log Out" to call `logout()` and navigate to `/login`.
* **Dependencies**: `currentSession`, `logout`, `adminWingFilter`, `setAdminWingFilter`, `staffSelectedClass`, `setStaffSelectedClass`, `parentActiveChildId`, `setParentActiveChildId`, `unreadNotifsCount`, `setIsNotifOpen`, `activeParentStudent`.

### 2.3 Desktop Sidebar (`src/components/common/Sidebar.jsx`)
* **Functionality**:
  * 256px wide fixed/sticky sidebar on `md:` screens.
  * Renders role-specific navigation links with active route highlighting.
  * Shows unread/pending badge counts (e.g. pending approvals badge).
  * Nursery Theme variant: Uses colorful rounded pills, cheerful pastel backgrounds, and kid-friendly icons.
* **Interactions**: Click nav link to navigate between sub-routes without page reload.
* **Dependencies**: `currentSession.role`, `location.pathname`, `pendingApprovalsCount`, `activeParentStudent.wing`.

### 2.4 Mobile Bottom Navigation (`src/components/common/BottomNav.jsx`)
* **Functionality**:
  * Fixed bottom bar on viewports `< 768px`.
  * Compact 5-tab navigation tailored to the active role.
  * Displays active route icons and badge counters.
* **Interactions**: One-tap navigation between primary workspace sections.
* **Dependencies**: `currentSession.role`, `location.pathname`, `pendingApprovalsCount`.

### 2.5 Absentee & Section Drawer (`src/components/common/AbsentDrawer.jsx`)
* **Functionality**:
  * Slide-over right drawer triggered when an administrator or staff member clicks any class card or roll call row.
  * Displays class room, teacher name, enrolled count, present count, absent count, and attendance %.
  * **Tab 1: Absentees & Leaves**: Detailed cards for absent students with roll number, parent name, guardian phone number, unexcused reason, and a 1-tap **"Mark Present"** button that regularizes attendance in real time.
  * **Tab 2: Full Section Roster**: Complete table of all enrolled students in the section with roll number, name, gender, fee status, and attendance status.
* **Interactions**:
  * Switch between "Absentees & Leaves" and "Full Section Roster" tabs.
  * Click "Mark Present" on any absentee card to invoke `toggleStudentAttendance(std.id, 'Present')`.
  * Click backdrop or close button (`X`) to dismiss drawer.
* **Dependencies**: `absentDrawerClassId`, `setAbsentDrawerClassId`, `state.classes`, `state.students`, `toggleStudentAttendance`.

### 2.6 Notification Drawer (`src/components/common/NotificationDrawer.jsx`)
* **Functionality**:
  * Slide-over right drawer displaying real-time system, academic, fee, and attendance alerts.
  * Notifications are scoped to the active role (`ALL`, `ADMIN`, `STAFF`, `PARENT`).
  * Categorized by severity (`alert` / red, `warning` / amber, `success` / emerald, `info` / blue).
* **Interactions**:
  * Click "Mark Read" to clear unread indicator.
  * Close drawer via backdrop or top `X` icon.
* **Dependencies**: `isNotifOpen`, `setIsNotifOpen`, `state.notifications`, `markNotifsAsRead`.

### 2.7 Official Fee Receipt Modal (`src/components/common/ReceiptModal.jsx`)
* **Functionality**:
  * High-fidelity, printable computer-generated fee transaction receipt.
  * Displays school crest, affiliation #213089, school code 08912, unique receipt ID (`REC-2026-XXXX`), student name, class, roll number, payment mode, date, time, reference hash, itemized particulars, total amount paid, and remaining balance.
  * Includes authorized Accounts Officer stamp and digital verification seal.
* **Interactions**:
  * Click **"Print / PDF"** to trigger native `window.print()` (with isolated `@media print` styling).
  * Click **"Done"** or close icon to dismiss modal.
* **Dependencies**: `activeReceipt`, `setActiveReceipt`.

### 2.8 Toast Notification Feedback (`src/components/common/Toast.jsx`)
* **Functionality**:
  * Fixed bottom-right toast banner providing immediate visual feedback for all mutation actions (roll call saved, fee payment realized, notice dispatched, report card published, etc.).
  * Auto-dismisses after 4000ms.
* **Dependencies**: `toast` state from `AppContext`.

### 2.9 Route Guard (`src/components/auth/ProtectedRoute.jsx`)
* **Functionality**:
  * Ensures strict authorization boundary per route.
  * If unauthenticated: redirects to `/login`.
  * If role mismatch: blocks access, triggers an alert toast, and redirects user to their authorized home workspace (`/admin/overview`, `/staff/section`, or `/parent/feed`).
* **Dependencies**: `currentSession`, `allowedRole`.

---

## 3. Authentication & Gateway Routes

### 3.1 Role Login Gateway (`/login` or `/`)
* **Component**: `src/components/auth/RoleLoginGateway.jsx`
* **Route**: `/` (redirects to `/login`), `/login`
* **Purpose**: Primary entrance portal presenting the user with clear selection between three isolated role workspaces.
* **UI Structure**:
  * Brand header with school crest, CBSE details, and session metadata.
  * **"Reset Demo Data"** pill button with refresh icon.
  * Three interactive portal selection cards:
    1. **Administration Portal**: Principals and office desk (`/login/admin`).
    2. **Staff & Faculty Portal**: Early educators, class teachers, subject specialists (`/login/staff`).
    3. **Parent & Guardian Portal**: Multi-wing family access (`/login/parent`).
  * Informational footer highlighting pure static client-side reactive architecture.
* **User Interactions**:
  * Click "Reset Demo Data" to reset all records to initial state (`resetDemoData()`).
  * Click any portal card to navigate to its dedicated login view.
* **Backend / State Dependencies**: `resetDemoData()`.

### 3.2 Administrator Login (`/login/admin`)
* **Component**: `src/components/auth/AdminLogin.jsx`
* **Route**: `/login/admin`
* **Purpose**: Dedicated sign-in for school administrative leadership.
* **UI Structure**:
  * Navigation link "Back to Role Gateway".
  * Sign-in form with User ID / Email input, Password input, and submit button.
  * **Quick-Fill Demo Account Pill**: "Principal / Office Desk (`admin@school.edu`)" with 1-click Auto-Fill.
* **User Interactions**:
  * Click "Auto-Fill" demo pill to populate fields.
  * Submit form to call `login()` with Admin profile (`Dr. V. K. Malhotra`, Principal) and redirect to `/admin/overview`.
* **Backend / State Dependencies**: `login()`.

### 3.3 Staff & Faculty Login (`/login/staff`)
* **Component**: `src/components/auth/StaffLogin.jsx`
* **Route**: `/login/staff`
* **Purpose**: Dedicated sign-in for faculty across Nursery, Primary, and High School wings.
* **UI Structure**:
  * Sign-in form with official Email input, Password input, and submit button.
  * Three **Quick-Fill Demo Staff Account Pills**:
    1. **Ms. Ananya (Nursery Wing)**: Lead Educator, Sunshine Room (`ananya.nursery@school.edu`).
    2. **Mrs. Priya (Wing 1–7)**: Class Teacher, Class 3-A (`priya.3a@school.edu`).
    3. **Mr. Rajesh (Wing 8–10)**: Science Subject Specialist (`rajesh.sci@school.edu`).
* **User Interactions**:
  * Click any staff demo pill to auto-fill credentials and select the corresponding wing scope.
  * Submit form to call `login()` with selected staff profile and redirect to `/staff/section`.
* **Backend / State Dependencies**: `login()`.

### 3.4 Parent & Guardian Login (`/login/parent`)
* **Component**: `src/components/auth/ParentLogin.jsx`
* **Route**: `/login/parent`
* **Purpose**: Secure family access for parents with multi-child enrollments.
* **UI Structure**:
  * Toggle between **"Password"** mode and **"Mock OTP"** mode.
  * Registered Mobile Number / Parent ID input.
  * In Password mode: Password input.
  * In Mock OTP mode: 4-digit verification code input (prefilled with `4321`).
  * **Quick-Fill Demo Account Pill**: "Mr. Sharma (Parent of Kabir, Aarav & Ananya)" with 1-click Auto-Fill.
* **User Interactions**:
  * Switch between Password and Mock OTP authentication modes.
  * Click "Auto-Fill" pill to populate credentials.
  * Submit form to call `login()` with Parent profile linked to 3 children across Nursery, Primary, and High School wings, redirecting to `/parent/feed`.
* **Backend / State Dependencies**: `login()`.

---

## 4. Administration Workspace (`/admin/*`)

* **Parent Component**: `src/components/admin/AdminDashboard.jsx`
* **Route Guard**: `allowedRole="ADMIN"`

### 4.1 Executive Overview (`/admin/overview`)
* **Purpose**: Principal's executive cockpit providing campus-wide operational metrics and live attendance monitoring.
* **Components & Sub-sections**:
  * **Executive Welcome Banner**: Principal's title, academic session, and inline Wing Scope switcher (`ALL`, `WING_NURSERY`, `WING_1_7`, `WING_8_10`).
  * **Top 4 KPI Metric Cards**:
    1. *Students Overall Attendance %*: Average percentage with trend indicator (+1.4%).
    2. *Staff Attendance & Work*: Number of staff present vs total, with direct link to Staff Matrix.
    3. *Today's Fee Collection (₹)*: Amount collected today, synchronized in real time with receipts.
    4. *Pending Approvals Queue*: Count of pending parent leave applications and staff notes.
  * **Campus-Wide Roll Call Monitor Grid**:
    * Cards for each section (Nursery, LKG, UKG, Classes 1 through 10).
    * Shows section name, room, class teacher, attendance percentage bar, enrolled student count, and present/absent counts.
    * **"Inspect Roll Call"** button on each card.
  * **Quick Administrative Action Shortcuts**: 1-click shortcuts to Record Fee Payment, Post Official Circular, Add Section, or Review Approvals.
* **User Interactions**:
  * Click any wing filter pill to recalculate all KPIs and filter the section grid.
  * Click "Inspect Roll Call" on any section card to trigger `<AbsentDrawer />` for that class.
  * Click KPI card links to jump directly to detailed tabs.
* **Backend Dependencies**: `state.students`, `state.classes`, `state.staffMembers`, `state.approvals`, `state.todayCollectedFees`, `adminWingFilter`, `overallAttendancePct`, `setAbsentDrawerClassId`.

### 4.2 Staff Directory & Performance Matrix (`/admin/staff`)
* **Purpose**: Institutional oversight of teaching staff, attendance regularization, duty leave tracking, and academic workload.
* **Components & Sub-sections**:
  * View Mode Switcher: **"PERFORMANCE"** vs **"ATTENDANCE"**.
  * Wing Filter Pills (`ALL`, `WING_NURSERY`, `WING_1_7`, `WING_8_10`) and Staff Search Bar.
  * **Performance Matrix View**: Table / card list showing staff photo avatar, name, wing, role, subject specialization, attendance rate %, syllabus progress bar, diary posts count, report cards published %, approvals cleared %, and weekly teaching hours.
  * **Staff Attendance & Duty Leave View**:
    * Live status badge (Present, On Leave).
    * **"Toggle Status"** action: Mark Present or Mark On Leave.
    * When marking on leave: Prompt to select and assign a **substitute proxy teacher** from available staff.
* **User Interactions**:
  * Filter staff by wing or search by name/subject.
  * Toggle staff status between Present and On Leave.
  * Assign substitute proxy teacher, updating timetable coverage.
* **Backend Dependencies**: `state.staffMembers`, `toggleStaffStatus()`, `addNotification()`.

### 4.3 Daily Roll Call Monitor (`/admin/attendance`)
* **Purpose**: Operational control room for tracking morning roll call submissions from homeroom teachers and specialists.
* **Components & Sub-sections**:
  * Sub-tabs: **"STUDENT"** vs **"STAFF"** attendance monitors.
  * Daily roll call status table: Lists all classes, assigned room, class teacher name, submission timestamp (e.g. `08:30 AM`), present count, absent count, attendance %, and verification badge.
  * Clickable row action: "Open Section Roster" to open `<AbsentDrawer />`.
* **User Interactions**:
  * Switch between Student Roll Call and Staff Attendance views.
  * Click any class row to launch `<AbsentDrawer />`.
* **Backend Dependencies**: `state.classes`, `state.students`, `classSubmissions`, `setAbsentDrawerClassId`.

### 4.4 Student Attendance Review & Alerts (`/admin/attendance-overview`)
* **Component**: `src/components/attendance/AdminAttendanceOverview.jsx`
* **Purpose**: Proactive identification of chronic absenteeism, CBSE attendance threshold compliance (< 75%), and dispatching formal attendance warning notices to parents.
* **Components & Sub-sections**:
  * **Filters**: Wing Selector (`ALL`, Nursery, 1–7, 8–10), Class Selector, Term Range (`TERM_1`, `THIS_MONTH`, `ACADEMIC_YEAR`), Attendance Threshold Selector (65%, 75%, 80%), and Student Search Query.
  * **Attendance Summary Cards (`AttendanceSummaryCards.jsx`)**:
    * Overall Attendance Rate (with color-coded badge).
    * Total Students in Scope.
    * Students Below Threshold (alert count).
    * Official Warning Notices Sent Count.
  * **Low Attendance Flagged Students Table**:
    * Checkbox column for single and bulk student selection.
    * Student name, class, roll number, cumulative attendance %, days present vs total working days, consecutive absence streak counter.
    * Last notice sent status badge.
    * Action button: **"Send Notice"** per row.
  * **Bulk Action Bar**: Appears when 1 or more students are checked; displays count of selected students and button **"Send Warning Notices"**.
  * **Modal (`SendNoticeModal.jsx`)**:
    * Pre-configured official notice templates:
      1. *Standard Attendance Warning*: Formal CBSE compliance notification.
      2. *Urgent Meeting Request*: In-person / virtual parent-teacher conference request.
      3. *Medical Certificate Request*: For regularizing consecutive illness absences.
    * Editable message body, recipient count preview, and Confirm Dispatch button.
* **User Interactions**:
  * Adjust threshold (e.g. toggle between 65%, 75%, 80%) to re-filter table.
  * Select/deselect individual students or click "Select All".
  * Open notice modal, pick template, customize message, and confirm dispatch (`sendAttendanceNotice()`).
* **Backend Dependencies**: `state.students`, `state.classes`, `state.attendanceNotices`, `sendAttendanceNotice()`.

### 4.5 Fee Collection & Financial Ledgers (`/admin/fees`)
* **Purpose**: Central fee management desk, student payment collection, invoice status tracking, and instant receipt generation.
* **Components & Sub-sections**:
  * Top KPI strip: Total Dues Collected Today (₹), Outstanding Balance across school, Total Enrolled Students.
  * Student Ledger Table: Search student by name, roll number, or class; filter by fee status (`Paid`, `Partial`, `Overdue`).
  * Displays student name, class, total fees, paid amount, balance outstanding, and fee status badge.
  * Action button: **"Record Payment"** per student row.
  * **Interactive Record Payment Form / Modal**:
    * Displays selected student details and current pending balance.
    * Amount input field (prefilled with outstanding balance).
    * Payment Mode selector: `Online UPI`, `Cash`, `Cheque / DD`, `Bank Transfer / NEFT`, `Credit / Debit Card`.
    * Transaction Note input field.
    * Submit button: **"Realize Payment & Issue Receipt"**.
* **User Interactions**:
  * Search and filter student fee ledgers.
  * Record payment for any student; immediately triggers `recordPayment()`, recalculates balances, adds revenue to daily total, logs transaction in student history, and displays `<ReceiptModal />`.
* **Backend Dependencies**: `state.students`, `state.todayCollectedFees`, `recordPayment()`, `setActiveReceipt()`.

### 4.6 Unified Approvals Queue (`/admin/approvals`)
* **Purpose**: Centralized authorization workflow for student leaves, parent communications, and staff duty leaves.
* **Components & Sub-sections**:
  * Filter pills: `ALL`, `PARENT` requests (sick leaves, planned travel, doctor notes), `STAFF` requests (duty leaves, proxy authorization).
  * Requests Table / Card List: Request ID, student/staff name, class, type, date range, submitted reason, submission timestamp, and current status (`Pending`, `Approved`, `Rejected`).
  * Action Buttons: **"Approve"** (emerald) and **"Reject"** (rose).
  * Optional Reviewer Note input modal.
* **User Interactions**:
  * Review leave application details.
  * Click "Approve" or "Reject". Approving a student leave automatically updates the student's status to `'Leave'` across all rosters and attendance views.
* **Backend Dependencies**: `state.approvals`, `resolveApproval()`.

### 4.7 Class & Section Builder (`/admin/classes`)
* **Purpose**: Academic structure configuration, section capacity planning, and class teacher mappings.
* **Components & Sub-sections**:
  * Summary grid of all existing classes and sections grouped by wing.
  * Displays Grade, Section, Room number, Total students, and Assigned Class Teacher.
  * Action: **"Change Class Teacher"** dropdown.
  * **"Add Class / Section" Modal**:
    * Grade selector (Classes 1 through 10, or Pre-Primary).
    * Section identifier input (`A`, `B`, `C`, etc.).
    * Room Number input.
    * Class Teacher assignment selector.
    * Submit button: **"Create Section"**.
* **User Interactions**:
  * Create new class sections via modal (`addClassSection()`).
  * Reassign class teacher (`updateClassTeacherAssignment()`).
* **Backend Dependencies**: `state.classes`, `state.staffMembers`, `addClassSection()`, `updateClassTeacherAssignment()`.

### 4.8 Circulars & Broadcasted Announcements (`/admin/announcements`)
* **Purpose**: Principal office communication channel for publishing official school notices, examination schedules, and emergency alerts.
* **Components & Sub-sections**:
  * **Announcement Composer Card**:
    * Circular Title input.
    * Target Audience selector (`All`, `Parents`, `Staff`, `Classes 1-7`, `Classes 8-10`).
    * Priority selector (`Normal`, `High / Pinned`).
    * Message textarea.
    * Action button: **"Publish Circular"**.
  * **Chronological Published Feed**: List of active announcements with author title, publication timestamp, target audience badge, pinned indicator, and broadcast body.
* **User Interactions**:
  * Compose and broadcast announcements (`publishAnnouncement()`). Broadcasted notices immediately appear in the Staff and Parent feeds.
* **Backend Dependencies**: `state.announcements`, `publishAnnouncement()`.

---

## 5. Staff & Faculty Workspace (`/staff/*`)

* **Parent Component**: `src/components/staff/StaffDashboard.jsx`
* **Route Guard**: `allowedRole="STAFF"`
* **Adaptive Workspaces**: Dynamically branches between three teaching personas:
  1. **Nursery Lead Educator** (Ms. Ananya Roy, Sunshine Room) $\rightarrow$ renders `NurseryStaffView.jsx`.
  2. **Primary Homeroom Teacher** (Mrs. Priya Sharma, Class 3-A).
  3. **High School Subject Specialist** (Mr. Rajesh Kumar, Science across 8-A, 9-B, 10-A).

---

### 5A. Nursery Specialist Workspace (`NurseryStaffView.jsx`)

#### 5A.1 My Room Overview (`/staff/section`)
* **Purpose**: Early childhood room dashboard, morning toddler check-in, and daily routine tracker.
* **Components**: Morning greeting banner, toddler attendance counters, circle time agenda, toddler cards displaying meal and mood status.
* **Interactions**: Quick toggle to roll call or daily care tracker.

#### 5A.2 One-Tap Attendance Roll Call (`/staff/attendance`)
* **Purpose**: Cheerful, high-touch attendance taking for nursery toddlers.
* **Components**:
  * Toddler card grid with child photo/avatar, toddler name, and large tactile status buttons:
    * ☀️ **Present** (emerald)
    * 🌙 **Absent** (rose)
    * 📝 **Leave** (amber)
  * Summary bar with Present, Absent, and Attended % metrics.
  * **"Submit Sunshine Attendance"** button.
* **Interactions**:
  * Click status emoji button to toggle toddler status.
  * Submit roll call, recording class submission timestamp and notifying parents.
* **Backend Dependencies**: `toggleStudentAttendance()`, `submitClassAttendance()`.

#### 5A.3 Early Care & Attendance Alerts (`/staff/attendance-overview`)
* **Purpose**: Attendance tracking and care alert monitoring for pre-primary toddlers.
* **Components**: `StaffAttendanceOverview` with `isNursery=true`.
* **Interactions**: Review toddler absence streaks and dispatch gentle care notes to parents.

#### 5A.4 Daily Care & Craft Feed (`/staff/diary`)
* **Purpose**: Two distinct early childhood logging tools:
  1. **Toddler Daily Care Tracker**:
     * Toddler selector dropdown.
     * **Meal Intake**: Buttons for `Finished All 🥣`, `Half Eaten 🥪`, `Picky / Little 🍎`.
     * **Nap Duration**: Buttons for `1 Hour 💤`, `1.5 Hours 😴`, `No Nap 🧸`.
     * **Mood**: Buttons for `Happy & Active 😊`, `Playful & Cheerful 🎨`, `Fussy / Crying 😢`, `Energetic ⚡`.
     * **Hydration / Diaper Log**: Notes on diaper changes or water intake.
     * Teacher Care Note textarea.
     * Button: **"Save Daily Care Log"** (notifies parent immediately).
  2. **Sunshine Craft & Activity Photo Board**:
     * Photo Title, Activity Tag (`Finger Painting`, `Sensory Play`, `Clay Modeling`), and Caption.
     * Gradient thumbnail preview.
     * Button: **"Share to Sunshine Craft Feed"**.
* **Interactions**:
  * Log care updates for any toddler (`updateChildCareTracker()`).
  * Publish craft artwork to the parent feed (`addNurseryCraftPhoto()`).
* **Backend Dependencies**: `updateChildCareTracker()`, `addNurseryCraftPhoto()`.

#### 5A.5 Stickers & Milestones Awarder (`/staff/report-card`)
* **Purpose**: Non-numeric, positive reinforcement milestone awarder.
* **Components**:
  * Toddler selector dropdown.
  * Milestone Category selector (`Rhymes & Songs`, `Colors & Fine Motor`, `Sharing & Social`, `Gross Motor & Play`).
  * Sticker badge picker (⭐ Star, 🎨 Palette, 🦁 Lion, 🚀 Rocket, 🎵 Music, 🌈 Rainbow).
  * Achievement Title and Teacher Remark input.
  * Live Milestone Certificate preview.
  * Action button: **"Award Milestone Sticker"**.
* **Interactions**: Award sticker to toddler; logs to child's milestone portfolio and notifies parent.
* **Backend Dependencies**: `awardMilestoneSticker()`.

#### 5A.6 Weekly Activity Roster (`/staff/timetable`)
* **Purpose**: Play-based timetable (Circle time, sensory play, fruit break, playground, storytelling, quiet nap).
* **Interactions**: Browse daily routine by period.

#### 5A.7 Parent Notes & Dietary Requests (`/staff/approvals`)
* **Purpose**: Review parent absence notices, dietary restrictions, and pickup authorization notes.
* **Interactions**: Approve / acknowledge parent requests with custom teacher feedback.

---

### 5B. Primary Homeroom Workspace (Mrs. Priya Sharma, Class 3-A)

#### 5B.1 Assigned Homeroom Overview (`/staff/section`)
* **Purpose**: Homeroom teacher dashboard for Class 3-A.
* **Components**: Homeroom statistics, enrolled student cards, school circulars alert banner, WorkspaceCardGrid linking to all sub-modules, and today's subject schedule.

#### 5B.2 Faculty Student Directory & 360° Comprehensive Profile (`/staff/students`)
* **Purpose**: Dedicated holistic student information hub allowing teachers and specialists to inspect individual student profiles, academic performance, attendance compliance, homework submissions, fee ledgers, and parent communication records.
* **Components & Sub-sections**:
  * **Operational Telemetry Bar**: Animated counters for Total Enrolled Scholars, Present Today, Absent/On Leave, and CBSE Risk Watchlist (<75%).
  * **Search & Multi-Parameter Filter Toolbar**:
    * Instant search bar (Name, Roll No, Admission ID, Guardian Name).
    * Class/Section selector (scoped to assigned faculty teaching scope).
    * Attendance status quick filter pills (`All`, `Present`, `Absent`, `CBSE Risk <75%`).
    * Sorting dropdown (Roll Number, Name, Attendance %, Pending Dues).
    * Grid View vs. Data Table View toggle.
  * **Master Roster Directory List**:
    * Student cards with photo/monogram avatar, class badge, roll number, admission ID, live attendance status chip, attendance percentage gauge, and fee payment status chip.
    * 1-click action: "Inspect 360° Profile" opening the comprehensive student dossier.
  * **360° Comprehensive Student Dossier**:
    * **Hero Header**: Scholar photo, full name, Roll #, Admission ID, House, Blood Group, CBSE Registration number, parent contact card, and 1-click `← Back to Student Directory` button.
    * **Attendance Alert Banner**: Displays conditional warning if student's cumulative session attendance is below 75% CBSE threshold.
    * **5-Tab Deep Profile Architecture**:
      1. *Academic & Examination Record*: Term marks breakdown (CCE Grade-only matrix for Wing 1-7; Theory 80 + Practical 20 for Wing 8-10; Milestone stickers for Nursery), aggregate %, board grade, and teacher remarks.
      2. *Attendance Log & Compliance*: Working days, attended days, %, period-wise breakdown (P1-P8 for Wing 8-10), care log (for Nursery), and dispatch log of formal warning notices.
      3. *Class Diary & Homework*: Class homework assignments, subject tags, due dates, attachment file links, and submission statuses.
      4. *Fee Ledgers & Receipts*: Itemized term dues, total due, paid amount, balance, and verified payment receipts history (view-only).
      5. *Guardian & Leave Petitions*: Parent contact details, address, and recent leave applications with approval status and teacher notes.
* **User Interactions**:
  * Real-time search and filter across students.
  * Switch between card grid and table views.
  * Click any student card or table row to inspect their 360° dossier.
  * Return seamlessly to directory list with 1-click back button.
* **Backend Dependencies**: `state.students`, `state.classes`, `state.diaryPosts`, `state.approvals`, `timetableData`.

#### 5B.3 Single Homeroom Roll Call & Integrated Attendance Alerts (`/staff/attendance`)
* **Purpose**: Unified attendance workspace combining daily roll call register with low-attendance risk alerts and notice dispatching.
* **Components**:
  * Sub-tabs: **"Daily Roll Call Register"** and **"Attendance Alerts & Watchlist"**.
  * Student roster table (8 students).
  * Status toggle buttons: **Present**, **Absent**, **Leave**.
  * Reason input for absent students (e.g. "Unnotified", "Sick").
  * **"Submit Morning Roll Call"** button.
  * Integrated low attendance alert watchlist (<75% threshold) with Send Notice modal.

#### 5B.4 Diary & Homework Composer (`/staff/diary`)
* **Purpose**: Assign homework and daily notices to Class 3-A.
* **Components**:
  * Homework composer: Subject selector (`Environmental Studies`, `Mathematics`, `English`, `Hindi`), Title, Description, Due Date, and simulated attachment toggle.
  * Feed of previously posted homework entries.
* **Interactions**: Compose and post homework (`addDiaryPost()`), syncing to Parent Diary feed.

#### 5B.5 Continuous Evaluation Report Cards (`/staff/report-card`)
* **Purpose**: Grade-only co-scholastic assessment (CBSE Primary grading guidelines).
* **Components**:
  * Student selector dropdown (e.g. Aarav Sharma).
  * Subject grades matrix: English, Hindi, Mathematics, EVS, Art & Craft, Physical Education (Dropdowns for `A+`, `A`, `B+`, `B`, `C`).
  * Co-scholastic domain ratings (`Curiosity & Inquiry`, `Discipline & Politeness`, `Teamwork & Sharing`).
  * Class Teacher Remark textarea.
  * Action button: **"Save & Publish Report Card"**.
* **Interactions**: Edit grades and publish report card (`saveAndPublishReportCard()`), making grades visible in the Parent Portal.

#### 5B.6 Weekly Timetable (`/staff/timetable`)
* **Purpose**: Class 3-A room 104 weekly period schedule.

#### 5B.7 Section Approvals (`/staff/approvals`)
* **Purpose**: Review leave requests submitted by Class 3-A parents.

#### 5B.8 School Circulars (`/staff/announcements`)
* **Purpose**: View broadcasted announcements filtered for primary faculty.

---

### 5C. High School Specialist Workspace (Mr. Rajesh Kumar, Science)

#### 5C.1 Specialist Section Overview (`/staff/section`)
* **Purpose**: Overview of assigned senior classes (Class 8-A, Class 9-B, Class 10-A).
* **Components**: Section selector dropdown, lab schedule, subject syllabus progress.

#### 5C.2 Period-Wise Attendance Roll Call (`/staff/attendance`)
* **Purpose**: Period-based roll call for subject specialists.
* **Components**:
  * Active Section selector (`8-A`, `9-B`, `10-A`).
  * Period selector (e.g. `Period 2 - Physics Lab`).
  * Elective subject filter (`ALL`, `Computer Applications`, `Sanskrit`).
  * Student list with period status toggles (`Present`, `Absent`).
  * **"Submit Period Attendance"** button.
* **Interactions**:
  * Update period attendance (`updatePeriodAttendance()`).
  * Submit period roll call (`submitClassAttendance()`).

#### 5C.3 Specialist Attendance Review (`/staff/attendance-overview`)
* **Purpose**: Review attendance across all 3 teaching classes and flag chronic absentees.

#### 5C.4 Lab & Subject Homework Diary (`/staff/diary`)
* **Purpose**: Assign subject-specific lab reports, physics problem sets, and science homework.

#### 5C.5 CBSE Numeric Marks Matrix (`/staff/report-card`)
* **Purpose**: Secondary school grading with Theory (80) + Practical / Internal (20) marks.
* **Components**:
  * Student selector (e.g. Ananya Sharma).
  * Numeric mark inputs for Science, Math, English, Social Science, Elective:
    * Theory input (Max 80).
    * Practical / Lab input (Max 20).
    * Automatic calculation of Total (100), Subject Grade, Grand Total (500), Overall %, and CBSE Board Grade (`A1`, `A2`, `B1`, `B2`, `C1`, `C2`).
  * Specialist remarks textarea.
  * Action button: **"Publish Board Report Card"**.
* **Interactions**: Input theory/practical marks and publish report card (`saveAndPublishReportCard()`).

#### 5C.6 Specialist Master Timetable (`/staff/timetable`)
* **Purpose**: Master timetable across lab sessions and lecture periods for 8-A, 9-B, and 10-A.

#### 5C.7 Specialist Approvals (`/staff/approvals`)
* **Purpose**: Academic leave review for students enrolled in science sections.

---

## 6. Parent & Guardian Workspace (`/parent/*`)

* **Parent Component**: `src/components/parent/ParentDashboard.jsx`
* **Route Guard**: `allowedRole="PARENT"`
* **Multi-Child Profile Switcher**: User can toggle between three children at any time:
  1. **Kabir Sharma** (Nursery – Sunshine Room) $\rightarrow$ renders `NurseryParentView.jsx` with `data-theme="nursery"`.
  2. **Aarav Sharma** (Class 3-A – Primary Wing).
  3. **Ananya Sharma** (Class 9-B – High School Wing).

---

### 6A. Nursery Child View (Kabir Sharma — `NurseryParentView.jsx`)

#### 6A.1 Sunshine Feed & Arrival (`/parent/feed`)
* **Purpose**: Pre-primary daily feed, live arrival tracker, and morning mood.
* **Components**:
  * Toddler Arrival Banner: Real-time arrival status (e.g. "Arrived safely at Sunshine Room at 08:45 AM").
  * Teacher Welcome Card: Ms. Ananya's daily focus note.
  * Latest Daily Care Snapshot (quick view of meals, nap, and mood).
  * Recent Milestone Badges display.

#### 6A.2 Daily Care & Craft Board (`/parent/diary`)
* **Purpose**: Comprehensive toddler wellness log and craft photo gallery.
* **Components**:
  * **Daily Care Tracker Card**:
    * Meals consumed badge (`Finished All 🥣`, etc.).
    * Nap duration badge (`1.5 Hours 😴`).
    * Mood indicator (`Playful & Cheerful 🎨`).
    * Teacher care observation note.
  * **Sunshine Craft & Artwork Gallery**:
    * Photo gallery of classroom art projects.
    * Title, caption, activity tag, timestamp.
    * Interactive **"Like / Heart"** button with live like counter.

#### 6A.3 Stickers & Milestone Certificate (`/parent/report-card`)
* **Purpose**: Digital milestone achievement certificate.
* **Components**:
  * Visual printable certificate decorated with cheerful illustrations.
  * Displays child name, room, and all awarded stickers with title, date, and teacher remark.
  * **"Print / Download Certificate"** button.

#### 6A.4 Nursery Kit & Term Fees (`/parent/fees`)
* **Purpose**: Pre-primary term fee ledger, learning kit dues, and payment.
* **Components**:
  * Summary card: Total fees, paid amount, pending balance.
  * Itemized breakdown: Pre-primary tuition, sensory art kit, activity kit.
  * **"Pay Online Now"** button $\rightarrow$ opens mock payment modal.
  * Receipt history with **"View Receipt"** trigger.

#### 6A.5 Play Schedule & Theme Days (`/parent/timetable`)
* **Purpose**: Weekly sensory routine and upcoming dress-up / theme days (e.g. "Yellow Sunshine Day", "Animal Mask Day").

#### 6A.6 Leave & Dietary Notes (`/parent/requests`)
* **Purpose**: Submit toddler leave notices or dietary / allergy instructions to Ms. Ananya.
* **Components**: Request composer (Type: `Sick Leave`, `Dietary Note`, `Doctor Visit`), date picker, note textarea, and status tracker of past requests.

---

### 6B. Primary & High School Child View (Aarav - 3-A & Ananya - 9-B)

#### 6B.1 Daily Feed & Real-Time Alerts (`/parent/feed`)
* **Purpose**: Central parent communications hub and live attendance banner.
* **Components**:
  * **Daily Attendance Alert Banner**:
    * If Present: Emerald banner showing arrival timestamp (e.g. `Present — Marked at 08:30 AM`).
    * If Absent: Prominent rose/red alert banner showing teacher absentee note, contact button to school desk, and link to submit leave note.
    * If Leave: Amber banner showing approved leave status.
  * **Official Attendance Warning Alert**: Displayed if an official notice was sent by Admin/Staff (shows attendance %, threshold, days present, and official message).
  * **Official School Circulars Feed**: Broadcasted announcements from Principal.
  * **Student Profile Overview Card**: Roll number, class teacher, room, emergency contact.
* **Interactions**:
  * Click "Submit Leave Note" from attendance banner to jump to Requests tab.
  * Expand/read official circulars.

#### 6B.2 Homework & Class Diary (`/parent/diary`)
* **Purpose**: Track daily homework, assignment deadlines, and download teacher attachments.
* **Components**:
  * Subject-wise homework cards (e.g. Science, Mathematics, EVS).
  * Assignment title, detailed instructions, due date, submission status.
  * Attachment chip with **"Download File"** action.

#### 6B.3 Online Fee Balance & Ledgers (`/parent/fees`)
* **Purpose**: View fee dues, pay online, and access official receipts.
* **Components**:
  * Fee Status Banner: Displays outstanding balance (e.g. `₹0.00` or `₹22,500`), due date, and payment status badge (`Paid`, `Partial`).
  * Particulars Breakdown: Tuition fee, lab charges, library dues, examination fees.
  * **"Pay Online Now"** button (enabled when balance > 0):
    * Opens modal with payment method selection (`UPI / QR`, `Credit / Debit Card`, `Net Banking`).
    * 1-second simulated checkout process.
    * Immediately deducts balance, generates official receipt, and triggers `<ReceiptModal />`.
  * **Past Payment History Table**: List of past transactions with date, reference hash, amount, and **"View Receipt"** button.

#### 6B.4 Official Academic Report Card (`/parent/report-card`)
* **Purpose**: Official term evaluation and printable progress report.
* **Adaptive Content**:
  * **For Aarav (Class 3-A, Primary)**:
    * Subject grades table (`English`, `Hindi`, `Math`, `EVS`, `Art`, `PE`) with letter grades (`A+`, `A`, etc.).
    * Co-scholastic domain evaluations (`Curiosity`, `Discipline`, `Teamwork`).
    * Attendance % and Class Teacher Remark.
  * **For Ananya (Class 9-B, High School)**:
    * CBSE Senior Secondary Marks Table:
      * Columns: Subject, Theory Marks (out of 80), Practical Marks (out of 20), Total Marks (out of 100), Subject Grade (`A1`, `A2`, `B1`, etc.).
    * Grand Total (out of 500), Overall Percentage (e.g. `87.4%`), Board Grade (`A2`).
    * Attendance % and Teacher Remark.
  * **Actions**: **"Print / Download Report Card"** button (activates `@media print`).

#### 6B.5 Timetable & School Calendar (`/parent/timetable`)
* **Purpose**: Class schedule and annual academic calendar.
* **Components**:
  * Sub-tab Switcher: **"Weekly Timetable"** vs **"School Calendar"**.
  * **Timetable View**: Monday through Friday period grid showing period timings, subject, and assigned teacher name.
  * **School Calendar View**: Chronological list of upcoming events (Unit Tests, Mid-Term Exams, Sports Day, Parent-Teacher Meeting, Winter Break) with date badges and event tags.

#### 6B.6 Leave Requests & School Notes (`/parent/requests`)
* **Purpose**: Submit formal leave applications and track approval status.
* **Components**:
  * **New Request Composer**:
    * Request Type selector (`Sick Leave`, `Planned Family Leave`, `Emergency / Bereavement`, `Doctor Appointment`).
    * Date Range picker.
    * Reason / Note textarea.
    * Submit button: **"Submit Application"**.
  * **Submitted Applications History**:
    * Cards for past requests with status badge (`Pending` in yellow, `Approved` in emerald, `Rejected` in rose).
    * Shows submission date, leave dates, reason, and official reviewer note from Principal / Class Teacher.
* **Interactions**:
  * Submit leave application (`submitParentRequest()`), which immediately updates the Admin Approvals Queue.
* **Backend Dependencies**: `state.approvals`, `submitParentRequest()`.

---

## 7. Cross-Portal Reactive State & Mutation Inventory

All user interactions map to specific mutation functions exposed by `AppContext.jsx`. When redesigning the UI in Google Stitch, every one of these mutation hooks must remain intact:

| Mutation Handler | Triggering UI Location | State Updates & Side Effects |
| :--- | :--- | :--- |
| `login(sessionData)` | All Login Pages (`/login/*`) | Sets `currentSession`, hydrates role defaults, saves to `SESSION_STORAGE_KEY`, emits toast. |
| `logout()` | Global Header | Clears `currentSession`, removes session from `localStorage`, redirects to `/login`. |
| `resetDemoData()` | Role Gateway (`/login`) | Clears `localStorage`, reloads fresh initial seed data from `seedData.js`. |
| `toggleStudentAttendance(id, status, reason)` | Staff Roll Call, AbsentDrawer | Updates student's daily status, increments/decrements `daysPresent`, recalculates `attendancePct` and `consecutiveAbsences`, syncs `reportCard.attendancePercentage`. |
| `updatePeriodAttendance(id, periodKey, status)` | High School Staff Attendance | Updates `periodAttendance[periodKey]` for specialist periods. |
| `submitClassAttendance(classId, period)` | Staff Attendance Submit button | Records `classSubmissions[classId]` with timestamp, present/absent counts, and attended %; fires Parent alert if target child is absent; logs Admin notification. |
| `toggleStaffStatus(staffId, status, proxyId)` | Admin Staff Directory | Updates staff `status`, assigns `proxyAssigned` substitute teacher, updates schedule coverage. |
| `recordPayment({ studentId, amount, mode, note })` | Admin Fees, Parent Online Pay | Reduces student `feeDetails.balance`, increments `feeDetails.paidAmount`, increments `todayCollectedFees`, creates `receiptObj`, sets `activeReceipt` (opens modal). |
| `resolveApproval(approvalId, status, note)` | Admin Approvals, Staff Approvals | Updates approval status to `Approved` or `Rejected`; if student leave is approved, automatically updates student status to `'Leave'`. |
| `submitParentRequest({ studentId, type, dates, note })` | Parent Requests Tab | Prepends new request object to `state.approvals` with status `'Pending'`; sends Admin notification. |
| `publishAnnouncement({ title, message, audience, priority })` | Admin Announcements | Prepends announcement to `state.announcements`; broadcasts to target portals. |
| `addDiaryPost({ classId, title, subject, desc, dueDate, attachment })` | Staff Diary Tab | Prepends homework to `state.diaryPosts`; alerts parents in that class. |
| `saveAndPublishReportCard(studentId, data)` | Staff Report Card Tab | Saves grades/marks to `student.reportCard`, sets `published: true`, unlocks report card in Parent Portal. |
| `updateChildCareTracker(studentId, updates)` | Nursery Staff Diary Tab | Updates `student.careTracker` (meal, nap, mood, diaper), notifies parent. |
| `awardMilestoneSticker(studentId, milestone)` | Nursery Staff Stickers Tab | Prepends sticker to `student.milestones`, awards certificate badge, notifies parent. |
| `addNurseryCraftPhoto(classId, craftData)` | Nursery Staff Craft Tab | Prepends craft to `craftPhotos` for all toddlers in section; notifies parents. |
| `sendAttendanceNotice({ studentIds, message, sender, threshold })` | Admin & Staff Attendance Overview | Dispatches official warning notices to selected students, updates `attendanceNotices`, notifies parents and admin. |
| `addClassSection(classData)` | Admin Classes Builder | Appends new class section to `state.classes`. |
| `updateClassTeacherAssignment(classId, updates)` | Admin Classes Builder | Updates class teacher mapping in `state.classes`. |

---

## 8. Responsive Behavior & Visual Design System

### 8.1 Breakpoint Strategy
* **Mobile (< 768px)**:
  * Sidebar is hidden (`hidden md:flex`).
  * BottomNav is fixed at bottom (`md:hidden fixed bottom-0`).
  * Padding adjusts (`p-4` instead of `p-8`).
  * Grid layouts drop from 4 columns to 1 or 2 columns (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`).
  * Drawers (`AbsentDrawer`, `NotificationDrawer`) span full screen width.
* **Tablet (768px – 1024px)**:
  * Sidebar appears (256px).
  * BottomNav is hidden.
  * Header displays condensed wing pills and child switchers.
* **Desktop (> 1024px)**:
  * Full layout with multi-column metrics, detailed tables, and sticky headers.
  * Main content container capped at `max-w-7xl mx-auto`.

### 8.2 Color Palettes & Visual Tokens
1. **Core SaaS Palette (`data-theme="core"`)**:
   * App Background: `#F8FAFC`
   * Surface: `#FFFFFF` with borders `#E2E8F0`
   * Sidebar Dark Accent: `#0F172A`
   * Primary Brand Blue: `#2563EB` (Hover: `#1D4ED8`, Light: `#EFF6FF`, Border: `#DBEAFE`)
   * Secondary Accent Teal: `#0D9488`
   * Status Colors: Success `#10B981` (Emerald), Warning `#F59E0B` (Amber), Danger `#EF4444` (Rose)
2. **Nursery Palette (`data-theme="nursery"`)**:
   * App Background: `#FFFDF4` with `.nursery-doodle-bg` SVG pattern (smiling suns, clouds, stars, balloons)
   * Sunshine Yellow: `#FFC700`
   * Sky Blue: `#00BBF9`
   * Playful Pink: `#FF4D6D`
   * Mint Green: `#06D6A0`
   * Purple: `#8338EC`
   * Deep Violet Text: `#1E1B4B`
   * Border Accent: `#FED7AA`
   * Generous rounded corners (`rounded-3xl`, `rounded-2xl`) and tactile bounce (`pop-card`).

---

## 9. Google Stitch Redesign Preservation Checklist

When creating screens and redesigning the UI using Google Stitch MCP, verify that the following items are **never removed or broken**:

- [ ] **All Routes & Navigation Paths**: Must keep all routes `/login`, `/login/admin`, `/login/staff`, `/login/parent`, `/admin/*`, `/staff/*`, and `/parent/*`.
- [ ] **Role Protection & Route Guards**: Unauthenticated users or wrong roles must be redirected correctly.
- [ ] **Central Reactive Store**: All forms and actions must continue binding to `AppContext.jsx` methods.
- [ ] **Dual Theme Support**: The visual toggle between the clean professional Core ERP theme and the colorful Nursery theme with SVG doodles must be preserved.
- [ ] **Multi-Child Switcher**: Parents must remain able to switch effortlessly between Kabir (Nursery), Aarav (Class 3-A), and Ananya (Class 9-B).
- [ ] **Nursery Specialized Workspaces**:
  - Daily Care Tracker (Meals, Nap, Mood, Diaper).
  - Sunshine Craft & Activity photo feed with like button.
  - Milestone stickers & non-numeric printable certificate.
- [ ] **Primary vs High School Academics**:
  - Primary (Class 3-A): Grade-only report cards (`A+`, `A`, etc.) with co-scholastic domains.
  - High School (Class 9-B): Theory (80) + Practical (20) marks matrix with automated CBSE Board Grade calculation.
- [ ] **Attendance & Warning System**:
  - Daily roll call with instant absentee calculation.
  - `<AbsentDrawer />` with 1-click "Mark Present" regularization.
  - Low attendance filter (< 75%) and `<SendNoticeModal />` with notice templates.
- [ ] **Financials & Ledgers**:
  - Real-time fee balance calculation.
  - Instant online payment simulation.
  - Official printable `<ReceiptModal />` with transaction metadata.
- [ ] **Approvals & Leave Sync**: Approving a student leave must continue updating the student's status to `'Leave'` in the shared store.
- [ ] **Printable Views**: Official fee receipts and report cards must retain print-ready stylesheets (`@media print`).
- [ ] **Mobile Responsiveness**: Persistent desktop sidebar must switch cleanly to `<BottomNav />` on small screens.
