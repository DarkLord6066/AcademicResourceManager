import React, { useState } from 'react';
import { MOCK_SUBMISSIONS, KIOSK_EXAM_DATA } from '../../data/mockData';
import { useToast } from '../common/Toast';
import Modal from '../common/Modal';
import {
  FileCheck2,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Award,
  ShieldAlert,
  User,
  Search,
  Eye,
  ChevronRight,
  Send,
  Sparkles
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

    addToast(`Evaluation saved for ${selectedSubmission.studentName}. Total Score: ${finalScore}/50.`, 'success');
    setSelectedSubmission(null);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900">
              Exam Submissions & Integrity Evaluation
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-academic-100 text-academic-800">
              CS602: OS Midterm
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Review student answer scripts, verify anti-cheat strike telemetry, and score descriptive responses
          </p>
        </div>
        <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700">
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
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-4 hover:border-academic-300 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-academic-700 bg-academic-50 px-2 py-0.5 rounded border border-academic-200">
                    {sub.regNo}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isTerminated
                        ? 'bg-rose-100 text-rose-800'
                        : isPending
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {sub.status}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900">{sub.studentName}</h4>
                  <p className="text-xs text-slate-500">{sub.department}</p>
                </div>

                {/* Anti-cheat audit in card */}
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Security Strikes:</span>
                    <span
                      className={`font-black ${
                        sub.strikes === 0
                          ? 'text-emerald-600'
                          : sub.strikes < 3
                          ? 'text-amber-600'
                          : 'text-rose-600'
                      }`}
                    >
                      {sub.strikes} / 3 Strikes
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">MCQ Score:</span>
                    <span className="font-bold text-slate-800">{sub.mcqScore} / 20</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Total Final Score:</span>
                    <span className="font-bold text-academic-700">
                      {sub.totalScore != null ? `${sub.totalScore} / 50` : 'Not Graded'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleOpenGrading(sub)}
                className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-academic-600 hover:text-white text-slate-700 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{isPending ? 'Grade Descriptive Answers' : 'View Graded Script'}</span>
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
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <p className="font-bold text-slate-800">{selectedSubmission.studentName}</p>
                <p className="text-slate-500">{selectedSubmission.submittedAt}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-semibold">
                  MCQ Score: <strong>{selectedSubmission.mcqScore}/20</strong>
                </span>
                <span
                  className={`px-2.5 py-1 rounded-lg border font-bold ${
                    selectedSubmission.strikes > 0
                      ? 'bg-rose-50 border-rose-200 text-rose-700'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  }`}
                >
                  Strikes: {selectedSubmission.strikes}/3
                </span>
              </div>
            </div>

            {/* Violation Logs if any */}
            {selectedSubmission.violationLogs && selectedSubmission.violationLogs.length > 0 && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 space-y-1">
                <p className="font-bold flex items-center gap-1">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  Anti-Cheat Telemetry Violations Recorded:
                </p>
                <ul className="list-disc list-inside space-y-0.5 text-[11px] text-rose-700">
                  {selectedSubmission.violationLogs.map((log, i) => (
                    <li key={i}>
                      <strong>Strike {log.strikeNo}</strong>: {log.type} at {log.time} — {log.detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Question 5 Review (Descriptive) */}
            <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-bold text-slate-800">
                  Question 5 (Descriptive • 15 Marks)
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-semibold">Award Marks:</span>
                  <input
                    type="number"
                    min="0"
                    max="15"
                    value={q5Marks}
                    onChange={(e) => setQ5Marks(e.target.value)}
                    className="w-16 px-2 py-1 text-xs border border-slate-300 rounded font-bold text-center"
                  />
                  <span className="text-xs text-slate-400">/ 15</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Prompt: Explain the 4 Coffman conditions for deadlock and their prevention methods.
              </p>
              <div className="p-3 bg-slate-50 rounded-lg text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed border border-slate-200">
                {selectedSubmission.answers[5] || "No descriptive answer submitted."}
              </div>
            </div>

            {/* Question 6 Review (Descriptive) */}
            <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-bold text-slate-800">
                  Question 6 (Descriptive • 15 Marks)
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-semibold">Award Marks:</span>
                  <input
                    type="number"
                    min="0"
                    max="15"
                    value={q6Marks}
                    onChange={(e) => setQ6Marks(e.target.value)}
                    className="w-16 px-2 py-1 text-xs border border-slate-300 rounded font-bold text-center"
                  />
                  <span className="text-xs text-slate-400">/ 15</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Prompt: Compare Paging and Segmentation memory management schemes in detail.
              </p>
              <div className="p-3 bg-slate-50 rounded-lg text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed border border-slate-200">
                {selectedSubmission.answers[6] || "No descriptive answer submitted."}
              </div>
            </div>

            {/* Faculty Feedback */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Evaluator Remarks & Feedback</label>
              <input
                type="text"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Enter feedback for student..."
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 text-slate-800"
              />
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedSubmission(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-academic-600 hover:bg-academic-700 text-white text-xs font-bold shadow-sm transition-all"
              >
                Publish Grade & Final Score
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
