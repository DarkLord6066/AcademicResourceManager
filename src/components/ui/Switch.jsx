import React from 'react';

/**
 * Accessible Toggle Switch
 * 44x26 pill, blue when on (#026fc7), with a sliding white knob (250ms)
 * role="switch" and aria-checked compliant
 */
export default function Switch({
  checked = false,
  onChange,
  disabled = false,
  id,
  name,
  'aria-label': ariaLabel,
  className = ''
}) {
  const handleKeyDown = (e) => {
    if (disabled) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      onChange && onChange(!checked);
    }
  };

  return (
    <button
      type="button"
      role="switch"
      id={id}
      name={name}
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => !disabled && onChange && onChange(!checked)}
      onKeyDown={handleKeyDown}
      className={`relative inline-flex h-[26px] w-[44px] shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-250 ease-in-out focus:outline-none select-none disabled:opacity-50 disabled:cursor-not-allowed ${
        checked ? 'bg-brand-primary' : 'bg-line hover:bg-slate-300'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none inline-block h-[22px] w-[22px] transform rounded-full bg-white shadow-subtle ring-0 transition-transform duration-250 ease-in-out ${
          checked ? 'translate-x-[18px]' : 'translate-x-0'
        }`}
      />
    </button>
  );
}
