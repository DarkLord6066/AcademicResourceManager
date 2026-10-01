import React, { useState, useRef } from 'react';
import { COURSES } from '../../data/mockData';
import { useToast } from '../common/Toast';
import Button from '../ui/Button';
import {
  UploadCloud,
  FileCheck,
  X,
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
    }, 180);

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
      addToast(`Uploaded: "${newResource.title}"`, 'success');
    }, 1000);
  };

  return (
    <div className="bg-surface rounded-card border border-line shadow-subtle p-5 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-line pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-control bg-tint border border-brand-sky/40 text-brand-primary flex items-center justify-center shrink-0">
            <UploadCloud className="w-4 h-4 stroke-[1.75]" />
          </div>
          <div>
            <h3 className="text-base font-serif font-semibold text-ink">Faculty Resource Upload Zone</h3>
            <p className="text-xs text-ink-muted">
              Distribute official lecture notes, syllabi, and question banks to enrolled students.
            </p>
          </div>
        </div>
        <span className="text-[11px] font-medium px-2.5 py-1 rounded-badge bg-tint text-brand-primary border border-brand-sky/40 hidden sm:inline-block">
          Central Repository
        </span>
      </div>

      <form onSubmit={handleUploadSubmit} className="space-y-5">
        {/* Drag and Drop Zone */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-card p-6 sm:p-8 text-center cursor-pointer transition-all ${
            dragActive
              ? 'border-brand-primary bg-tint/40 scale-[0.99]'
              : selectedFile
              ? 'border-emerald-500 bg-emerald-50/40'
              : 'border-line hover:border-brand-sky/70 bg-page hover:bg-surface'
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
            <div className="flex flex-col items-center gap-2 text-ink">
              <div className="w-12 h-12 rounded-control bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shadow-xs">
                <FileCheck className="w-6 h-6 stroke-[1.75]" />
              </div>
              <p className="text-sm font-semibold text-ink">{selectedFile.name}</p>
              <p className="text-xs text-ink-muted">
                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • Ready for publication
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedFile(null);
                }}
                className="mt-1 text-xs text-live-text hover:underline font-semibold flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5 stroke-[1.75]" /> Remove file
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2.5">
              <div className="w-11 h-11 rounded-control bg-surface text-brand-primary border border-line flex items-center justify-center shadow-xs">
                <UploadCloud className="w-5 h-5 stroke-[1.75]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">
                  Drag & drop study notes or syllabus here
                </p>
                <p className="text-xs text-ink-muted mt-0.5">
                  or <span className="text-brand-primary font-medium underline">browse files</span> from your computer
                </p>
              </div>
              <p className="text-[11px] text-ink-faint">
                Supported formats: PDF, PPT, PPTX (Max 50MB)
              </p>
            </div>
          )}
        </div>

        {/* Upload Progress Bar */}
        {isUploading && (
          <div className="space-y-1.5 p-3 rounded-control bg-page border border-line">
            <div className="flex justify-between text-xs font-semibold text-ink">
              <span>Publishing and verifying faculty signature...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-line rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-primary rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Form Metadata Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-ink">Target subject</label>
            <select
              value={subjectCode}
              onChange={(e) => setSubjectCode(e.target.value)}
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
            <label className="text-xs font-medium text-ink">Unit / Module</label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full px-3 py-2.5 text-xs bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary font-medium text-ink min-h-[44px]"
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

          <div className="space-y-1">
            <label className="text-xs font-medium text-ink">Document format</label>
            <select
              value={resourceType}
              onChange={(e) => setResourceType(e.target.value)}
              className="w-full px-3 py-2.5 text-xs bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary font-medium text-ink min-h-[44px]"
            >
              <option value="PDF">PDF Document (Notes / Question Bank)</option>
              <option value="PPT">PowerPoint Deck (Slides)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-ink">Topic tags</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g. Deadlocks, Unit 4, Solved Qs"
              className="w-full px-3 py-2.5 text-xs bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary text-ink min-h-[44px]"
            />
          </div>
        </div>

        {/* Title Input */}
        <div className="space-y-1">
          <label className="text-xs font-medium text-ink">Resource title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Unit 4: Memory Management & Paging Comprehensive Notes"
            className="w-full px-3 py-2.5 text-xs bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary font-medium text-ink min-h-[44px]"
          />
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-2">
          <Button
            type="submit"
            disabled={isUploading}
            variant="primary"
            size="md"
            icon={UploadCloud}
          >
            Publish to student catalogue
          </Button>
        </div>
      </form>
    </div>
  );
}
