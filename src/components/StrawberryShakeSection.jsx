import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Plunging strawberries enter visibly from the very top edge of the section and drop straight INTO the glass mouth
const PLUNGE_BERRIES = [
  {
    id: 'plunge-1',
    src: '/images/neighbourhood/strawberry-shake/berry-1.png',
    alt: 'Fresh whole red strawberry falling from top into the milkshake',
    leftClass: 'left-[29%]',
    startY: -320,
    mobileStartY: -225,
    submergeY: 64,
    mobileSubmergeY: 46,
    startRot: -38,
    endRot: 12,
    sizeClass: 'w-[28%]',
    startAt: 0.04,
  },
  {
    id: 'plunge-2',
    src: '/images/neighbourhood/strawberry-shake/berry-4.png',
    alt: 'Fresh halved strawberry falling from top into the milkshake',
    leftClass: 'left-[48%]',
    startY: -345,
    mobileStartY: -240,
    submergeY: 70,
    mobileSubmergeY: 50,
    startRot: 52,
    endRot: -14,
    sizeClass: 'w-[28%]',
    startAt: 0.09,
  },
];

// Berries that burst dynamically UPWARD & OUTWARD from the splash inside the glass mouth
const BURST_BERRIES = [
  {
    id: 'burst-left',
    src: '/images/neighbourhood/strawberry-shake/berry-2.png',
    alt: 'Fresh strawberry hovering left of tulip glass',
    apexX: -108,
    apexY: -126,
    restX: -112,
    restY: 42,
    mobileApexX: -72,
    mobileApexY: -84,
    mobileRestX: -74,
    mobileRestY: 26,
    startRot: 40,
    restRot: -18,
    sizeClass: 'w-[34%]',
  },
  {
    id: 'burst-right',
    src: '/images/neighbourhood/strawberry-shake/berry-5.png',
    alt: 'Sliced strawberry half hovering right of tulip glass',
    apexX: 112,
    apexY: -116,
    restX: 116,
    restY: 66,
    mobileApexX: 74,
    mobileApexY: -78,
    mobileRestX: 76,
    mobileRestY: 42,
    startRot: -45,
    restRot: 16,
    sizeClass: 'w-[34%]',
  },
  {
    id: 'burst-top',
    src: '/images/neighbourhood/strawberry-shake/berry-3.png',
    alt: 'Ripe whole strawberry hovering near the top glass rim',
    apexX: 82,
    apexY: -158,
    restX: 90,
    restY: -46,
    mobileApexX: 54,
    mobileApexY: -108,
    mobileRestX: 58,
    mobileRestY: -32,
    startRot: -28,
    restRot: 22,
    sizeClass: 'w-[26%]',
  },
];

