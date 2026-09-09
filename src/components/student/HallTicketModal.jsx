import React from 'react';
import { useAuth } from '../../context/AuthContext';
import Modal from '../common/Modal';
import {
  GraduationCap,
  Printer,
  ShieldCheck,
  Calendar,
  Clock,
  School,
  QrCode
} from 'lucide-react';

export default function HallTicketModal({ isOpen, onClose }) {
  const { currentUser, college } = useAuth();

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Official Examination Hall Ticket"
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5 print:p-0">
        {/* Printable Hall Ticket Document Canvas */}
        <div className="p-3.5 sm:p-6 rounded-2xl border-2 border-slate-300 bg-white text-slate-900 space-y-4 sm:space-y-5 shadow-xs">
          {/* Institution Header */}
          <div className="text-center border-b-2 border-slate-200 pb-3 sm:pb-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 text-academic-700 shrink-0" />
              <h2 className="text-sm sm:text-lg font-black tracking-tight uppercase text-slate-900">
                {college.name}
              </h2>
            </div>
            <p className="text-[10px] sm:text-xs text-slate-500 font-semibold">{college.accreditation}</p>
            <p className="text-[10px] sm:text-xs font-bold text-academic-700 mt-1 uppercase tracking-wider">
              Board Examination Hall Ticket • {college.currentSemester} ({college.academicYear})
            </p>
          </div>

          {/* Candidate Profile Details & QR Code */}
          <div className="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-4 bg-slate-50 p-3 sm:p-4 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3 sm:gap-4">
              <img
                src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                alt="Candidate"
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl object-cover border-2 border-slate-300 shrink-0"
              />
              <div className="text-xs space-y-0.5 sm:space-y-1">
                <p>
                  Candidate: <strong className="text-slate-900 text-xs sm:text-sm">{currentUser?.name}</strong>
                </p>
                <p>
                  Reg. No: <strong className="font-mono text-slate-900">{currentUser?.regNo}</strong>
                </p>
                <p className="hidden xs:block">
                  Branch: <span className="font-medium text-slate-700">{currentUser?.department}</span>
                </p>
                <p className="hidden xs:block">
                  Email: <span className="font-mono text-slate-600 text-[11px]">{currentUser?.email}</span>
                </p>
              </div>
            </div>

            {/* Verification QR Code Mock */}
            <div className="flex flex-col items-center justify-center p-1.5 sm:p-2 rounded-lg bg-white border border-slate-200 self-center sm:self-auto shrink-0 text-center">
              <QrCode className="w-10 h-10 sm:w-14 sm:h-14 text-slate-800" />
              <span className="text-[8px] sm:text-[9px] font-mono text-slate-400 mt-0.5">SSM-VERIFIED-ID</span>
            </div>
          </div>

          {/* Scheduled Examinations Table */}
          <div className="overflow-x-auto -mx-1 sm:mx-0">
            <table className="w-full text-left text-xs border-collapse border border-slate-200">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider">
                  <th className="p-2.5 border-r border-slate-200">Code</th>
                  <th className="p-2.5 border-r border-slate-200">Subject Name</th>
                  <th className="p-2.5 border-r border-slate-200">Date & Session</th>
                  <th className="p-2.5">Proctoring Mode</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium">
                <tr>
                  <td className="p-2.5 border-r border-slate-200 font-mono font-bold">CS602</td>
                  <td className="p-2.5 border-r border-slate-200">Operating Systems Internals</td>
                  <td className="p-2.5 border-r border-slate-200">Today, 02:00 PM IST</td>
                  <td className="p-2.5 text-emerald-700 font-bold">Anti-Cheat Kiosk</td>
                </tr>
                <tr>
                  <td className="p-2.5 border-r border-slate-200 font-mono font-bold">CS604</td>
                  <td className="p-2.5 border-r border-slate-200">Cyber & Network Security</td>
                  <td className="p-2.5 border-r border-slate-200">Tomorrow, 10:00 AM IST</td>
                  <td className="p-2.5 text-emerald-700 font-bold">Anti-Cheat Kiosk</td>
                </tr>
                <tr>
                  <td className="p-2.5 border-r border-slate-200 font-mono font-bold">CS601</td>
                  <td className="p-2.5 border-r border-slate-200">Cloud Computing & DevOps</td>
                  <td className="p-2.5 border-r border-slate-200">Friday, 10:00 AM IST</td>
                  <td className="p-2.5 text-emerald-700 font-bold">Anti-Cheat Kiosk</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Anti-Cheat Regulations Box */}
          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-900 space-y-1">
            <p className="font-bold flex items-center gap-1 text-amber-800">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
              Candidate Anti-Cheat Kiosk Instructions:
            </p>
            <ol className="list-decimal list-inside space-y-0.5 text-amber-800">
              <li>Exams must be taken via the locked Anti-Cheat Kiosk Mode.</li>
              <li>Tab switching, window minimization, or pressing Escape logs automatic security strikes.</li>
              <li>Upon accumulating 3 strikes, your paper will be immediately locked and submitted for misconduct review.</li>
            </ol>
          </div>

          {/* Signatures */}
          <div className="flex items-end justify-between pt-4 border-t border-slate-200 text-xs">
            <div className="text-center">
              <p className="font-bold text-slate-800">Candidate Signature</p>
              <p className="text-[10px] text-slate-400 mt-1">[Electronically Verified via SSO]</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-slate-800">Controller of Examinations</p>
              <p className="text-[10px] text-slate-400 mt-1">SSM Polytechnic College</p>
            </div>
          </div>
        </div>

        {/* Modal Controls */}
        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-5 py-2 rounded-xl bg-academic-600 hover:bg-academic-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
