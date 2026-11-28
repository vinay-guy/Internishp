import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { School, Users, ArrowRight, ArrowLeft, Sparkles, KeyRound, Smartphone, Check } from 'lucide-react';

export const ParentLogin = () => {
  const navigate = useNavigate();
  const { login } = useApp();

  const [phone, setPhone] = useState('9876543210');
  const [authMode, setAuthMode] = useState('PASSWORD'); // PASSWORD | OTP
  const [password, setPassword] = useState('parent2026');
  const [otpCode, setOtpCode] = useState('4321');

  const handleQuickFill = () => {
    setPhone('9876543210');
    setPassword('parent2026');
    setOtpCode('4321');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login({
      userId: 'parent-sharma',
      name: 'Mr. Sharma',
      role: 'PARENT',
      phone: phone,
      title: 'Parent & Legal Guardian',
      assignedScope: {
        parentId: 'parent-sharma',
        linkedChildren: ['std-nur-1', 'std-3a-1', 'std-9b-14'],
        childrenDetails: [
          { id: 'std-nur-1', name: 'Kabir Sharma', class: 'Nursery – Sunshine', wing: 'WING_NURSERY' },
          { id: 'std-3a-1', name: 'Aarav Sharma', class: 'Class 3-A', wing: 'WING_1_7' },
          { id: 'std-9b-14', name: 'Ananya Sharma', class: 'Class 9-B', wing: 'WING_8_10' },
        ],
      },
    });
    navigate('/parent/feed');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF5EE] via-[#F6F0E8] to-[#F2ECE4] flex flex-col justify-between py-10 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Header */}
      <div className="max-w-md w-full mx-auto text-center">
        <Link to="/login" className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-800 hover:text-sky-950 mb-6 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Role Gateway</span>
        </Link>

        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-navy-700 text-white shadow-xl shadow-navy-700/20 mb-3">
          <Users className="w-7 h-7 text-blue-200" />
        </div>
        <h1 className="text-2xl font-black text-navy-900 tracking-tight">
          Parent & Guardian Portal
        </h1>
        <p className="text-xs text-slate-500 font-medium mt-1">
          Secure Family Access for Enrolled Students
        </p>
      </div>

      {/* Main Login Card */}
      <div className="max-w-md w-full mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 p-8 my-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-navy-900">Sign in to Family Workspace</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Access real-time attendance, diary, and fees.
            </p>
          </div>

          {/* Toggle Password vs Mock OTP */}
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[10px] font-bold">
            <button
              type="button"
              onClick={() => setAuthMode('PASSWORD')}
              className={`px-2 py-1 rounded-md transition-all ${
                authMode === 'PASSWORD' ? 'bg-white text-navy-900 shadow-xs' : 'text-slate-500'
              }`}
            >
              Password
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('OTP')}
              className={`px-2 py-1 rounded-md transition-all ${
                authMode === 'OTP' ? 'bg-white text-navy-900 shadow-xs' : 'text-slate-500'
              }`}
            >
              Mock OTP
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Registered Mobile Number / Parent ID
            </label>
            <div className="relative">
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700 font-medium text-slate-800"
                required
              />
            </div>
          </div>

          {authMode === 'PASSWORD' ? (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700">Password</label>
                <span className="text-[11px] text-slate-400">Demo: parent2026</span>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700 font-mono text-slate-800"
                required
              />
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700">4-Digit Mock OTP</label>
                <span className="text-[11px] text-emerald-600 font-bold">Code: 4321</span>
              </div>
              <input
                type="text"
                maxLength={4}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                className="w-full text-center text-sm font-black tracking-widest px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-navy-700/20 focus:border-navy-700 font-mono text-navy-900"
                required
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full mt-2 py-3 px-4 bg-navy-700 hover:bg-navy-800 text-white rounded-xl text-xs font-bold shadow-md shadow-navy-700/20 flex items-center justify-center gap-2 transition-all group"
          >
            <span>Sign In to Parent Portal</span>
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
            className="w-full flex items-center justify-between p-3 rounded-xl border border-sky-200 bg-sky-50/60 hover:bg-sky-100/60 text-left transition-all group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-navy-700 text-white flex items-center justify-center font-bold text-xs">
                S
              </div>
              <div>
                <div className="text-xs font-bold text-navy-900">
                  Mr. Sharma (Parent)
                </div>
                <div className="text-[11px] text-slate-500">
                  Phone: 9876543210 • Kabir (Nursery 🦁), Aarav (3-A) & Ananya (9-B)
                </div>
              </div>
            </div>
            <span className="text-[10px] font-bold text-sky-800 bg-white px-2 py-1 rounded-md border border-sky-200 group-hover:bg-sky-600 group-hover:text-white transition-colors">
              Auto-Fill
            </span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-400">
        <p>Delhi Public Academy ERP • Protected Parent Session</p>
      </div>

    </div>
  );
};
