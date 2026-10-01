import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FileText, Presentation, Download, Eye, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ResourceRow({
  resource,
  onPreview,
  onDownload,
  isDownloading = false,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const isPdf = resource.type === 'PDF';

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { x: 8 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      className={`group relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5 px-3 rounded-control hover:bg-white hover:shadow-porcelain-sm transition-colors border-b border-porcelain-divider last:border-b-0 cursor-pointer ${className}`}
      onClick={() => onPreview && onPreview(resource)}
    >
      {/* Left info */}
      <div className="flex items-start gap-3 min-w-0 flex-1">
        {/* Document type icon pill */}
        <div
          className={`w-9 h-9 rounded-control flex items-center justify-center shrink-0 mt-0.5 border ${
            isPdf
              ? 'bg-porcelain-danger-surface text-porcelain-danger border-porcelain-danger-border/60'
              : 'bg-porcelain-warn-surface text-porcelain-warn border-porcelain-warn-border/60'
          }`}
        >
          {isPdf ? <FileText className="w-4 h-4 stroke-[1.75]" /> : <Presentation className="w-4 h-4 stroke-[1.75]" />}
        </div>

        {/* Text details */}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[11px] font-bold text-porcelain-ink bg-porcelain-track px-1.5 py-0.2 rounded-chip">
              {resource.subjectCode}
            </span>
            <span className="text-[11px] font-semibold text-porcelain-muted">
              {resource.unit}
            </span>
            <span className="text-porcelain-border">•</span>
            <span className="text-[11px] text-porcelain-faint">
              {resource.fileSize}
            </span>
          </div>

          <h4 className="text-sm font-semibold text-porcelain-ink group-hover:text-porcelain-accent transition-colors leading-snug line-clamp-1">
            {resource.title}
          </h4>

          <div className="flex flex-wrap items-center gap-1.5 text-xs text-porcelain-muted">
            <span>{resource.subjectName}</span>
            <span className="text-porcelain-border">•</span>
            <span className="flex items-center gap-1 text-porcelain-ink font-medium">
              {resource.uploadedBy}
              {resource.isVerified && (
                <ShieldCheck className="w-3.5 h-3.5 text-porcelain-accent shrink-0" title="Verified Faculty" />
              )}
            </span>
            <span className="text-porcelain-border">•</span>
            <span className="text-porcelain-faint">{resource.downloads} downloads</span>
          </div>
        </div>
      </div>

      {/* Right actions: Revealed / emphasized on hover */}
      <div
        className="flex items-center gap-1.5 self-end sm:self-center shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => onPreview && onPreview(resource)}
          className="px-2.5 py-1.5 rounded-control bg-porcelain-track/80 hover:bg-white text-porcelain-muted hover:text-porcelain-ink text-xs font-semibold border border-transparent hover:border-porcelain-border transition-all flex items-center gap-1 cursor-pointer"
          title="Preview resource"
        >
          <Eye className="w-3.5 h-3.5 stroke-[1.75]" />
          <span className="hidden sm:inline">Preview</span>
        </button>

        <button
          onClick={() => onDownload && onDownload(resource)}
          disabled={isDownloading}
          className="px-3 py-1.5 rounded-control bg-brand-gradient text-white text-xs font-semibold shadow-xs hover:shadow-porcelain-sm transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          title="Download file"
        >
          {isDownloading ? (
            <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Download className="w-3.5 h-3.5 stroke-[1.75]" />
          )}
          <span>{isDownloading ? 'Saving...' : 'Download'}</span>
        </button>
      </div>
    </motion.div>
  );
}
