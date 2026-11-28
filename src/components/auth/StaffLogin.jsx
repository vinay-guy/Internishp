import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { School, UserCheck, ArrowRight, ArrowLeft, Sparkles, Check } from 'lucide-react';

export const StaffLogin = () => {
  const navigate = useNavigate();
  const { login } = useApp();

  const [email, setEmail] = useState('priya.3a@school.edu');
  const [password, setPassword] = useState('staff2026');
  const [selectedStaffRole, setSelectedStaffRole] = useState('WING_1_7'); // WING_NURSERY | WING_1_7 | WING_8_10

  const handleQuickFillAnanya = () => {
    setEmail('ananya.nursery@school.edu');
    setPassword('staff2026');
    setSelectedStaffRole('WING_NURSERY');
  };

  const handleQuickFillPriya = () => {
    setEmail('priya.3a@school.edu');
    setPassword('staff2026');
    setSelectedStaffRole('WING_1_7');
  };

  const handleQuickFillRajesh = () => {
    setEmail('rajesh.sci@school.edu');
    setPassword('staff2026');
    setSelectedStaffRole('WING_8_10');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedStaffRole === 'WING_NURSERY') {
      login({
        userId: 'staff-ananya',
        name: 'Ms. Ananya Roy',
        role: 'STAFF',
        email: email,
        title: 'Lead Educator (Nursery – Sunshine Room)',
        assignedScope: {
          wing: 'WING_NURSERY',
          classId: 'class-nursery-sunshine',
          className: 'Nursery – Sunshine Room',
          isClassTeacher: true,
        },
      });
      navigate('/staff/section');
    } else if (selectedStaffRole === 'WING_1_7') {
      login({
        userId: 'staff-priya',
        name: 'Mrs. Priya Sharma',
        role: 'STAFF',
        email: email,
        title: 'Class Teacher (Class 3-A)',
        assignedScope: {
          wing: 'WING_1_7',
          classId: 'class-3-a',
          className: 'Class 3-A',
          isClassTeacher: true,
        },
      });
      navigate('/staff/section');
    } else {
      login({
        userId: 'staff-rajesh',
        name: 'Mr. Rajesh Kumar',
        role: 'STAFF',
        email: email,
        title: 'Science Subject Specialist',
        assignedScope: {
          wing: 'WING_8_10',
          teacherId: 'staff-rajesh',
          classes: ['class-8-a', 'class-9-b', 'class-10-a'],
          subject: 'Science',
        },
      });
      navigate('/staff/section');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF5EE] via-[#F6F0E8] to-[#F2ECE4] flex flex-col justify-between py-10 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Header */}
      <div className="max-w-md w-full mx-auto text-center">
        <Link to="/login" className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 mb-6 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Role Gateway</span>
        </Link>

        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-700 text-white shadow-xl shadow-emerald-700/20 mb-3">
          <UserCheck className="w-7 h-7 text-emerald-200" />
        </div>
        <h1 className="text-2xl font-black text-navy-900 tracking-tight">
          Staff & Faculty Portal
        </h1>
        <p className="text-xs text-slate-500 font-medium mt-1">
          Authorized Academic Teaching Staff Workspace
        </p>
      </div>

      {/* Main Login Card */}
      <div className="max-w-md w-full mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 p-8 my-6">
        <div className="mb-6">
          <h2 className="text-base font-bold text-navy-900">Sign in with Faculty Credentials</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Strictly scoped to your assigned homeroom section or subject periods.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Staff Official Email ID
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 font-medium text-slate-800"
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
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 font-mono text-slate-800"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all group"
          >
            <span>Sign In to Staff Workspace</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        {/* Per-Portal Quick-Fill Demo Account Pills */}
        <div className="mt-6 pt-5 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-navy-900 mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Quick-Fill Demo Staff Accounts</span>
          </div>

          <div className="space-y-2">
            {/* Ms. Ananya (Nursery Pre-Primary Wing) */}
            <button
              type="button"
              onClick={handleQuickFillAnanya}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all text-left ${
                selectedStaffRole === 'WING_NURSERY'
                  ? 'border-amber-400 bg-amber-50/80 shadow-xs'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-amber-500 text-white flex items-center justify-center font-bold text-xs">
                  ☀️
                </div>
                <div>
                  <div className="text-xs font-bold text-navy-900">
                    Ms. Ananya (Nursery Wing)
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Lead Educator • Sunshine Room (Pre-Primary)
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold text-amber-800 bg-white px-2 py-1 rounded-md border border-amber-300">
                Auto-Fill
              </span>
            </button>

            {/* Mrs. Priya (Wing 1–7) */}
            <button
              type="button"
              onClick={handleQuickFillPriya}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all text-left ${
                selectedStaffRole === 'WING_1_7'
                  ? 'border-emerald-300 bg-emerald-50/70 shadow-xs'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-bold text-xs">
                  P
                </div>
                <div>
                  <div className="text-xs font-bold text-navy-900">
                    Mrs. Priya (Wing 1–7)
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Class Teacher • Class 3-A
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold text-emerald-800 bg-white px-2 py-1 rounded-md border border-emerald-200">
                Auto-Fill
              </span>
            </button>

            {/* Mr. Rajesh (Wing 8–10) */}
            <button
              type="button"
              onClick={handleQuickFillRajesh}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all text-left ${
                selectedStaffRole === 'WING_8_10'
                  ? 'border-sky-300 bg-sky-50/70 shadow-xs'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-sky-700 text-white flex items-center justify-center font-bold text-xs">
                  R
                </div>
                <div>
                  <div className="text-xs font-bold text-navy-900">
                    Mr. Rajesh (Wing 8–10)
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Science Specialist • 8-A, 9-B, 10-A
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold text-sky-800 bg-white px-2 py-1 rounded-md border border-sky-200">
                Auto-Fill
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-400">
        <p>Delhi Public Academy ERP • Protected Faculty Session</p>
      </div>

    </div>
  );
};
