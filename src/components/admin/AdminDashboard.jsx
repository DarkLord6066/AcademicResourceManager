import React, { useState } from 'react';
import { MOCK_ADMIN_DATA } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../common/Toast';
import Modal from '../common/Modal';
import {
  Building2,
  Users,
  ShieldCheck,
  ShieldAlert,
  HardDrive,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Eye,
  Lock,
  Search,
  School,
  Share2,
  BellRing,
  RotateCcw
} from 'lucide-react';

export default function AdminDashboard() {
  const { currentUser, college } = useAuth();
  const { addToast } = useToast();

  const [audits, setAudits] = useState(MOCK_ADMIN_DATA.liveKioskAudits);
  const [selectedAudit, setSelectedAudit] = useState(null);
  const [circularText, setCircularText] = useState('');
  const [isSendingCircular, setIsSendingCircular] = useState(false);

  const handleForceLock = (studentName) => {
    setAudits((prev) =>
      prev.map((a) =>
        a.studentName === studentName
          ? { ...a, status: "Locked by Admin", strikes: 3, severity: "high" }
          : a
      )
    );
    addToast(`Exam session for ${studentName} has been forcefully locked by Administrator.`, 'error');
  };

  const handleDismissAlert = (studentName) => {
    setAudits((prev) =>
      prev.map((a) =>
        a.studentName === studentName
          ? { ...a, strikes: Math.max(0, a.strikes - 1), severity: a.strikes <= 1 ? 'low' : 'medium' }
          : a
      )
    );
    addToast(`Strike count adjusted for ${studentName}.`, 'info');
  };

  const handleBroadcastCircular = (e) => {
    e.preventDefault();
    if (!circularText.trim()) return;

    setIsSendingCircular(true);
    setTimeout(() => {
      setIsSendingCircular(false);
      setCircularText('');
      addToast(`Official circular broadcasted to all @ssmpoly.ac.in student & faculty portals.`, 'success');
    }, 800);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Principal & Institutional Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Academic Council Executive Dashboard
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 text-purple-800 border border-purple-200 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-purple-600" />
              Office of Principal & Exam Controller
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {college.name} • Institutional Accreditation: {college.accreditation}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Portal Active: 100% Identity Bound
          </span>
        </div>
      </div>

      {/* Top 4 Key Institutional Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Bound Students</span>
            <Users className="w-4 h-4 text-academic-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">
            {MOCK_ADMIN_DATA.institutionMetrics.totalStudents.toLocaleString()}
          </p>
          <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Bound to {college.domain}
          </p>
        </div>

        {/* Metric 2 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Verified Faculty</span>
            <ShieldCheck className="w-4 h-4 text-academic-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">
            {MOCK_ADMIN_DATA.institutionMetrics.verifiedFaculty}
          </p>
          <p className="text-[11px] text-slate-500">
            Across 4 Engineering Depts
          </p>
        </div>

        {/* Metric 3 - WhatsApp Replacement Rate */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">WhatsApp Replacement</span>
            <Share2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-emerald-600">
            {MOCK_ADMIN_DATA.institutionMetrics.whatsappReplacementRate}
          </p>
          <p className="text-[11px] text-slate-500">
            Official materials centralized
          </p>
        </div>

        {/* Metric 4 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Cloud Storage Managed</span>
            <HardDrive className="w-4 h-4 text-academic-600" />
          </div>
          <p className="text-2xl font-black text-academic-700">
            {MOCK_ADMIN_DATA.institutionMetrics.storageBandwidthSaved}
          </p>
          <p className="text-[11px] text-slate-500">
            {MOCK_ADMIN_DATA.institutionMetrics.notesPublished} verified documents
          </p>
        </div>
      </div>

      {/* Live Exam Proctoring Command Center */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-100">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Live Anti-Cheat Kiosk Monitor & Proctoring Hub
              </h3>
              <p className="text-xs text-slate-500">
                Real-time security telemetry, tab-switch audits, and lockdown enforcement
              </p>
            </div>
          </div>

          <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
            5 Monitored Candidates
          </span>
        </div>

        {/* Desktop / Tablet Telemetry Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-3">Student Name</th>
                <th className="py-3 px-3">Reg. Number</th>
                <th className="py-3 px-3">Examination</th>
                <th className="py-3 px-3">Warning Strikes</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Last Telemetry Event</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {audits.map((audit, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3 font-bold text-slate-800">
                    {audit.studentName}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-600">
                    {audit.regNo}
                  </td>
                  <td className="py-3 px-3 text-slate-700">
                    {audit.exam}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2.5 py-1 rounded-full font-black text-[11px] inline-flex items-center gap-1 ${
                        audit.strikes === 0
                          ? 'bg-emerald-100 text-emerald-800'
                          : audit.strikes === 1
                          ? 'bg-amber-100 text-amber-800'
                          : audit.strikes === 2
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-rose-100 text-rose-800 animate-pulse'
                      }`}
                    >
                      {audit.strikes}/3 Strikes
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-semibold text-slate-700">
                      {audit.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-500">
                    <span className="font-medium text-slate-700">{audit.lastEvent}</span> ({audit.time})
                  </td>
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => setSelectedAudit(audit)}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                        title="Inspect Audit Log"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      {audit.strikes < 3 ? (
                        <button
                          onClick={() => handleForceLock(audit.studentName)}
                          className="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-[11px] border border-rose-200 transition-colors cursor-pointer"
                          title="Force lock candidate session"
                        >
                          Lock Kiosk
                        </button>
                      ) : (
                        <span className="text-[10px] text-rose-600 font-bold">LOCKED</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Telemetry Card Stack (No horizontal scrolling on phones) */}
        <div className="md:hidden space-y-3">
          {audits.map((audit, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900">{audit.studentName}</p>
                  <p className="font-mono text-[11px] text-slate-500">{audit.regNo}</p>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full font-black text-[10px] inline-flex items-center gap-1 ${
                    audit.strikes === 0
                      ? 'bg-emerald-100 text-emerald-800'
                      : audit.strikes < 3
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-rose-100 text-rose-800 animate-pulse'
                  }`}
                >
                  {audit.strikes}/3 Strikes
                </span>
              </div>

              <div className="text-[11px] text-slate-600 bg-white p-2 rounded-lg border border-slate-200">
                <span className="font-medium text-slate-800">{audit.exam}</span> • <span>{audit.status}</span>
                <p className="text-slate-500 text-[10px] mt-0.5">{audit.lastEvent} ({audit.time})</p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  onClick={() => setSelectedAudit(audit)}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-slate-700 text-[11px] font-semibold hover:bg-slate-100 cursor-pointer"
                >
                  Inspect Audit
                </button>
                {audit.strikes < 3 ? (
                  <button
                    onClick={() => handleForceLock(audit.studentName)}
                    className="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-semibold hover:bg-rose-100 cursor-pointer"
                  >
                    Lock Kiosk
                  </button>
                ) : (
                  <span className="text-[10px] text-rose-600 font-bold px-2 py-1">LOCKED</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Departmental Syllabus Compliance Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">
              Departmental Syllabus Centralization Audit
            </h3>
            <span className="text-xs text-slate-400">Target: 100% Migration</span>
          </div>

          <div className="space-y-4">
            {MOCK_ADMIN_DATA.departmentCompliance.map((dept) => (
              <div key={dept.code} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{dept.name} ({dept.code})</span>
                    <span className="text-slate-500 ml-2">
                      {dept.notesUploaded} verified notes • {dept.facultyCount} faculty members
                    </span>
                  </div>
                  <span className="font-black text-academic-700">{dept.compliance}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-academic-600 rounded-full"
                    style={{ width: `${dept.compliance}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Official Broadcast Circular Tool */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <BellRing className="w-5 h-5 text-academic-600" />
              <h3 className="text-base font-bold text-slate-900">Broadcast Academic Circular</h3>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Dispatch an official directive to all authenticated students and faculty on the platform.
            </p>

            <form onSubmit={handleBroadcastCircular} className="space-y-3 mt-4">
              <textarea
                rows={4}
                value={circularText}
                onChange={(e) => setCircularText(e.target.value)}
                placeholder="e.g. Mandatory Notice: Mid-Semester exam hall tickets are active. Kiosk mode must be enabled..."
                className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 resize-none text-slate-800"
              />
              <button
                type="submit"
                disabled={isSendingCircular}
                className="w-full py-2.5 rounded-xl bg-academic-600 hover:bg-academic-700 text-white font-bold text-xs shadow-md shadow-academic-600/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <BellRing className="w-3.5 h-3.5" />
                <span>{isSendingCircular ? "Broadcasting..." : "Send Official Notice"}</span>
              </button>
            </form>
          </div>

          <div className="p-3 bg-academic-50 rounded-xl border border-academic-100 text-[11px] text-academic-800">
            Directives are cryptographically signed with the Principal's institutional key.
          </div>
        </div>
      </div>

      {/* Audit Log Modal */}
      <Modal
        isOpen={!!selectedAudit}
        onClose={() => setSelectedAudit(null)}
        title={`Security Audit Dossier: ${selectedAudit?.studentName}`}
        maxWidth="max-w-xl"
      >
        {selectedAudit && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Student:</span>
                <span className="font-bold text-slate-800">{selectedAudit.studentName} ({selectedAudit.regNo})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Exam:</span>
                <span className="font-semibold text-slate-800">{selectedAudit.exam}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Warning Strikes Recorded:</span>
                <span className="font-bold text-rose-600">{selectedAudit.strikes} / 3 Strikes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Current Kiosk Telemetry:</span>
                <span className="font-bold text-slate-700">{selectedAudit.lastEvent} at {selectedAudit.time}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  handleDismissAlert(selectedAudit.studentName);
                  setSelectedAudit(null);
                }}
                className="px-3 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-semibold"
              >
                Dismiss 1 Strike (False Positive)
              </button>
              <button
                onClick={() => {
                  handleForceLock(selectedAudit.studentName);
                  setSelectedAudit(null);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
              >
                Lock Examination Session
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
