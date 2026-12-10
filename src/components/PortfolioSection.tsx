import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Film, Smartphone, Monitor } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { TiltCard } from './TiltCard';

interface PortfolioSectionProps {
  onSelectProject: (item: PortfolioItem) => void;
  onWatchShowreel: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectProject,
  onWatchShowreel,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [orientationFilter, setOrientationFilter] = useState<'all' | '16:9' | '9:16'>('all');

  const filteredItems = PORTFOLIO_ITEMS.filter((item) => {
    const matchesCat =
      selectedCategory === 'All' || item.category === selectedCategory;
    const matchesOrientation =
      orientationFilter === 'all' || item.orientation === orientationFilter;
    return matchesCat && matchesOrientation;
  });

  return (
    <section
      id="portfolio"
      className="relative bg-[#090A0E] py-24 sm:py-32 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#D4AF37]">
              Portfolio &amp; Showreel
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-[-0.02em] leading-[1.06] text-white"
              style={{
                fontSize: 'clamp(1.95rem, 3.5vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              OUR WORK. <span className="metallic-text">OUR CREATIVITY.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#A8B0BE]">
              Featuring our official AFAT PRODUCTION campaign visuals and studio showcases across 16:9 widescreen commercials and 9:16 vertical social formats. Click any piece for fullscreen playback preview.
            </p>
          </div>

          <button
            type="button"
            onClick={onWatchShowreel}
            className="inline-flex min-h-[46px] items-center gap-2.5 self-start lg:self-auto rounded-md border border-white/20 bg-[#12141B] hover:border-[#DC1F26] hover:bg-[#DC1F26] px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Launch Studio Showreel</span>
          </button>
        </div>

        {/* Category Filter Tabs + Format Orientation Switch */}
        <div className="mt-10 flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-y border-white/[0.07] py-4">
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#DC1F26] text-white'
                      : 'bg-transparent text-[#A8B0BE] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Filter by video aspect ratio"
            className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0D0F14] p-1 self-start xl:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => setOrientationFilter('all')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                orientationFilter === 'all'
                  ? 'bg-white text-[#060608]'
                  : 'text-[#A8B0BE] hover:text-white'
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              <span>All Formats</span>
            </button>
            <button
              type="button"
              onClick={() => setOrientationFilter('16:9')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                orientationFilter === '16:9'
                  ? 'bg-white text-[#060608]'
                  : 'text-[#A8B0BE] hover:text-white'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>16:9</span>
            </button>
            <button
              type="button"
              onClick={() => setOrientationFilter('9:16')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                orientationFilter === '9:16'
                  ? 'bg-white text-[#060608]'
                  : 'text-[#A8B0BE] hover:text-white'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>9:16</span>
            </button>
          </div>
        </div>

        {/* Portfolio Grid Supporting Both 16:9 Widescreen and 9:16 Vertical Cards */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 rounded-xl border border-white/[0.08] bg-[#0D0F14] p-12 text-center">
            <p className="text-base font-medium text-white">
              No projects match this combination of category and aspect ratio.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setOrientationFilter('all');
              }}
              className="mt-4 inline-flex items-center rounded-md bg-[#DC1F26] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EF2B33] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {filteredItems.map((item, idx) => {
              const isVertical = item.orientation === '9:16';

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.5,
                    delay: (idx % 3) * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <TiltCard maxTilt={4.5} className="rounded-xl">
                    <article
                      onClick={() => onSelectProject(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectProject(item);
                        }
                      }}
                      className="group overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D0F14] transition-colors duration-300 hover:border-white/25 cursor-pointer"
                    >
                      {/* Media Stage preserving 9:16 or 16:9 natural frame */}
                      <div
                        className={`relative w-full overflow-hidden bg-[#050507] ${
                          isVertical ? 'aspect-[9/14]' : 'aspect-video'
                        }`}
                      >
                        <ResilientImage
                          src={item.thumbnail}
                          alt={`${item.title} — ${item.category}`}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        {/* Subtle hover dark veil + centered cinema play affordance */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/15 transition-opacity duration-300 group-hover:via-black/35"
                        />

                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/70 text-white shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:border-[#DC1F26] group-hover:bg-[#DC1F26]">
                            <Play className="h-5 w-5 fill-current ml-0.5" />
                          </span>
                        </div>

                        {/* Unboxed bottom caption bar */}
                        <div className="absolute inset-x-0 bottom-0 p-5">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-[#D4AF37]">
                            <span>{item.category}</span>
                            <span aria-hidden="true" className="text-white/35">·</span>
                            <span className="text-white/80">{item.orientation}</span>
                            <span aria-hidden="true" className="text-white/35">·</span>
                            <span className="text-[#C8CDD5]">
                              {item.videoUrl ? 'HD Video' : 'Visual Preview / Video Slot'}
                            </span>
                          </div>
                          <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-white">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      {/* Transparent Asset Metadata Footer */}
                      <div className="px-5 py-4 border-t border-white/[0.06]">
                        <p className="text-xs sm:text-[13px] leading-relaxed text-[#A8B0BE]">
                          {item.description}
                        </p>
                        <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-[#88909E]">
                          <span>{item.assetStatus}</span>
                          <span className="text-[#DC1F26] font-medium group-hover:underline">
                            Open Preview →
                          </span>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
