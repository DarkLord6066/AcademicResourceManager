import React, { useState } from 'react';
import { INITIAL_RESOURCES, COURSES } from '../../data/mockData';
import { useToast } from '../common/Toast';
import Modal from '../common/Modal';
import {
  FileText,
  Presentation,
  Download,
  Eye,
  ShieldCheck,
  Search,
  Filter,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
  Share2
} from 'lucide-react';

export default function RecentResourcesGrid({ searchQuery = '' }) {
  const { addToast } = useToast();
  const [resources, setResources] = useState(INITIAL_RESOURCES);
  const [selectedCourse, setSelectedCourse] = useState('ALL');
  const [previewResource, setPreviewResource] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);

  // Handle resource download simulation
  const handleDownload = (resource) => {
    setDownloadingId(resource.id);
    addToast(`Downloading "${resource.title}"...`, 'info', 2000);

    setTimeout(() => {
      setDownloadingId(null);
      setResources((prev) =>
        prev.map((r) => (r.id === resource.id ? { ...r, downloads: r.downloads + 1 } : r))
      );
      addToast(`Downloaded "${resource.title}" successfully. Verified by SSM Faculty.`, 'success');
    }, 1200);
  };

  // Filter resources based on course and search query
  const filteredResources = resources.filter((res) => {
    const matchesCourse = selectedCourse === 'ALL' || res.subjectCode === selectedCourse;
    const matchesSearch =
      !searchQuery ||
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.subjectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCourse && matchesSearch;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-6">
      {/* Header with Title & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-academic-50 text-academic-700 border border-academic-100">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Recent Academic Resources</h3>
              <p className="text-xs text-slate-500">
                Verified lecture notes, syllabi, and presentation decks from departmental faculty
              </p>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedCourse('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
              selectedCourse === 'ALL'
                ? 'bg-academic-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Courses
          </button>
          {COURSES.map((course) => (
            <button
              key={course.id}
              onClick={() => setSelectedCourse(course.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                selectedCourse === course.id
                  ? 'bg-academic-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {course.id}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Materials */}
      {filteredResources.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl">
          <FileText className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">No resources found matching criteria</p>
          <p className="text-xs text-slate-400 mt-1">Try clearing your search query or subject filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.map((item) => {
            const isPdf = item.type === 'PDF';
            const isDownloading = downloadingId === item.id;

            return (
              <div
                key={item.id}
                className="group relative bg-slate-50 hover:bg-white rounded-2xl border border-slate-200 hover:border-academic-300 hover:shadow-xl transition-all duration-200 p-5 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Badges for Course, Unit & Type */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-bold font-mono bg-white border border-slate-200 text-slate-800 shadow-2xs">
                      {item.subjectCode}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold text-slate-500 bg-slate-200/70 px-2 py-0.5 rounded">
                        {item.unit}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 ${
                          isPdf
                            ? 'bg-rose-100 text-rose-700 border border-rose-200'
                            : 'bg-amber-100 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {isPdf ? <FileText className="w-3 h-3" /> : <Presentation className="w-3 h-3" />}
                        {item.type}
                      </span>
                    </div>
                  </div>

                  {/* Title & Subject */}
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-academic-700 transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 truncate">
                    {item.subjectName}
                  </p>

                  {/* Verified Uploader Section (Requirement) */}
                  <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-academic-100 border border-academic-200 text-academic-800 flex items-center justify-center font-bold text-xs">
                        {item.uploadedBy.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-bold text-slate-800 leading-tight">
                            {item.uploadedBy}
                          </span>
                          {item.isVerified && (
                            <ShieldCheck
                              className="w-3.5 h-3.5 text-academic-600 shrink-0"
                              title="Verified College Faculty"
                            />
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500">{item.uploaderRole}</p>
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mt-3">
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Stats & Actions */}
                <div className="mt-5 pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2">
                  <div className="text-[11px] text-slate-400">
                    <span>{item.fileSize}</span> • <span>{item.downloads} downloads</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* Preview Button */}
                    <button
                      onClick={() => setPreviewResource(item)}
                      className="p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                      title="Preview Document"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    {/* Download Button */}
                    <button
                      onClick={() => handleDownload(item)}
                      disabled={isDownloading}
                      className="px-3 py-1.5 rounded-xl bg-academic-600 hover:bg-academic-700 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-75"
                    >
                      {isDownloading ? (
                        <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Download className="w-3.5 h-3.5" />
                      )}
                      <span>{isDownloading ? 'Saving...' : 'Download'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Document Reader / Preview Modal */}
      <Modal
        isOpen={!!previewResource}
        onClose={() => setPreviewResource(null)}
        title={previewResource?.title || "Document Preview"}
        maxWidth="max-w-3xl"
      >
        {previewResource && (
          <div className="space-y-4">
            {/* Header info in modal */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-academic-700 bg-white px-2 py-1 rounded border border-slate-200">
                  {previewResource.subjectCode}
                </span>
                <div>
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-800">
                    <span>Uploaded by {previewResource.uploadedBy}</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-academic-600" />
                  </div>
                  <p className="text-[11px] text-slate-500">{previewResource.uploaderRole} • {previewResource.fileSize}</p>
                </div>
              </div>
              <button
                onClick={() => handleDownload(previewResource)}
                className="px-3 py-1.5 rounded-xl bg-academic-600 hover:bg-academic-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save to Device</span>
              </button>
            </div>

            {/* Document Reader Canvas Mock */}
            <div className="border border-slate-200 rounded-xl bg-slate-100 p-8 text-center space-y-4 min-h-[280px] flex flex-col items-center justify-center">
              <div className="p-4 rounded-2xl bg-white shadow-md border border-slate-200 text-slate-800 max-w-lg w-full text-left space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-xs font-bold text-slate-500">
                  <span>SSM POLYTECHNIC COLLEGE • COURSEWARE</span>
                  <span>PAGE 1 OF 32</span>
                </div>
                <h4 className="text-base font-extrabold text-slate-900">
                  {previewResource.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Official course material published for Semester VI (Computer Science & Engineering). Contains syllabus notes, diagrams, architectural specifications, and solved exercise questions.
                </p>
                <div className="p-3 bg-academic-50 rounded-lg text-[11px] text-academic-800 font-mono">
                  Verified Signature: SHA256:{Math.random().toString(36).substring(2, 15).toUpperCase()}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
