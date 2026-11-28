import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { School, Shield, ArrowRight, ArrowLeft, KeyRound, Check, Sparkles } from 'lucide-react';

export const AdminLogin = () => {
  const navigate = useNavigate();
  const { login } = useApp();

  const [email, setEmail] = useState('admin@school.edu');
  const [password, setPassword] = useState('admin2026');

  const handleQuickFill = () => {
    setEmail('admin@school.edu');
    setPassword('admin2026');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login({
      userId: 'admin-1',
      name: 'Dr. V. K. Malhotra',
      role: 'ADMIN',
      email: email,
      title: 'Principal / Head of Institution',
      assignedScope: { scope: 'GLOBAL', classes: '1-10' },
    });
    navigate('/admin/overview');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF5EE] via-[#F6F0E8] to-[#F2ECE4] flex flex-col justify-between py-10 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Header */}
      <div className="max-w-md w-full mx-auto text-center">
        <Link to="/login" className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-700 hover:text-navy-900 mb-6 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Role Gateway</span>
        </Link>

        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-navy-700 text-white shadow-xl shadow-navy-700/20 mb-3">
          <Shield className="w-7 h-7 text-blue-200" />
        </div>
        <h1 className="text-2xl font-black text-navy-900 tracking-tight">
          Administration Portal
        </h1>
        <p className="text-xs text-slate-500 font-medium mt-1">
          Principal Office & Central Administration Desk
        </p>
      </div>

      {/* Main Login Card */}
      <div className="max-w-md w-full mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 p-8 my-6">
        <div className="mb-6">
          <h2 className="text-base font-bold text-navy-900">Sign in to Admin Workspace</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Full oversight over Classes 1–10, attendance, fees, and staff duty.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Admin User ID / Official Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700 font-medium text-slate-800"
              required
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-slate-700">Password</label>
              <span className="text-[11px] text-slate-400">Demo active</span>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700 font-mono text-slate-800"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3 px-4 bg-navy-700 hover:bg-navy-800 text-white rounded-xl text-xs font-bold shadow-md shadow-navy-700/20 flex items-center justify-center gap-2 transition-all group"
          >
            <span>Sign In to Admin Console</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        {/* Per-Portal Quick-Fill Demo Account Pill */}
        <div className="mt-6 pt-5 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-navy-900 mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Quick-Fill Demo Account Pill</span>
          </div>

          <button
            type="button"
            onClick={handleQuickFill}
            className="w-full flex items-center justify-between p-3 rounded-xl border border-blue-200 bg-blue-50/60 hover:bg-blue-100/60 text-left transition-all group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-navy-700 text-white flex items-center justify-center font-bold text-xs">
                P
              </div>
              <div>
                <div className="text-xs font-bold text-navy-900">
                  Principal / Office Desk
                </div>
                <div className="text-[11px] text-slate-500 font-mono">
                  admin@school.edu
                </div>
              </div>
            </div>
            <span className="text-[10px] font-bold text-blue-700 bg-white px-2 py-1 rounded-md border border-blue-200 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              Auto-Fill
            </span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-400">
        <p>Delhi Public Academy ERP • Protected Admin Session</p>
      </div>

    </div>
  );
};
