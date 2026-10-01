import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Standard White-and-Blue Page Header with Breadcrumbs & Fraunces headline
 * @param {string} title - Page title (Fraunces serif)
 * @param {string} subtitle - Explanatory lead text (Instrument Sans)
 * @param {string} currentPath - Current route path (e.g. '/courses')
 * @param {string} pageName - Human readable page name for breadcrumb
 * @param {React.ReactNode} actions - Optional right-aligned action buttons
 */
export default function PageHeader({ title, subtitle, currentPath, pageName, actions }) {
  return (
    <div className="mb-6 sm:mb-8 pt-2">
      {/* Breadcrumb line with small code-style path chip */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-ink-muted mb-2 select-none">
        <Link to="/" className="hover:text-brand-primary transition-colors font-medium">
          Home
        </Link>
        {currentPath !== '/' ? (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-ink-faint stroke-[2]" />
            <span className="text-ink font-medium">{pageName || title}</span>
            <span className="ml-1 px-1.5 py-0.5 rounded font-mono text-[10px] bg-tint text-brand-primary border border-brand-sky/30">
              {currentPath}
            </span>
          </>
        ) : (
          <span className="ml-1 px-1.5 py-0.5 rounded font-mono text-[10px] bg-tint text-brand-primary border border-brand-sky/30">
            /
          </span>
        )}
      </nav>

      {/* Main Title Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-ink tracking-tight leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 text-sm sm:text-base text-ink-muted max-w-3xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        {actions && (
          <div className="shrink-0 flex items-center gap-2.5">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
