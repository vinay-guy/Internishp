# Reverse-Engineered Navigation System Analysis: ManchesterTech Campus ERP
**Target Application:** [SIR MV PU College — Campus ERP](https://manchestertech.vercel.app)  
**Inspection Source:** Production Client Bundles (`index-BmRoQMfN.js`, `BrandContext-DxBgAvLt.js`, `api-DK0A1Lai.js`, `sampleData-DLDUgWTT.js`, `manifest.webmanifest`)  
**Scope:** Complete Reverse-Engineering of Frontend Navigation Architecture, Routing Mechanics, Interaction Patterns, State Persistence, and Responsive Behaviors.

---

## Executive Summary

The ManchesterTech Campus ERP employs a **Single-Page Virtualized Tab Architecture (State-Driven SPA Navigation)** synchronized with the **HTML5 History API (`pushState` / `popstate`)**, rather than standard URL pathname routing (such as React Router or Next.js route segmenting). 

### Architectural Tenets:
1. **Zero Pathname Drift:** The URL pathname remains permanently pinned to `/`. All module switching is orchestrated in-memory via React state (`activeTab`).
2. **Virtual History Stack:** Deep navigation into modules pushes synthetic history tokens (`{ mtInner: true }`) to the browser history, enabling standard hardware/browser back buttons to return to the dashboard without reloading.
3. **Dual-Mode Desktop Tile Sidebar:** Left sidebar with a two-stage responsive width (`68px` collapsed icon-only $\leftrightarrow$ `112px` expanded/pinned) with hover detection and `localStorage` persistence.
4. **Mobile Slide-Over Off-Canvas Drawer:** On viewports $< 768\text{px}$, the sidebar transitions to a full-height fixed drawer with a backdrop dimmer overlay and body scroll-locking.
5. **Role-Partitioned Access Hierarchy:** Navigation items are synthesized dynamically through a role-based capability factory (`vn(role)`), spanning 10 distinct institutional personas.
6. **Cross-Module Inter-Link Protocol (`mt-goto` & `mt-return`):** Custom DOM events that allow deep entity transitions (e.g. from Timetable into Student Profile) with exact scroll-position restoration upon returning.

```
+----------------------------------------------------------------------------------------------------+
|                                      GLOBAL HEADER (Sticky 64px)                                   |
| [≡ Mobile Menu] [Logo] SIR MV PU College • Campus ERP        [🔍 Ctrl+K] [🔔 Notifications] [👤 Profile] |
+-----------------------+----------------------------------------------------------------------------+
| DESKTOP SIDEBAR       | MAIN CONTENT WORKSPACE (p-4 sm:p-6 lg:p-10)                                 |
| (68px or 112px)       |                                                                            |
|                       |  [← Back to Dashboard]  Module Title • Subtitle                            |
| [🏠 Dashboard]        |  ------------------------------------------------------------------------  |
| [📅 Timetable]        |                                                                            |
| [👥 Students]         |  <ActiveModuleComponent onExit={() => setActiveTab('dashboard-home')} />   |
| [📝 Tests]            |                                                                            |
| [📊 Board Marks]      |  - Lazy-loaded via React.lazy()                                            |
| [📹 Live Class]       |  - Suspense fallback with 3-dot pulse animation                            |
| [🛡️ Security]        |  - Sub-tabs & filter state preserved in sessionStorage                     |
| ...                   |                                                                            |
| [More Tools Divider]  |                                                                            |
| [📄 Question Suite]   |                                                                            |
| [📋 Report Cards]     |                                                                            |
|                       |                                                                            |
| [📌 Pin Names Toggle] |                                                                            |
+-----------------------+----------------------------------------------------------------------------+
```

---

## 1. How Navigation Is Initiated

Navigation within the platform is initiated across **8 distinct interaction channels**:

| # | Channel | Trigger Element | Destination / Behavior |
|---|---|---|---|
| **1** | **Left Tile Sidebar** | Interactive vertical tiles (`.mt-nav-tile`) | Activates target module tab (`targetTab`), updates active tile styling, and closes mobile drawer if open. |
| **2** | **Dashboard Workspace Grid** | High-contrast card tiles (`.mt-tile-card`) | Rendered on `dashboard-home`. Displays 72px icons, title, and "Open $\rightarrow$" CTA. Jumps directly to target tab. |
| **3** | **Global Command Palette** | Keyboard shortcut `Ctrl + K`, `⌘K`, or `/` | Opens fuzzy-search modal (`Mn`). Filters across all user-permitted modules (`label` + `description`). Enter/click navigates. |
| **4** | **On-Screen Back Button** | Top-left `<button title="Back to Dashboard">` | Displayed on every sub-module page. Reverts view to `dashboard-home`. |
| **5** | **Hardware / Browser Back** | Browser back button (`popstate` event) | Intercepted via `popstate` listener. Closes modals/drawers first; otherwise navigates back to `dashboard-home`. |
| **6** | **Inter-Module Custom Events** | `window.dispatchEvent(new CustomEvent('mt-goto'))` | Jumps from one module into another (e.g. Attendance $\rightarrow$ Student Profile) and records return state. |
| **7** | **Notification Deep Linking** | Notification bell item click | Reads `notification.link_tab`. Navigates to target tab and closes notification popover. |
| **8** | **URL Deep Linking / PWA** | Query param `?openTab=<tabId>` or Service Worker push | On initial boot, queries `openTab`, navigates, and sanitizes URL with `replaceState`. |

---

## 2. Complete Navigation Hierarchy & Route Tree

The system serves **10 distinct user roles**. Navigation arrays are returned by the internal factory function `vn(user.role)`.

### 2.1 Complete Route / Tab Directory
The table below documents every single destination tab recognized by the application layout:

| Tab Identifier (`targetTab`) | Module Title (`C[e]`) | Category / Domain | Primary Component Target |
|---|---|---|---|
| `dashboard-home` | Dashboard Overview | Core Home | `Ln` (Hero + Module Card Grid) |
| `staffs` | Staffs Directory | Human Resources | `yi` (Teaching & Non-Teaching Roster) |
| `students` | Students Directory | Academic Administration | `si` (Enrolled Scholars & Bio) |
| `classes` | Classes & Sections | Academic Structure | `ci` (PUC Classrooms & Rooms) |
| `batches` | Batches | Batch Allocation | `BatchesComponent` |
| `tests` | Tests & Assessments | Examination | `TestsComponent` (Unit Tests & NEET/JEE) |
| `board-marks` | Board Marks | State Board Tracking | `BoardMarksComponent` |
| `questions` | Questions Bank | Question Paper Suite | `QuestionsComponent` (4-Set Generator) |
| `reports` | Reports & Analytics | Institutional Intelligence | `ts` (Attendance & Marks Reports) |
| `attendance` | Attendance Operations | Operations & Compliance | `oa` (Daily Class & Staff Attendance) |
| `timetable` | Timetable Matrix | Academic Scheduling | `zs` (Room, Class & Faculty Schedule) |
| `timetable-generator`| Timetable Generator | Algorithmic Planning | `TimetableGeneratorComponent` |
| `exam-management` | Exam Management | Exam Control | `ExamManagementComponent` (Seating/Duties) |
| `my-exam-duty` | My Exam Duties | Faculty Tasks | `FacultyExamDutyComponent` |
| `invigilator-requests`| Invigilator Requests | Department Head Duty | `InvigilatorRequestsComponent` |
| `invigilation-scan` | Invigilation Attendance | Security & Floor | `InvigilationScanComponent` (QR Scan) |
| `exam-seating` | Exam Seating | Student & Parent | `ExamSeatingComponent` (Desk/Floor Alloc) |
| `live-class` | Class Recordings | E-Learning | `LiveClassComponent` (Video Streams) |
| `sms` | SMS & Parent Broadcast | Communication | `SmsComponent` (Parent SMS Gateway) |
| `noticeboard` | Institutional Noticeboard | Campus Communication | `NoticeboardComponent` (Circulars) |
| `counsellings` | Student Counselling | Student Welfare | `Bc` (Counselling Session Logs) |
| `college-calendar` | College Calendar | Institutional Calendar | `Uc` (Holidays, Terms & Events) |
| `discipline` | Student Discipline | Residential & Campus | `Qc` (Discipline Incidents & Warnings) |
| `floor-issues` | Reported Floor Issues | Facilities Maintenance | `Wc` (Maintenance Log Sheet) |
| `hostel` | Hostel Management | Residential Services | `Xi` (Hostel Blocks, Rooms, Beds) |
| `gate-pass` | Gate Pass & Outpasses | Campus Security | `Xi` (`initialTab="Outpass"`) |
| `blueprint` | Blueprint & Mapping | Infrastructure | `Zs` (Campus Architectural Layout) |
| `admission` | Admissions | Admissions Desk | `Hc` (Inquiries & Registrations) |
| `leaderboard` | Leaderboard | Academic Excellence | `oc` (Top Performers & Rankers) |
| `parent-connect` | Parent Connect | Voice Telephony | `Vc` (Hostel Calling & Call Logs) |
| `settings` | System Settings | System Administration | `hn` (Device Alerts & Configurations) |
| `report-card` | Report Card Suite | Evaluation | `ReportCardComponent` (Grading & Remarks) |
| `my-profile` | Staff Profile | Personal Account | `$c` (Staff Credentials & Bio) |

---

### 2.2 Role-Based Navigation Trees

```
========================================================================================
1. PRINCIPAL / EXECUTIVE ADMINISTRATOR (ADMIN, PRINCIPAL) — 27 Modules
========================================================================================
├── [Core]
│   └── My Dashboard (dashboard-home)
├── [Academic Operations]
│   ├── Staffs Directory (staffs)
│   ├── Students Directory (students)
│   ├── Classes & Sections (classes)
│   ├── Batches (batches)
│   └── Admission Desk (admission)
├── [Curriculum & Examination]
│   ├── Tests & Assessments (tests)
│   ├── Board Marks (board-marks)
│   ├── Question Paper Suite (questions)
│   ├── Exam Management & Invigilation (exam-management)
│   └── Leaderboard (leaderboard)
├── [Scheduling & Telemetry]
│   ├── Attendance Operations (attendance)
│   ├── Timetable Matrix (timetable)
│   ├── Timetable Generator (timetable-generator)
│   └── Live Class Recordings (live-class)
├── [Campus Operations & Facilities]
│   ├── Campus Blueprint (blueprint)
│   ├── Hostel Management (hostel)
│   ├── Gate Pass Security (gate-pass)
│   ├── Reported Floor Issues (floor-issues)
│   └── Student Discipline (discipline)
└── [Communications & Welfare]
    ├── Parent Connect Voice Desk (parent-connect)
    ├── SMS Broadcast Gateway (sms)
    ├── Official Noticeboard (noticeboard)
    ├── Student Counselling (counsellings)
    ├── College Calendar (college-calendar)
    ├── Institutional Reports (reports)
    └── System Settings (settings)

========================================================================================
2. TEACHING FACULTY / LECTURER (TEACHER) — 11 Menu Items + 2 More Tools
========================================================================================
├── Primary Menu Items:
│   ├── My Dashboard (dashboard-home)
│   ├── My Timetable & Schedule (timetable)
│   ├── My Class Students (students)
│   ├── Tests & Assessments (tests)
│   ├── Board Marks (board-marks)
│   ├── Class Recordings (live-class)
│   ├── My Exam Duties (my-exam-duty)
│   ├── Counselling (counsellings)
│   ├── College Calendar (college-calendar)
│   ├── Announcements & Noticeboard (noticeboard)
│   └── Notifications & Alerts (settings)
└── More Tools (Secondary):
    ├── Question Paper Suite (questions)
    └── Report Card Remarks (report-card)

========================================================================================
3. DEPARTMENT HEAD (HOD) — 10 Menu Items + 1 More Tool
========================================================================================
├── Primary Menu Items:
│   ├── HOD Dashboard (dashboard-home)
│   ├── Department Staff [Scoped] (staffs)
│   ├── Department Timetable [Scoped] (timetable)
│   ├── Department Students (students)
│   ├── Department Tests (tests)
│   ├── Exam Notifications (my-exam-duty)
│   ├── Duty Requests [Faculty Sub Picker] (invigilator-requests)
│   ├── College Calendar (college-calendar)
│   ├── Noticeboard (noticeboard)
│   └── Notifications (settings)
└── More Tools:
    └── Report Card Review (report-card)

========================================================================================
4. STUDENT (STUDENT) — 10 Menu Items + 1 More Tool
========================================================================================
├── Primary Menu Items:
│   ├── My Overview (dashboard-home)
│   ├── Class Timetable (timetable)
│   ├── My Attendance (attendance)
│   ├── Missed Class Videos (live-class)
│   ├── Tests & Marks (tests)
│   ├── My Outpass Requests (gate-pass)
│   ├── Exam Seating Allocation (exam-seating)
│   ├── Hostel Information (hostel)
│   ├── Parent Connect [Hostel Phone] (parent-connect)
│   └── Noticeboard (noticeboard)
└── More Tools:
    └── My Report Card (report-card)

========================================================================================
5. PARENT / GUARDIAN (PARENT) — 7 Menu Items + 1 More Tool
========================================================================================
├── Primary Menu Items:
│   ├── Ward Overview (dashboard-home)
│   ├── Daily Attendance (attendance)
│   ├── Outpass Approvals [OTP Verification] (gate-pass)
│   ├── Exam Seating Details (exam-seating)
│   ├── Parent Connect [Calling Hours] (parent-connect)
│   ├── Fee Ledgers & Receipts (fee)
│   └── College Notices (noticeboard)
└── More Tools:
    └── Progress Report Card (report-card)

========================================================================================
6. FLOOR ATTENDER (FLOOR_ATTENDER) — 8 Menu Items
========================================================================================
└── Floor Dashboard (dashboard-home)
    ├── My Profile (my-profile)
    ├── Daily Lecture Record [Topic Taught Log] (attendance)
    ├── Exam Invigilation Attendance [QR Scan] (invigilation-scan)
    ├── Floor Timetable [Room 201–204] (timetable)
    ├── Reporting Issues [Maintenance] (floor-issues)
    ├── Announcements & Duty Notices (noticeboard)
    └── Notifications (settings)

========================================================================================
7. CAMPUS GATE SECURITY (GATE_STAFF) — 4 Menu Items
========================================================================================
└── Security Dashboard (dashboard-home)
    ├── Gate Pass & Outpass [4-Digit OTP Scan] (gate-pass)
    ├── Student Identification [Photo & ID Lookup] (students)
    └── Security Circulars (noticeboard)

========================================================================================
8. RESIDENTIAL HEAD WARDEN (HEAD_WARDEN) — 10 Menu Items
========================================================================================
└── Hostel Dashboard (dashboard-home)
    ├── Hostel Management [Blocks, Floors, Beds] (hostel)
    ├── Campus Blueprint (blueprint)
    ├── Night Roll-Call & Study Tracking (attendance)
    ├── Hostel Outpasses [Check-In/Out] (gate-pass)
    ├── Hosteller Registry & Admissions (students)
    ├── Student Discipline Incidents (discipline)
    ├── Parent Connect [Calling Records] (parent-connect)
    ├── Announcements & Mess Notices (noticeboard)
    └── Notifications (settings)

========================================================================================
9. ADMINISTRATIVE NON-TEACHING STAFF (NON_TEACHING_STAFF) — 5 Menu Items + 1 Tool
========================================================================================
├── Staff Dashboard (dashboard-home)
├── Staff Directory (staffs)
├── Student Admissions Registry (students)
├── Accounts & Fee Desk (fee)
├── Noticeboard (noticeboard)
└── More Tools: Report Card Bulk Printing (report-card)

========================================================================================
10. EXAMINATION CONTROLLER (EXAM_DEPARTMENT) — 2 Menu Items
========================================================================================
├── Exam Management [Rooms, Seating, Invigilators] (exam-management)
└── Question Paper Suite [4-Set Generator] (questions)
```

---

## 3. Navigation Controls & Structural Elements

### 3.1 The Left Navigation Tile Sidebar (`Sn`)
The desktop sidebar is implemented in `Sn` with the following physical and interaction architecture:
- **Width Profiles:**
  - Collapsed Width: `68px` (`md:w-[68px]`).
  - Expanded / Pinned Width: `112px` (`md:w-28`).
- **Tile Geometry:**
  - Each tile is a flex column container (`mt-nav-tile`):
    - Top: 40x40px rounded icon surface (`w-10 h-10 rounded-[10px] bg-white`).
    - Bottom: 2-line condensed label (`text-[11px] font-semibold leading-tight line-clamp-2 px-0.5 min-h-[26px]`).
    - Active Indicator: Driven by CSS selector `[data-active="true"]`.
- **Label Visibility Mechanics:**
  - If collapsed, labels have `md:opacity-0 pointer-events-none`.
  - When expanded or hovered, labels transition to `opacity-100`.
- **Hover Expansion:**
  - Hovering on the `<aside>` component executes `onMouseEnter` $\rightarrow$ debounced timer $\rightarrow$ expands width to `112px`.
  - Un-hovering triggers `onMouseLeave` $\rightarrow$ reverts to `68px` unless pinned.
- **Pinning / Unpinning (`localStorage`):**
  - Pin toggle button in sidebar header: `title={isPinned ? 'Unpin names' : 'Keep names visible'}`.
  - Toggles `localStorage.setItem('mt-sidebar-wide', isPinned ? '1' : '0')`.
- **Divider for Secondary Tools:**
  - If a role possesses `otherTools`, a subtle separator is injected:
    ```jsx
    <div className="pt-3 mt-2 border-t border-white/10">
      <div className="pb-1.5 text-center text-[10px] font-semibold text-[#e6c28f]/80">More tools</div>
      <nav>{otherTools.map(renderTile)}</nav>
    </div>
    ```

### 3.2 Global Header (`Cn`)
Sticky 64px institutional bar (`mt-navbar sticky top-0 z-40 h-16`):
1. **Mobile Menu Toggle (Hamburger):**
   - Visible strictly on mobile (`md:hidden`).
   - Button with `<Menu className="w-5 h-5" />`, `aria-label="Open menu"`.
   - Invokes `onMenuClick` to slide in the mobile drawer.
2. **Institutional Identity:**
   - College crest / logo with golden ring border.
   - College Name (`font-extrabold text-white text-sm sm:text-base font-heading`).
   - Tagline badge (`Campus ERP`) and Campus Name (`SIRMV Campus`).
3. **Command Palette Search Pill:**
   - Visible on desktop (`hidden md:flex`).
   - Search button styling: `bg-white/10 hover:bg-white/20 text-white text-xs`.
   - Contains label "Search pages" and keyboard badge `<kbd>Ctrl K</kbd>`.
4. **Notification Center Popover:**
   - Bell icon with unread badge counter (`h > 9 ? '9+' : h`).
   - Auto-polls `/notifications/me` every 60 seconds (`setInterval(y, 60000)`).
   - Dropdown card allows 1-click navigation to the alert's origin tab via `b(item)` $\rightarrow$ `onNavigate(item.link_tab)`.
5. **Quick User Switcher & Profile:**
   - Dropdown modal with click-outside detection and `Escape` key listeners.
   - Displays current role badge, branch name, and 1-click switches between demo accounts.

### 3.3 Dashboard Workspace Grid (`Ln`)
When `activeTab === 'dashboard-home'`, the main work surface acts as an interactive navigational landing board:
- **Hero Header:** Displays personalized greeting, current user name, role badge, and role description.
- **Primary Modules Grid:**
  - Responsive CSS Grid: `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-6`.
  - Cards: White rounded-2xl containers with 72px icons (`mt-tile-icon`), title label (`text-[15px] font-semibold`), and hover interaction (`mt-tile-go` displaying `Open →`).
  - Clicking any tile immediately fires `onNavigateTab(item.targetTab)`.
- **Secondary Tools Grid:** Rendered below under header "More tools" with identical grid ergonomics.

---

## 4. Routing Mechanism & URL Architecture

### 4.1 Client-Side State Routing (No Router Library)
Contrary to traditional React web apps that import `react-router-dom` or Next.js App Router, ManchesterTech uses a **zero-dependency state router**:

```mermaid
stateDiagram-v2
    [*] --> DashboardHome: App Boot
    DashboardHome --> InnerModule: Click Nav Tile / Card / Ctrl+K
    
    state InnerModule {
        [*] --> ViewLoaded: React.lazy() & Suspense
        ViewLoaded --> SubTabs: Switch Day/Week/Month
        SubTabs --> EntityJump: Click Student/Staff
    }
    
    InnerModule --> DashboardHome: Click Back Button (<ArrowLeft>)
    InnerModule --> DashboardHome: Browser Back (popstate intercepted)
    EntityJump --> TargetModule: CustomEvent('mt-goto')
    TargetModule --> InnerModule: CustomEvent('mt-return') [Restores Scroll]
```

### 4.2 Synchronization with Browser History
To prevent the user from being trapped or accidentally exiting the site when pressing the browser back button, the system coordinates with `window.history`:

1. **Pushing Synthetic State on Forward Navigation:**
   ```javascript
   useEffect(() => {
     let isInner = !!(window.history.state && window.history.state.mtInner);
     if (activeTab !== 'dashboard-home' && !isInner) {
       // Push a virtual inner state
       window.history.pushState({ ...window.history.state || {}, mtInner: true }, '');
     } else if (activeTab === 'dashboard-home' && isInner) {
       // Clean up history stack when explicitly returning home
       isExplicitBack.current = true;
       window.history.back();
     }
   }, [activeTab]);
   ```
2. **Intercepting `popstate` on Back Navigation:**
   ```javascript
   useEffect(() => {
     let handlePopState = () => {
       if (isExplicitBack.current) {
         isExplicitBack.current = false;
         return;
       }
       if (currentTabRef.current === 'dashboard-home') return;

       // If mobile drawer or modal is open, close it first without leaving page
       if (isMobileDrawerOpen.current) {
         setMobileDrawerOpen(false);
         restoreInnerState();
         return;
       }

       // Otherwise, return to the dashboard
       setActiveTab('dashboard-home');
     };

     window.addEventListener('popstate', handlePopState);
     return () => window.removeEventListener('popstate', handlePopState);
   }, []);
   ```

### 4.3 URL Deep Linking & Sanitization
The platform allows external deep linking via query string parameters:
- Format: `https://manchestertech.vercel.app/?openTab=timetable`
- Lifecycle:
  1. App reads `new URLSearchParams(window.location.search).get('openTab')`.
  2. If present, sets `activeTab = openTab`.
  3. Immediately sanitizes the URL to clean root without triggering a page reload:
     ```javascript
     window.history.replaceState({}, '', window.location.pathname);
     ```

### 4.4 Dynamic Document Title
Updates the browser tab title reactively based on module dictionary `C`:
```javascript
useEffect(() => {
  document.title = activeTabName 
    ? `${activeTabName} | ${brand.collegeName}`
    : `${brand.collegeName} | ${brand.tagline}`;
}, [activeTabName, brand.collegeName, brand.tagline]);
```

---

## 5. Breadcrumb & Sub-Module Navigation Header

When an inner module is active (`activeTab !== 'dashboard-home'`), the workspace renders a unified top navigation rail:

```
+-----------------------------------------------------------------------------------------------+
|  [ ← Back Button ]   MODULE TITLE (e.g. Class Timetable)                                      |
|                      SIR MV PU College • Weekly Lecture Matrix & Proxy Duties                 |
+-----------------------------------------------------------------------------------------------+
```

### Technical Implementation:
```jsx
<div className="space-y-6 max-w-7xl mx-auto">
  {/* Standard Navigation & Breadcrumb Header */}
  <div className="flex items-center gap-3 pb-2 border-b border-[#ded9cf]">
    <button
      onClick={() => setActiveTab('dashboard-home')}
      className="p-2 bg-[#fdfcfb] hover:bg-white border border-[#ded9cf] rounded-xl text-slate-600 transition"
      title="Back to Dashboard"
      aria-label="Back to Dashboard"
    >
      <ArrowLeft className="w-4 h-4" />
    </button>
    <div>
      <h1 className="text-lg font-bold text-slate-900 font-heading">
        {moduleTitle}
      </h1>
      <p className="text-xs text-slate-500">
        {brand.collegeName} • {moduleSubtitle}
      </p>
    </div>
  </div>

  {/* Embedded Sub-Module Component */}
  <SubModuleComponent onExit={() => setActiveTab('dashboard-home')} />
</div>
```

---

## 6. Inter-Module Jumping: The `mt-goto` & `mt-return` Protocol

A distinctive pattern in this architecture is the **Stateful Cross-Module Transit System**.

### The Problem It Solves:
In traditional SPAs, clicking a student's name inside the **Timetable** or **Hostel Attendance** view to inspect their profile destroys the originating scroll position and filter state.

### ManchesterTech's Solution:
```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Timetable as Timetable Module
    participant AppLayout as App Shell Controller
    participant Students as Student Directory Module

    User->>Timetable: Click Scholar "Rahul S"
    Timetable->>AppLayout: dispatchEvent('mt-goto', { tab: 'students', key: 'mt-open-student', id: 412 })
    AppLayout->>AppLayout: Save to sessionStorage('mt-return'): { tab: 'timetable', scroll: 680 }
    AppLayout->>AppLayout: Save to sessionStorage('mt-open-student'): 412
    AppLayout->>Students: Mount <Students /> with student 412 opened
    Note over Students: User inspects student profile & remarks
    User->>Students: Click "Return" / dispatchEvent('mt-return')
    AppLayout->>AppLayout: Read sessionStorage('mt-return')
    AppLayout->>Timetable: Switch activeTab back to 'timetable'
    AppLayout->>Timetable: Polling scrollTo({ top: 680, behavior: 'auto' })
```

---

## 7. Responsive & Mobile Navigation Behavior

### 7.1 Breakpoint Specification
- **Desktop Viewport ($\ge 768\text{px}$ / `md`):**
  - Left tile sidebar is mounted in normal flow (`md:relative md:shrink-0 md:h-full`).
  - Mobile hamburger toggle in header is hidden (`hidden md:inline-flex`).
  - Search command button (`Ctrl K`) is displayed.
- **Mobile Viewport ($< 768\text{px}$):**
  - Left sidebar becomes an off-canvas drawer (`fixed top-0 left-0 h-screen z-50`).
  - Hidden off-screen by default: `-translate-x-full`.
  - Hamburger button appears in header.
  - Search command button collapses into a small icon.

### 7.2 Off-Canvas Drawer Mechanics
1. **Trigger:** User taps hamburger icon $\rightarrow$ `setIsOpen(true)`.
2. **Animation:** Drawer slides in with custom spring easing:
   ```css
   transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] translate-x-0
   ```
3. **Backdrop Layer:**
   ```jsx
   <div 
     className="fixed inset-0 bg-black/40 z-40 md:hidden animate-backdrop-in"
     onClick={onClose}
     aria-hidden="true" 
   />
   ```
4. **Body Scroll Lock:**
   ```javascript
   useEffect(() => {
     if (isOpen) {
       let previous = document.body.style.overflow;
       document.body.style.overflow = 'hidden';
       return () => { document.body.style.overflow = previous; };
     }
   }, [isOpen]);
   ```
5. **Auto-Dismissal:** Selecting any tile navigates to the tab and immediately invokes `onClose()`.

---

## 8. Navigation State Persistence Matrix

| State Item | Storage Key | Storage Mechanism | Lifecycle & Scope |
|---|---|---|---|
| **Active Tab** | `mt-active-tab` | `sessionStorage` | Persists across page refreshes (`F5`). Scoped to `{ uid, tab }`. Cleared if another user logs in. |
| **Sidebar Width (Pin)** | `mt-sidebar-wide` | `localStorage` | Persists permanently across sessions (`'1'` for 112px pinned, `'0'` for 68px collapsed). |
| **Cross-Module Return** | `mt-return` | `sessionStorage` | Ephemeral transit stack. Removed as soon as the return animation completes. |
| **Entity Transit Keys** | `mt-open-student`, `mt-open-staff` | `sessionStorage` | Carries target entity ID across modules. |
| **Tab Sub-Filter State** | `mt-ps:<tab>:<key>` | `sessionStorage` | Persists internal module states (e.g. active date, filter dropdowns). Cleared via `Vn(tab)`. |
| **College Branding** | `mt-brand` | `localStorage` | Custom institutional titles, logos, and taglines. |
| **Global Logout Reset** | `Hn()` | Wipe loop | On sign-out, iterates and purges all keys starting with `mt-`. |

---

## 9. Page Transitions & Loading Architecture

1. **Component-Level Code Splitting:**
   - Every major module is wrapped in a resilient lazy-loader with automatic retries:
     ```javascript
     function L(factory, retries = 3, delay = 500) {
       return React.lazy(() => new Promise((resolve, reject) => {
         let attempt = (left) => {
           factory().then(resolve).catch((err) => {
             if (left <= 0) { reject(err); return; }
             setTimeout(() => attempt(left - 1), delay);
           });
         };
         attempt(retries);
       }));
     }
     ```
2. **Suspense Fallback Animation:**
   - While a chunk is loading over the network, `<tl />` renders three pulsing indicator dots:
     ```jsx
     <div className="mt-splash-pulse" role="status" aria-label="Loading">
       <i></i><i></i><i></i>
     </div>
     ```
3. **Clean Tab Remounting:**
   - `<yc resetKey={`${activeTab}-${rerenderCount}`}>` ensures that when jumping between views, memory leaks or stale event listeners are completely cleaned up.

---

## 10. Comparative Summary: ManchesterTech vs. Traditional Routing

| Feature | ManchesterTech Architecture | Standard React-Router / Next.js |
|---|---|---|
| **Routing Core** | State-driven (`activeTab` via React state) | URL segment-driven (`/dashboard`, `/students`) |
| **Browser URL** | Fixed pathname (`/`) with query param deep links | Deep nested path segments (`/app/students/412`) |
| **Back Button** | Intercepts `popstate` to return to dashboard | Pops route history or navigates up parent route |
| **Code Splitting** | `React.lazy()` with exponential retries | Route-level chunks (`react-router` or Next webpack) |
| **Module Navigation** | Sidebar tiles + Dashboard cards + `Ctrl+K` | Sidebar `<NavLink>` + Breadcrumb bar |
| **Scroll Restoration**| Explicit programmatic tracking via `mt-return` | Native browser or framework scroll restoration |
| **State Retention** | Granular scoped `sessionStorage` (`mt-ps:*`) | URL query state or global Redux / Zustand stores |
| **Mobile Transition**| Drawer with backdrop + body scroll-lock | Off-canvas drawer or bottom navigation bar |

---

## 11. Recommendations for Application Redesign

If you wish to adopt ManchesterTech's navigation ergonomics in your own system:

1. **Adopt the Dual-Width Desktop Sidebar:**
   - Use `w-[68px]` collapsed and `w-28` (`112px`) expanded/pinned. The vertical tile format (icon on top, label on bottom) is exceptionally compact and accommodates up to 25+ modules without vertical clutter.
2. **Implement the `popstate` Safety Net:**
   - Even if using React Router (`react-router-dom`), ensure that modals, drawers, and nested tabs intercept the hardware Back button so mobile users do not accidentally navigate away from the application.
3. **Incorporate the Global Command Palette (`Ctrl + K`):**
   - The fuzzy search across module titles and descriptions provides an instant keyboard-driven shortcut for administrators managing complex multi-wing institutions.
4. **Deploy the Inter-Module Return Protocol:**
   - When jumping from attendance or notices to inspect a student or teacher profile, preserve the origin scroll coordinate so educators can seamlessly return to their roll call without losing their position.
