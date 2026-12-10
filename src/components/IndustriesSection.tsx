import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES_LIST } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { TiltCard } from './TiltCard';

interface IndustriesSectionProps {
  onEnquireIndustry: (industryName: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({
  onEnquireIndustry,
}) => {
  return (
    <section
      id="industries"
      className="relative bg-[#060608] py-24 sm:py-32 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#DC1F26]">
              Industries We Serve
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-[-0.02em] leading-[1.08] text-white"
              style={{
                fontSize: 'clamp(1.85rem, 3.3vw, 3.1rem)',
                textWrap: 'balance',
              }}
            >
              Visual Storytelling Tailored to{' '}
              <span className="gold-metallic-text">Your Sector.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#A8B0BE]">
            From luxury real estate developments and fine dining restaurants to ambitious startups and local Mumbai enterprises — every industry receives a distinct cinematic language.
          </p>
        </motion.div>

        {/* 11 Industry Visual Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {INDUSTRIES_LIST.map((industry, idx) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.5,
                delay: (idx % 4) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}
            >
              <TiltCard maxTilt={5} className="h-full rounded-xl">
                <article className="group relative flex h-full min-h-[270px] flex-col justify-end overflow-hidden rounded-xl border border-white/[0.09] bg-[#0D0F14] transition-colors duration-300 hover:border-white/25">
                  <ResilientImage
                    src={industry.image}
                    alt={`${industry.name} Video Advertising — AFAT PRODUCTION`}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Measured Contrast Scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#060608]/95 via-[#060608]/65 to-[#060608]/20"
                  />

                  <div className="relative z-10 p-5 sm:p-6">
                    <span className="font-mono text-[11px] tracking-[0.16em] text-[#D4AF37] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-white">
                      {industry.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#CFD4DF]">
                      {industry.focus}
                    </p>

                    <button
                      type="button"
                      onClick={() => onEnquireIndustry(industry.name)}
                      className="mt-4 inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-white hover:text-[#DC1F26] transition-colors cursor-pointer"
                    >
                      <span>Enquire for {industry.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#DC1F26]" />
                    </button>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
