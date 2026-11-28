import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const Toast = () => {
  const { toast } = useApp();

  if (!toast) return null;

  const isAlert = toast.type === 'alert';
  const isInfo = toast.type === 'info';

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-200">
      <div
        className={`max-w-md p-4 rounded-xl shadow-2xl border flex items-start gap-3 ${
          isAlert
            ? 'bg-rose-900 text-white border-rose-800'
            : isInfo
            ? 'bg-navy-900 text-white border-navy-800'
            : 'bg-emerald-900 text-white border-emerald-800'
        }`}
      >
        {isAlert && <AlertCircle className="w-5 h-5 text-rose-300 flex-shrink-0 mt-0.5" />}
        {isInfo && <Info className="w-5 h-5 text-blue-300 flex-shrink-0 mt-0.5" />}
        {!isAlert && !isInfo && <CheckCircle2 className="w-5 h-5 text-emerald-300 flex-shrink-0 mt-0.5" />}

        <div>
          <h4 className="text-xs font-bold leading-tight">{toast.title}</h4>
          {toast.message && (
            <p className="text-[11px] text-slate-200 mt-1 leading-relaxed opacity-90">
              {toast.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
