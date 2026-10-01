import React, { useState } from 'react';
import { MOCK_SUBMISSIONS } from '../../data/mockData';
import { useToast } from '../common/Toast';
import Modal from '../common/Modal';
import Button from '../ui/Button';
import {
  FileCheck2,
  ShieldAlert,
  Eye,
  CheckCircle2
} from 'lucide-react';

export default function ExamSubmissionsView() {
  const { addToast } = useToast();
  const [submissions, setSubmissions] = useState(MOCK_SUBMISSIONS);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [q5Marks, setQ5Marks] = useState(13);
  const [q6Marks, setQ6Marks] = useState(12);
  const [feedback, setFeedback] = useState('Well-structured explanation of deadlock avoidance algorithms.');

  const handleOpenGrading = (sub) => {
    setSelectedSubmission(sub);
    setQ5Marks(13);
    setQ6Marks(12);
    setFeedback(sub.evaluatorFeedback || 'Well-structured explanation of deadlock avoidance algorithms.');
  };

  const handleSaveEvaluation = (e) => {
    e.preventDefault();
    if (!selectedSubmission) return;

    const totalDescriptive = parseInt(q5Marks, 10) + parseInt(q6Marks, 10);
    const finalScore = (selectedSubmission.mcqScore || 0) + totalDescriptive;

    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === selectedSubmission.id
          ? {
              ...s,
              status: "Evaluated",
              descriptiveScore: totalDescriptive,
              totalScore: finalScore,
              evaluatorFeedback: feedback
            }
          : s
      )
    );

    addToast(`Saved evaluation for ${selectedSubmission.studentName}. Total: ${finalScore}/50.`, 'success');
    setSelectedSubmission(null);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface p-5 sm:p-6 rounded-card border border-line shadow-subtle">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-serif font-semibold text-ink">
              Exam Submissions & Integrity Evaluation
            </h2>
            <span className="px-2.5 py-0.5 rounded-badge text-xs font-medium bg-tint text-brand-primary border border-brand-sky/40">
              CS602: OS Midterm
            </span>
          </div>
          <p className="text-xs text-ink-muted mt-1">
            Review candidate answer scripts, verify anti-cheat strike telemetry, and score descriptive responses.
          </p>
        </div>
        <span className="text-xs font-medium px-3 py-1.5 rounded-control bg-page text-ink border border-line self-start sm:self-auto">
          {submissions.length} Submissions Logged
        </span>
      </div>

      {/* Submissions List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {submissions.map((sub) => {
          const isPending = sub.status === 'Pending Evaluation';
          const isTerminated = sub.strikes >= 3;

          return (
            <div
              key={sub.id}
              className="bg-surface rounded-card border border-line p-5 shadow-subtle flex flex-col justify-between space-y-4 hover:border-brand-sky/60 hover:shadow-card-hover transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-semibold text-ink bg-page px-2 py-0.5 rounded-badge border border-line">
                    {sub.regNo}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      isTerminated
                        ? 'bg-rose-50 text-live-text border border-rose-200'
                        : isPending
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    {sub.status}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-serif font-semibold text-ink">{sub.studentName}</h4>
                  <p className="text-xs text-ink-muted">{sub.department}</p>
                </div>

                {/* Anti-cheat audit in card */}
                <div className="p-3 bg-page rounded-control border border-line text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-ink-muted">Security strikes:</span>
                    <span
                      className={`font-semibold font-mono ${
                        sub.strikes === 0
                          ? 'text-emerald-700'
                          : sub.strikes < 3
                          ? 'text-amber-800'
                          : 'text-live-text'
                      }`}
                    >
                      {sub.strikes} / 3 Strikes
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-ink-muted">MCQ score:</span>
                    <span className="font-semibold text-ink">{sub.mcqScore} / 20</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-ink-muted">Final score:</span>
                    <span className="font-semibold text-brand-primary">
                      {sub.totalScore != null ? `${sub.totalScore} / 50` : 'Not Graded'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleOpenGrading(sub)}
                className="w-full py-2.5 px-3 rounded-control bg-page hover:bg-brand-primary hover:text-white text-ink text-xs font-medium border border-line transition-colors flex items-center justify-center gap-1.5 cursor-pointer min-h-[44px]"
              >
                <Eye className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>{isPending ? 'Grade descriptive answers' : 'View graded script'}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Grading / Review Script Modal */}
      <Modal
        isOpen={!!selectedSubmission}
        onClose={() => setSelectedSubmission(null)}
        title={`Evaluation Console • ${selectedSubmission?.studentName} (${selectedSubmission?.regNo})`}
        maxWidth="max-w-3xl"
      >
        {selectedSubmission && (
          <form onSubmit={handleSaveEvaluation} className="space-y-5">
            {/* Header info */}
            <div className="p-3.5 rounded-control bg-page border border-line flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <p className="font-semibold text-ink">{selectedSubmission.studentName}</p>
                <p className="text-ink-muted">{selectedSubmission.submittedAt}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-control bg-surface border border-line font-medium text-ink">
                  MCQ Score: <strong>{selectedSubmission.mcqScore}/20</strong>
                </span>
                <span
                  className={`px-2.5 py-1 rounded-control border font-semibold ${
                    selectedSubmission.strikes > 0
                      ? 'bg-rose-50 border-rose-200 text-live-text'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  }`}
                >
                  Strikes: {selectedSubmission.strikes}/3
                </span>
              </div>
            </div>

            {/* Violation Logs if any */}
            {selectedSubmission.violationLogs && selectedSubmission.violationLogs.length > 0 && (
              <div className="p-3.5 rounded-control bg-rose-50 border border-rose-200 text-xs text-live-text space-y-1">
                <p className="font-semibold flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 stroke-[1.75]" />
                  Anti-Cheat Telemetry Violations Recorded:
                </p>
                <ul className="list-disc list-inside space-y-0.5 text-[11px] text-live-text">
                  {selectedSubmission.violationLogs.map((log, i) => (
                    <li key={i}>
                      <strong>Strike {log.strikeNo}</strong>: {log.type} at {log.time} — {log.detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Question 5 Review (Descriptive) */}
            <div className="p-4 rounded-control border border-line bg-surface space-y-3">
              <div className="flex items-center justify-between border-b border-line pb-2">
                <span className="text-xs font-semibold text-ink">
                  Question 5 (Descriptive • 15 Marks)
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-ink-muted">Award Marks:</span>
                  <input
                    type="number"
                    min="0"
                    max="15"
                    value={q5Marks}
                    onChange={(e) => setQ5Marks(e.target.value)}
                    className="w-16 px-2 py-1 text-xs border border-line rounded-control font-semibold text-center bg-page min-h-[36px]"
                  />
                  <span className="text-xs text-ink-faint">/ 15</span>
                </div>
              </div>
              <p className="text-xs text-ink-muted">
                Prompt: Explain the 4 Coffman conditions for deadlock and their prevention methods.
              </p>
              <div className="p-3 bg-page rounded-control text-xs font-mono text-ink whitespace-pre-wrap leading-relaxed border border-line">
                {selectedSubmission.answers[5] || "No descriptive answer submitted."}
              </div>
            </div>

            {/* Question 6 Review (Descriptive) */}
            <div className="p-4 rounded-control border border-line bg-surface space-y-3">
              <div className="flex items-center justify-between border-b border-line pb-2">
                <span className="text-xs font-semibold text-ink">
                  Question 6 (Descriptive • 15 Marks)
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-ink-muted">Award Marks:</span>
                  <input
                    type="number"
                    min="0"
                    max="15"
                    value={q6Marks}
                    onChange={(e) => setQ6Marks(e.target.value)}
                    className="w-16 px-2 py-1 text-xs border border-line rounded-control font-semibold text-center bg-page min-h-[36px]"
                  />
                  <span className="text-xs text-ink-faint">/ 15</span>
                </div>
              </div>
              <p className="text-xs text-ink-muted">
                Prompt: Compare Paging and Segmentation memory management schemes in detail.
              </p>
              <div className="p-3 bg-page rounded-control text-xs font-mono text-ink whitespace-pre-wrap leading-relaxed border border-line">
                {selectedSubmission.answers[6] || "No descriptive answer submitted."}
              </div>
            </div>

            {/* Remarks */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-ink">Evaluator remarks & feedback</label>
              <input
                type="text"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Enter feedback for candidate..."
                className="w-full px-3 py-2.5 text-xs border border-line rounded-control focus:outline-none focus:border-brand-primary text-ink bg-page min-h-[44px]"
              />
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2.5 pt-2 border-t border-line">
              <Button
                variant="secondary"
                size="md"
                onClick={() => setSelectedSubmission(null)}
              >
                Close
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="md"
                icon={CheckCircle2}
              >
                Publish grade & final score
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
