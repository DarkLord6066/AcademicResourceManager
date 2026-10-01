import React, { useState } from 'react';
import { MOCK_ADMIN_DATA } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../common/Toast';
import Modal from '../common/Modal';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import AnimatedNumber from '../ui/AnimatedNumber';
import {
  Building2,
  Users,
  ShieldCheck,
  ShieldAlert,
  HardDrive,
  CheckCircle2,
  Eye,
  Share2,
  BellRing
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

export default function AdminDashboard({ activeSection = 'all' }) {
  const { currentUser, college } = useAuth();
  const { addToast } = useToast();
  const shouldReduceMotion = useReducedMotion();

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
    addToast(`Forcefully locked exam session for ${studentName}.`, 'error');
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
      addToast(`Broadcasted circular to all @ssmpoly.ac.in portals.`, 'success');
    }, 700);
  };

  const showMetrics = activeSection === 'all' || activeSection === 'council';
  const showKiosk = activeSection === 'all' || activeSection === 'kiosk-monitor';
  const showCompliance = activeSection === 'all' || activeSection === 'compliance' || activeSection === 'department-audits';
  const showCirculars = activeSection === 'all' || activeSection === 'circulars';

  return (
    <div className="space-y-8 pb-12">
      {/* Principal & Institutional Banner */}
      {showMetrics && (
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface rounded-card border border-line p-5 sm:p-6 shadow-subtle"
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-serif font-semibold text-ink tracking-tight">
                Academic Council Executive Hub
              </h2>
              <span className="px-2.5 py-0.5 rounded-badge text-[11px] font-medium bg-tint text-brand-primary border border-brand-sky/40 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 stroke-[1.75]" />
                Office of Principal & Controller
              </span>
            </div>
            <p className="text-xs text-ink-muted">
              {college.name} • Institutional Accreditation: {college.accreditation}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-control bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              Portal active: 100% identity bound
            </span>
          </div>
        </motion.div>
      )}

      {/* Top 4 Key Institutional Metric Cards */}
      {showMetrics && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-surface p-5 rounded-card border border-line shadow-subtle space-y-2">
            <div className="flex items-center justify-between text-ink-muted">
              <span className="text-xs font-medium">Bound candidates</span>
              <Users className="w-4 h-4 text-brand-primary stroke-[1.75]" />
            </div>
            <p className="text-2xl font-serif font-semibold text-ink font-mono">
              <AnimatedNumber value={MOCK_ADMIN_DATA.institutionMetrics.totalStudents} />
            </p>
            <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 stroke-[1.75]" />
              Bound to {college.domain}
            </p>
          </div>

          <div className="bg-surface p-5 rounded-card border border-line shadow-subtle space-y-2">
            <div className="flex items-center justify-between text-ink-muted">
              <span className="text-xs font-medium">Verified faculty</span>
              <ShieldCheck className="w-4 h-4 text-brand-primary stroke-[1.75]" />
            </div>
            <p className="text-2xl font-serif font-semibold text-ink font-mono">
              <AnimatedNumber value={MOCK_ADMIN_DATA.institutionMetrics.verifiedFaculty} />
            </p>
            <p className="text-[11px] text-ink-muted">
              Across 5 Engineering Depts
            </p>
          </div>

          <div className="bg-surface p-5 rounded-card border border-line shadow-subtle space-y-2">
            <div className="flex items-center justify-between text-ink-muted">
              <span className="text-xs font-medium">Centralization rate</span>
              <Share2 className="w-4 h-4 text-emerald-600 stroke-[1.75]" />
            </div>
            <p className="text-2xl font-serif font-semibold text-emerald-700 font-mono">
              {MOCK_ADMIN_DATA.institutionMetrics.whatsappReplacementRate}
            </p>
            <p className="text-[11px] text-ink-muted">
              Official materials centralized
            </p>
          </div>

          <div className="bg-surface p-5 rounded-card border border-line shadow-subtle space-y-2">
            <div className="flex items-center justify-between text-ink-muted">
              <span className="text-xs font-medium">Storage bandwidth</span>
              <HardDrive className="w-4 h-4 text-brand-primary stroke-[1.75]" />
            </div>
            <p className="text-2xl font-serif font-semibold text-ink font-mono">
              {MOCK_ADMIN_DATA.institutionMetrics.storageBandwidthSaved}
            </p>
            <p className="text-[11px] text-ink-muted">
              {MOCK_ADMIN_DATA.institutionMetrics.notesPublished} verified documents
            </p>
          </div>
        </div>
      )}

      {/* Live Exam Proctoring Command Center */}
      {showKiosk && (
        <div className="bg-surface rounded-card border border-line shadow-subtle p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-control bg-rose-50 border border-rose-200 text-live-text flex items-center justify-center shrink-0">
                <ShieldAlert className="w-4 h-4 stroke-[1.75]" />
              </div>
              <div>
                <h3 className="text-base font-serif font-semibold text-ink">
                  Live Anti-Cheat Kiosk Monitor & Proctoring Hub
                </h3>
                <p className="text-xs text-ink-muted">
                  Real-time security telemetry, tab-switch audits, and strict lockdown enforcement.
                </p>
              </div>
            </div>

            <span className="text-xs font-medium px-3 py-1 rounded-badge bg-tint text-brand-primary border border-brand-sky/40 self-start sm:self-auto">
              5 monitored candidates
            </span>
          </div>

          {/* Desktop Telemetry Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-line text-ink-muted font-medium bg-page/50">
                  <th className="py-3 px-3">Student Name</th>
                  <th className="py-3 px-3">Reg. Number</th>
                  <th className="py-3 px-3">Examination</th>
                  <th className="py-3 px-3">Warning Strikes</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3">Last Telemetry Event</th>
                  <th className="py-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {audits.map((audit, idx) => (
                  <tr key={idx} className="hover:bg-page/50 transition-colors">
                    <td className="py-3 px-3 font-semibold text-ink">
                      {audit.studentName}
                    </td>
                    <td className="py-3 px-3 font-mono text-ink-muted">
                      {audit.regNo}
                    </td>
                    <td className="py-3 px-3 text-ink-muted">
                      {audit.exam}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-badge font-mono font-semibold text-[11px] inline-flex items-center gap-1 border ${
                          audit.strikes === 0
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : audit.strikes === 1
                            ? 'bg-amber-50 border-amber-200 text-amber-800'
                            : 'bg-rose-50 border-rose-200 text-live-text animate-pulse'
                        }`}
                      >
                        {audit.strikes}/3 Strikes
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <Badge variant={audit.strikes >= 3 ? 'live' : audit.strikes > 0 ? 'warn' : 'success'}>
                        {audit.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-3 text-ink-muted">
                      <span className="font-medium text-ink">{audit.lastEvent}</span> ({audit.time})
                    </td>
                    <td className="py-3 px-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedAudit(audit)}
                          className="p-1.5 rounded-control border border-line text-ink-muted hover:text-ink hover:bg-page transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
                          title="Inspect Audit Log"
                        >
                          <Eye className="w-3.5 h-3.5 stroke-[1.75]" />
                        </button>
                        {audit.strikes < 3 ? (
                          <button
                            type="button"
                            onClick={() => handleForceLock(audit.studentName)}
                            className="px-2.5 py-1 rounded-control bg-rose-50 hover:bg-rose-100 text-live-text font-semibold text-[11px] border border-rose-200 transition-colors cursor-pointer min-h-[36px]"
                          >
                            Lock kiosk
                          </button>
                        ) : (
                          <span className="text-[11px] text-live-text font-bold px-2 py-1">LOCKED</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Telemetry Card Stack */}
          <div className="md:hidden space-y-3">
            {audits.map((audit, idx) => (
              <div key={idx} className="p-3.5 rounded-control bg-page/70 border border-line space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-ink">{audit.studentName}</p>
                    <p className="font-mono text-[11px] text-ink-muted">{audit.regNo}</p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-badge font-mono font-semibold text-[10px] inline-flex items-center gap-1 border ${
                      audit.strikes === 0
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : audit.strikes < 3
                        ? 'bg-amber-50 border-amber-200 text-amber-800'
                        : 'bg-rose-50 border-rose-200 text-live-text animate-pulse'
                    }`}
                  >
                    {audit.strikes}/3 Strikes
                  </span>
                </div>

                <div className="text-[11px] text-ink-muted bg-surface p-2.5 rounded-control border border-line">
                  <span className="font-medium text-ink">{audit.exam}</span> • <span>{audit.status}</span>
                  <p className="text-ink-faint text-[10px] mt-0.5">{audit.lastEvent} ({audit.time})</p>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedAudit(audit)}
                    className="px-3 py-1.5 rounded-control border border-line bg-surface text-ink text-[11px] font-medium hover:bg-page cursor-pointer min-h-[38px]"
                  >
                    Inspect audit
                  </button>
                  {audit.strikes < 3 ? (
                    <button
                      type="button"
                      onClick={() => handleForceLock(audit.studentName)}
                      className="px-3 py-1.5 rounded-control bg-rose-50 border border-rose-200 text-live-text text-[11px] font-semibold hover:bg-rose-100 cursor-pointer min-h-[38px]"
                    >
                      Lock kiosk
                    </button>
                  ) : (
                    <span className="text-[11px] text-live-text font-bold px-2 py-1">LOCKED</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Departmental Syllabus Compliance Tracker & Broadcast Tool */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {showCompliance && (
          <div className={`${showCirculars ? 'lg:col-span-2' : 'lg:col-span-3'} bg-surface rounded-card border border-line shadow-subtle p-5 sm:p-6 space-y-4`}>
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h3 className="text-base font-serif font-semibold text-ink">
                Departmental Syllabus Centralization Audit
              </h3>
              <span className="text-xs text-ink-muted font-medium">Target: 100% Centralization</span>
            </div>

            <div className="space-y-3.5">
              {MOCK_ADMIN_DATA.departmentCompliance.map((dept) => (
                <div key={dept.code} className="p-3.5 rounded-control bg-page/70 border border-line space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="font-semibold text-ink">{dept.name} ({dept.code})</span>
                      <span className="text-ink-muted ml-2">
                        {dept.notesUploaded} verified notes • {dept.facultyCount} faculty
                      </span>
                    </div>
                    <span className="font-semibold text-brand-primary font-mono">{dept.compliance}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-line rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-primary rounded-full"
                      style={{ width: `${dept.compliance}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Official Broadcast Circular Tool */}
        {showCirculars && (
          <div className={`${showCompliance ? '' : 'lg:col-span-3'} bg-surface rounded-card border border-line shadow-subtle p-5 sm:p-6 space-y-4 flex flex-col justify-between`}>
            <div>
              <div className="flex items-center gap-2 border-b border-line pb-3">
                <BellRing className="w-4 h-4 text-brand-primary stroke-[1.75]" />
                <h3 className="text-base font-serif font-semibold text-ink">Broadcast Academic Circular</h3>
              </div>
              <p className="text-xs text-ink-muted mt-2 leading-relaxed">
                Dispatch an official directive to all authenticated students and faculty on the platform.
              </p>

              <form onSubmit={handleBroadcastCircular} className="space-y-3 mt-4">
                <textarea
                  rows={4}
                  value={circularText}
                  onChange={(e) => setCircularText(e.target.value)}
                  placeholder="e.g. Mandatory Notice: Mid-Semester exam hall tickets are active. Anti-cheat kiosk mode must be enabled..."
                  className="w-full p-3 text-xs bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary resize-none text-ink leading-relaxed"
                />
                <Button
                  type="submit"
                  disabled={isSendingCircular}
                  variant="primary"
                  size="md"
                  icon={BellRing}
                  className="w-full"
                >
                  {isSendingCircular ? "Broadcasting notice..." : "Send official notice"}
                </Button>
              </form>
            </div>

            <div className="p-3 bg-page rounded-control border border-line text-[11px] text-ink-muted">
              Directives are cryptographically signed with the Principal's institutional key.
            </div>
          </div>
        )}
      </div>

      {/* Audit Log Modal */}
      {selectedAudit && (
        <Modal
          isOpen={!!selectedAudit}
          onClose={() => setSelectedAudit(null)}
          title={`Security Audit Dossier • ${selectedAudit?.studentName}`}
          maxWidth="max-w-xl"
        >
          <div className="space-y-4">
            <div className="p-4 rounded-control bg-page/80 border border-line text-xs space-y-2.5">
              <div className="flex justify-between">
                <span className="text-ink-muted">Candidate:</span>
                <span className="font-semibold text-ink">{selectedAudit.studentName} ({selectedAudit.regNo})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Examination:</span>
                <span className="font-medium text-ink">{selectedAudit.exam}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Warning Strikes Recorded:</span>
                <span className="font-bold text-live-text font-mono">{selectedAudit.strikes} / 3 Strikes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Current Kiosk Telemetry:</span>
                <span className="font-semibold text-ink">{selectedAudit.lastEvent} at {selectedAudit.time}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-line">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  handleDismissAlert(selectedAudit.studentName);
                  setSelectedAudit(null);
                }}
              >
                Dismiss 1 Strike (False Positive)
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  handleForceLock(selectedAudit.studentName);
                  setSelectedAudit(null);
                }}
              >
                Lock Examination Session
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
