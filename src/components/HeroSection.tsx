import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play, FileText, ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { HeroCinema3D } from './HeroCinema3D';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onStartProject: () => void;
  onWatchShowreel: () => void;
  onGetFreeQuote: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartProject,
  onWatchShowreel,
  onGetFreeQuote,
}) => {
  const [spotlight, setSpotlight] = useState({ x: 35, y: 45 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#060608] pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Interactive Three.js 3D Cinema Camera & Floating Film Strips */}
      <HeroCinema3D />

      {/* Subtle Mouse-Follow Studio Ambient Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle 540px at ${spotlight.x}% ${spotlight.y}%, rgba(220,31,38,0.11), rgba(212,175,55,0.04) 45%, transparent 72%)`,
        }}
      />

      {/* Measured Dark Left Scrim for WCAG AA Contrast over 3D Stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060608]/95 via-[#060608]/72 to-[#060608]/25 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#060608] to-transparent"
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          {/* Clean Unboxed Brand & Location Kicker (Zero-Pill Discipline) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#C8CDD5]"
          >
            <span className="text-[#DC1F26] font-semibold">{SITE_CONFIG.brandName}</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>{SITE_CONFIG.tagline}</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-[#D4AF37]">{SITE_CONFIG.locationShort}</span>
          </motion.div>

          {/* Main Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-display font-bold tracking-[-0.025em] leading-[1.05] text-white"
            style={{
              fontSize: 'clamp(2.35rem, 4.6vw, 4.35rem)',
              textWrap: 'balance',
            }}
          >
            WE TURN IDEAS INTO{' '}
            <span className="metallic-text">VISUAL REALITY.</span>
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base sm:text-lg leading-[1.68] text-[#C2C8D4]"
          >
            {SITE_CONFIG.heroSubtitle}
          </motion.p>

          {/* Three Requested Primary & Secondary CTAs with Clear Visual Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <MagneticButton
              onClick={onStartProject}
              className="min-h-[48px] gap-2.5 rounded-md bg-[#DC1F26] hover:bg-[#EF2B33] px-6 py-3 text-sm font-semibold tracking-[0.02em] text-white shadow-[0_12px_32px_rgba(220,31,38,0.34)] transition-colors"
            >
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              onClick={onWatchShowreel}
              className="min-h-[48px] gap-2.5 rounded-md border border-white/20 bg-[#101218]/90 hover:border-[#D4AF37]/70 hover:bg-[#171922] px-6 py-3 text-sm font-semibold tracking-[0.02em] text-white transition-colors"
            >
              <Play className="h-4 w-4 text-[#DC1F26] fill-[#DC1F26]" />
              <span>Watch Our Showreel</span>
            </MagneticButton>

            <MagneticButton
              onClick={onGetFreeQuote}
              className="min-h-[48px] gap-2 rounded-md border border-white/10 hover:border-white/30 bg-transparent px-5 py-3 text-sm font-medium text-[#D5DAE3] hover:text-white transition-colors"
            >
              <FileText className="h-4 w-4 text-[#D4AF37]" />
              <span>Get a Free Quote</span>
            </MagneticButton>
          </motion.div>

          {/* Subtle Editorial Capabilities Strip (Unboxed Typography) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.36 }}
            className="mt-12 pt-7 border-t border-white/[0.08] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-[#9EA5B2]"
          >
            <span>AI Video Production</span>
            <span aria-hidden="true" className="text-[#DC1F26]">/</span>
            <span>Cinematic Commercials</span>
            <span aria-hidden="true" className="text-[#DC1F26]">/</span>
            <span>Luxury &amp; Real Estate Films</span>
            <span aria-hidden="true" className="text-[#DC1F26]">/</span>
            <span>Creative Direction</span>
          </motion.div>
        </div>
      </div>

      {/* Scroll Cue */}
      <a
        href="#about"
        aria-label="Scroll to About AFAT PRODUCTION"
        className="hidden md:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1.5 text-[11px] font-mono tracking-[0.2em] uppercase text-[#8D95A5] hover:text-white transition-colors"
      >
        <span>Explore Studio</span>
        <ChevronDown className="h-4 w-4 text-[#DC1F26]" />
      </a>
    </section>
  );
};
