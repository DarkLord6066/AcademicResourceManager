import React, { useState } from 'react';
import { INITIAL_RESOURCES, COURSES } from '../../data/mockData';
import { useToast } from '../common/Toast';
import Modal from '../common/Modal';
import ResourceRow from '../ui/ResourceRow';
import SearchField from '../ui/SearchField';
import Chip from '../ui/Chip';
import Button from '../ui/Button';
import {
  FileText,
  Download,
  Eye,
  ShieldCheck,
  Search,
  Filter,
  CheckCircle2,
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';

export default function RecentResourcesGrid({ searchQuery = '' }) {
  const { addToast } = useToast();
  const [resources, setResources] = useState(INITIAL_RESOURCES);
  const [selectedCourse, setSelectedCourse] = useState('ALL');
  const [localSearch, setLocalSearch] = useState('');
  const [previewResource, setPreviewResource] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);

  // Combine external Navbar searchQuery and local search
  const effectiveQuery = searchQuery || localSearch;

  // Handle resource download simulation
  const handleDownload = (resource) => {
    setDownloadingId(resource.id);
    addToast(`Downloading "${resource.title}"...`, 'info', 2000);

    setTimeout(() => {
      setDownloadingId(null);
      setResources((prev) =>
        prev.map((r) => (r.id === resource.id ? { ...r, downloads: r.downloads + 1 } : r))
      );
      addToast(`Downloaded "${resource.title}". Verified by SSM Faculty.`, 'success');
    }, 1100);
  };

  // Filter resources based on course and search query
  const filteredResources = resources.filter((res) => {
    const matchesCourse = selectedCourse === 'ALL' || res.subjectCode === selectedCourse;
    const matchesSearch =
      !effectiveQuery ||
      res.title.toLowerCase().includes(effectiveQuery.toLowerCase()) ||
      res.subjectName.toLowerCase().includes(effectiveQuery.toLowerCase()) ||
      res.uploadedBy.toLowerCase().includes(effectiveQuery.toLowerCase()) ||
      res.tags.some((t) => t.toLowerCase().includes(effectiveQuery.toLowerCase()));
    return matchesCourse && matchesSearch;
  });

  return (
    <div className="bg-white rounded-card border border-porcelain-border shadow-porcelain p-5 sm:p-6 space-y-5">
      {/* Header and Filter Controls */}
      <div className="flex flex-col gap-4 border-b border-porcelain-divider pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-porcelain-ink">
              Recent Academic Resources
            </h3>
            <p className="text-xs text-porcelain-muted">
              Verified lecture notes, syllabi, and presentation decks from departmental faculty.
            </p>
          </div>

          <span className="text-xs text-porcelain-faint font-medium self-start sm:self-auto">
            {filteredResources.length} {filteredResources.length === 1 ? 'file' : 'files'} available
          </span>
        </div>

        {/* Search Field & Course Filter Pills */}
        <div className="space-y-3">
          <SearchField
            value={localSearch}
            onChange={setLocalSearch}
            placeholder="Search within academic materials..."
          />

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <Chip
              active={selectedCourse === 'ALL'}
              onClick={() => setSelectedCourse('ALL')}
              size="sm"
            >
              All Courses
            </Chip>
            {COURSES.map((course) => (
              <Chip
                key={course.id}
                active={selectedCourse === course.id}
                onClick={() => setSelectedCourse(course.id)}
                size="sm"
              >
                {course.id}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      {/* List of Resource Rows with Hairline Dividers */}
      {filteredResources.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-porcelain-border rounded-control p-6">
          <FileText className="w-8 h-8 text-porcelain-faint mx-auto mb-2 stroke-[1.75]" />
          <p className="text-sm font-bold text-porcelain-ink">No resources match your filter</p>
          <p className="text-xs text-porcelain-muted mt-1">
            Check the search spelling or select "All Courses" to browse the full library.
          </p>
          {(localSearch || selectedCourse !== 'ALL') && (
            <button
              type="button"
              onClick={() => {
                setLocalSearch('');
                setSelectedCourse('ALL');
              }}
              className="mt-3 px-3 py-1.5 rounded-control bg-porcelain-track text-xs font-semibold text-porcelain-ink hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <div className="divide-y divide-porcelain-divider">
          {filteredResources.map((item) => (
            <ResourceRow
              key={item.id}
              resource={item}
              onPreview={setPreviewResource}
              onDownload={handleDownload}
              isDownloading={downloadingId === item.id}
            />
          ))}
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
            {/* Header info */}
            <div className="p-3.5 rounded-control bg-porcelain-bg-from border border-porcelain-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-porcelain-ink bg-white px-2 py-1 rounded-chip border border-porcelain-border">
                  {previewResource.subjectCode}
                </span>
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-porcelain-ink">
                    <span>Uploaded by {previewResource.uploadedBy}</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-porcelain-accent stroke-[1.75]" />
                  </div>
                  <p className="text-[11px] text-porcelain-muted">
                    {previewResource.uploaderRole} • {previewResource.fileSize}
                  </p>
                </div>
              </div>

              <Button
                variant="primary"
                size="sm"
                onClick={() => handleDownload(previewResource)}
                icon={Download}
              >
                Save to Device
              </Button>
            </div>

            {/* Document Reader Canvas */}
            <div className="border border-porcelain-border rounded-control bg-porcelain-bg-from p-6 sm:p-8 text-center space-y-4 min-h-[260px] flex flex-col items-center justify-center">
              <div className="p-5 rounded-card bg-white shadow-porcelain-sm border border-porcelain-border text-porcelain-ink max-w-lg w-full text-left space-y-3">
                <div className="flex items-center justify-between border-b border-porcelain-divider pb-2 text-[11px] font-bold text-porcelain-faint">
                  <span>SSM POLYTECHNIC • COURSEWARE</span>
                  <span>PAGE 1 OF 32</span>
                </div>
                <h4 className="text-base font-bold text-porcelain-ink leading-snug">
                  {previewResource.title}
                </h4>
                <p className="text-xs text-porcelain-muted leading-relaxed">
                  Official course material published for Semester VI ({previewResource.subjectName}). Contains comprehensive syllabus notes, architecture diagrams, and solved exercises.
                </p>
                <div className="p-2.5 bg-porcelain-track/60 rounded-control text-[11px] text-porcelain-muted font-mono">
                  Verified SHA256 Signature: {Math.random().toString(36).substring(2, 12).toUpperCase()}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
