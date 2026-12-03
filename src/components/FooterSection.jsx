import React from 'react';
import { ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { BrandLockup } from './BrandMark';
import { CAFE_INFO } from '../data/cafeData';

export default function FooterSection({ onScrollTo }) {
  const links = [
    { label: 'Featured Nachos', href: '#hero' },
    { label: 'Our Story', href: '#about' },
    { label: 'Berry Shake', href: '#strawberry-shake' },
    { label: 'Experience', href: '#experience' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Visit Us', href: '#visit' },
  ];

  return (
    <footer className="relative bg-[#1A1916] text-[#F5F0E7] overflow-hidden border-t border-[#F5F0E7]/10">
      {/* Subtle animated ambient background */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full opacity-25 animate-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(57,71,53,0.75) 0%, rgba(121,92,67,0.2) 45%, transparent 70%)',
          animationDuration: '8s',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-24 w-[420px] h-[420px] rounded-full opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(121,92,67,0.6) 0%, rgba(38,59,43,0.2) 50%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 grain-overlay opacity-60" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-12 pb-8 sm:pt-20 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 pb-10 sm:pb-16 border-b border-[#F5F0E7]/12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4 sm:space-y-5">
            <BrandLockup light />
            <p className="font-serif-display text-2xl sm:text-3xl text-[#E7D8C3] leading-snug max-w-sm">
              “{CAFE_INFO.tagline}”
            </p>
            <p className="text-xs text-[#F5F0E7]/65 leading-relaxed max-w-sm">
              {CAFE_INFO.subTagline} Crafted as a bespoke web experience proposal for
              Neighbourhood Cafe, Saket Nagar, Indore.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3 sm:space-y-4">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#D9B68C]">
              Explore
            </p>
            <ul className="grid grid-cols-2 sm:block gap-y-2.5 gap-x-4 sm:space-y-2.5">
              {links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onScrollTo?.(item.href);
                    }}
                    className="text-sm text-[#F5F0E7]/75 hover:text-[#F5F0E7] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Social Placeholder */}
          <div className="md:col-span-4 space-y-4 sm:space-y-5">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#D9B68C]">
              Location &amp; Social
            </p>
            <div className="flex items-start gap-2.5 text-sm text-[#F5F0E7]/80 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#D9B68C] shrink-0 mt-0.5" />
              <span>{CAFE_INFO.address}</span>
            </div>

            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-4 py-2.5 border border-[#F5F0E7]/20 hover:border-[#D9B68C] text-xs uppercase tracking-[0.18em] text-[#F5F0E7] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#D9B68C]" />
              <span>Instagram (Link Placeholder)</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </a>

            <p className="text-[11px] text-[#F5F0E7]/50">
              Verified contact number &amp; hours intentionally omitted until confirmed by
              management.
            </p>
          </div>
        </div>

        {/* Bottom Copyright / Legal Line */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 text-[11px] text-[#F5F0E7]/50 tracking-wider text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Neighbourhood Cafe • 134, Saket Nagar Main Road,
            Indore
          </p>
          <p>{CAFE_INFO.noteVerified}</p>
        </div>
      </div>
    </footer>
  );
}
