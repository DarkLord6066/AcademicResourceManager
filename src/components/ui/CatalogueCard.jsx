import React from 'react';
import { Eye, Download, CheckCircle2, FileText, Presentation } from 'lucide-react';
import Button from './Button';

/**
 * Catalogue Card (Resource Row)
 * A horizontal card in a white bordered list:
 * - Left: 96px primary-blue spine with course code (Fraunces, white) and unit (sky-blue text), 3px sky-blue right edge
 * - Middle: title (semibold, truncated with title tooltip), meta line (size, faculty with verified badge, download count)
 * - Right: Preview (secondary) and Download (primary) buttons. On mobile, drops to full-width row
 * - Hover: background #f8f9fc
 */
export default function CatalogueCard({
  resource,
  onPreview,
  onDownload,
  isDownloading = false,
  className = '',
}) {
  const {
    title,
    subjectCode,
    subjectName,
    type,
    fileSize,
    uploadedBy,
    isVerified,
    downloads,
    unit,
  } = resource;

  return (
    <article
      className={`group relative flex flex-col md:flex-row bg-surface rounded-card border border-line overflow-hidden transition-all duration-200 hover:bg-[#f8f9fc] hover:border-brand-sky/60 hover:shadow-card-hover ${className}`}
    >
      {/* Left 96px Primary-Blue Spine */}
      <div className="md:w-[96px] shrink-0 bg-brand-primary text-white p-3 md:py-4 flex md:flex-col items-center justify-between md:justify-center text-center relative border-b md:border-b-0 border-line">
        {/* 3px Sky-blue Right Edge on Desktop, Bottom Edge on Mobile */}
        <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[3px] bg-brand-sky" />
        <div className="md:hidden absolute bottom-0 left-0 right-0 h-[3px] bg-brand-sky" />

        <div className="flex md:flex-col items-center md:items-center gap-2 md:gap-1 text-left md:text-center">
          <span className="font-serif font-semibold text-base sm:text-lg text-white leading-tight">
            {subjectCode}
          </span>
          <span className="text-[11px] font-medium text-brand-sky leading-tight">
            {unit || 'General'}
          </span>
        </div>

        <span className="md:mt-2 text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/15 text-white/90">
          {type || 'DOC'}
        </span>
      </div>

      {/* Middle Content Section */}
      <div className="flex-1 p-3.5 sm:p-4 md:py-3.5 md:px-5 flex flex-col justify-center min-w-0">
        <h3
          title={title}
          className="text-sm sm:text-base font-semibold text-ink leading-snug line-clamp-2 md:line-clamp-1 group-hover:text-brand-deep transition-colors"
        >
          {title}
        </h3>

        {/* Metadata line: size, faculty, download count */}
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted leading-relaxed">
          <span className="font-mono text-ink-faint">{fileSize}</span>
          <span className="text-line">•</span>
          <span className="inline-flex items-center gap-1 font-medium text-ink">
            {uploadedBy}
            {isVerified && (
              <CheckCircle2
                aria-label="Verified Faculty"
                className="w-3.5 h-3.5 text-brand-primary stroke-[2] inline shrink-0"
              />
            )}
          </span>
          <span className="text-line">•</span>
          <span className="text-ink-muted">
            <strong className="font-medium text-ink">{downloads}</strong> downloads
          </span>
          {subjectName && (
            <>
              <span className="hidden lg:inline text-line">•</span>
              <span className="hidden lg:inline text-ink-faint truncate max-w-xs">{subjectName}</span>
            </>
          )}
        </div>
      </div>

      {/* Right Action Buttons */}
      <div className="p-3.5 pt-0 md:pt-3.5 md:pr-4 flex items-center gap-2 shrink-0 md:self-center border-t md:border-t-0 border-line/60">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onPreview && onPreview(resource)}
          icon={Eye}
          className="flex-1 md:flex-initial"
        >
          Preview
        </Button>
        <Button
          variant="primary"
          size="sm"
          onClick={() => onDownload && onDownload(resource)}
          disabled={isDownloading}
          icon={Download}
          className="flex-1 md:flex-initial"
        >
          {isDownloading ? 'Downloading...' : 'Download'}
        </Button>
      </div>
    </article>
  );
}
