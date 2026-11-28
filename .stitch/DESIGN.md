# Design System: Delhi Public Academy School ERP (Sahara Edition)
**Project Identifier:** `delhi-public-academy-erp`  
**Framework Target:** React 18 + Tailwind CSS 3.4  
**Design Paradigm:** Sahara Design System from Stitch (Warm Minimalism & Sun-Baked Simplicity)

---

## 1. Visual Theme & Atmosphere: Sahara — Warm Minimalism

The Delhi Public Academy ERP interface embodies the **Stitch Sahara Design System**:
* **North Star:** *"Sun-Baked Simplicity"* — Luxurious warmth meets disciplined minimalism. Golden tones, editorial serif headings, warm linen surfaces, and abundant whitespace.
* **Canvas Philosophy:** Every surface is warm-shifted. Harsh digital blues and cold sterile grays (`#0F172A`, `#F8FAFC`, `#E2E8F0`) are replaced by organic linen canvases (`#FAF5EE`), deep warm espresso text (`#3A302A`), and burnt sienna interactive highlights (`#C2652A`).
* **Emotional Impact:** The system conveys heritage, scholarly prestige, and approachable composure. It feels like reading a luxury academic journal or bespoke architectural monograph.

---

## 2. Sahara Color Palette & Functional Roles

| Descriptive Name | Hex Code | Tailwind Token | Semantic & Functional Role |
| :--- | :--- | :--- | :--- |
| **Burnt Sienna (Primary)** | `#C2652A` | `sahara.primary`, `blue-600`, `navy-700` | Signature Sahara primary CTA, active navigation tiles, focus outlines, and key metric accents. |
| **Deep Sienna Hover** | `#A34F19` | `sahara.hover`, `blue-700` | Interactive hover transitions for primary buttons and active link clicks. |
| **Warm Linen (Background)** | `#FAF5EE` | `sahara.linen`, `core.bg`, `navy-50` | Global ambient canvas background — warm, soft, glare-reducing, and restful. |
| **Deep Warm Espresso** | `#3A302A` | `sahara.espresso`, `core.text`, `navy-900` | High-contrast headline typography, primary card titles, and authoritative labels. |
| **Muted Espresso (Secondary)** | `#605850` | `sahara.600`, `core.muted`, `slate-500` | Subtitles, supporting copy, metadata timestamps, table headers, and inactive items. |
| **Warm Sand Hairline** | `#D8D0C8` | `sahara.400`, `core.border`, `slate-200` | Thin, warm architectural borders on cards, table dividers, input frames, and dialogs. |
| **Warm Stone Outline** | `#9A9088` | `sahara.500`, `slate-400` | Input inactive borders, subtle dividers, and muted icon indicators. |
| **Pure Surface White** | `#FFFFFF` | `core.surface`, `surface-container-lowest` | Elevated modular card interiors, modal sheets, and high-contrast tabular surfaces. |
| **Warm Sand Container** | `#F2ECE4` | `sahara.sand`, `surface_container`, `navy-100` | Sidebar background, secondary search containers, and table row hover states. |
| **Soft Peach Fixed** | `#FBE8D8` | `sahara.fixed`, `primary_fixed`, `blue-200` | Pill badge backgrounds, subtle highlight chips, and selected filter badges. |
| **Dusty Rose (Tertiary)** | `#8C3C3C` | `sahara.rose`, `tertiary`, `rose-600` | Sparse accent for emphasis: attendance caution notices, urgent circular tags, and warning badges. |
| **Warm Terracotta** | `#E08850` | `sahara.terracotta`, `primary_container` | Parent portal primary highlights and secondary metric gauges. |
| **Sahara Sun Gold** | `#D9A85A` | `sahara.gold` | Honors, merit stickers, milestone chips, and decorative accents. |
| **Dark Espresso Sidebar** | `#2A2420` | `sahara.950`, `core.sidebar` | Deep architectural anchors, school crest backings, and dark theme accents. |

---

## 3. Typography Rules

### 3.1 Type Families
* **Display & Editorial Serif:** `EB Garamond, Georgia, serif`  
  * *Role:* Large headline typography, crest inscriptions, and academic titles. Large sizes with tight leading evoke timeless editorial prestige.
