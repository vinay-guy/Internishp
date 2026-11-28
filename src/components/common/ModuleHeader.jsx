import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ModuleHeader = ({
  title,
  subtitle,
  category = 'Institutional Workspace',
  backPath,
  children
}) => {
  const navigate = useNavigate();
  const { currentSession, activeParentStudent } = useApp();

  const isNursery =
    (currentSession?.role === 'STAFF' && currentSession?.assignedScope?.wing === 'WING_NURSERY') ||
    (currentSession?.role === 'PARENT' && activeParentStudent?.wing === 'WING_NURSERY');

  // Default backPath fallback based on user role
  const defaultBackPath =
    currentSession?.role === 'ADMIN'
      ? '/admin/overview'
      : currentSession?.role === 'STAFF'
      ? '/staff/section'
      : '/parent/feed';

  const resolvedBackPath = backPath || defaultBackPath;

  return (
    <div className="mb-6 pb-4 border-b border-[#D8D0C8] flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Left: Back Button & Title Stack */}
      <div className="flex items-start gap-3 min-w-0">
        <button
          type="button"
          onClick={() => navigate(resolvedBackPath)}
          title="Back to Dashboard Overview"
          aria-label="Back to Dashboard"
          className="p-2.5 rounded-xl border border-[#D8D0C8] bg-white text-[#605850] hover:text-[#3A302A] hover:bg-[#F2ECE4] transition shadow-2xs shrink-0 mt-0.5"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="min-w-0">
          {/* Breadcrumb Hierarchy */}
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#9A9088] mb-1">
            <span>{category}</span>
            <ChevronRight className="w-3 h-3 text-[#D8D0C8]" />
            <span className="text-[#C2652A] font-bold">
              {title}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-xl sm:text-2xl font-black tracking-tight leading-tight truncate text-[#3A302A]">
            {title}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p className="text-xs text-[#605850] mt-0.5 leading-relaxed truncate max-w-3xl">
              Delhi Public Academy • {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Right Actions Slot */}
      {children && (
        <div className="flex items-center gap-2.5 shrink-0 self-start md:self-auto">
          {children}
        </div>
      )}
    </div>
  );
};
