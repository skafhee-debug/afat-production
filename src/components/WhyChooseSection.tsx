import React from 'react';
import { motion } from 'motion/react';
import { Check, Maximize2 } from 'lucide-react';
import { BRAND_ASSETS, WHY_CHOOSE_ITEMS } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface WhyChooseSectionProps {
  onOpenLightbox: (src: string, title: string, subtitle?: string) => void;
}

export const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({
  onOpenLightbox,
}) => {
  return (
    <section
      id="why-choose"
      className="relative bg-[#060608] py-24 sm:py-32 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Statement + Real Studio Exteriors */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#DC1F26]">
              Why Choose AFAT PRODUCTION
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-[-0.02em] leading-[1.08] text-white"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 3rem)',
                textWrap: 'balance',
              }}
            >
              Built for Modern Brands That Demand{' '}
              <span className="gold-metallic-text">Cinematic Distinction.</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base leading-[1.72] text-[#A8B0BE]">
              We unite AI-accelerated creative possibilities with grounded filmmaking discipline — delivering commercial visuals that stand apart on every screen.
            </p>

            {/* Real Powai Studio Storefront Visuals */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    BRAND_ASSETS.studioWideStreet,
                    'AFAT PRODUCTION — Studio Exterior',
                    'Lighting rigs, cinema cameras, and editing bay — Powai, Mumbai'
                  )
                }
                className="group relative overflow-hidden rounded-xl border border-white/[0.09] aspect-video text-left cursor-pointer"
              >
                <ResilientImage
                  src={BRAND_ASSETS.studioWideStreet}
                  alt="AFAT PRODUCTION Glass-Front Studio Exterior"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-medium text-white">
                  Studio Floor View
                </span>
                <Maximize2 className="absolute top-3 right-3 h-4 w-4 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    BRAND_ASSETS.studioPowaiLane,
                    'AFAT PRODUCTION — Powai, Mumbai',
                    'Advertising & Creative Video Production Studio'
                  )
                }
                className="group relative overflow-hidden rounded-xl border border-white/[0.09] aspect-video text-left cursor-pointer"
              >
                <ResilientImage
                  src={BRAND_ASSETS.studioPowaiLane}
                  alt="AFAT PRODUCTION Powai Mumbai Studio Front"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-medium text-white">
                  Powai, Mumbai Presence
                </span>
                <Maximize2 className="absolute top-3 right-3 h-4 w-4 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </motion.div>

          {/* Right 6 Authentic Pillars (Zero Fake Metrics / Zero Invented Claims) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-xl border border-white/[0.08] bg-[#0D0F14] p-6 transition-colors duration-300 hover:border-white/20"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#D4AF37] tabular-nums">
                    {item.number}
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#DC1F26]/12 text-[#DC1F26]">
                    <Check className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.68] text-[#A8B0BE]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
