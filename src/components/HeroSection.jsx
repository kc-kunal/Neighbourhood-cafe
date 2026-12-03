import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { NACHOS_CUTOUTS, REAL_IMAGES } from '../data/cafeData';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onScrollTo }) {
  const sectionRef = useRef(null);
  const bgParallaxRef = useRef(null);
  const stageRef = useRef(null);
  const bowlFoodRef = useRef(null);
  const itemRefs = useRef({});
  const [explodeAmount, setExplodeAmount] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const { isMobile } = context.conditions;
        const spreadFactor = isMobile ? 0.38 : 1.05;

        gsap.from('.hero-entrance', {
          y: 26,
          opacity: 0,
          duration: 0.95,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.12,
        });

        // Subtle atmospheric zoom + parallax on the real cafe interior backdrop
        gsap.to(bgParallaxRef.current, {
          scale: 1.12,
          y: 48,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=2400',
            scrub: true,
          },
        });

        // Master GSAP Timeline:
        // 0.00 -> 0.44: Explode all real cutouts independently
        // 0.44 -> 0.60: Hold peak exploded food composition
        // 0.60 -> 1.00: Reconstruct seamlessly back into the complete dish
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: isMobile ? '+=1350' : '+=2400',
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              const spread =
                p < 0.44 ? p / 0.44 : p <= 0.6 ? 1 : Math.max(0, 1 - (p - 0.6) / 0.4);
              setExplodeAmount(spread);
            },
          },
        });

        // Fade out food bed inside bowl as ingredients lift off, revealing the empty bowl
        tl.to(
          bowlFoodRef.current,
          {
            opacity: 0,
            duration: 0.14,
            ease: 'power2.out',
          },
          0.03
        );

        NACHOS_CUTOUTS.forEach((item, idx) => {
          const el = itemRefs.current[item.id];
          if (!el) return;

          const startOffset = item.group === 'bowl' ? 0 : 0.02 + (idx % 5) * 0.014;
          tl.to(
            el,
            {
              x: item.explode.x * spreadFactor,
              y: item.explode.y * spreadFactor,
              rotationZ: item.explode.rotateZ,
              rotationX: item.explode.rotateX,
              rotationY: item.explode.rotateY,
              scale: item.explode.scale,
              duration: 0.4,
              ease: 'power2.out',
            },
            startOffset
          );
        });

        NACHOS_CUTOUTS.forEach((item, idx) => {
          const el = itemRefs.current[item.id];
          if (!el) return;

          const returnStart = 0.62 + (idx % 4) * 0.012;
          tl.to(
            el,
            {
              x: 0,
              y: 0,
              rotationZ: 0,
              rotationX: 0,
              rotationY: 0,
              scale: 1,
              duration: 0.36,
              ease: 'power3.inOut',
            },
            returnStart
          );
        });

        // Restore original food bed seamlessly as ingredients return into the bowl
        tl.to(
          bowlFoodRef.current,
          {
            opacity: 1,
            duration: 0.16,
            ease: 'power2.inOut',
          },
          0.78
        );
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  const handleMouseMove = (e) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !stageRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    gsap.to(stageRef.current, {
      rotateY: nx * 5,
      rotateX: -ny * 4,
      duration: 0.6,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#1D241C] flex items-center pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-28 lg:pb-12"
    >
      {/* Restored Atmospheric Real Cafe Interior Backdrop */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          ref={bgParallaxRef}
          className="absolute inset-0 scale-105 bg-cover bg-center opacity-32 blur-[3px]"
          style={{ backgroundImage: `url(${REAL_IMAGES.archedDiningRoom.src})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#24231F]/92 via-[#263B2B]/80 to-[#1A1916]/95" />
        <div className="absolute inset-0 grain-overlay opacity-70" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 max-w-7xl mx-auto border-x border-[#F5F0E7]/8"
        aria-hidden="true"
      />

      {/* Balanced 6 / 6 Split Grid (Mobile: Image Top, Text Bottom | Desktop: Text Left, Image Right) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-4 items-center">
        {/* Text Content (order-2 on mobile, order-1 on desktop) */}
        <div className="order-2 lg:order-1 lg:col-span-6 w-full max-w-[540px] mx-auto lg:mx-0 text-center lg:text-left space-y-3 sm:space-y-5 relative z-20 lg:pr-8">
          <p className="hero-entrance font-sans-body text-[10px] sm:text-xs uppercase tracking-[0.24em] text-[#D9B68C] font-medium">
            A Little Place • A Lot of Togetherness
          </p>

          <h1 className="hero-entrance font-hero-display text-[1.8rem] sm:text-4xl lg:text-[2.75rem] xl:text-[3.2rem] leading-[1.1] tracking-[-0.015em] text-[#F5F0E7] font-semibold">
            <span className="block lg:whitespace-nowrap">Good Food, Warm Spaces</span>
            <span className="block lg:whitespace-nowrap mt-0.5 sm:mt-1">&amp; Better Conversations.</span>
          </h1>

          <p className="hero-entrance font-sans-body text-xs sm:text-base text-[#F5F0E7]/82 max-w-[460px] mx-auto lg:mx-0 leading-relaxed font-light">
            Tucked along Saket Nagar Main Road in Indore—gather beneath sunlit cream
            arches for loaded sharing bowls, wood-fired pesto crusts, and slow-poured
            specialty coffee made for lingering afternoons.
          </p>

          <div className="hero-entrance flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-4 pt-1 sm:pt-2">
            <button
              type="button"
              onClick={() => onScrollTo?.('#strawberry-shake')}
              data-cursor="SHAKE"
              className="group inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-4 bg-[#F5F0E7] text-[#24231F] hover:bg-[#E7D8C3] text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] font-semibold transition-all duration-300"
            >
              <span>Explore Berry Shake</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onScrollTo?.('#visit')}
              data-cursor="MAP"
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-4 border border-[#F5F0E7]/35 hover:border-[#F5F0E7] text-[#F5F0E7] hover:bg-[#394735]/40 text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] transition-all duration-300"
            >
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D9B68C]" />
              <span>Find Us</span>
            </button>
          </div>
        </div>

        {/* Nachos Cutout Stage (order-1 on mobile so it renders ABOVE text, order-2 on desktop) */}
        <div
          className="order-1 lg:order-2 lg:col-span-6 relative z-30 flex items-center justify-center py-6 sm:py-8 lg:py-8 pointer-events-none"
          style={{ perspective: '1300px' }}
        >
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <div
              className="w-[260px] h-[260px] sm:w-[400px] sm:h-[400px] lg:w-[480px] lg:h-[480px] rounded-full transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(circle, rgba(217,182,140,0.22) 0%, rgba(57,71,53,0.14) 48%, rgba(26,25,22,0) 74%)',
                opacity: 0.6 + explodeAmount * 0.4,
              }}
            />
          </div>

          <div
            ref={stageRef}
            className="relative w-full max-w-[275px] sm:max-w-[420px] lg:max-w-[475px] xl:max-w-[500px] aspect-[4/3] scale-100 lg:scale-[0.94] translate-x-[7.5%] lg:translate-x-[5%] overflow-visible [transform-style:preserve-3d]"
          >
            {NACHOS_CUTOUTS.map((item) => (
              <div
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el;
                }}
                style={{
                  left: `${item.leftPct}%`,
                  top: `${item.topPct}%`,
                  width: `${item.widthPct}%`,
                  height: `${item.heightPct}%`,
                  zIndex: item.zIndex,
                  willChange: 'transform',
                  transformStyle: 'preserve-3d',
                }}
                className="absolute pointer-events-none"
              >
                {item.group === 'bowl' ? (
                  <>
                    {/* Clean empty ceramic bowl revealed when ingredients lift off */}
                    <img
                      src={item.emptySrc}
                      alt="Empty cream ceramic bowl"
                      draggable={false}
                      style={{
                        filter: 'drop-shadow(0 32px 48px rgba(0,0,0,0.72))',
                      }}
                      className="w-full h-full object-fill select-none"
                    />
                    {/* Original loaded bowl bed that fades cleanly out as ingredients spread */}
                    <img
                      ref={bowlFoodRef}
                      src={item.src}
                      alt={item.label}
                      draggable={false}
                      className="absolute inset-0 w-full h-full object-fill select-none"
                    />
                  </>
                ) : (
                  <img
                    src={item.src}
                    alt={item.label}
                    draggable={false}
                    className="w-full h-full object-fill select-none"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Minimal Scroll Indicator Hairline */}
      <div className="pointer-events-none absolute bottom-6 inset-x-0 z-20 flex justify-center">
        <span className="w-px h-9 bg-gradient-to-b from-[#F5F0E7]/55 to-transparent" />
      </div>
    </section>
  );
}
