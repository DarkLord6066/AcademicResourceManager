import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import SearchField from '../components/ui/SearchField';
import Chip from '../components/ui/Chip';
import CatalogueCard from '../components/ui/CatalogueCard';
import Button from '../components/ui/Button';
import FileUploadZone from '../components/teacher/FileUploadZone';
import { COURSES } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { UploadCloud, FileQuestion, X, Plus } from 'lucide-react';

/**
 * Resources Page ("/resources")
 * - Search field, course filter chips (All + each course code)
 * - Full list of catalogue cards with preview and download
 * - Empty state: "No files match. Try a course code such as CS602, or choose All."
 * - Faculty role: integrated upload tool
 */
export default function Resources({
  resources = [],
  onResourceAdded,
  onPreviewResource,
  onDownloadResource,
  downloadingId,
  searchQuery: externalSearchQuery = ''
}) {
  const { role } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCourse = searchParams.get('course') || 'All';
  const queryParam = searchParams.get('q');
  const uploadParam = searchParams.get('upload') === 'true';

  const [localSearch, setLocalSearch] = useState(queryParam || externalSearchQuery || '');
  const [selectedCourse, setSelectedCourse] = useState(initialCourse);
  const [showUploadZone, setShowUploadZone] = useState(uploadParam);

  React.useEffect(() => {
    if (queryParam !== null) {
      setLocalSearch(queryParam);
    }
  }, [queryParam]);

  React.useEffect(() => {
    if (uploadParam) {
      setShowUploadZone(true);
    }
  }, [uploadParam]);

  // Sync external search query if provided
  const query = (localSearch || queryParam || externalSearchQuery || '').trim().toLowerCase();

  // Filtered resources calculation
  const filteredResources = useMemo(() => {
    return resources.filter((res) => {
      // Course filter
      const matchesCourse = selectedCourse === 'All' || res.subjectCode === selectedCourse;

      // Query filter
      const matchesQuery =
        !query ||
        res.title.toLowerCase().includes(query) ||
        res.subjectCode.toLowerCase().includes(query) ||
        res.subjectName.toLowerCase().includes(query) ||
        res.uploadedBy.toLowerCase().includes(query) ||
        (res.tags && res.tags.some((t) => t.toLowerCase().includes(query)));

      return matchesCourse && matchesQuery;
    });
  }, [resources, selectedCourse, query]);

  const handleCourseSelect = (code) => {
    setSelectedCourse(code);
    if (code === 'All') {
      searchParams.delete('course');
    } else {
      searchParams.set('course', code);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Curriculum resources"
        subtitle="Verified lecture slides, previous DOTE question banks, laboratory manuals, and process synchronization guides."
        currentPath="/resources"
        pageName="Resources"
        actions={
          role === 'teacher' ? (
            <Button
              variant={showUploadZone ? 'secondary' : 'primary'}
              size="sm"
              onClick={() => setShowUploadZone(!showUploadZone)}
              icon={showUploadZone ? X : Plus}
            >
              {showUploadZone ? 'Close upload' : 'Upload file'}
            </Button>
          ) : null
        }
      />

      {/* Faculty Upload Dropzone (Expandable for teachers) */}
      {role === 'teacher' && showUploadZone && (
        <div className="p-5 bg-surface rounded-card border border-brand-sky/60 shadow-card-hover space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <h3 className="font-serif text-base font-semibold text-ink">
              Upload New Academic Resource
            </h3>
            <span className="text-xs text-brand-primary font-medium">Faculty Repository</span>
          </div>
          <FileUploadZone
            onResourceAdded={(newRes) => {
              if (onResourceAdded) onResourceAdded(newRes);
              setShowUploadZone(false);
            }}
          />
        </div>
      )}

      {/* Filter Bar: Search Field & Course Chips */}
      <div className="space-y-4 bg-surface p-4 sm:p-5 rounded-card border border-line shadow-subtle">
        {/* Search Field */}
        <SearchField
          value={localSearch}
          onChange={setLocalSearch}
          placeholder="Filter by title, topic, unit, or faculty name..."
        />

        {/* Course Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none select-none">
          <Chip
            active={selectedCourse === 'All'}
            onClick={() => handleCourseSelect('All')}
            count={resources.length}
          >
            All
          </Chip>
          {COURSES.map((course) => {
            const count = resources.filter((r) => r.subjectCode === course.id).length;
            return (
              <Chip
                key={course.id}
                active={selectedCourse === course.id}
                onClick={() => handleCourseSelect(course.id)}
                count={count}
              >
                {course.id}
              </Chip>
            );
          })}
        </div>
      </div>

      {/* Resources List or Empty State */}
      <section className="space-y-3">
        {filteredResources.length > 0 ? (
          filteredResources.map((res) => (
            <CatalogueCard
              key={res.id}
              resource={res}
              onPreview={onPreviewResource}
              onDownload={onDownloadResource}
              isDownloading={downloadingId === res.id}
            />
          ))
        ) : (
          /* Empty State as specified: "No files match. Try a course code such as CS602, or choose All." */
          <div className="bg-surface rounded-card border border-line p-10 sm:p-12 text-center space-y-3 shadow-subtle">
            <div className="w-12 h-12 rounded-control bg-tint text-brand-primary mx-auto flex items-center justify-center">
              <FileQuestion className="w-6 h-6 stroke-[1.75]" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-ink">
              No files match your query
            </h3>
            <p className="text-sm text-ink-muted max-w-md mx-auto">
              No files match. Try a course code such as CS602, or choose All.
            </p>
            <div className="pt-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setLocalSearch('');
                  handleCourseSelect('All');
                }}
              >
                Reset filters
              </Button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
