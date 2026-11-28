import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const WorkspaceCardGrid = ({
  title = 'Your Workspace Modules',
  subtitle = 'Institutional access and daily operational controls',
  modules = []
}) => {
  const navigate = useNavigate();
  const { currentSession, activeParentStudent, setIsCommandPaletteOpen } = useApp();

  const isNursery =
    (currentSession?.role === 'STAFF' && currentSession?.assignedScope?.wing === 'WING_NURSERY') ||
    (currentSession?.role === 'PARENT' && activeParentStudent?.wing === 'WING_NURSERY');

  if (!modules || modules.length === 0) return null;

  return (
    <div className="space-y-4 my-6">
      {/* Header with module counter & search shortcut hint */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-black tracking-tight text-[#3A302A]">
              {title}
            </h2>
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full border bg-[#FBE8D8] text-[#C2652A] border-[#F0A878]">
              {modules.length} Modules
            </span>
          </div>
          {subtitle && <p className="text-xs text-[#605850] mt-0.5">{subtitle}</p>}
        </div>

        {/* Ctrl+K Quick Jump Pill */}
        <button
          type="button"
          onClick={() => setIsCommandPaletteOpen(true)}
          className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#605850] hover:text-[#3A302A] bg-white border border-[#D8D0C8] hover:border-[#C2652A] px-2.5 py-1 rounded-lg shadow-2xs transition"
        >
          <span>Jump to any module:</span>
          <kbd className="font-bold border border-[#D8D0C8] bg-[#F2ECE4] rounded px-1 text-[10px] text-[#3A302A]">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Grid of Module Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
        {modules.map((mod) => {
          const Icon = mod.icon;

          if (isNursery) {
            return (
              <button
                key={mod.path}
                type="button"
                onClick={() => navigate(mod.path)}
                className="group text-left bg-white rounded-3xl p-5 border-2 border-[#FFC700]/70 hover:border-[#8338EC] shadow-sm hover:shadow-md transition-all flex flex-col justify-between min-h-[168px] relative overflow-hidden"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFC700]/25 via-amber-100 to-orange-100 flex items-center justify-center text-amber-900 border border-amber-300 shadow-2xs group-hover:scale-105 transition-transform shrink-0">
                    <Icon className="w-6 h-6 text-amber-900" />
                  </div>
                  {mod.badge !== undefined && mod.badge > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#FF4D6D] text-white text-[10px] font-black shadow-xs">
                      {mod.badge}
                    </span>
                  )}
                </div>

                <div className="mt-3">
                  <h3 className="text-sm font-black text-[#1E1B4B] group-hover:text-[#8338EC] transition-colors leading-tight">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-amber-950/70 mt-1 leading-relaxed line-clamp-2">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-amber-100 flex items-center justify-between text-xs font-black text-[#8338EC]">
                  <span>Open Room</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          }

          return (
            <button
              key={mod.path}
              type="button"
              onClick={() => navigate(mod.path)}
              className="group text-left bg-white rounded-2xl p-5 border border-[#D8D0C8] hover:border-[#C2652A] shadow-sm hover:shadow-md transition-all flex flex-col justify-between min-h-[168px] relative hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="w-12 h-12 rounded-xl bg-[#FBE8D8] border border-[#F0A878]/50 flex items-center justify-center text-[#C2652A] group-hover:bg-[#C2652A] group-hover:text-white transition-colors shadow-2xs shrink-0">
                  <Icon className="w-6 h-6 transition-colors" />
                </div>
                {mod.badge !== undefined && mod.badge > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#8C3C3C] text-white text-[10px] font-bold shadow-2xs">
                    {mod.badge}
                  </span>
                )}
              </div>

              <div className="mt-3">
                <h3 className="text-sm font-bold text-[#3A302A] group-hover:text-[#C2652A] transition-colors leading-tight">
                  {mod.title}
                </h3>
                <p className="text-xs text-[#605850] mt-1 leading-relaxed line-clamp-2">
                  {mod.description}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#D8D0C8]/60 flex items-center justify-between text-xs font-semibold text-[#C2652A] group-hover:text-[#A34F19]">
                <span>Open Module</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