* **Modern Geometric Sans-Serif:** `Manrope, Plus Jakarta Sans, Inter, sans-serif`  
  * *Role:* Body text, navigation copy, data tables, metrics, and interactive form controls. Provides a clean, modern, high-legibility contrast to the serif headings.

### 3.2 Type Hierarchy & Scale

| Style / Level | Font Size | Weight | Tracking | Leading | Functional Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Header** | `24px` – `30px` (`text-2xl` to `text-3xl`) | `900` (Black) | `-0.025em` (tight) | `1.15` | Portal landing gateways, Principal banner, main modal titles. |
| **Section Header** | `18px` – `20px` (`text-lg` to `text-xl`) | `800` (Extrabold) | `-0.02em` | `1.25` | Card group titles, drawer titles, child profile headers. |
| **Card Header** | `14px` – `16px` (`text-sm` to `text-base`) | `700` (Bold) | `normal` | `1.3` | Individual card titles, table section heads, modal subsection heads. |
| **Standard Body** | `12px` (`text-xs`) | `500` / `600` (Medium/Semibold) | `normal` | `1.45` | Table cell data, card descriptions, notification summaries, input values. |
| **Micro Caption / Overline** | `10px` – `11px` (`text-[10px]` to `text-[11px]`) | `700` / `800` (Bold/Black) | `+0.05em` (wide uppercase) | `1.2` | Table header categories, wing badges, roll numbers, timestamps. |
| **Metric Value (KPI)** | `28px` – `36px` (`text-3xl` to `text-4xl`) | `900` (Black) | `-0.03em` | `1.0` | Attendance percentages (`94.2%`), staff counters (`18/19`), revenue counters (`₹1,48,500`). |

---

## 4. Spacing & Spatial Rhythm

The system uses a strict **4px modular grid** (`0.25rem = 4px`):

* **Micro Spacing (`4px` – `8px` / `gap-1` to `gap-2`, `p-1` to `p-2`):** Inside segmented pill toggles, between avatar chips and user names, inside icon button containers.
* **Compact Spacing (`12px` – `16px` / `gap-3` to `gap-4`, `p-3` to `p-4`):** Table cell padding, card internal element separation, mobile modal padding, list item gaps.
* **Standard Component Spacing (`20px` – `24px` / `gap-5` to `gap-6`, `p-5` to `p-6`):** Card inner padding, grid separation between metric cards, drawer interior padding.
* **Macro Layout Spacing (`24px` – `32px` / `space-y-6`, `py-6` to `py-8`):** Vertical rhythm between major dashboard sections, banner margins, and outer page padding.
* **Max Viewport Boundaries:** The main workspace is horizontally bounded to `max-w-7xl` (`1280px`) and centered with `mx-auto`.

---

## 5. Layout Rules & Structural Principles

```
+-------------------------------------------------------------------------------------------------------+
|  GLOBAL STICKY HEADER (h-16, z-30, bg-white or bg-[#FFFDF4], border-b, px-4 sm:px-6 lg:px-8)         |
|  [School Crest + Affiliation]  |  [Contextual Switchers: Wing / Section / Child]  |  [Notif Bell + User] |
+-------------------------------------------------------------------------------------------------------+
|  DESKTOP SIDEBAR (w-64)      |  MAIN WORKSPACE CONTENT (flex-1 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8)   |
|  - Role Brand Pill           |  - Section Hero / Overview Banner (Gradient or Tactile Border)         |
|  - Nav Link Items            |  - Top 4 Metric KPI Cards (grid-cols-1 sm:grid-cols-2 lg:grid-cols-4)  |
|  - Pending Badges            |  - Data Grid / Table / Form Area (space-y-6)                           |
|  (Hidden on mobile <768px)   |  - Drawers (<AbsentDrawer />, <NotificationDrawer />)                  |
+------------------------------+------------------------------------------------------------------------+
|  MOBILE BOTTOM NAV (fixed bottom, z-40, md:hidden, 5 iconic tabs with badge indicators)               |
+-------------------------------------------------------------------------------------------------------+
```

### 5.1 Dual-Theme Background Execution
* **Core ERP:** Plain crisp background `bg-[#F8FAFC]` with slate borders.
* **Nursery Theme:** Automatically applied via `.nursery-doodle-bg`:
  ```css
  background-color: #FFFDF4;
  background-image: url("data:image/svg+xml,..."); /* 120x120 SVG at 0.16 opacity */
  background-repeat: repeat;
  background-size: 140px 140px;
  ```

