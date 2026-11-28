import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { School, ShieldCheck, UserCheck, ArrowRight, Sparkles, KeyRound, Phone, Check } from 'lucide-react';

export const LoginScreen = () => {
  const { switchRole } = useApp();
  const [identifier, setIdentifier] = useState('admin@dpa.edu');
  const [password, setPassword] = useState('••••••••');
  const [selectedRolePreset, setSelectedRolePreset] = useState('ADMIN');

  const handleSignIn = (e) => {
    e.preventDefault();
    switchRole(selectedRolePreset);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50/40 to-slate-200 flex flex-col justify-between py-8 px-4 sm:px-6 lg:px-8">
      
      {/* Top Header */}
      <div className="max-w-md w-full mx-auto text-center pt-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-navy-700 text-white shadow-xl shadow-navy-700/20 mb-3">
          <School className="w-8 h-8 text-blue-200" />
        </div>
        <h1 className="text-2xl font-black text-navy-900 tracking-tight">
          Delhi Public Academy
        </h1>
        <p className="text-xs text-slate-500 font-medium mt-1">
          Unified Interactive School ERP Prototype (Classes 1–10)
        </p>
      </div>

      {/* Main Login Card */}
      <div className="max-w-md w-full mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 p-8 my-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-navy-900">Sign in to your account</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Select a role preset or sign in directly with credentials.
          </p>
        </div>

        <form onSubmit={handleSignIn} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              User ID / Registered Phone Number
            </label>
            <div className="relative">
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter User ID or 10-digit mobile"
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700 font-medium text-slate-800"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-slate-700">Password</label>
              <a href="#reset" onClick={(e) => { e.preventDefault(); alert('Demo prototype: use 1-click pills below.'); }} className="text-[11px] text-blue-700 hover:underline font-semibold">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700 font-mono text-slate-800"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3 px-4 bg-navy-700 hover:bg-navy-800 text-white rounded-xl text-xs font-bold shadow-md shadow-navy-700/20 flex items-center justify-center gap-2 transition-all group"
          >
            <span>Sign In to Dashboard</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        {/* 1-Click Demo Role Switcher Section */}
        <div className="mt-8 pt-6 border-t border-slate-200">
          <div className="flex items-center gap-1.5 text-xs font-bold text-navy-900 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>1-Click Demo Role Switcher Pills</span>
          </div>
          <p className="text-[11px] text-slate-500 mb-3 leading-relaxed">
            Jump instantly into any role without passwords to test live cross-dashboard synchronization:
          </p>

          <div className="grid grid-cols-1 gap-2.5">
            {/* Admin Pill */}
            <button
              type="button"
              onClick={() => switchRole('ADMIN')}
              className="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-navy-700 hover:bg-blue-50/50 text-left transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-navy-100 text-navy-800 flex items-center justify-center font-bold text-xs">
                  AD
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-navy-900">
                    Admin: Principal / Office Desk
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Global view across Classes 1–10 • KPIs & Ledgers
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-navy-700 group-hover:translate-x-0.5 transition-all" />
            </button>

            {/* Staff Wing 1-7 Pill */}
            <button
              type="button"
              onClick={() => switchRole('STAFF_1_7')}
              className="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/50 text-left transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                  PR
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-900">
                    Staff (Wing 1–7): Mrs. Priya
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Class Teacher, Class 3-A • Grade-only reporting & diary
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all" />
            </button>

            {/* Staff Wing 8-10 Pill */}
            <button
              type="button"
              onClick={() => switchRole('STAFF_8_10')}
              className="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-sky-600 hover:bg-sky-50/50 text-left transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-xs">
                  RJ
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-sky-900">
                    Staff (Wing 8–10): Mr. Rajesh
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Science Specialist (8-A, 9-B, 10-A) • Period roll call & marks
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-700 group-hover:translate-x-0.5 transition-all" />
            </button>

            {/* Parent Pill */}
            <button
              type="button"
              onClick={() => switchRole('PARENT')}
              className="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-amber-600 hover:bg-amber-50/50 text-left transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
                  SH
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-amber-900">
                    Parent (Multi-Wing): Mr. Sharma
                  </div>
                  <div className="text-[11px] text-slate-500">
                    2 Children: Aarav (Class 3-A) & Ananya (Class 9-B)
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-700 group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-500 max-w-md mx-auto">
        <p>Delhi Public Academy ERP v2.4 • Client-Side Prototype</p>
        <p className="text-[11px] text-slate-400 mt-1">
          Designed with UI-UX Pro Max institutional standards. LocalStorage reactive store.
        </p>
      </div>

    </div>
  );
};