export default function StrawberryShakeSection() {
  const sectionRef = useRef(null);
  const glassWrapRef = useRef(null);
  const shadowRef = useRef(null);
  const splashRef = useRef(null);
  const rimFlashRef = useRef(null);
  const plungeRefs = useRef({});
  const burstRefs = useRef({});

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 640px)',
        isMobile: '(max-width: 639px)',
      },
      (context) => {
        const { isMobile } = context.conditions;

        gsap.set(glassWrapRef.current, { opacity: 1, y: 14, scale: 0.96, rotateX: 5 });
        gsap.set(shadowRef.current, { opacity: 0.55, scale: 0.9 });
        gsap.set(splashRef.current, {
          opacity: 0,
          scaleY: 0.2,
          scaleX: 0.72,
          y: 20,
          transformOrigin: '50% 90%',
        });
        gsap.set(rimFlashRef.current, { opacity: 0, scale: 0.4 });

        // Start plunging berries right at the upper section edge, already visible as they enter
        PLUNGE_BERRIES.forEach((b) => {
          const el = plungeRefs.current[b.id];
          if (!el) return;
          gsap.set(el, {
            opacity: 1,
            x: 0,
            y: isMobile ? b.mobileStartY : b.startY,
            rotation: b.startRot,
            scale: 0.94,
          });
        });

        BURST_BERRIES.forEach((b) => {
          const el = burstRefs.current[b.id];
          if (!el) return;
          gsap.set(el, {
            opacity: 0,
            x: 0,
            y: 10,
            rotation: b.startRot,
            scale: 0.35,
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: isMobile ? '+=1450' : '+=2100',
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
          },
        });

        // SCENE 1: Tulip glass settles upright
        tl.to(
          glassWrapRef.current,
          { y: 0, scale: 1, rotateX: 0, duration: 0.14, ease: 'power2.out' },
          0
        ).to(
          shadowRef.current,
          { opacity: 0.8, scale: 1, duration: 0.14, ease: 'power2.out' },
          0
        );

        // SCENE 2: Strawberries drop smoothly from top of section straight INTO the glass mouth behind front meniscus
        PLUNGE_BERRIES.forEach((b) => {
          const el = plungeRefs.current[b.id];
          if (!el) return;
          const sy = isMobile ? b.mobileSubmergeY : b.submergeY;

          tl.to(
            el,
            {
              y: sy,
              rotation: b.endRot,
              scale: 0.96,
              duration: 0.3,
              ease: 'power2.in',
            },
            b.startAt
          ).to(el, { opacity: 0, duration: 0.05 }, b.startAt + 0.28);
        });

        // SCENE 3: Impact recoil + Pure Photorealistic Splash Crown & Bursting Berries (zero fake dots)
        const impactAt = 0.34;

        tl.to(
          glassWrapRef.current,
          { y: 9, scaleY: 0.96, scaleX: 1.03, duration: 0.05, ease: 'power2.out' },
          impactAt
        ).to(
          glassWrapRef.current,
          { y: 0, scaleY: 1, scaleX: 1, duration: 0.14, ease: 'power2.out' },
          impactAt + 0.05
        );

        tl.to(
          splashRef.current,
          {
            opacity: 1,
            scaleY: 1.12,
            scaleX: 1.06,
            y: isMobile ? -8 : -12,
            duration: 0.18,
            ease: 'power3.out',
          },
          impactAt + 0.01
        )
          .to(
            rimFlashRef.current,
            { opacity: 0.75, scale: 1.25, duration: 0.1, ease: 'power2.out' },
            impactAt + 0.01
          )
          .to(rimFlashRef.current, { opacity: 0, duration: 0.16 }, impactAt + 0.12);

        BURST_BERRIES.forEach((b, idx) => {
          const el = burstRefs.current[b.id];
          if (!el) return;
          const ax = isMobile ? b.mobileApexX : b.apexX;
          const ay = isMobile ? b.mobileApexY : b.apexY;
          const rx = isMobile ? b.mobileRestX : b.restX;
          const ry = isMobile ? b.mobileRestY : b.restY;

          tl.to(
            el,
            {
              opacity: 1,
              x: ax,
              y: ay,
              rotation: b.restRot * 0.45,
              scale: 1.04,
              duration: 0.22,
              ease: 'power3.out',
            },
            impactAt + 0.02 + idx * 0.015
          ).to(
            el,
            {
              x: rx,
              y: ry,
              rotation: b.restRot,
              scale: 1,
              duration: 0.28,
              ease: 'power2.inOut',
            },
            impactAt + 0.24 + idx * 0.015
          );
        });

        // SCENE 4: Hold dramatic splash crown & floating berries UP (reverses cleanly only when scrolling back up)
        tl.to(
          glassWrapRef.current,
          { y: -6, rotateY: -2, duration: 0.24, ease: 'sine.inOut' },
          0.76
        );
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="strawberry-shake"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#24231F] text-[#F5F0E7] py-10 sm:py-12 lg:py-14 flex items-center border-t border-[#F5F0E7]/10"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 68% 55%, rgba(121,92,67,0.22) 0%, rgba(57,71,53,0.16) 44%, rgba(26,25,22,0.85) 100%)',
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 grain-overlay opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 max-w-7xl mx-auto border-x border-[#F5F0E7]/8"
        aria-hidden="true"
      />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-0 items-center">
        {/* LEFT Column: Editorial Text matching exact site palette & typography */}
        <div className="order-2 lg:order-1 lg:col-span-6 w-full max-w-[540px] mx-auto lg:mx-0 text-center lg:text-left space-y-3 sm:space-y-5 lg:pr-4">
          <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#D9B68C] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>02 / Signature Cold Bar</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl leading-[1.03] text-[#F5F0E7]">
            Freshly Blended.{' '}
            <span className="block italic text-[#E7D8C3] mt-0.5 sm:mt-1">
              Pure Happiness.
            </span>
          </h2>

          <p className="font-sans-body text-xs sm:text-base text-[#F5F0E7]/80 max-w-md mx-auto lg:mx-0 font-light leading-relaxed">
            Ripe orchard strawberries dropped straight into chilled velvety cream—thick,
            speckled with real fruit seeds, and served in our flared crystal glass at
            Neighbourhood Cafe.
          </p>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-5 pt-3 border-t border-[#F5F0E7]/15">
            <div>
              <p className="font-serif-display text-lg sm:text-2xl text-[#E7D8C3]">
                Real Fruit
              </p>
              <p className="text-[10px] sm:text-xs text-[#F5F0E7]/65 mt-0.5 leading-snug">
                Crushed strawberry puree &amp; seeds
              </p>
            </div>
            <div>
              <p className="font-serif-display text-lg sm:text-2xl text-[#E7D8C3]">
                Velvet Cream
              </p>
              <p className="text-[10px] sm:text-xs text-[#F5F0E7]/65 mt-0.5 leading-snug">
                Thick, chilled &amp; slow-spun
              </p>
            </div>
            <div>
              <p className="font-serif-display text-lg sm:text-2xl text-[#E7D8C3]">
                Scroll Pour
              </p>
              <p className="text-[10px] sm:text-xs text-[#F5F0E7]/65 mt-0.5 leading-snug">
                Scroll down to watch the splash
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT Column: Crystal Tulip Glass with Strawberries Falling from Top Edge & Pure Photorealistic Splash */}
        <div
          className="order-1 lg:order-2 lg:col-span-6 relative flex flex-col items-center justify-end pt-20 sm:pt-24 lg:pt-32 pb-0"
          style={{ perspective: '1400px' }}
        >
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center translate-y-6"
            aria-hidden="true"
          >
            <div
              className="w-[240px] h-[320px] sm:w-[320px] sm:h-[420px] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(245,240,231,0.28) 0%, rgba(217,182,140,0.14) 45%, rgba(36,35,31,0) 74%)',
              }}
            />
          </div>

          <div
            ref={glassWrapRef}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-[105px] sm:w-[140px] lg:w-[160px] xl:w-[174px] [transform-style:preserve-3d]"
            data-cursor="SHAKE"
          >
            <div
              ref={rimFlashRef}
              className="pointer-events-none absolute top-[4%] left-1/2 -translate-x-1/2 w-36 h-12 rounded-full blur-xl bg-[#F5F0E7] z-25"
              aria-hidden="true"
            />

            {/* Layer 1 (z-10): Full Crystal Tulip Glass */}
            <img
              src="/images/neighbourhood/strawberry-shake/shake-glass.png"
              alt="Thick creamy Neighbourhood Cafe strawberry milkshake in a pure crystal tulip glass"
              className="relative z-10 w-full h-auto object-contain select-none drop-shadow-[0_26px_42px_rgba(0,0,0,0.68)]"
              draggable={false}
            />

            {/* Layer 2 (z-20): Plunging Strawberries falling from upper section straight into the glass mouth */}
            <div
              className="pointer-events-none absolute inset-0 z-20 overflow-visible"
              aria-hidden="true"
            >
              {PLUNGE_BERRIES.map((b) => (
                <div
                  key={b.id}
                  ref={(el) => {
                    plungeRefs.current[b.id] = el;
                  }}
                  className={`absolute top-0 ${b.leftClass} ${b.sizeClass}`}
                >
                  <img
                    src={b.src}
                    alt={b.alt}
                    className="w-full h-auto object-contain select-none drop-shadow-[0_14px_18px_rgba(0,0,0,0.55)]"
                    draggable={false}
                  />
                </div>
              ))}
            </div>

            {/* Layer 3 (z-30): Front Meniscus & Glass Wall */}
            <img
              src="/images/neighbourhood/strawberry-shake/shake-glass-front.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 w-full h-auto object-contain select-none"
              draggable={false}
            />

            {/* Layer 4 (z-35): Pure Photorealistic Creamy Splash Crown & Real Droplets */}
            <div
              ref={splashRef}
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,1) 54%, rgba(0,0,0,0.85) 72%, rgba(0,0,0,0) 93%)',
                maskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,1) 54%, rgba(0,0,0,0.85) 72%, rgba(0,0,0,0) 93%)',
              }}
              className="pointer-events-none absolute -top-[18%] -left-[12%] w-[124%] z-35"
              aria-hidden="true"
            >
              <img
                src="/images/neighbourhood/strawberry-shake/shake-splash.png"
                alt=""
                className="w-full h-auto object-contain select-none drop-shadow-[0_18px_26px_rgba(0,0,0,0.5)]"
                draggable={false}
              />
            </div>

            {/* Layer 5 (z-45): 3 Bursting Hero Strawberries */}
            <div className="pointer-events-none absolute top-[4%] inset-x-0 flex items-center justify-center z-45">
              {BURST_BERRIES.map((b) => (
                <div
                  key={b.id}
                  ref={(el) => {
                    burstRefs.current[b.id] = el;
                  }}
                  className={`absolute ${b.sizeClass}`}
                >
                  <img
                    src={b.src}
                    alt={b.alt}
                    className="w-full h-auto object-contain select-none drop-shadow-[0_20px_26px_rgba(0,0,0,0.62)]"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>

          <div
            ref={shadowRef}
            className="mt-1.5 w-[100px] sm:w-[132px] lg:w-[160px] h-4 rounded-full blur-lg bg-black/75 pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