### 5.2 Print Isolation Layout
* The system enforces strict isolation for printable documents (`ReceiptModal` and `ParentReportCard`):
  ```css
  @media print {
    body * { visibility: hidden; }
    .printable-area, .printable-area * { visibility: visible; }
    .printable-area { position: absolute; left: 0; top: 0; width: 100%; }
    .no-print { display: none !important; }
  }
  ```

---

## 6. Components & Element Specifications

### 6.1 Buttons & Interactive Controls

#### Primary Action Button (Core Theme)
* **Shape:** Subtly rounded rectangular (`rounded-xl` / `12px`).
* **Color:** Deep Academic Navy (`bg-navy-700` `#1E3A8A`) transitioning to Darker Navy (`hover:bg-navy-800` `#172554`).
* **Typography:** `text-xs font-bold text-white tracking-wide`.
* **Elevation:** Whisper-soft colored shadow `shadow-md shadow-navy-700/20`.
* **Hover Interaction:** Subtle vertical translation `translate-y-[-1px]` with smooth 150ms transition.

#### Primary Action Button (Nursery Theme)
* **Shape:** Generously rounded organic capsule (`rounded-2xl` / `16px`).
* **Color:** Vibrant two-tone gradient from Sky Cyan (`#00BBF9`) to Playroom Purple (`#8338EC`).
* **Typography:** `text-xs font-black text-white`.
* **Elevation:** Colored ambient shadow `shadow-md shadow-[#8338EC]/25`.
* **Hover Interaction:** Slight scale increase (`scale-[1.02]`) and spring lift.

#### Secondary / Neutral Outline Button
* **Shape:** `rounded-xl` (`12px`).
* **Color:** Crisp White (`bg-white hover:bg-slate-50`) with stroke `border border-slate-300`.
* **Typography:** `text-xs font-bold text-slate-700`.
* **Elevation:** Micro shadow `shadow-xs`.

#### Inline Action / Quick-Fill Pill Button
* **Shape:** `rounded-xl` (`12px`).
* **Color:** Soft blue tint (`bg-blue-50/60 hover:bg-blue-100/60`) with border `border-blue-200`.
* **Contents:** Left icon/avatar in dark navy + 2-line title/subtitle + right "Auto-Fill" pill chip.

#### Segmented Control Pill Group
* **Outer Container:** Inset slate pill trough (`bg-slate-100 p-1 rounded-xl border border-slate-200`).
* **Active Item:** Floating white pill (`bg-white text-navy-900 font-bold shadow-xs border border-slate-200`).
* **Inactive Item:** Transparent pill (`text-slate-600 hover:text-slate-900 font-medium`).

---

### 6.2 Forms & Input Fields

* **Standard Input:**
  * **Geometry:** `rounded-xl` (`12px`), height `40px` (`py-2.5 px-3.5`).
  * **Stroke & Surface:** White surface (`bg-white`), solid border `border border-slate-300`.
  * **Focus State:** Outline eliminated, ring accent applied: `focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700`.
  * **Typography:** `text-xs font-medium text-slate-800`.
* **OTP 4-Digit Cell Input:**
  * **Geometry:** Centered text, monospace font, tracking `tracking-widest`, font size `text-sm font-black text-navy-900`.
* **Dropdown / Select:**
  * **Geometry:** `rounded-lg` (`8px`) or `rounded-xl` (`12px`), with custom dropdown chevron, solid border `border-slate-300`, cursor pointer.
* **Form Labels:**
  * **Typography:** `block text-xs font-bold text-slate-700 mb-1`.
  * **Required Indicator:** Soft red asterisk or inline indicator.

---

### 6.3 Cards & Surface Containers

* **KPI Summary Cards:**
  * **Geometry:** `rounded-2xl` (`16px`), padding `p-5`, background `bg-white`, border `border border-slate-200`.
  * **Layout:** Top row holds uppercase category caption (`text-xs font-bold uppercase tracking-wider text-slate-400`) and soft icon pill (`p-2 rounded-xl bg-blue-50 text-blue-700`); middle row holds bold metric number (`text-3xl font-black text-navy-900`) and trend badge; bottom holds context description.
  * **Elevation:** `shadow-sm hover:shadow-md transition-shadow`.
