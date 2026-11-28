import React, { useState } from 'react';
import {
  AlertTriangle,
  Send,
  X,
  CheckCircle2,
  Users,
  ShieldCheck,
  Clock,
  Sparkles,
  Info,
  Calendar,
  UserCheck
} from 'lucide-react';

export const SendNoticeModal = ({
  isOpen,
  onClose,
  selectedStudents = [],
  senderRole = 'Principal / Central Administration',
  senderName = 'Dr. S. K. Mukherjee',
  threshold = 75,
  onConfirmSend,
}) => {
  if (!isOpen || selectedStudents.length === 0) return null;

  const isBulk = selectedStudents.length > 1;
  const firstStudent = selectedStudents[0];

  // Pre-configured message templates
  const templates = {
    standard: `Dear Parent / Guardian,\n\nThis is an official communication regarding your child's attendance record at Delhi Public Academy. As of today, the attendance has dropped below our mandatory ${threshold}% academic requirement (currently ${isBulk ? 'below threshold' : `${firstStudent.attendancePct}% — ${firstStudent.daysPresent}/${firstStudent.workingDays} working days`}). Regular attendance is critical for curricular continuity. Please ensure regular attendance or contact the school office / class teacher.`,
    meeting: `Dear Parent / Guardian,\n\nUrgent Attendance Review: Your child's attendance is critically low (${isBulk ? 'below ' + threshold + '%' : `${firstStudent.attendancePct}%`}). You are requested to schedule an in-person or virtual consultation with the Class Teacher / Academic Coordinator within the next 48 hours to discuss support measures.`,
    medical: `Dear Parent / Guardian,\n\nOur records indicate repeated or consecutive absences for your ward. If these absences are due to illness or medical grounds, kindly submit authorized medical certificates through the Parent Portal request section so the attendance roster can be regularized according to CBSE bylaws.`,
  };

  const [selectedTemplateKey, setSelectedTemplateKey] = useState('standard');
  const [customMessage, setCustomMessage] = useState(templates.standard);
  const [isSending, setIsSending] = useState(false);

  const handleTemplateChange = (key) => {
    setSelectedTemplateKey(key);
    setCustomMessage(templates[key]);
  };

  const handleSend = () => {
    setIsSending(true);
    setTimeout(() => {
      onConfirmSend({
        studentIds: selectedStudents.map((s) => s.id),
        message: customMessage,
        senderName,
        senderRole,
        threshold,
      });
      setIsSending(false);
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-rose-500 via-rose-600 to-amber-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white shadow-xs">
              <AlertTriangle className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight flex items-center gap-2">
                <span>Issue Attendance Warning Notice</span>
                <span className="px-2 py-0.5 rounded-full bg-white/25 text-[10px] font-bold tracking-wider uppercase">
                  {isBulk ? `${selectedStudents.length} Students Selected` : 'Single Student'}
                </span>
              </h3>
              <p className="text-xs text-rose-100 font-medium mt-0.5">
                Official warning delivered directly to linked Parent Dashboard & Feed
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          
          {/* Recipient(s) Summary Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Recipient Student(s)</span>
              <span className="text-slate-600 font-bold">
                Threshold: &lt; {threshold}%
              </span>
            </div>

            {isBulk ? (
              <div className="space-y-2">
                <div className="text-xs font-bold text-navy-950">
                  Sending attendance notices to {selectedStudents.length} students across classes:
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-1">
                  {selectedStudents.map((std) => (
                    <span
                      key={std.id}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-navy-900 shadow-2xs"
                    >
                      <span>{std.avatar || '👤'}</span>
                      <span>{std.name}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-rose-100 text-rose-800 font-bold font-mono">
                        {std.attendancePct}%
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center text-xl font-bold">
                    {firstStudent.avatar || '👤'}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-navy-950">{firstStudent.name}</h4>
                    <p className="text-xs text-slate-500 font-medium">
                      Roll No. {firstStudent.rollNo} • {firstStudent.className} • ID: {firstStudent.id}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-bold text-slate-500">Current Attendance</div>
                  <div className="text-lg font-black text-rose-600 flex items-center gap-1.5 justify-end">
                    <span>{firstStudent.attendancePct}%</span>
                    <span className="text-xs font-normal text-slate-400 font-mono">
                      ({firstStudent.daysPresent}/{firstStudent.workingDays}d)
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sender & Dispatch Role Context */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-navy-100 text-navy-800 flex items-center justify-center">
                <UserCheck className="w-4 h-4 text-navy-700" />
              </div>
              <div className="truncate">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sender Authority</div>
                <div className="text-xs font-black text-navy-900 truncate">{senderRole}</div>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sync Destination</div>
                <div className="text-xs font-black text-emerald-800">Parent Live Alert Feed</div>
              </div>
            </div>
          </div>

          {/* Template Selection Pills */}
          <div>
            <label className="block text-xs font-extrabold text-navy-900 uppercase tracking-wider mb-2">
              Select Quick Notice Template
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleTemplateChange('standard')}
                className={`p-2.5 rounded-xl border text-left transition-all text-xs font-bold ${
                  selectedTemplateKey === 'standard'
                    ? 'border-rose-400 bg-rose-50/80 text-rose-950 ring-2 ring-rose-200'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="text-[11px] font-black">Standard Warning</div>
                <div className="text-[10px] text-slate-500 font-normal mt-0.5">Threshold violation notice</div>
              </button>

              <button
                type="button"
                onClick={() => handleTemplateChange('meeting')}
                className={`p-2.5 rounded-xl border text-left transition-all text-xs font-bold ${
                  selectedTemplateKey === 'meeting'
                    ? 'border-rose-400 bg-rose-50/80 text-rose-950 ring-2 ring-rose-200'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="text-[11px] font-black">Parent Conference</div>
                <div className="text-[10px] text-slate-500 font-normal mt-0.5">Urgent meeting request</div>
              </button>

              <button
                type="button"
                onClick={() => handleTemplateChange('medical')}
                className={`p-2.5 rounded-xl border text-left transition-all text-xs font-bold ${
                  selectedTemplateKey === 'medical'
                    ? 'border-rose-400 bg-rose-50/80 text-rose-950 ring-2 ring-rose-200'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="text-[11px] font-black">Medical Certificate</div>
                <div className="text-[10px] text-slate-500 font-normal mt-0.5">Absence documentation</div>
              </button>
            </div>
          </div>

          {/* Editable Notice Textarea */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-extrabold text-navy-900 uppercase tracking-wider">
                Official Notice Text (Editable)
              </label>
              <span className="text-[11px] text-slate-400 font-medium">Customizable</span>
            </div>
            <textarea
              rows={5}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              className="w-full text-xs p-3.5 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 font-medium text-slate-800 leading-relaxed resize-none shadow-xs"
              placeholder="Enter official warning message..."
            />
          </div>

          {/* Informational Alert Footer */}
          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed">
              Upon confirmation, this notice will be recorded in the student's compliance log with a timestamp. The linked parent will receive a priority red alert banner on their dashboard.
            </p>
          </div>

        </div>

        {/* Modal Actions Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200/60 transition-colors"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSend}
            disabled={isSending || !customMessage.trim()}
            className="px-6 py-2.5 rounded-xl text-xs font-black text-white bg-rose-600 hover:bg-rose-700 disabled:opacity-50 shadow-md shadow-rose-600/25 flex items-center gap-2 transition-all"
          >
            {isSending ? (
              <span>Dispatching...</span>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Confirm & Send Notice {isBulk ? `(${selectedStudents.length})` : ''}</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
