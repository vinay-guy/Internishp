import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Printer, Download, CheckCircle2, School, ShieldCheck } from 'lucide-react';

export const ReceiptModal = () => {
  const { activeReceipt, setActiveReceipt } = useApp();

  if (!activeReceipt) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Top Control Bar (Hidden in print) */}
        <div className="bg-slate-100 px-6 py-3 border-b border-slate-200 flex items-center justify-between no-print">
          <div className="flex items-center gap-2 text-xs font-bold text-navy-900">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Official Fee Transaction Receipt</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-700 shadow-xs transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveReceipt(null)}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Body */}
        <div className="p-8 printable-area bg-white text-slate-800">
          {/* School Header */}
          <div className="text-center pb-6 border-b-2 border-dashed border-slate-300">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-navy-700 text-white mb-2 shadow-sm">
              <School className="w-6 h-6 text-blue-200" />
            </div>
            <h2 className="text-xl font-extrabold text-navy-900 tracking-tight">DELHI PUBLIC ACADEMY</h2>
            <p className="text-[11px] text-slate-500 font-medium">
              Institutional Area, Phase-IV, Vasant Vihar, New Delhi - 110057
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              Affiliation No. 213089 • School Code: 08912 • Ph: +91-11-2689-1234
            </p>
            <div className="mt-3 inline-block bg-slate-100 text-slate-800 font-mono font-bold text-xs px-3 py-1 rounded-md border border-slate-200">
              ORIGINAL RECEIPT: #{activeReceipt.id}
            </div>
          </div>

          {/* Student & Payment Meta */}
          <div className="grid grid-cols-2 gap-4 py-5 border-b border-slate-200 text-xs">
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Student Details</p>
              <p className="font-extrabold text-navy-900 text-sm mt-0.5">{activeReceipt.studentName}</p>
              <p className="text-slate-600 font-medium">{activeReceipt.className} • Roll #{activeReceipt.rollNo}</p>
              <p className="text-[11px] text-slate-500">Student ID: {activeReceipt.studentId}</p>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Payment Metadata</p>
              <p className="font-bold text-slate-900 mt-0.5">{activeReceipt.date}</p>
              <p className="text-slate-600 font-medium">{activeReceipt.time || '10:30 AM'}</p>
              <p className="font-mono text-[11px] text-slate-500">{activeReceipt.ref}</p>
            </div>
          </div>

          {/* Breakdown Table */}
          <div className="py-5">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                  <th className="text-left pb-2">Description / Particulars</th>
                  <th className="text-right pb-2">Amount (INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 font-medium text-slate-700">
                    <div>{activeReceipt.note || 'Term Fee Installment'}</div>
                    <div className="text-[10px] text-slate-400">Mode: {activeReceipt.mode}</div>
                  </td>
                  <td className="py-2.5 text-right font-extrabold text-slate-900 font-mono">
                    ₹{activeReceipt.amount.toLocaleString('en-IN')}
                  </td>
                </tr>
                {activeReceipt.wing === 'WING_8_10' && (
                  <tr>
                    <td className="py-1 text-[11px] text-sky-700 italic">
                      Includes High School Wing Specialized Lab & Board Registration Fee
                    </td>
                    <td className="py-1 text-right text-[11px] text-slate-500 font-mono">
                      (Included)
                    </td>
                  </tr>
                )}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-slate-900">
                  <td className="pt-3 font-extrabold text-slate-900 text-sm">TOTAL AMOUNT PAID</td>
                  <td className="pt-3 text-right font-black text-navy-800 text-base font-mono">
                    ₹{activeReceipt.amount.toLocaleString('en-IN')}.00
                  </td>
                </tr>
                <tr>
                  <td className="pt-1 text-xs text-slate-500 font-medium">Pending Dues Balance</td>
                  <td className="pt-1 text-right text-xs font-bold text-emerald-600 font-mono">
                    ₹{(activeReceipt.balanceRemaining || 0).toLocaleString('en-IN')}.00
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Verification & Stamp */}
          <div className="pt-4 border-t border-dashed border-slate-300 flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Verified Computer Generated Receipt</span>
            </div>
            <div className="text-right">
              <div className="w-24 border-b border-slate-400 mb-1 ml-auto"></div>
              <p className="text-[10px] text-slate-500 font-medium">Accounts Officer Stamp</p>
            </div>
          </div>
        </div>

        {/* Action Bottom (Hidden in print) */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end no-print">
          <button
            type="button"
            onClick={() => setActiveReceipt(null)}
            className="px-5 py-2 bg-navy-700 hover:bg-navy-800 text-white rounded-xl text-xs font-bold shadow-sm transition-colors"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
