import React from 'react';

export function BrandMark({ className = 'w-8 h-8', strokeColor = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Inspired directly by the architectural monogram on Neighbourhood Cafe's real parchment */}
      <rect x="2" y="2" width="36" height="36" rx="2" stroke={strokeColor} strokeWidth="1.5" />
      <path
        d="M12.5 29V11L27.5 29V11"
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path d="M2 11H8" stroke={strokeColor} strokeWidth="1.3" />
      <path d="M32 29H38" stroke={strokeColor} strokeWidth="1.3" />
    </svg>
  );
}

export function BrandLockup({ light = true }) {
  return (
    <div className={`inline-flex items-center gap-3 ${light ? 'text-[#F5F0E7]' : 'text-[#24231F]'}`}>
      <BrandMark className="w-8 h-8 shrink-0" />
      <div className="leading-none">
        <span className="block font-serif-display text-xl tracking-[0.04em] lowercase font-medium">
          neighbourhood
        </span>
        <span className="block text-[9px] uppercase tracking-[0.28em] opacity-70 mt-0.5">
          Saket Nagar • Indore
        </span>
      </div>
    </div>
  );
}
