import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { CAFE_INFO, REAL_IMAGES } from '../data/cafeData';

export default function VisitSection() {
  return (
    <section
      id="visit"
      className="relative bg-[#F5F0E7] text-[#24231F] py-14 sm:py-24 lg:py-32 border-t border-[#24231F]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-stretch">
        {/* Left: Real Exterior Photo & Address Details */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex flex-col justify-between space-y-5 sm:space-y-8"
        >
          <div className="space-y-3 sm:space-y-4">
            <span className="inline-block text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#394735] font-semibold">
              05 / Visit Neighbourhood
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl leading-[1.03]">
              Find Us in{' '}
              <span className="italic text-[#795C43]">Saket Nagar</span>
            </h2>
            <p className="text-sm sm:text-base text-[#24231F]/78 max-w-lg leading-relaxed">
              Tucked behind lush green tree canopy on Saket Nagar Main Road—step inside
              for warm lighting, fresh plates, and your next unhurried conversation.
            </p>
          </div>

          {/* Real Exterior Photograph */}
          <div className="space-y-2">
            <div className="relative overflow-hidden border border-[#24231F]/15 bg-[#EDE5D7] aspect-[16/7]">
              <img
                src={REAL_IMAGES.exterior.src}
                alt={REAL_IMAGES.exterior.alt}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-2.5 left-3 px-2.5 py-1 bg-[#24231F]/85 text-[#F5F0E7] text-[10px] uppercase tracking-[0.2em]">
                Actual Street Exterior • Saket Nagar
              </div>
            </div>
          </div>

          {/* Verified Address Block */}
          <div className="border-t border-[#24231F]/15 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#795C43] font-semibold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>Verified Address</span>
              </p>
              <address className="not-italic text-sm sm:text-base text-[#24231F] mt-2 leading-relaxed font-medium">
                Neighbourhood Cafe
                <br />
                134, Saket Nagar Main Road,
                <br />
                Saket Nagar, Indore,
                <br />
                Madhya Pradesh, India
              </address>
            </div>

            <div className="flex flex-col justify-between space-y-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#795C43] font-semibold">
                  Hours & Direct Line
                </p>
                <p className="text-xs text-[#24231F]/70 mt-2 leading-relaxed">
                  Verified opening hours and direct cafe phone number can be published
                  here once confirmed by the owner.
                </p>
              </div>

              <a
                href={CAFE_INFO.googleMapsQuery}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="GO"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#263B2B] hover:bg-[#394735] text-[#F5F0E7] text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#D9B68C]" />
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: Live Google Maps Integration */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex flex-col"
        >
          <div className="relative flex-1 min-h-[280px] sm:min-h-[380px] lg:min-h-[520px] border border-[#24231F]/20 bg-[#EDE5D7] shadow-[0_24px_60px_rgba(36,35,31,0.12)] overflow-hidden">
            <iframe
              title="Neighbourhood Cafe Saket Nagar Indore Map"
              src={CAFE_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[520px] border-0 grayscale-[20%] contrast-[1.03]"
              allowFullScreen
            />
            <div className="pointer-events-none absolute top-4 left-4 px-3.5 py-2 bg-[#24231F]/90 text-[#F5F0E7] text-[10px] uppercase tracking-[0.2em]">
              134, Saket Nagar Main Road • Indore
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