* **Hero / Feature Banners:**
  * **Core Style:** Deep navy gradient (`bg-gradient-to-r from-navy-800 to-navy-900`), white text, rounded `rounded-2xl`, padding `p-6`, shadow `shadow-card`.
  * **Nursery Style:** Warm cream-butter card (`bg-white/95`), double stroke border `border-2 border-[#FFC700]`, extra-rounded `rounded-3xl`, padding `p-5`.
* **Tactile Playroom Pop-Cards (`.pop-card`):**
  * Extra-rounded `rounded-3xl` (`24px`).
  * Hover reaction: Smooth spring jump upward (`transform: translateY(-3px)` with transition `cubic-bezier(0.34, 1.56, 0.64, 1)`).

---

### 6.4 Navigation Components

* **Global Header:**
  * Sticky `sticky top-0 z-30`, height `64px` (`h-16`), backdrop blur `backdrop-blur-xs`, bottom border `border-b border-[#E2E8F0]`.
  * Hosts school branding, affiliation tags, contextual filter pills, live notification bell, and user log out button.
* **Desktop Sidebar:**
  * Vertical bar `w-64`, fixed width, padding `p-4`, border-right `border-r border-[#E2E8F0]`.
  * Renders top role badge card followed by a vertical stack of nav buttons (`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl`).
  * Active item: `bg-[#2563EB] text-white shadow-xs font-bold`.
* **Mobile Bottom Navigation:**
  * Fixed bottom `fixed bottom-0 left-0 right-0 z-40`, height `60px`, safe-area-bottom padding.
  * Shows 5 primary navigation tabs with active indicator and notification badge.

---

### 6.5 Tables & Data Grids

* **Table Container:**
  * Surface `bg-white`, border `border border-slate-200`, rounded corners `rounded-2xl`, overflow hidden.
* **Header Row (`<thead>`):**
  * Height `36px`, surface `bg-slate-50/80`, border bottom `border-b border-slate-200`.
  * Typography: `text-[10px] font-bold uppercase tracking-wider text-slate-400 text-left px-3 py-2.5`.
* **Data Rows (`<tbody>`):**
  * Divider `divide-y divide-slate-100`.
  * Hover reaction: `hover:bg-slate-50/70 transition-colors`.
  * Cell typography: `text-xs font-medium text-slate-700 px-3 py-2.5`.
* **Status Badges in Tables:**
  * Shape: Pill shape (`rounded-full px-2 py-0.5`).
  * Typography: `text-[10px] font-bold`.
  * Variants: Emerald (`Present`, `Paid`, `Approved`), Rose (`Absent`, `Overdue`, `Rejected`), Amber (`Leave`, `Partial`, `Pending`).

---

### 6.6 Modals, Drawers & Overlays

* **Backdrop Layer:**
  * Fixed position `fixed inset-0 z-50`, dark slate scrim `bg-slate-900/50`, soft blur `backdrop-blur-xs`.
* **Slide-Over Drawers (`AbsentDrawer`, `NotificationDrawer`):**
  * Slide in from the right edge (`fixed inset-y-0 right-0`).
  * Width: Full width on mobile, constrained to `max-w-md` (notifications) or `max-w-xl` (absentees) on desktop.
  * Internal layout: Sticky top header with metrics and close button (`X`), scrollable body (`flex-1 overflow-y-auto p-6`), and pinned action footer.
* **Centered Dialog Modals (`ReceiptModal`, `SendNoticeModal`):**
  * Centered in viewport with padding `p-4`.
  * Width: Max `max-w-lg` (`512px`).
  * Geometry: `rounded-2xl`, border `border border-slate-200`, shadow `shadow-2xl`.
  * Entrance animation: Gentle fade and scale zoom (`animate-in fade-in zoom-in-95 duration-150`).

---

## 7. Responsive Breakpoints & Adaptive Behaviors

The design adapts across three primary device tiers:

