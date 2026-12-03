import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REAL_IMAGES } from '../data/cafeData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);
  const leftImgRef = useRef(null);
  const rightImgRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      gsap.to(leftImgRef.current, {
        y: -48,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(rightImgRef.current, {
        y: 36,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    const ctx = gsap.context(() => {
      gsap.from('.about-text-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#F5F0E7] text-[#24231F] py-14 sm:py-24 lg:py-32 overflow-hidden"
    >
      {/* Subtle vertical editorial guide lines */}
      <div
        className="pointer-events-none absolute inset-0 max-w-7xl mx-auto border-x border-[#24231F]/8"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-10 items-center">
        {/* Left: Real Cafe Photographs in Staggered Parallax */}
        <div className="lg:col-span-6 relative flex items-center justify-center sm:justify-start gap-3.5 sm:gap-7">
          <div
            ref={leftImgRef}
            className="w-[54%] max-w-[300px] aspect-[3/4] overflow-hidden border border-[#24231F]/15 shadow-[0_20px_50px_rgba(36,35,31,0.14)] bg-[#EDE5D7]"
            data-cursor="SPACE"
          >
            <img
              src={REAL_IMAGES.warmArchwaySeating.src}
              alt={REAL_IMAGES.warmArchwaySeating.alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            ref={rightImgRef}
            className="w-[46%] max-w-[230px] mt-8 sm:mt-18 lg:mt-24 space-y-3 sm:space-y-4"
          >
            <div
              className="aspect-[3/4] overflow-hidden border border-[#24231F]/15 shadow-[0_18px_40px_rgba(36,35,31,0.14)] bg-[#EDE5D7]"
              data-cursor="CRAFT"
            >
              <img
                src={REAL_IMAGES.rosettaLatteCup.src}
                alt={REAL_IMAGES.rosettaLatteCup.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="border-l-2 border-[#795C43] pl-2.5 sm:pl-3 py-0.5 sm:py-1">
              <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#795C43] font-semibold">
                Real Neighbourhood
              </p>
              <p className="text-[11px] sm:text-xs text-[#24231F]/75 leading-snug mt-0.5">
                Linen pendant glow, teak tables, and sunlit arches on Saket Nagar Main Road.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Storytelling */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-6 lg:pl-6">
          <span className="about-text-reveal inline-block text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#394735] font-semibold">
            01 / About Neighbourhood
          </span>

          <h2 className="about-text-reveal font-serif-display text-3xl sm:text-5xl lg:text-6xl leading-[1.04] text-[#24231F]">
            Built around{' '}
            <span className="italic text-[#795C43]">warm wood,</span> arched light,
            and long tables.
          </h2>

          <p className="about-text-reveal text-sm sm:text-lg text-[#24231F]/80 leading-relaxed font-normal">
            Nestled behind a quiet canopy of trees at 134, Saket Nagar Main Road in
            Indore, Neighbourhood Cafe was shaped as a true third place—neither hurried
            fast food nor distant fine dining, but an inviting living room for the city.
          </p>

          <p className="about-text-reveal text-xs sm:text-base text-[#24231F]/70 leading-relaxed">
            Inside, cream-plastered arches open from room to room while soft linen
            pendants illuminate solid wooden tables. Whether you drop by for a sage-cup
            latte pour or gather friends over blistered pesto sourdough, every plate and
            cup is made to keep conversation lingering a little longer.
          </p>

          <div className="about-text-reveal grid grid-cols-3 gap-3 sm:gap-5 pt-4 border-t border-[#24231F]/15">
            <div>
              <p className="font-serif-display text-lg sm:text-2xl text-[#394735]">Saket Nagar</p>
              <p className="text-[11px] sm:text-xs text-[#24231F]/65 mt-0.5 sm:mt-1 leading-snug">
                Main Road leafy Indore calm
              </p>
            </div>
            <div>
              <p className="font-serif-display text-lg sm:text-2xl text-[#394735]">Real Plates</p>
              <p className="text-[11px] sm:text-xs text-[#24231F]/65 mt-0.5 sm:mt-1 leading-snug">
                Stone-baked crusts &amp; fresh bakes
              </p>
            </div>
            <div>
              <p className="font-serif-display text-lg sm:text-2xl text-[#394735]">Slow Pours</p>
              <p className="text-[11px] sm:text-xs text-[#24231F]/65 mt-0.5 sm:mt-1 leading-snug">
                Artisan lattes &amp; iced matcha
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
