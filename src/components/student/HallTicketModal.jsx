import React from 'react';
import { useAuth } from '../../context/AuthContext';
import Modal from '../common/Modal';
import Button from '../ui/Button';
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
        <div className="p-4 sm:p-6 rounded-card border border-line bg-surface text-ink space-y-4 sm:space-y-5 shadow-subtle">
          {/* Institution Header */}
          <div className="text-center border-b border-line pb-3 sm:pb-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <div className="w-6 h-6 rounded-[6px] bg-brand-primary flex items-center justify-center text-white shrink-0">
                <GraduationCap className="w-4 h-4 stroke-[2]" />
              </div>
              <h2 className="text-sm sm:text-base font-extrabold tracking-tight uppercase text-ink font-sans">
                {college.name}
              </h2>
            </div>
            <p className="text-[10px] sm:text-xs text-ink-muted font-medium">{college.accreditation}</p>
            <p className="text-[10px] sm:text-xs font-bold text-brand-primary mt-1 uppercase tracking-wider">
              Board Examination Hall Ticket • {college.currentSemester} ({college.academicYear})
            </p>
          </div>

          {/* Candidate Profile Details & QR Code */}
          <div className="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-4 bg-page p-3.5 sm:p-4 rounded-control border border-line">
            <div className="flex items-center gap-3 sm:gap-4">
              <img
                src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                alt="Candidate"
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-control object-cover border border-line shrink-0"
              />
              <div className="text-xs space-y-0.5 sm:space-y-1">
                <p>
                  Candidate: <strong className="text-ink font-bold">{currentUser?.name}</strong>
                </p>
                <p>
                  Reg. No: <strong className="font-mono text-ink">{currentUser?.regNo}</strong>
                </p>
                <p className="hidden xs:block">
                  Branch: <span className="font-medium text-ink-muted">{currentUser?.department}</span>
                </p>
                <p className="hidden xs:block">
                  Email: <span className="font-mono text-ink-muted text-[11px]">{currentUser?.email}</span>
                </p>
              </div>
            </div>

            {/* Verification QR Code Mock */}
            <div className="flex flex-col items-center justify-center p-2 rounded-control bg-surface border border-line self-center sm:self-auto shrink-0 text-center">
              <QrCode className="w-10 h-10 sm:w-12 sm:h-12 text-ink stroke-[1.5]" />
              <span className="text-[8px] sm:text-[9px] font-mono text-ink-faint mt-0.5">SSM-VERIFIED</span>
            </div>
          </div>

          {/* Scheduled Examinations Table */}
          <div className="overflow-x-auto -mx-1 sm:mx-0">
            <table className="w-full text-left text-xs border-collapse border border-line">
              <thead>
                <tr className="bg-page border-b border-line text-ink font-bold uppercase tracking-wider">
                  <th className="p-2.5 border-r border-line">Code</th>
                  <th className="p-2.5 border-r border-line">Subject Name</th>
                  <th className="p-2.5 border-r border-line">Date & Session</th>
                  <th className="p-2.5">Proctoring Mode</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line font-medium">
                <tr>
                  <td className="p-2.5 border-r border-line font-mono font-bold text-ink">CS602</td>
                  <td className="p-2.5 border-r border-line text-ink">Operating Systems Internals</td>
                  <td className="p-2.5 border-r border-line text-ink-muted">Today, 02:00 PM IST</td>
                  <td className="p-2.5 text-emerald-700 font-bold">Anti-Cheat Kiosk</td>
                </tr>
                <tr>
                  <td className="p-2.5 border-r border-line font-mono font-bold text-ink">CS604</td>
                  <td className="p-2.5 border-r border-line text-ink">Cyber & Network Security</td>
                  <td className="p-2.5 border-r border-line text-ink-muted">Tomorrow, 10:00 AM IST</td>
                  <td className="p-2.5 text-emerald-700 font-bold">Anti-Cheat Kiosk</td>
                </tr>
                <tr>
                  <td className="p-2.5 border-r border-line font-mono font-bold text-ink">CS601</td>
                  <td className="p-2.5 border-r border-line text-ink">Cloud Computing & DevOps</td>
                  <td className="p-2.5 border-r border-line text-ink-muted">Friday, 10:00 AM IST</td>
                  <td className="p-2.5 text-emerald-700 font-bold">Anti-Cheat Kiosk</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Anti-Cheat Regulations Box */}
          <div className="p-3 bg-amber-50 rounded-control border border-amber-200 text-[11px] text-amber-800 space-y-1">
            <p className="font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 stroke-[1.75]" />
              Candidate Anti-Cheat Kiosk Instructions:
            </p>
            <ol className="list-decimal list-inside space-y-0.5">
              <li>Exams must be taken via the locked Anti-Cheat Kiosk Mode.</li>
              <li>Tab switching, window minimization, or pressing Escape logs automatic security strikes.</li>
              <li>Upon accumulating 3 strikes, your paper will be immediately locked and submitted for misconduct review.</li>
            </ol>
          </div>

          {/* Signatures */}
          <div className="flex items-end justify-between pt-4 border-t border-line text-xs">
            <div className="text-center">
              <p className="font-bold text-ink">Candidate Signature</p>
              <p className="text-[10px] text-ink-faint mt-0.5">[Electronically Verified via SSO]</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-ink">Controller of Examinations</p>
              <p className="text-[10px] text-ink-faint mt-0.5">SSM Polytechnic College</p>
            </div>
          </div>
        </div>

        {/* Modal Controls */}
        <div className="flex items-center justify-end gap-2.5 pt-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={onClose}
          >
            Close
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handlePrint}
            icon={Printer}
          >
            Print / Save as PDF
          </Button>
        </div>
      </div>
    </Modal>
  );
}
