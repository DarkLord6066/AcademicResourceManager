import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import FileUploadZone from './FileUploadZone';
import CreateExamForm from './CreateExamForm';
import LiveStreamStudio from './LiveStreamStudio';
import {
  BookOpen,
  Users,
  FileCheck2,
  Radio,
  GraduationCap,
  ShieldCheck,
  TrendingUp,
  Award
} from 'lucide-react';

export default function TeacherDashboard({ onResourceAdded, onPreviewKiosk }) {
  const { currentUser, college, activeTab, setActiveTab } = useAuth();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Faculty Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Faculty Workspace • {currentUser?.name}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-academic-100 text-academic-800 border border-academic-200 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-academic-600" />
              Verified Faculty
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {currentUser?.designation} • {currentUser?.department} • {college.name}
          </p>
        </div>

        {/* Quick faculty metric cards (Responsive 3-column grid on mobile) */}
        <div className="grid grid-cols-3 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-3">
          <div className="px-2.5 sm:px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
            <span className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400 block">Enrolled</span>
            <p className="text-xs sm:text-sm font-extrabold text-slate-800 mt-0.5">128 Total</p>
          </div>
          <div className="px-2.5 sm:px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
            <span className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400 block">Notes</span>
            <p className="text-xs sm:text-sm font-extrabold text-academic-600 mt-0.5">18 Files</p>
          </div>
          <div className="px-2.5 sm:px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
            <span className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400 block">Exams</span>
            <p className="text-xs sm:text-sm font-extrabold text-emerald-600 mt-0.5">3 Active</p>
          </div>
        </div>
      </div>

      {/* Core Requirement 3.4: "Start Live Stream" Button & Studio */}
      <LiveStreamStudio />

      {/* Core Requirement 3.2: File upload zone (drag-and-drop interface) */}
      <FileUploadZone onResourceAdded={onResourceAdded} />

      {/* Core Requirement 3.3: "Create Exam" form with questions, duration, and Anti-Cheat Kiosk toggle */}
      <CreateExamForm onPreviewKiosk={onPreviewKiosk} />
    </div>
  );
}
