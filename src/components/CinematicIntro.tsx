import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_ASSETS, SITE_CONFIG } from '../config/siteConfig';

interface CinematicIntroProps {
  visible: boolean;
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  visible,
  onComplete,
}) => {
  const [stage, setStage] = useState<'reveal' | 'tagline' | 'exit'>('reveal');

  useEffect(() => {
    if (!visible) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      const quickTimer = window.setTimeout(() => onComplete(), 900);
      return () => window.clearTimeout(quickTimer);
    }

    setStage('reveal');
    const t1 = window.setTimeout(() => setStage('tagline'), 950);
    const t2 = window.setTimeout(() => setStage('exit'), 2750);
    const t3 = window.setTimeout(() => onComplete(), 3350);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === 'exit' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#030304]"
          role="dialog"
          aria-modal="true"
          aria-label="AFAT PRODUCTION Cinematic Introduction"
        >
          {/* Cinematic top & bottom letterbox bars */}
          <motion.div
            initial={{ scaleY: 1 }}
            animate={{ scaleY: stage === 'exit' ? 0 : 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute top-0 left-0 right-0 h-10 sm:h-14 origin-top bg-black border-b border-white/[0.06]"
          />
          <motion.div
            initial={{ scaleY: 1 }}
            animate={{ scaleY: stage === 'exit' ? 0 : 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 sm:h-14 origin-bottom bg-black border-t border-white/[0.06]"
          />

          {/* Subtle ambient radial studio lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle 540px at 50% 48%, rgba(220,31,38,0.16), rgba(212,175,55,0.06) 42%, transparent 72%)',
            }}
          />

          {/* Moving anamorphic light streak */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1.15, 0.4], opacity: [0, 0.9, 0] }}
            transition={{ duration: 2.1, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute top-1/2 left-0 right-0 h-[1.5px] -translate-y-1/2"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(200,205,213,0.4) 22%, rgba(220,31,38,0.95) 50%, rgba(212,175,55,0.6) 78%, transparent 100%)',
              boxShadow: '0 0 28px rgba(220,31,38,0.65)',
            }}
          />

          {/* 3D Perspective Logo Stage */}
          <div
            className="relative flex flex-col items-center px-6"
            style={{ perspective: '1200px' }}
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.84,
                rotateX: 16,
                y: 18,
              }}
              animate={{
                opacity: 1,
                scale: stage === 'exit' ? 1.08 : 1,
                rotateX: 0,
                y: 0,
              }}
              transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-xl"
            >
              {/* Original untouched AFAT PRODUCTION logo */}
              <img
                src={BRAND_ASSETS.logoPrimary}
                alt="AFAT PRODUCTION Official Logo"
                referrerPolicy="no-referrer"
                className="w-[260px] sm:w-[360px] md:w-[440px] h-auto object-contain select-none"
              />

              {/* Metallic reflection streak sweeping across logo */}
              <div
                aria-hidden="true"
                className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3"
                style={{
                  background:
                    'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.22) 45%, rgba(212,175,55,0.28) 55%, transparent 100%)',
                  mixBlendMode: 'screen',
                }}
              />
            </motion.div>

            {/* Tagline & Brand Identity Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 12, letterSpacing: '0.42em' }}
              animate={{
                opacity: stage === 'reveal' ? 0 : 1,
                y: stage === 'reveal' ? 12 : 0,
                letterSpacing: '0.28em',
              }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-center"
            >
              <p className="font-display text-xs sm:text-sm font-medium uppercase text-[#E6E8EE]">
                {SITE_CONFIG.tagline}
              </p>
              <p className="mt-2 font-mono text-[11px] tracking-[0.22em] text-[#9EA5B2]">
                {SITE_CONFIG.locationShort}
              </p>
            </motion.div>
          </div>

          {/* Skip Intro Button */}
          <button
            type="button"
            onClick={onComplete}
            className="absolute bottom-14 sm:bottom-16 right-6 sm:right-10 z-10 px-4 py-2 text-xs font-medium tracking-[0.16em] uppercase text-white/75 hover:text-white border border-white/15 hover:border-[#DC1F26]/70 rounded-md bg-black/75 transition-colors cursor-pointer whitespace-nowrap"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
