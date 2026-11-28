import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from './context/AppContext';
import { RoleLoginGateway } from './components/auth/RoleLoginGateway';
import { AdminLogin } from './components/auth/AdminLogin';
import { StaffLogin } from './components/auth/StaffLogin';
import { ParentLogin } from './components/auth/ParentLogin';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { BottomNav } from './components/common/BottomNav';
import { NotificationDrawer } from './components/common/NotificationDrawer';
import { AbsentDrawer } from './components/common/AbsentDrawer';
import { ReceiptModal } from './components/common/ReceiptModal';
import { CommandPalette } from './components/common/CommandPalette';
import { Toast } from './components/common/Toast';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { StaffDashboard } from './components/staff/StaffDashboard';
import { ParentDashboard } from './components/parent/ParentDashboard';

// Isolated App Shell for authenticated workspaces with Dynamic Theme Switching
const DashboardLayout = ({ children }) => {
  const {
    currentSession,
    activeParentStudent,
    staffSelectedClass,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    isNotifOpen,
    setIsNotifOpen,
    absentDrawerClassId,
    setAbsentDrawerClassId,
    activeReceipt,
    setActiveReceipt
  } = useApp();

  const isNurseryTheme =
    (currentSession?.role === 'STAFF' &&
      (currentSession?.assignedScope?.wing === 'WING_NURSERY' ||
        staffSelectedClass === 'class-nursery-sunshine' ||
        staffSelectedClass === 'class-lkg-butterflies' ||
        staffSelectedClass === 'class-ukg-rainbows')) ||
    (currentSession?.role === 'PARENT' && activeParentStudent?.wing === 'WING_NURSERY');

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', isNurseryTheme ? 'nursery' : 'core');
  }, [isNurseryTheme]);

  // ManchesterTech-inspired popstate safety net: close open modals/drawers on browser Back button
  React.useEffect(() => {
    const handlePopState = () => {
      if (isCommandPaletteOpen) {
        setIsCommandPaletteOpen(false);
      } else if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      } else if (isNotifOpen) {
        setIsNotifOpen(false);
      } else if (absentDrawerClassId) {
        setAbsentDrawerClassId(null);
      } else if (activeReceipt) {
        setActiveReceipt(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [
    isCommandPaletteOpen,
    isMobileMenuOpen,
    isNotifOpen,
    absentDrawerClassId,
    activeReceipt,
    setIsCommandPaletteOpen,
    setIsMobileMenuOpen,
    setIsNotifOpen,
    setAbsentDrawerClassId,
    setActiveReceipt
  ]);

  return (
    <div
      data-theme={isNurseryTheme ? 'nursery' : 'core'}
      className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
        isNurseryTheme ? 'nursery-doodle-bg text-[#3A302A]' : 'bg-[#FAF5EE] text-[#3A302A]'
      }`}
    >
      {/* Persistent Global Header with Scoped Context & Log Out Button */}
      <Header />

      {/* Main Workspace Body */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto pb-16 md:pb-0">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav />

      {/* Micro-states, Drawers & Modals */}
      <AbsentDrawer />
      <NotificationDrawer />
      <ReceiptModal />
      <CommandPalette />
      <Toast />
    </div>
  );
};

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Gateway */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<RoleLoginGateway />} />

        {/* Dedicated Login Pages */}
        <Route path="/login/admin" element={<AdminLogin />} />
        <Route path="/login/staff" element={<StaffLogin />} />
        <Route path="/login/parent" element={<ParentLogin />} />

        {/* 1. Admin Workspace (Strict Route Guard: role: ADMIN) */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <DashboardLayout>
                <AdminDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* 2. Staff Workspace (Strict Route Guard: role: STAFF) */}
        <Route
          path="/staff/*"
          element={
            <ProtectedRoute allowedRole="STAFF">
              <DashboardLayout>
                <StaffDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* 3. Parent Workspace (Strict Route Guard: role: PARENT) */}
        <Route
          path="/parent/*"
          element={
            <ProtectedRoute allowedRole="PARENT">
              <DashboardLayout>
                <ParentDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
