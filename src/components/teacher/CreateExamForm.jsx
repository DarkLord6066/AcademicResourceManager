import React, { useState } from 'react';
import { COURSES } from '../../data/mockData';
import { useToast } from '../common/Toast';
import {
  FilePlus,
  Shield,
  ShieldAlert,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  Layers,
  HelpCircle,
  Eye,
  Sliders
} from 'lucide-react';

export default function CreateExamForm({ onExamCreated, onPreviewKiosk }) {
  const { addToast } = useToast();

  const [examTitle, setExamTitle] = useState('CS602: Operating Systems Final Assessment');
  const [courseCode, setCourseCode] = useState('CS602');
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [totalMarks, setTotalMarks] = useState(50);
  const [scheduledDate, setScheduledDate] = useState('2026-09-03');
  const [scheduledTime, setScheduledTime] = useState('14:00');

  // Core Requirement: Toggle for "Enable Anti-Cheat Kiosk Mode"
  const [antiCheatKioskEnabled, setAntiCheatKioskEnabled] = useState(true);

  // Dynamic question list
  const [questions, setQuestions] = useState([
    {
      id: 1,
      type: 'mcq',
      question: "Which CPU scheduling algorithm gives minimum average waiting time for a given set of processes?",
      marks: 5,
      options: [
        { id: 'A', text: 'FCFS (First-Come First-Served)' },
        { id: 'B', text: 'SJF (Shortest Job First)' },
        { id: 'C', text: 'Round Robin' },
        { id: 'D', text: 'Priority Scheduling' }
      ],
      correctAnswer: 'B'
    },
    {
      id: 2,
      type: 'mcq',
      question: "Which of the following is NOT one of the 4 necessary Coffman conditions for deadlock?",
      marks: 5,
      options: [
        { id: 'A', text: 'Mutual Exclusion' },
        { id: 'B', text: 'Hold and Wait' },
        { id: 'C', text: 'Process Preemption' },
        { id: 'D', text: 'Circular Wait' }
      ],
      correctAnswer: 'C'
    },
    {
      id: 3,
      type: 'descriptive',
      question: "Differentiate between Internal Fragmentation and External Fragmentation in Operating Systems memory management. How does Paging solve external fragmentation?",
      marks: 15,
      minWords: 60
    }
  ]);

  const addMcqQuestion = () => {
    const newQ = {
      id: Date.now(),
      type: 'mcq',
      question: '',
      marks: 5,
      options: [
        { id: 'A', text: '' },
        { id: 'B', text: '' },
        { id: 'C', text: '' },
        { id: 'D', text: '' }
      ],
      correctAnswer: 'A'
    };
    setQuestions([...questions, newQ]);
    addToast("Added new Multiple Choice Question", "info");
  };

  const addDescriptiveQuestion = () => {
    const newQ = {
      id: Date.now(),
      type: 'descriptive',
      question: '',
      marks: 10,
      minWords: 50
    };
    setQuestions([...questions, newQ]);
    addToast("Added new Descriptive Question", "info");
  };

  const removeQuestion = (id) => {
    if (questions.length <= 1) {
      addToast("An exam must have at least one question.", "warning");
      return;
    }
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const updateQuestionText = (id, text) => {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, question: text } : q)));
  };

  const updateOptionText = (qId, optId, text) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === qId && q.type === 'mcq') {
          return {
            ...q,
            options: q.options.map((opt) => (opt.id === optId ? { ...opt, text } : opt))
          };
        }
        return q;
      })
    );
  };

  const updateCorrectAnswer = (qId, answerId) => {
    setQuestions(
      questions.map((q) => (q.id === qId ? { ...q, correctAnswer: answerId } : q))
    );
  };

  const handleSubmitExam = (e) => {
    e.preventDefault();
    if (!examTitle.trim()) {
      addToast("Please provide an exam title.", "warning");
      return;
    }

    const examData = {
      id: `exam-${Date.now()}`,
      subjectCode: courseCode,
      subjectName: examTitle,
      durationMinutes: parseInt(durationMinutes, 10),
      totalMarks: parseInt(totalMarks, 10),
      kioskEnabled: antiCheatKioskEnabled,
      questions: questions,
      candidateName: "Candidate Review",
      candidateRegNo: "FAC-TEST"
    };

    if (onExamCreated) {
      onExamCreated(examData);
    }
    addToast(`Examination "${examTitle}" created successfully! Kiosk Mode: ${antiCheatKioskEnabled ? 'ENABLED' : 'DISABLED'}`, 'success');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-academic-50 text-academic-700 border border-academic-100">
            <FilePlus className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Create New Proctored Exam</h3>
            <p className="text-xs text-slate-500">
              Configure curriculum evaluations with integrated anti-cheat lockdown kiosk controls
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            const previewData = {
              id: 'preview-kiosk',
              subjectCode: courseCode,
              subjectName: examTitle,
              durationMinutes,
              questions,
              candidateName: "Faculty Preview Mode",
              candidateRegNo: "FAC-PREVIEW"
            };
            if (onPreviewKiosk) onPreviewKiosk(previewData);
          }}
          className="px-3.5 py-1.5 rounded-xl border border-academic-300 bg-academic-50 text-academic-700 text-xs font-bold hover:bg-academic-100 transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          <span>Preview in Kiosk Mode</span>
        </button>
      </div>

      <form onSubmit={handleSubmitExam} className="space-y-6">
        {/* Core Metadata Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Course / Subject</label>
            <select
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 font-medium text-slate-800"
            >
              {COURSES.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.id} - {course.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Duration (Minutes)</label>
            <input
              type="number"
              min="10"
              max="180"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 font-medium text-slate-800"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Total Marks</label>
            <input
              type="number"
              min="10"
              max="100"
              value={totalMarks}
              onChange={(e) => setTotalMarks(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 font-medium text-slate-800"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Date & Time</label>
            <div className="flex gap-1.5">
              <input
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-1/2 px-2 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 text-slate-800"
              />
              <input
                type="time"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="w-1/2 px-2 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 text-slate-800"
              />
            </div>
          </div>
        </div>

        {/* Title Input */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700">Exam Assessment Title</label>
          <input
            type="text"
            value={examTitle}
            onChange={(e) => setExamTitle(e.target.value)}
            placeholder="e.g. CS602: Operating Systems Final Assessment"
            className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 font-medium text-slate-800"
          />
        </div>

        {/* Core Requirement 3.3: Toggle for "Enable Anti-Cheat Kiosk Mode" */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-academic-900 via-navy-900 to-slate-900 text-white border border-academic-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-academic-500/20 text-academic-300 border border-academic-500/30 shrink-0">
              <ShieldAlert className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold text-white">
                  Anti-Cheat Kiosk Mode
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    antiCheatKioskEnabled
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                      : 'bg-slate-700 text-slate-300 border-slate-600'
                  }`}
                >
                  {antiCheatKioskEnabled ? 'ACTIVATED (ENFORCED)' : 'DISABLED'}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
                When enabled, the examination opens in a distraction-free full-screen lockdown. Suppresses standard browser navigation, detects tab switches/minimization, issues violation warnings, and auto-submits upon 3 strikes.
              </p>
            </div>
          </div>

          {/* Toggle Switch */}
          <button
            type="button"
            onClick={() => setAntiCheatKioskEnabled(!antiCheatKioskEnabled)}
            className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              antiCheatKioskEnabled ? 'bg-emerald-500' : 'bg-slate-700'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                antiCheatKioskEnabled ? 'translate-x-7' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Question Builder Section */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-slate-800">
                Examination Questions ({questions.length})
              </h4>
              <p className="text-xs text-slate-500">Configure questions, options, and grading points</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={addMcqQuestion}
                className="px-3 py-1.5 rounded-lg bg-academic-50 hover:bg-academic-100 border border-academic-200 text-academic-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add MCQ</span>
              </button>
              <button
                type="button"
                onClick={addDescriptiveQuestion}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Descriptive</span>
              </button>
            </div>
          </div>

          {/* Question Cards List */}
          <div className="space-y-3">
            {questions.map((q, qIndex) => (
              <div
                key={q.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-academic-600 text-white font-bold text-xs flex items-center justify-center">
                      {qIndex + 1}
                    </span>
                    <span className="text-xs font-bold text-slate-700 uppercase">
                      {q.type === 'mcq' ? 'Multiple Choice (MCQ)' : 'Descriptive Response'}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                      {q.marks} Marks
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeQuestion(q.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                    title="Delete Question"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Question Prompt */}
                <input
                  type="text"
                  value={q.question}
                  onChange={(e) => updateQuestionText(q.id, e.target.value)}
                  placeholder="Enter the technical question text here..."
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-academic-500 font-medium text-slate-800"
                />

                {/* MCQ Options */}
                {q.type === 'mcq' && (
                  <div className="space-y-2 pt-1">
                    <span className="text-[11px] font-bold text-slate-500">
                      Options & Correct Key:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => (
                        <div
                          key={opt.id}
                          className="flex items-center gap-2 bg-white p-2 rounded-lg border border-slate-200"
                        >
                          <input
                            type="radio"
                            name={`correct-${q.id}`}
                            checked={q.correctAnswer === opt.id}
                            onChange={() => updateCorrectAnswer(q.id, opt.id)}
                            className="text-academic-600 focus:ring-academic-500"
                            title="Mark as correct answer"
                          />
                          <span className="text-xs font-bold text-slate-600">{opt.id}.</span>
                          <input
                            type="text"
                            value={opt.text}
                            onChange={(e) => updateOptionText(q.id, opt.id, e.target.value)}
                            placeholder={`Option ${opt.id} text...`}
                            className="flex-1 text-xs border-none focus:outline-none text-slate-800 bg-transparent"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-academic-600 hover:bg-academic-700 text-white text-xs font-bold shadow-md shadow-academic-600/20 transition-all cursor-pointer flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Save & Schedule Examination</span>
          </button>
        </div>
      </form>
    </div>
  );
}
