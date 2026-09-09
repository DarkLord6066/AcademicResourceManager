import React, { useState, useRef } from 'react';
import { COURSES } from '../../data/mockData';
import { useToast } from '../common/Toast';
import {
  UploadCloud,
  FileText,
  Presentation,
  CheckCircle2,
  X,
  AlertCircle,
  FileCheck,
  Tag,
  BookOpen
} from 'lucide-react';

export default function FileUploadZone({ onResourceAdded }) {
  const { addToast } = useToast();
  const fileInputRef = useRef(null);

  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [title, setTitle] = useState('');
  const [subjectCode, setSubjectCode] = useState('CS602');
  const [unit, setUnit] = useState('Unit 4');
  const [resourceType, setResourceType] = useState('PDF');
  const [tags, setTags] = useState('Lecture Notes, Revision');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Drag-and-drop event handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file) => {
    const ext = file.name.split('.').pop().toLowerCase();
    if (!['pdf', 'ppt', 'pptx'].includes(ext)) {
      addToast('Please upload a PDF or PowerPoint (.ppt, .pptx) file.', 'error');
      return;
    }

    setSelectedFile(file);
    if (!title) {
      setTitle(file.name.replace(/\.[^/.]+$/, ''));
    }
    setResourceType(ext === 'pdf' ? 'PDF' : 'PPT');
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!selectedFile) {
      addToast('Please select or drop a study material file first.', 'warning');
      return;
    }
    if (!title.trim()) {
      addToast('Please provide a descriptive title for this academic resource.', 'warning');
      return;
    }

    setIsUploading(true);
    setUploadProgress(15);

    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 25;
      });
    }, 200);

    setTimeout(() => {
      clearInterval(progressInterval);
      setUploadProgress(100);

      const targetCourse = COURSES.find((c) => c.id === subjectCode) || COURSES[0];
      const newResource = {
        id: `res-${Date.now()}`,
        title: title.trim(),
        subjectCode: subjectCode,
        subjectName: targetCourse.name,
        type: resourceType,
        fileSize: `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB`,
        uploadedBy: "Dr. K. Senthil Nathan",
        uploaderRole: "Associate Professor & HoD",
        isVerified: true,
        uploadDate: "Just now",
        downloads: 0,
        unit: unit,
        tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
        url: "#"
      };

      if (onResourceAdded) {
        onResourceAdded(newResource);
      }

      setIsUploading(false);
      setSelectedFile(null);
      setTitle('');
      setUploadProgress(0);
      addToast(`Resource "${newResource.title}" published to student portal with verified faculty badge.`, 'success');
    }, 1200);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-academic-50 text-academic-700 border border-academic-100">
            <UploadCloud className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Faculty Resource Upload Zone</h3>
            <p className="text-xs text-slate-500">
              Directly distribute lecture notes, syllabi, and question banks to enrolled students
            </p>
          </div>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
          Replaces WhatsApp/Drive
        </span>
      </div>

      <form onSubmit={handleUploadSubmit} className="space-y-5">
        {/* Drag and Drop Zone (Core Requirement) */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all ${
            dragActive
              ? 'border-academic-500 bg-academic-50/80 scale-[0.99]'
              : selectedFile
              ? 'border-emerald-400 bg-emerald-50/40'
              : 'border-slate-300 hover:border-academic-400 bg-slate-50/70 hover:bg-white'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.ppt,.pptx"
            onChange={handleFileInputChange}
            className="hidden"
          />

          {selectedFile ? (
            <div className="flex flex-col items-center gap-2 text-slate-800">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <FileCheck className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-slate-900">{selectedFile.name}</p>
              <p className="text-xs text-slate-500">
                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • Ready for publication
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedFile(null);
                }}
                className="mt-2 text-xs text-rose-600 hover:text-rose-700 font-semibold flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" /> Remove file
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-academic-50 text-academic-600 border border-academic-200 flex items-center justify-center shadow-xs">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Drag & drop study notes or syllabus here
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  or <span className="text-academic-600 font-semibold underline">browse files</span> from your computer
                </p>
              </div>
              <p className="text-[11px] text-slate-400">
                Supported formats: PDF, PPT, PPTX (Max 50MB)
              </p>
            </div>
          )}
        </div>

        {/* Upload Progress Bar */}
        {isUploading && (
          <div className="space-y-1.5 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Publishing and binding faculty signature...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-academic-600 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Form Metadata Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Subject Dropdown */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Target Subject</label>
            <select
              value={subjectCode}
              onChange={(e) => setSubjectCode(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 font-medium text-slate-800"
            >
              {COURSES.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.id} - {course.name}
                </option>
              ))}
            </select>
          </div>

          {/* Unit / Chapter */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Unit / Module</label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 font-medium text-slate-800"
            >
              <option value="Unit 1">Unit 1: Introduction & Fundamentals</option>
              <option value="Unit 2">Unit 2: Core Architecture</option>
              <option value="Unit 3">Unit 3: Deep Dive & Algorithms</option>
              <option value="Unit 4">Unit 4: Advanced Systems</option>
              <option value="Unit 5">Unit 5: Applications & Case Studies</option>
              <option value="Syllabus">Official Curriculum & Syllabus</option>
              <option value="Model QP">Model Question Bank</option>
            </select>
          </div>

          {/* Resource Type */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Document Type</label>
            <select
              value={resourceType}
              onChange={(e) => setResourceType(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 font-medium text-slate-800"
            >
              <option value="PDF">PDF Document (Notes / Question Bank)</option>
              <option value="PPT">PowerPoint Deck (Slides)</option>
            </select>
          </div>

          {/* Tags */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Topic Tags (comma separated)</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g. Deadlocks, Unit 4, Solved Qs"
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 text-slate-800"
            />
          </div>
        </div>

        {/* Title Input */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700">Resource Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Unit 4: Memory Management & Paging Comprehensive Notes"
            className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 font-medium text-slate-800"
          />
        </div>

        {/* Submit button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={isUploading}
            className="px-5 py-2.5 rounded-xl bg-academic-600 hover:bg-academic-700 text-white font-bold text-xs shadow-md shadow-academic-600/20 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Publish to Student Resource Hub</span>
          </button>
        </div>
      </form>
    </div>
  );
}
