import React, { useState } from 'react';
import { COURSES } from '../../data/mockData';
import { useToast } from '../common/Toast';
import Button from '../ui/Button';
import Switch from '../ui/Switch';
import {
  FilePlus,
  ShieldAlert,
  Plus,
  Trash2,
  CheckCircle2,
  Eye
} from 'lucide-react';

export default function CreateExamForm({ onExamCreated, onPreviewKiosk }) {
  const { addToast } = useToast();

  const [examTitle, setExamTitle] = useState('CS602: Operating Systems Final Assessment');
  const [courseCode, setCourseCode] = useState('CS602');
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [totalMarks, setTotalMarks] = useState(50);
  const [scheduledDate, setScheduledDate] = useState('2026-09-03');
  const [scheduledTime, setScheduledTime] = useState('14:00');

  // Toggle for "Enable Anti-Cheat Kiosk Mode"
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
    addToast("Added multiple choice question", "info");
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
    addToast("Added descriptive question", "info");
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
    addToast(`Saved examination: "${examTitle}"`, 'success');
  };

  return (
    <div className="bg-surface rounded-card border border-line shadow-subtle p-5 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-control bg-tint border border-brand-sky/40 text-brand-primary flex items-center justify-center shrink-0">
            <FilePlus className="w-4 h-4 stroke-[1.75]" />
          </div>
          <div>
            <h3 className="text-base font-serif font-semibold text-ink">Create Proctored Examination</h3>
            <p className="text-xs text-ink-muted">
              Configure curriculum evaluations with integrated anti-cheat lockdown kiosk controls.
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
          className="px-3.5 py-1.5 rounded-control border border-line bg-page text-ink text-xs font-medium hover:bg-surface transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer min-h-[38px]"
        >
          <Eye className="w-3.5 h-3.5 text-brand-primary stroke-[1.75]" />
          <span>Preview in kiosk mode</span>
        </button>
      </div>

      <form onSubmit={handleSubmitExam} className="space-y-6">
        {/* Core Metadata Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-ink">Course / Subject</label>
            <select
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              className="w-full px-3 py-2.5 text-xs bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary font-medium text-ink min-h-[44px]"
            >
              {COURSES.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.id} - {course.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-ink">Duration (Minutes)</label>
            <input
              type="number"
              min="10"
              max="180"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(e.target.value)}
              className="w-full px-3 py-2.5 text-xs bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary font-medium text-ink min-h-[44px]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-ink">Total Marks</label>
            <input
              type="number"
              min="10"
              max="100"
              value={totalMarks}
              onChange={(e) => setTotalMarks(e.target.value)}
              className="w-full px-3 py-2.5 text-xs bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary font-medium text-ink min-h-[44px]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-ink">Date & Time</label>
            <div className="flex gap-1.5">
              <input
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-1/2 px-2 py-2 text-xs bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary text-ink min-h-[44px]"
              />
              <input
                type="time"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="w-1/2 px-2 py-2 text-xs bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary text-ink min-h-[44px]"
              />
            </div>
          </div>
        </div>

        {/* Title Input */}
        <div className="space-y-1">
          <label className="text-xs font-medium text-ink">Exam assessment title</label>
          <input
            type="text"
            value={examTitle}
            onChange={(e) => setExamTitle(e.target.value)}
            placeholder="e.g. CS602: Operating Systems Final Assessment"
            className="w-full px-3 py-2.5 text-xs bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary font-medium text-ink min-h-[44px]"
          />
        </div>

        {/* Anti-Cheat Kiosk Mode Toggle */}
        <div className="p-4 sm:p-5 rounded-card bg-surface border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-subtle">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-control bg-tint text-brand-primary border border-brand-sky/40 shrink-0">
              <ShieldAlert className="w-5 h-5 stroke-[1.75]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-ink">
                  Anti-Cheat Kiosk Mode
                </span>
                <span
                  className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                    antiCheatKioskEnabled
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-page text-ink-muted border-line'
                  }`}
                >
                  {antiCheatKioskEnabled ? 'Enforced' : 'Disabled'}
                </span>
              </div>
              <p className="text-xs text-ink-muted mt-1 max-w-xl leading-relaxed">
                When enabled, the examination runs in a distraction-free full-screen lockdown. Suppresses standard browser navigation, detects tab switches/minimization, issues violation warnings, and auto-submits upon 3 strikes.
              </p>
            </div>
          </div>

          {/* Toggle Switch */}
          <Switch
            checked={antiCheatKioskEnabled}
            onChange={(val) => setAntiCheatKioskEnabled(val)}
            aria-label="Toggle anti-cheat kiosk mode"
          />
        </div>

        {/* Question Builder Section */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-serif font-semibold text-ink">
                Examination Questions ({questions.length})
              </h4>
              <p className="text-xs text-ink-muted">Configure questions, options, and grading points</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={addMcqQuestion}
                className="px-3 py-1.5 rounded-control bg-page hover:bg-tint text-ink text-xs font-medium border border-line flex items-center gap-1.5 cursor-pointer min-h-[36px]"
              >
                <Plus className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Add MCQ</span>
              </button>
              <button
                type="button"
                onClick={addDescriptiveQuestion}
                className="px-3 py-1.5 rounded-control bg-page hover:bg-tint text-ink text-xs font-medium border border-line flex items-center gap-1.5 cursor-pointer min-h-[36px]"
              >
                <Plus className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Add descriptive</span>
              </button>
            </div>
          </div>

          {/* Question Cards List */}
          <div className="space-y-3">
            {questions.map((q, qIndex) => (
              <div
                key={q.id}
                className="p-4 rounded-card border border-line bg-page space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-control bg-brand-primary text-white font-bold text-xs flex items-center justify-center font-mono">
                      {qIndex + 1}
                    </span>
                    <span className="text-xs font-semibold text-ink">
                      {q.type === 'mcq' ? 'Multiple choice (MCQ)' : 'Descriptive response'}
                    </span>
                    <span className="text-[11px] font-medium text-ink-muted bg-surface px-2 py-0.5 rounded-badge border border-line">
                      {q.marks} Marks
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeQuestion(q.id)}
                    className="p-1.5 text-ink-faint hover:text-live-text rounded-control hover:bg-rose-50 transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
                    title="Delete question"
                  >
                    <Trash2 className="w-4 h-4 stroke-[1.75]" />
                  </button>
                </div>

                {/* Question Prompt */}
                <input
                  type="text"
                  value={q.question}
                  onChange={(e) => updateQuestionText(q.id, e.target.value)}
                  placeholder="Enter the technical question text here..."
                  className="w-full px-3 py-2 text-xs bg-surface border border-line rounded-control focus:outline-none focus:border-brand-primary font-medium text-ink min-h-[44px]"
                />

                {/* MCQ Options */}
                {q.type === 'mcq' && (
                  <div className="space-y-2 pt-1">
                    <span className="text-[11px] font-medium text-ink-muted">
                      Options & correct key:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => (
                        <div
                          key={opt.id}
                          className="flex items-center gap-2 bg-surface p-2 rounded-control border border-line min-h-[40px]"
                        >
                          <input
                            type="radio"
                            name={`correct-${q.id}`}
                            checked={q.correctAnswer === opt.id}
                            onChange={() => updateCorrectAnswer(q.id, opt.id)}
                            className="text-brand-primary focus:ring-brand-primary"
                            title="Mark as correct answer"
                          />
                          <span className="text-xs font-semibold text-ink">{opt.id}.</span>
                          <input
                            type="text"
                            value={opt.text}
                            onChange={(e) => updateOptionText(q.id, opt.id, e.target.value)}
                            placeholder={`Option ${opt.id} text...`}
                            className="flex-1 text-xs border-none focus:outline-none text-ink bg-transparent"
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

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-line">
          <Button
            type="submit"
            variant="primary"
            size="md"
            icon={CheckCircle2}
          >
            Save & schedule examination
          </Button>
        </div>
      </form>
    </div>
  );
}