| Breakpoint Tier | Screen Width | Navigation Behavior | Card & Table Grid Layout | Drawer Width |
| :--- | :--- | :--- | :--- | :--- |
| **Mobile (`< 768px`)** | `< 768px` (`sm:`) | Desktop Sidebar hidden; Mobile Bottom Navigation fixed at bottom; Header shows condensed pills with overflow scroll. | Single-column stack (`grid-cols-1`); tables support horizontal swipe; metric cards stack vertically. | Drawers occupy 100% full viewport width. |
| **Tablet (`768px` – `1024px`)** | `768px` (`md:`) | Desktop Sidebar appears (`w-64`); Mobile Bottom Navigation hidden; Header displays full wing buttons. | 2-column grid (`grid-cols-2`); cards display compact metrics. | Drawers occupy max `480px` width. |
| **Desktop (`> 1024px`)** | `1024px` (`lg:`/`xl:`) | Full dual-panel layout (Sidebar + Header + Canvas bounded to `max-w-7xl`). | 4-column KPI strip (`grid-cols-4`); wide tables with multi-action toolbars. | Drawers occupy max `576px` (`max-w-xl`). |

---

## 8. Shadows, Depth & Elevation Tokens

* **Flat / Inset (`shadow-none` / `inset`):** Inset search bars, segmented control pill tracks (`bg-slate-100`).
* **Subtle Elevation (`shadow-xs` / `shadow-subtle`):**
  * `0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 1px 2px -1px rgba(15, 23, 42, 0.05)`
  * *Usage:* Secondary buttons, floating header, small status pills.
* **Card Elevation (`shadow-sm` / `shadow-card`):**
  * `0 4px 6px -1px rgba(15, 23, 42, 0.05), 0 2px 4px -2px rgba(15, 23, 42, 0.05)`
  * *Usage:* Standard metric cards, classroom overview cards, table containers.
* **Hover Elevated (`shadow-md` / `shadow-elevated`):**
  * `0 10px 15px -3px rgba(15, 23, 42, 0.08), 0 4px 6px -4px rgba(15, 23, 42, 0.03)`
  * *Usage:* Hovered cards, primary action buttons, floating active tab pill.
* **Modal Overlay Elevation (`shadow-2xl`):**
  * `0 25px 50px -12px rgba(15, 23, 42, 0.25)`
  * *Usage:* Right slide-over drawers and center dialog modals.
* **Tactile Nursery Pop Shadows:**
  * Hard-edged playful offset shadow tokens:
    * Gold: `shadow-pop-yellow` (`0 5px 0 #FFC700`)
    * Sky: `shadow-pop-sky` (`0 5px 0 #00BBF9`)
    * Pink: `shadow-pop-pink` (`0 5px 0 #FF4D6D`)
    * Mint: `shadow-pop-mint` (`0 5px 0 #06D6A0`)
    * Purple: `shadow-pop-purple` (`0 5px 0 #8338EC`)
  * *Usage:* Toddler milestone stickers, one-tap roll call buttons, and craft gallery cards.

---

## 9. Border Radius & Shape Tokens

* **Sharp / Monospace (`rounded-none` / `0px`):** Barcode borders, receipt dashed division lines.
* **Subtle Curve (`rounded-lg` / `8px`):** Table row badges, compact select inputs, quick action icons.
* **Standard Component Curve (`rounded-xl` / `12px`):** Standard form inputs, primary navy buttons, secondary buttons, notification cards.
* **Container Curve (`rounded-2xl` / `16px`):** KPI summary cards, table shells, admin modal dialogs.
* **Playful Organic Curve (`rounded-3xl` / `24px`):** Nursery theme cards, toddler craft photo containers, pre-primary hero banners.
* **Pill Capsule (`rounded-full` / `9999px`):** Status badges, child profile avatar circles, scrollbar thumbs.

---

## 10. Interaction Patterns & Micro-States

* **Hover Lift:** Interactive cards and buttons gently elevate `translate-y-[-1px]` or `translate-y-[-2px]` with a 150ms smooth transition.
* **Tactile Spring Bounce (`.pop-card`):** Nursery elements spring upward by `3px` with an exaggerated cubic-bezier curve.
* **Attendance Roll Call Regularization:** In `<AbsentDrawer />`, clicking "Mark Present" instantly converts an absent row into an emerald badge and decreases the absent counter with real-time recalculation.
* **Interactive Receipt Generation:** Recording a fee payment triggers an immediate 1-second simulated payment gateway checkout, emits a success toast, and launches the printable `<ReceiptModal />`.
* **Subtle Pulse Alert:** Critical unexcused absences or pending approvals feature an active pulse ring (`animate-pulse-subtle`) to draw attention without annoying the user.
* **Toast Feedback Pipeline:** Every state mutation produces an informative toast notification in the bottom-right corner that auto-dismisses after 4000ms.

