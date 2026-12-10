import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  BRAND_ASSETS,
  SITE_CONFIG,
  STUDIO_SHOWCASE_PHOTOS,
} from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { TiltCard } from './TiltCard';

interface AboutSectionProps {
  onOpenLightbox: (src: string, title: string, subtitle?: string) => void;
  onStartProject: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenLightbox,
  onStartProject,
}) => {
  const [activeStudioIdx, setActiveStudioIdx] = useState(0);
  const activePhoto = STUDIO_SHOWCASE_PHOTOS[activeStudioIdx];

  return (
    <section
      id="about"
      className="relative bg-[#060608] py-24 sm:py-32 border-t border-white/[0.06]"
    >
      {/* Editorial Marquee Ribbon */}
      <div className="mb-16 sm:mb-24 overflow-hidden border-y border-white/[0.06] bg-[#0B0C10] py-3.5">
        <div className="flex w-max animate-marquee items-center gap-10 text-xs font-mono tracking-[0.22em] uppercase text-[#9EA5B2]">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span key={idx} className="flex items-center gap-10 whitespace-nowrap">
              <span className="text-white font-medium">AFAT PRODUCTION</span>
              <span className="text-[#DC1F26]" aria-hidden="true">·</span>
              <span>AI. VISION. CREATIVITY.</span>
              <span className="text-[#D4AF37]" aria-hidden="true">·</span>
              <span>POWAI, MUMBAI</span>
              <span className="text-[#DC1F26]" aria-hidden="true">·</span>
              <span>TURNING IDEAS INTO VISUAL REALITY</span>
              <span className="text-[#D4AF37]" aria-hidden="true">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#DC1F26]">
                About Us
              </p>

              <h2
                className="mt-4 font-display font-bold tracking-[-0.02em] leading-[1.1] text-white"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 3rem)',
                  textWrap: 'balance',
                }}
              >
                Where Artificial Intelligence Meets{' '}
                <span className="gold-metallic-text">Cinema Craft.</span>
              </h2>

              <p className="mt-6 text-[15px] sm:text-base leading-[1.75] text-[#C2C8D4]">
                {SITE_CONFIG.aboutParagraph}
              </p>

              {/* Mission Block — Clean Surface Separation (No Left Accent Bar) */}
              <div className="mt-7 rounded-xl border border-white/[0.08] bg-[#0D0E13] p-6">
                <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#D4AF37]">
                  Our Mission
                </p>
                <p className="mt-2.5 font-display text-lg sm:text-xl font-medium leading-[1.45] text-white">
                  {SITE_CONFIG.missionStatement}
                </p>
              </div>

              {/* Powai Location & Capabilities Metadata */}
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#9EA5B2]">
                <span className="inline-flex items-center gap-2 text-[#E4E7EE]">
                  <MapPin className="h-4 w-4 text-[#DC1F26] shrink-0" />
                  <span>{SITE_CONFIG.locationFull}</span>
                </span>
              </div>
            </div>

            <div className="mt-8 pt-7 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#9EA5B2] leading-relaxed">
                <span className="text-white font-medium">AFAT PRODUCTION</span>
                <span className="mx-2 text-white/25" aria-hidden="true">/</span>
                <span>Advertising &amp; Creative Video Studio</span>
              </div>

              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#DC1F26] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Discuss Your Vision</span>
                <ArrowUpRight className="h-4 w-4 text-[#DC1F26]" />
              </button>
            </div>
          </motion.div>

          {/* Right Interactive Studio Showcase Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col gap-4"
          >
            {/* Primary Active Studio Frame */}
            <TiltCard maxTilt={3.5} className="rounded-xl">
              <div className="group relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#0D0E12] aspect-video">
                <ResilientImage
                  src={activePhoto.image}
                  alt={`AFAT PRODUCTION — ${activePhoto.title}`}
                  loading="eager"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#D4AF37]">
                      Inside AFAT PRODUCTION
                    </p>
                    <h3 className="mt-1 font-display text-lg sm:text-xl font-semibold text-white">
                      {activePhoto.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#CFD4DF]">
                      {activePhoto.caption}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox(
                        activePhoto.image,
                        activePhoto.title,
                        activePhoto.caption
                      )
                    }
                    aria-label={`View ${activePhoto.title} fullscreen`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/20 bg-black/75 text-white hover:border-[#DC1F26] hover:bg-[#DC1F26] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </TiltCard>

            {/* Studio Space Thumbnail Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STUDIO_SHOWCASE_PHOTOS.map((photo, idx) => {
                const isSelected = idx === activeStudioIdx;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActiveStudioIdx(idx)}
                    className={`group relative overflow-hidden rounded-lg border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#DC1F26] ring-1 ring-[#DC1F26]/50'
                        : 'border-white/[0.08] opacity-75 hover:opacity-100 hover:border-white/25'
                    }`}
                  >
                    <div className="aspect-video w-full overflow-hidden bg-[#0E1015]">
                      <ResilientImage
                        src={photo.image}
                        alt={photo.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="bg-[#0C0D11] px-2.5 py-2">
                      <p className="truncate text-[11px] font-medium text-white">
                        {photo.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Full-Width Official Brand Architectural Wall Feature */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mt-14 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0C10]"
        >
          <button
            type="button"
            onClick={() =>
              onOpenLightbox(
                BRAND_ASSETS.logoWallHeader,
                'AFAT PRODUCTION — Official Brand Identity',
                'AI. VISION. CREATIVITY. · Powai, Mumbai'
              )
            }
            className="group relative block w-full overflow-hidden text-left cursor-pointer"
          >
            <ResilientImage
              src={BRAND_ASSETS.logoWallHeader}
              alt="AFAT PRODUCTION — AI. Vision. Creativity. Architectural Brand Wall"
              className="w-full h-auto max-h-[340px] object-contain bg-[#090B0E] transition-transform duration-700 group-hover:scale-[1.015]"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
