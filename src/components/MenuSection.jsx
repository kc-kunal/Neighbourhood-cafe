import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/cafeData';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="relative bg-[#EDE5D7] text-[#24231F] py-14 sm:py-24 lg:py-32 border-t border-[#24231F]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-8 pb-7 sm:pb-12 border-b border-[#24231F]/15">
          <div className="max-w-2xl space-y-2.5 sm:space-y-3">
            <span className="inline-block text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#394735] font-semibold">
              02 / Food &amp; Coffee Showcase
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl leading-[1.03] text-[#24231F]">
              From Our Kitchen &amp;{' '}
              <span className="italic text-[#795C43]">Espresso Bar</span>
            </h2>
            <p className="text-xs sm:text-base text-[#24231F]/72 max-w-xl leading-relaxed">
              Every photograph below captures real dishes and beverages served at
              Neighbourhood Cafe. Seasonal full menu &amp; pricing can be linked directly at
              launch.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            className="flex gap-2 overflow-x-auto no-scrollbar sm:flex-wrap pb-1 sm:pb-0"
            role="tablist"
            aria-label="Menu Categories"
          >
            {MENU_CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 px-3.5 sm:px-4 py-2 sm:py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.15em] border transition-all duration-300 ${
                    selected
                      ? 'bg-[#263B2B] text-[#F5F0E7] border-[#263B2B]'
                      : 'bg-transparent text-[#24231F]/75 border-[#24231F]/25 hover:border-[#24231F]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 sm:gap-x-8 gap-y-8 sm:gap-y-12 pt-8 sm:pt-14"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col"
              >
                <div
                  className="relative overflow-hidden bg-[#24231F]/5 border border-[#24231F]/15 aspect-[4/3.7] sm:aspect-[4/4.6]"
                  data-cursor="TASTE"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#F5F0E7]/92 backdrop-blur-xs text-[#24231F] text-[10px] uppercase tracking-[0.2em] font-medium">
                    {item.accent}
                  </div>
                </div>

                <div className="pt-5 flex-1 flex flex-col justify-between space-y-2.5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#795C43] font-semibold">
                      {item.categoryLabel}
                    </p>
                    <h3 className="font-serif-display text-2xl sm:text-[1.7rem] text-[#24231F] mt-1 leading-tight group-hover:text-[#394735] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#394735] font-medium tracking-wide mt-1">
                      {item.subtitle}
                    </p>
                  </div>
                  <p className="text-sm text-[#24231F]/72 leading-relaxed pt-1 border-t border-[#24231F]/10">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
