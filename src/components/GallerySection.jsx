import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/cafeData';

const FILTERS = ['All', 'Space', 'Kitchen', 'Drinks'];

export default function GallerySection() {
  const [filter, setFilter] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const visiblePhotos =
    filter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % visiblePhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, visiblePhotos.length]);

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative bg-[#24231F] text-[#F5F0E7] py-14 sm:py-24 lg:py-32 border-t border-[#F5F0E7]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header & Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-7 sm:pb-12">
          <div>
            <span className="inline-block text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#D9B68C] mb-1.5 sm:mb-2">
              04 / Editorial Gallery
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl leading-[1.03]">
              Captured at{' '}
              <span className="italic text-[#E7D8C3]">Neighbourhood</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setActiveIndex(null);
                }}
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs uppercase tracking-[0.16em] border transition-colors ${
                  filter === cat
                    ? 'bg-[#F5F0E7] text-[#24231F] border-[#F5F0E7] font-semibold'
                    : 'border-[#F5F0E7]/20 text-[#F5F0E7]/75 hover:border-[#F5F0E7]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Masonry Grid (2-col compact on mobile, 12-col masonry on md+) */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-5 auto-rows-[170px] sm:auto-rows-[240px] md:auto-rows-[280px]"
        >
          <AnimatePresence>
            {visiblePhotos.map((photo, index) => (
              <motion.button
                key={photo.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: index * 0.03 }}
                onClick={() => setActiveIndex(index)}
                data-cursor="OPEN"
                className={`group relative overflow-hidden border border-[#F5F0E7]/15 bg-[#1A1916] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B68C] ${
                  filter === 'All'
                    ? `${photo.id === 'gal-1' || photo.id === 'gal-9' ? 'col-span-2 md:col-span-5' : 'col-span-1'} ${photo.span}`
                    : 'col-span-1 md:col-span-4 md:row-span-1'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1916]/85 via-[#1A1916]/15 to-transparent opacity-75 group-hover:opacity-95 transition-opacity duration-300" />
                <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-7 h-7 sm:w-8 sm:h-8 border border-[#F5F0E7]/30 bg-[#1A1916]/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F5F0E7]" />
                </div>
                <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4">
                  <span className="block text-[8px] sm:text-[9px] uppercase tracking-[0.22em] text-[#D9B68C]">
                    {photo.category}
                  </span>
                  <span className="block font-serif-display text-sm sm:text-xl text-[#F5F0E7] mt-0.5 leading-tight">
                    {photo.title}
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-[#141310]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActiveIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute top-5 right-5 p-3 border border-[#F5F0E7]/25 text-[#F5F0E7] hover:bg-[#F5F0E7] hover:text-[#24231F] transition-colors"
              aria-label="Close image viewer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(
                  (prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length
                );
              }}
              className="hidden sm:flex absolute left-6 p-3 border border-[#F5F0E7]/25 text-[#F5F0E7] hover:bg-[#F5F0E7] hover:text-[#24231F] transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[85vh] flex flex-col items-center gap-4"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-auto object-contain border border-[#F5F0E7]/20 shadow-2xl"
              />
              <div className="text-center space-y-1">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#D9B68C]">
                  {activePhoto.category} • {activeIndex + 1} / {visiblePhotos.length}
                </p>
                <p className="font-serif-display text-xl sm:text-2xl text-[#F5F0E7]">
                  {activePhoto.title}
                </p>
              </div>
              <div className="flex sm:hidden items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(
                      (prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length
                    );
                  }}
                  className="p-2.5 border border-[#F5F0E7]/25 text-[#F5F0E7]"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((prev) => (prev + 1) % visiblePhotos.length);
                  }}
                  className="p-2.5 border border-[#F5F0E7]/25 text-[#F5F0E7]"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((prev) => (prev + 1) % visiblePhotos.length);
              }}
              className="hidden sm:flex absolute right-6 p-3 border border-[#F5F0E7]/25 text-[#F5F0E7] hover:bg-[#F5F0E7] hover:text-[#24231F] transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
