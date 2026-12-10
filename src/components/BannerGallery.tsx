import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { ORIGINAL_BANNERS, BannerAsset } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface BannerGalleryProps {
  onOpenLightbox: (src: string, title: string, subtitle?: string) => void;
}

type FormatFilter = 'all' | 'widescreen' | 'posters';

export const BannerGallery: React.FC<BannerGalleryProps> = ({
  onOpenLightbox,
}) => {
  const [filter, setFilter] = useState<FormatFilter>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  const banners: BannerAsset[] = ORIGINAL_BANNERS.filter((b) => {
    if (filter === 'widescreen') return b.format === '16:9 Widescreen';
    if (filter === 'posters') return b.format !== '16:9 Widescreen';
    return true;
  });

  const safeIndex = activeIndex >= banners.length ? 0 : activeIndex;
  const activeBanner = banners[safeIndex];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + banners.length) % banners.length);
  }, [banners.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % banners.length);
  }, [banners.length]);

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null) return;
    if (touchDeltaX.current > 45) {
      handlePrev();
    } else if (touchDeltaX.current < -45) {
      handleNext();
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  const getCircularOffset = (index: number) => {
    let diff = index - safeIndex;
    const half = Math.floor(banners.length / 2);
    if (diff > half) diff -= banners.length;
    if (diff < -half) diff += banners.length;
    return diff;
  };

  return (
    <section
      id="banners"
      className="relative overflow-hidden bg-[#090A0E] py-24 sm:py-32 border-t border-white/[0.06]"
    >
      {/* Subtle Studio Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[780px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(220,31,38,0.28) 0%, rgba(212,175,55,0.12) 48%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#D4AF37]">
              Official Brand Showcase
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-[-0.02em] leading-[1.08] text-white"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 3rem)',
                textWrap: 'balance',
              }}
            >
              Original Business Banners &amp; Posters
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#A8B0BE]">
              Swipe or explore our official AFAT PRODUCTION campaign banners in 3D depth. Every asset is displayed in its full uncropped proportions — click any frame for a fullscreen preview.
            </p>
          </div>

          {/* Interactive Format Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter official banners by format"
            className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0D0F14] p-1 self-start md:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All Assets' },
                { id: 'widescreen', label: '16:9 Banners' },
                { id: 'posters', label: 'Vertical & Square' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#DC1F26] text-white'
                    : 'text-[#A8B0BE] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Perspective Horizontal Coverflow Stage */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="relative mt-12 h-[400px] sm:h-[470px] md:h-[520px] w-full select-none"
          style={{ perspective: '1500px' }}
        >
          <div className="relative h-full w-full flex items-center justify-center">
            {banners.map((banner, idx) => {
              const offset = getCircularOffset(idx);
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2;

              if (!isVisible) return null;

              const isCenter = offset === 0;
              const isPortrait = banner.format === '9:16 Vertical Poster';
              const isSquare = banner.format === '1:1 Square Poster';

              const translateX = offset * (isCenter ? 0 : 285);
              const translateZ = isCenter ? 0 : absOffset === 1 ? -170 : -320;
              const rotateY = offset * -24;
              const scale = isCenter ? 1 : absOffset === 1 ? 0.8 : 0.64;
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.52 : 0.2;
              const zIndex = 30 - absOffset * 10;

              return (
                <motion.div
                  key={banner.id}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY,
                    scale,
                    opacity,
                  }}
                  transition={{
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    zIndex,
                    transformStyle: 'preserve-3d',
                  }}
                  onClick={() => {
                    if (isCenter) {
                      onOpenLightbox(banner.image, banner.title, banner.subtitle);
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                  className={`absolute flex items-center justify-center rounded-xl border bg-[#060608] overflow-hidden cursor-pointer shadow-[0_30px_70px_rgba(0,0,0,0.75)] transition-colors ${
                    isCenter
                      ? 'border-white/25 hover:border-[#DC1F26]/80'
                      : 'border-white/10'
                  } ${
                    isPortrait
                      ? 'h-[370px] sm:h-[440px] md:h-[490px] w-auto max-w-[82vw]'
                      : isSquare
                      ? 'h-[330px] sm:h-[410px] md:h-[450px] aspect-square max-w-[86vw]'
                      : 'w-[90vw] sm:w-[620px] md:w-[760px] lg:w-[820px] aspect-video'
                  }`}
                >
                  {/* Full uncropped original artwork (object-contain prevents any text cropping or stretching) */}
                  <ResilientImage
                    src={banner.image}
                    alt={`${banner.title} — ${banner.subtitle}`}
                    loading={isCenter ? 'eager' : 'lazy'}
                    className="h-full w-full object-contain bg-[#050507]"
                  />

                  {isCenter && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenLightbox(banner.image, banner.title, banner.subtitle);
                      }}
                      aria-label={`Open ${banner.title} fullscreen`}
                      className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/80 px-3 py-1.5 text-xs font-medium text-white hover:border-[#DC1F26] hover:bg-[#DC1F26] transition-colors cursor-pointer"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Fullscreen</span>
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Left / Right Navigation Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous banner"
            className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 z-40 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/15 bg-[#0A0B0F]/90 text-white hover:border-[#DC1F26] hover:bg-[#DC1F26] transition-colors cursor-pointer shadow-xl"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next banner"
            className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 z-40 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/15 bg-[#0A0B0F]/90 text-white hover:border-[#DC1F26] hover:bg-[#DC1F26] transition-colors cursor-pointer shadow-xl"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Active Banner Caption & Counter */}
        {activeBanner && (
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#9EA5B2] tabular-nums">
                <span className="text-[#D4AF37]">
                  {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(banners.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeBanner.format}</span>
              </div>
              <h3 className="mt-1.5 font-display text-lg sm:text-xl font-semibold text-white">
                {activeBanner.title}
              </h3>
              <p className="mt-0.5 text-sm text-[#A8B0BE]">
                {activeBanner.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {banners.map((b, idx) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View banner ${idx + 1}: ${b.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === safeIndex
                      ? 'w-7 bg-[#DC1F26]'
                      : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
