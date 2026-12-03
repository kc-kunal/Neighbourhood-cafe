import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { EXPERIENCE_SLIDES } from '../data/cafeData';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 80);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount()) + 300}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[#263B2B] text-[#F5F0E7] py-14 sm:py-20 lg:py-0 lg:min-h-screen flex flex-col justify-center overflow-hidden"
    >
      <div className="absolute inset-0 grain-overlay opacity-50" />

      {/* Header */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full mb-6 sm:mb-10 lg:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
        <div>
          <span className="inline-block text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#D9B68C] mb-1.5 sm:mb-2">
            03 / The Cafe Experience
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl leading-[1.03]">
            Light, Aroma &amp;{' '}
            <span className="italic text-[#E7D8C3]">Atmosphere</span>
          </h2>
        </div>

        <div className="flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#F5F0E7]/75">
          <span className="lg:hidden">Swipe through</span>
          <span className="hidden lg:inline">Scroll to glide through</span>
          <ArrowRight className="w-4 h-4 text-[#D9B68C]" />
        </div>
      </div>

      {/* Horizontal Track (GSAP-pinned on desktop, native swipeable row on mobile/tablet) */}
      <div className="relative z-10 w-full overflow-x-auto lg:overflow-visible no-scrollbar">
        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-8 px-4 sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:w-max pb-2 lg:pb-0"
        >
          {EXPERIENCE_SLIDES.map((slide) => (
            <article
              key={slide.id}
              className="group shrink-0 w-[76vw] sm:w-[340px] md:w-[380px] lg:w-[400px] flex flex-col"
              data-cursor="DRIFT"
            >
              <div className="relative aspect-[4/4.3] sm:aspect-[4/4.8] overflow-hidden border border-[#F5F0E7]/20 bg-[#1A1916]">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1916]/80 via-transparent to-transparent opacity-80" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] uppercase tracking-[0.22em]">
                  <span className="px-2.5 py-1 bg-[#24231F]/80 backdrop-blur-xs text-[#D9B68C]">
                    {slide.tag}
                  </span>
                  <span className="text-[#F5F0E7]/80 font-mono">{slide.number}</span>
                </div>
                <div className="absolute bottom-5 left-5 right-5">
                  <h3 className="font-serif-display text-2xl sm:text-3xl text-[#F5F0E7]">
                    {slide.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5F0E7]/80 mt-1.5 leading-relaxed">
                    {slide.caption}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Desktop Progress Rail */}
      <div className="hidden lg:block relative z-10 max-w-7xl mx-auto px-8 w-full mt-10">
        <div className="w-full h-px bg-[#F5F0E7]/15 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full bg-[#D9B68C] origin-left scale-x-0 transition-transform duration-75"
          />
        </div>
      </div>
    </section>
  );
}
