import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, MapPin } from 'lucide-react';
import { BrandLockup } from './BrandMark';

const NAV_LINKS = [
  { label: 'Exploded Nachos', href: '#hero' },
  { label: 'Our Story', href: '#about' },
  { label: 'Food & Coffee', href: '#menu' },
  { label: 'Experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit Us', href: '#visit' },
];

export default function Navbar({ onScrollTo }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    onScrollTo?.(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#24231F]/88 backdrop-blur-md border-b border-[#F5F0E7]/10 py-3 sm:py-3.5'
            : 'bg-gradient-to-b from-[#1A1916]/80 to-transparent py-3.5 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => handleLink(e, '#hero')}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E7]"
            aria-label="Neighbourhood Cafe Home"
          >
            <BrandLockup light />
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLink(e, link.href)}
                className="text-xs uppercase tracking-[0.2em] text-[#F5F0E7]/80 hover:text-[#F5F0E7] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#F5F0E7] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#visit"
              onClick={(e) => handleLink(e, '#visit')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 border border-[#F5F0E7]/30 hover:border-[#F5F0E7] bg-[#263B2B]/50 hover:bg-[#394735] text-[#F5F0E7] text-xs uppercase tracking-[0.18em] transition-all duration-300"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Saket Nagar</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden p-2 text-[#F5F0E7] border border-[#F5F0E7]/20 hover:border-[#F5F0E7]/60"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#24231F] pt-24 px-6 pb-8 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLink(e, link.href)}
                  className="font-serif-display text-3xl sm:text-4xl text-[#F5F0E7] hover:text-[#795C43] transition-colors flex items-baseline gap-4 border-b border-[#F5F0E7]/10 pb-2.5"
                >
                  <span className="text-xs font-sans-body tracking-[0.2em] text-[#F5F0E7]/45">
                    0{idx + 1}
                  </span>
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
            <div className="text-xs text-[#F5F0E7]/60 tracking-[0.12em] uppercase">
              134, Saket Nagar Main Road, Indore
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