---

## 11. Google Stitch Prompting Directives

When creating screens or variants using Google Stitch MCP, use the following visual recipes:

### For Core ERP Screens (Admin, Primary 1–7, High School 8–10):
> *"Design a clean, professional School ERP screen with an authoritative educational SaaS aesthetic. Ground the canvas in Slate Mist (`#F8FAFC`) with crisp white card containers (`#FFFFFF`), subtle slate borders (`#E2E8F0`), and Deep Ink Navy typography (`#0F172A`). Use Academic Midnight Navy (`#1E3A8A`) and Royal Brand Blue (`#2563EB`) for primary actions and active navigation tabs. Structure data with high readability, uppercase 10px bold column headers, rounded-2xl containers, and clean tabular rows. Emphasize CBSE compliance with clear status pill badges (Emerald `#10B981` for Present/Paid, Rose `#EF4444` for Absent/Overdue, Amber `#F59E0B` for Leave/Pending)."*

### For Nursery & Pre-Primary Screens (Sunshine Room):
> *"Design a cheerful, warm, and playful pre-primary early childhood screen with a tactile playroom aesthetic. Use a warm buttercream canvas (`#FFFDF4`) with an ambient doodle background pattern. Highlight interactive elements with Sunshine Gold (`#FFC700`), Sky Cyan (`#00BBF9`), Playful Pink (`#FF4D6D`), and Meadow Mint (`#06D6A0`), contrasted against deep violet text (`#1E1B4B`). Containers must feature extra-rounded organic curves (`rounded-3xl`), double-stroke warm borders (`border-2 border-[#FFC700]`), and tactile pop-shadows. Display toddler care trackers with emoji buttons for meals, naps, and moods, and present non-numeric milestone stickers on printable illustrated certificates."*

---

## 12. Animation, Motion & Data Visualization System

To ensure a refined, high-performance user experience, animation in the Delhi Public Academy ERP follows deliberate, scholarly motion guidelines that inform and orient rather than distract.

### 12.1 Statistics Counter Animation
* **Component / Hook**: `AnimatedCounter.jsx` / `useAnimatedCounter(value, duration = 1000)`
* **Behavior**: Numerical figures (e.g. `38`, `96.2%`, `₹1,48,500`) count up from `0` to their target value on mount using a cubic ease-out curve ($1 - (1 - t)^3$).
* **Format Preservation**: Automatically preserves prefixes (e.g. `₹`), suffixes (e.g. `%`), decimal precision (`.0` or `.5`), and Indian number grouping (`en-IN`).

### 12.2 Interactive Data Visualization & Chart Animations
* **Component**: `AnimatedBarChart.jsx`
* **Behavior**: Chart bars initialize at `0%` width/height and smoothly transition to target percentage using `transition-all duration-1000 ease-out`.
* **Hover Tooltips**: Floating badge tooltips reveal detailed breakdown on mouse hover with zero flicker.
* **Palette Binding**:
  * Realized fees: Navy `#1E3A8A` / `#2563EB`
  * Outstanding dues: Slate `#CBD5E1`
  * High-attendance indicator: Emerald `#10B981`
  * Critical absence indicator: Rose `#EF4444`

### 12.3 Skeleton Loading System
* **Component**: `Skeleton.jsx`
* **Behavior**: During initial module mounting or data recalculation, skeleton pulse blocks (`bg-slate-200/70 dark:bg-slate-700/50 animate-pulse rounded-xl`) replace blank flash states.

### 12.4 Reduced-Motion Accessibility (`prefers-reduced-motion`)
* All motion hooks and CSS keyframe animations must check:
  ```javascript
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  ```
  When enabled:
  - Durations collapse to `0ms`.
  - Number counters immediately display the terminal value.
  - Transforms and scale effects are disabled, preserving high usability for users with vestibular or motion sensitivities.

