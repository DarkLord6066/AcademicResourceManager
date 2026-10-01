import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchField({
  value,
  onChange,
  placeholder = "Search resources, courses, syllabi...",
  className = "",
  autoFocus = false,
  onClear,
}) {
  return (
    <div className={`relative flex items-center w-full ${className}`}>
      <Search className="w-4 h-4 absolute left-3.5 text-ink-faint pointer-events-none stroke-[1.75]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-page hover:bg-tint/30 focus:bg-white text-ink placeholder:text-ink-faint border border-line rounded-control transition-all focus:outline-none focus:border-brand-primary min-h-[44px]"
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            if (onClear) onClear();
            else onChange('');
          }}
          className="absolute right-3 p-1 rounded-full text-ink-faint hover:text-ink hover:bg-page transition-colors cursor-pointer"
          title="Clear search"
        >
          <X className="w-3.5 h-3.5 stroke-[1.75]" />
        </button>
      )}
    </div>
  );
}
