import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export const ProtectedRoute = ({ allowedRole, children }) => {
  const { currentSession, showToast } = useApp();
  const location = useLocation();

  useEffect(() => {
    if (currentSession && currentSession.role !== allowedRole) {
      showToast(
        'Access Blocked (Strict Route Guard)',
        `You cannot access ${location.pathname} as ${currentSession.name} (${currentSession.role}). Redirected to your authorized workspace.`,
        'alert'
      );
    }
  }, [currentSession, allowedRole, location.pathname]);

  // 1. If not authenticated at all -> Redirect to Role Login Gateway
  if (!currentSession) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // 2. Strict Route Guard: If role doesn't match, redirect to own dashboard
  if (currentSession.role !== allowedRole) {
    if (currentSession.role === 'ADMIN') {
      return <Navigate to="/admin/overview" replace />;
    }
    if (currentSession.role === 'STAFF') {
      return <Navigate to="/staff/section" replace />;
    }
    if (currentSession.role === 'PARENT') {
      return <Navigate to="/parent/feed" replace />;
    }
    return <Navigate to="/login" replace />;
  }

  // 3. User is authorized
  return children;
};
