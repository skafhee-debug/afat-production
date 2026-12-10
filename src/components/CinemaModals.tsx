import React, { useEffect, useState } from 'react';
import {
  X,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Film,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  PORTFOLIO_ITEMS,
  PortfolioItem,
  SITE_CONFIG,
} from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  image: { src: string; title: string; subtitle?: string } | null;
  onClose: () => void;
}

export const ImageLightboxModal: React.FC<LightboxModalProps> = ({
  image,
  onClose,
}) => {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.title}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-black/94 p-4 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close fullscreen preview"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white hover:border-[#DC1F26] hover:bg-[#DC1F26] transition-colors cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[82vh] max-w-[94vw] flex-col items-center"
      >
        <ResilientImage
          src={image.src}
          alt={image.title}
          loading="eager"
          className="max-h-[75vh] max-w-[92vw] w-auto h-auto rounded-lg border border-white/15 object-contain shadow-2xl"
        />

        <div className="mt-4 text-center max-w-2xl px-4">
          <h3 className="font-display text-base sm:text-lg font-semibold text-white">
            {image.title}
          </h3>
          {image.subtitle && (
            <p className="mt-1 text-xs sm:text-sm text-[#A8B0BE]">{image.subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
};

interface ShowreelModalProps {
  open: boolean;
  initialProject: PortfolioItem | null;
  onClose: () => void;
  onEnquireProject: (projectTitle: string) => void;
}

const SHOWREEL_SLIDES = [
  {
    title: 'AFAT PRODUCTION — Studio Reel',
    category: 'AI Video Production & Advertising',
    image: BRAND_ASSETS.bannerMasterSkyline,
  },
  {
    title: 'Luxury Product Commercial Craft',
    category: 'Product Commercials',
    image: BRAND_ASSETS.posterLuxuryWatch,
  },
  {
    title: 'Fine Dining & Hospitality Films',
    category: 'Restaurants · Luxury · Retail',
    image: BRAND_ASSETS.bannerCreativeConcepts,
  },
  {
    title: 'Fashion, Beauty & Lifestyle Direction',
    category: 'Brand Storytelling',
    image: BRAND_ASSETS.bannerFashionLifestyle,
  },
  {
    title: 'Real Estate & Architectural Spaces',
    category: 'Hotels · Offices · Real Estate',
    image: BRAND_ASSETS.bannerShowcaseSpace,
  },
  {
    title: 'Powai Cinema Production Suite',
    category: 'Color Grading & Post-Production',
    image: BRAND_ASSETS.studioEditingSuite,
  },
];

export const CinemaPlayerModal: React.FC<ShowreelModalProps> = ({
  open,
  initialProject,
  onClose,
  onEnquireProject,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    if (!open) return;
    setIsPlaying(true);
    setSlideIdx(0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, initialProject, onClose]);

  useEffect(() => {
    if (!open || !isPlaying || initialProject) return;
    if (SITE_CONFIG.contact.showreelVideoUrl) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SHOWREEL_SLIDES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [open, isPlaying, initialProject]);

  if (!open) return null;

  const isSingleProject = Boolean(initialProject);
  const videoSrc = isSingleProject
    ? initialProject?.videoUrl || ''
    : SITE_CONFIG.contact.showreelVideoUrl || '';

  const isVertical = isSingleProject && initialProject?.orientation === '9:16';
  const currentSlide = SHOWREEL_SLIDES[slideIdx];
  const activeTitle = isSingleProject
    ? initialProject!.title
    : currentSlide.title;
  const activeCategory = isSingleProject
    ? `${initialProject!.category} · ${initialProject!.orientation}`
    : currentSlide.category;

  const projectIndex = isSingleProject
    ? PORTFOLIO_ITEMS.findIndex((p) => p.id === initialProject?.id)
    : -1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeTitle}
      onClick={onClose}
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/95 p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#090A0E] shadow-2xl"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-3.5">
          <div className="min-w-0">
            <p className="truncate font-mono text-[11px] tracking-[0.16em] uppercase text-[#D4AF37]">
              {activeCategory}
            </p>
            <h3 className="truncate font-display text-base sm:text-lg font-semibold text-white">
              {activeTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cinema player"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white hover:border-[#DC1F26] hover:bg-[#DC1F26] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Video / Animated Motion Preview Stage */}
        <div className="relative flex items-center justify-center bg-[#040406] p-3 sm:p-5">
          {videoSrc ? (
            <video
              src={videoSrc}
              controls
              playsInline
              muted
              className={`max-h-[68vh] rounded-lg bg-black ${
                isVertical ? 'aspect-[9/16] h-[64vh] w-auto' : 'aspect-video w-full'
              }`}
            />
          ) : (
            <div
              className={`relative overflow-hidden rounded-lg border border-white/10 bg-black ${
                isVertical
                  ? 'aspect-[9/16] h-[60vh] sm:h-[64vh] w-auto'
                  : 'aspect-video w-full max-h-[62vh]'
              }`}
            >
              <ResilientImage
                src={
                  isSingleProject
                    ? initialProject!.thumbnail
                    : currentSlide.image
                }
                alt={activeTitle}
                loading="eager"
                className={`h-full w-full object-contain bg-[#050507] ${
                  isPlaying ? 'animate-ken-burns' : ''
                }`}
              />

              {/* Subtle Cinema Scrim & Transparent Slot Note */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#CFD4DF]">
                  <span className="inline-flex items-center gap-1.5">
                    <Film className="h-3.5 w-3.5 text-[#DC1F26]" />
                    <span>
                      {isSingleProject
                        ? `${initialProject!.assetStatus} · HD Studio Showcase`
                        : `Visual Showreel Preview (${slideIdx + 1}/${SHOWREEL_SLIDES.length}) · Silent`}
                    </span>
                  </span>
                  {projectIndex >= 0 && (
                    <span className="text-[#D4AF37]">
                      Frame {String(projectIndex + 1).padStart(2, '0')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] bg-[#0C0D12] px-5 py-4">
          <div className="flex items-center gap-2">
            {!videoSrc && (
              <>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-white/15 bg-white/5 hover:border-white/30 px-3.5 py-2 text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#DC1F26]" />
                      <span>Pause Motion</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#DC1F26]" />
                      <span>Play Motion</span>
                    </>
                  )}
                </button>

                {!isSingleProject && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIdx(
                          (prev) =>
                            (prev - 1 + SHOWREEL_SLIDES.length) %
                            SHOWREEL_SLIDES.length
                        )
                      }
                      aria-label="Previous showreel frame"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white hover:border-[#DC1F26] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIdx((prev) => (prev + 1) % SHOWREEL_SLIDES.length)
                      }
                      aria-label="Next showreel frame"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white hover:border-[#DC1F26] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onEnquireProject(activeTitle);
            }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#DC1F26] hover:bg-[#EF2B33] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            <span>Request Similar Production</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
