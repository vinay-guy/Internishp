import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Bell, CheckCircle2, AlertCircle, Info, Sparkles, Clock } from 'lucide-react';

export const NotificationDrawer = () => {
  const { isNotifOpen, setIsNotifOpen, state, markNotifsAsRead } = useApp();

  if (!isNotifOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        onClick={() => setIsNotifOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-navy-100 text-navy-800 rounded-lg">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-navy-900">Live Activity & Notifications</h3>
                <p className="text-[11px] text-slate-500">Cross-dashboard state sync updates</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={markNotifsAsRead}
                className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 px-2 py-1 rounded hover:bg-blue-50"
              >
                Mark Read
              </button>
              <button
                type="button"
                onClick={() => setIsNotifOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {(state.notifications || []).map((n) => {
              const isAlert = n.type === 'alert';
              const isWarning = n.type === 'warning';
              const isSuccess = n.type === 'success';

              return (
                <div
                  key={n.id}
                  className={`p-3.5 rounded-xl border text-xs transition-all ${isAlert
                    ? 'bg-rose-50/70 border-rose-200 text-rose-900'
                    : isWarning
                      ? 'bg-amber-50/70 border-amber-200 text-amber-900'
                      : isSuccess
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                        : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                >
                  <div className="flex items-start gap-2.5">
                    {isAlert && <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />}
                    {isWarning && <Clock className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />}
                    {isSuccess && <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />}
                    {!isAlert && !isWarning && !isSuccess && <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="font-bold truncate">{n.title}</span>
                        <span className="text-[10px] text-slate-400 flex-shrink-0">{n.timestamp}</span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-slate-600">{n.message}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-slate-100 bg-slate-50 text-[11px] text-slate-500 text-center">
            Reactive client store • Powered by Central Context
          </div>
        </div>
      </div>
    </div>
  );
};
