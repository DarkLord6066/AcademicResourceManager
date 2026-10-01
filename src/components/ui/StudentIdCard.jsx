import React from 'react';
import { School, ShieldCheck } from 'lucide-react';

/**
 * Student ID Card Signature Component
 * Card with primary-blue gradient (#0e8ce9, #026fc7, #08315a):
 * - 6px sky-blue top stripe
 * - College name and "Student ID" / "Institutional Identity" at top
 * - Initials/photo block
 * - Name in Fraunces serif
 * - Department and roll number
 * - Decorative barcode strip at the bottom
 */
export default function StudentIdCard({
  user,
  college,
  className = ''
}) {
  const name = user?.name || "Arun Kumar";
  const role = user?.role || "student";
  const department = user?.department || "Computer Science & Engineering";
  const regNo = user?.regNo || user?.id || "23CS4021";
  const email = user?.email || "arun.kumar@ssmpoly.ac.in";
  const collegeName = college?.name || "SSM Polytechnic College";
  const collegeCode = college?.code || "SSM-TN-540";

  // Generate deterministic decorative barcode bars
  const barcodeBars = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 4, 1, 3, 1, 2, 1, 3, 2, 4, 1, 2, 3, 1, 2, 4, 1, 3, 2];

  return (
    <div
      className={`relative w-full max-w-md bg-brand-id-gradient text-white rounded-card overflow-hidden shadow-card-hover border border-brand-sky/30 select-none ${className}`}
    >
      {/* 6px Sky-blue Top Stripe */}
      <div className="h-[6px] w-full bg-brand-sky" />

      {/* Header: College Info & ID Tag */}
      <div className="p-5 pb-3 flex items-center justify-between border-b border-white/15">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-control bg-white/15 backdrop-blur-xs flex items-center justify-center border border-white/20">
            <School className="w-4 h-4 text-brand-sky stroke-[2]" />
          </div>
          <div>
            <h4 className="font-serif font-semibold text-xs tracking-tight text-white leading-tight">
              {collegeName}
            </h4>
            <span className="text-[10px] text-brand-sky font-mono">
              Code: {collegeCode} • DOTE & AICTE
            </span>
          </div>
        </div>

        <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-white/20 text-white font-mono">
          {role === 'student' ? 'Student ID' : role === 'teacher' ? 'Faculty ID' : 'Admin Pass'}
        </span>
      </div>

      {/* Body: Photo Block & Details */}
      <div className="p-5 flex items-center gap-4">
        {/* Photo / Initials Block */}
        <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-control bg-white/10 border-2 border-brand-sky/60 overflow-hidden shrink-0 flex items-center justify-center shadow-subtle relative">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          ) : (
            <span className="font-serif font-bold text-2xl text-white">
              {name.split(' ').map(n => n[0]).join('')}
            </span>
          )}
          <div className="absolute bottom-1 right-1 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full" />
        </div>

        {/* Candidate Details */}
        <div className="min-w-0 flex-1 space-y-1">
          <h3 className="font-serif text-lg sm:text-xl font-semibold text-white leading-tight truncate">
            {name}
          </h3>
          <p className="text-xs text-brand-sky truncate">
            {department}
          </p>
          <div className="pt-1 flex items-center gap-2 text-xs">
            <span className="text-white/70">ID / Reg:</span>
            <span className="font-mono font-bold text-white tracking-wider bg-white/15 px-1.5 py-0.5 rounded text-[11px]">
              {regNo}
            </span>
          </div>
          <p className="text-[10px] text-white/60 font-mono truncate">
            {email}
          </p>
        </div>
      </div>

      {/* Footer: Decorative Barcode Strip */}
      <div className="px-5 py-3 bg-black/25 border-t border-white/10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-0.5 h-6 opacity-85 overflow-hidden">
          {barcodeBars.map((width, index) => (
            <div
              key={index}
              className="h-full bg-white rounded-xs"
              style={{ width: `${width}px`, marginRight: '1px' }}
            />
          ))}
        </div>
        <div className="flex items-center gap-1 text-[10px] font-mono text-brand-sky shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-brand-sky stroke-[2]" />
          <span>Verified Token</span>
        </div>
      </div>
    </div>
  );
}
