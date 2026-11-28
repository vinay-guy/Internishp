import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { School, Shield, UserCheck, Users, RefreshCw, Sparkles, ArrowRight, BookOpen, KeyRound } from 'lucide-react';

export const RoleLoginGateway = () => {
  const navigate = useNavigate();
  const { resetDemoData } = useApp();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF5EE] via-[#F6F0E8] to-[#F2ECE4] flex flex-col justify-between py-10 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Top Brand Header */}
      <div className="max-w-4xl w-full mx-auto text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#C2652A] text-white shadow-xl shadow-[#C2652A]/25 mb-4">
          <School className="w-8 h-8 text-[#FBE8D8]" />
        </div>
        <h1 className="text-3xl font-black text-[#3A302A] tracking-tight">
          Delhi Public Academy
        </h1>
        <p className="text-sm font-semibold text-[#605850] mt-1">
          Unified Interactive School ERP Prototype • Classes 1–10
        </p>
        <p className="text-xs text-[#9A9088] mt-0.5">
          CBSE Affiliation #213089 • Session 2026–27 • Isolated Role Architecture
        </p>

        {/* Global Reset Demo Data Pill */}
        <div className="mt-4 inline-flex items-center gap-2 bg-white/90 backdrop-blur-xs px-4 py-2 rounded-xl border border-[#D8D0C8] shadow-xs">
          <span className="text-xs text-[#605850] font-medium">Shared Reactive Store:</span>
          <button
            type="button"
            onClick={resetDemoData}
            className="flex items-center gap-1.5 text-xs font-bold text-[#8C3C3C] hover:text-[#C0392B] bg-[#FCE4E0] hover:bg-[#FBE8D8] px-3 py-1 rounded-lg border border-[#F0A878] transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>
        </div>
      </div>

      {/* Gateway Portals Selection Grid */}
      <div className="max-w-4xl w-full mx-auto my-8">
        <div className="text-center mb-6">
          <h2 className="text-lg font-extrabold text-[#3A302A]">Select Dedicated Login Portal</h2>
          <p className="text-xs text-[#605850] mt-1 max-w-lg mx-auto">
            Each role authenticates through its own dedicated portal with isolated workspaces, strict route guards, and user-level scoping.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 1. Admin Portal Card */}
          <div className="bg-white rounded-2xl border border-[#D8D0C8] shadow-md hover:shadow-xl transition-all p-6 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#FBE8D8] text-[#C2652A] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Shield className="w-6 h-6 text-[#C2652A]" />
              </div>
              <h3 className="text-base font-extrabold text-[#3A302A]">Administration Portal</h3>
              <p className="text-xs font-bold text-[#C2652A] mt-0.5">Principal / Office Desk</p>
              <p className="text-xs text-[#605850] mt-2 leading-relaxed">
                Campus-wide scope across Nursery Wing & Classes 1–10. Access real-time attendance monitor, staff directory & performance matrix, fee ledgers, unified approvals, and circulars.
              </p>

              <div className="mt-4 pt-3 border-t border-[#D8D0C8]/60 space-y-1 text-[11px] text-[#605850]">
                <div className="flex items-center gap-1.5 font-semibold text-[#3A302A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C2652A]"></span>
                  <span>Route: <code>/login/admin</code> $\rightarrow$ <code>/admin/*</code></span>
                </div>
                <div className="text-[#9A9088]">Demo: admin@school.edu</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/login/admin')}
              className="mt-6 w-full py-2.5 px-4 bg-[#C2652A] hover:bg-[#A34F19] text-white rounded-xl text-xs font-bold shadow-md shadow-[#C2652A]/20 flex items-center justify-center gap-2 transition-all group-hover:translate-y-[-1px]"
            >
              <span>Go to Admin Login</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* 2. Staff Portal Card */}
          <div className="bg-white rounded-2xl border border-[#D8D0C8] shadow-md hover:shadow-xl transition-all p-6 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#EDF7ED] text-[#2E7D32] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <UserCheck className="w-6 h-6 text-[#2E7D32]" />
              </div>
              <h3 className="text-base font-extrabold text-[#3A302A]">Staff & Faculty Portal</h3>
              <p className="text-xs font-bold text-[#2E7D32] mt-0.5">Nursery, Wing 1–7 & Wing 8–10 Faculty</p>
              <p className="text-xs text-[#605850] mt-2 leading-relaxed">
                Dedicated workspace for early educators, class teachers, and subject specialists. One-tap attendance, doodle daily care, milestones, homework diary, marks, and timetables.
              </p>

              <div className="mt-4 pt-3 border-t border-[#D8D0C8]/60 space-y-1 text-[11px] text-[#605850]">
                <div className="flex items-center gap-1.5 font-semibold text-[#3A302A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]"></span>
                  <span>Route: <code>/login/staff</code> $\rightarrow$ <code>/staff/*</code></span>
                </div>
                <div className="text-[#9A9088]">Demos: Ms. Ananya (Nursery), Mrs. Priya & Mr. Rajesh</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/login/staff')}
              className="mt-6 w-full py-2.5 px-4 bg-[#2E7D32] hover:bg-[#256829] text-white rounded-xl text-xs font-bold shadow-md shadow-[#2E7D32]/20 flex items-center justify-center gap-2 transition-all group-hover:translate-y-[-1px]"
            >
              <span>Go to Staff Login</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* 3. Parent Portal Card */}
          <div className="bg-white rounded-2xl border border-[#D8D0C8] shadow-md hover:shadow-xl transition-all p-6 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#FBE8D8] text-[#E08850] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Users className="w-6 h-6 text-[#E08850]" />
              </div>
              <h3 className="text-base font-extrabold text-[#3A302A]">Parent & Guardian Portal</h3>
              <p className="text-xs font-bold text-[#E08850] mt-0.5">Multi-Wing Family Access</p>
              <p className="text-xs text-[#605850] mt-2 leading-relaxed">
                Isolated strictly to linked children. Real-time arrival banners, kid-friendly doodle care board, milestone stickers, fee clearance, and official report cards.
              </p>

              <div className="mt-4 pt-3 border-t border-[#D8D0C8]/60 space-y-1 text-[11px] text-[#605850]">
                <div className="flex items-center gap-1.5 font-semibold text-[#3A302A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E08850]"></span>
                  <span>Route: <code>/login/parent</code> $\rightarrow$ <code>/parent/*</code></span>
                </div>
                <div className="text-[#9A9088]">Demo: Mr. Sharma (Kabir, Aarav & Ananya)</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/login/parent')}
              className="mt-6 w-full py-2.5 px-4 bg-[#E08850] hover:bg-[#C2652A] text-white rounded-xl text-xs font-bold shadow-md shadow-[#E08850]/20 flex items-center justify-center gap-2 transition-all group-hover:translate-y-[-1px]"
            >
              <span>Go to Parent Login</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </div>

      {/* Footer Info */}
      <div className="max-w-4xl w-full mx-auto text-center text-xs text-slate-500 pt-4 border-t border-slate-200">
        <p>Delhi Public Academy ERP • Pure Static Client-Side Prototype</p>
        <p className="text-[11px] text-slate-400 mt-0.5">
          Actions taken in one portal immediately update the centralized localStorage store, visible upon logging into the other portals.
        </p>
      </div>

    </div>
  );
};
