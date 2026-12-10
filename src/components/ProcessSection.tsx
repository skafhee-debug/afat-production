import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PRODUCTION_PROCESS } from '../config/siteConfig';

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
      className="relative bg-[#090A0E] py-24 sm:py-32 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#D4AF37]">
            Our Production Process
          </p>
          <h2
            className="mt-3 font-display font-bold tracking-[-0.02em] leading-[1.08] text-white"
            style={{
              fontSize: 'clamp(1.85rem, 3.3vw, 3.1rem)',
              textWrap: 'balance',
            }}
          >
            From First Concept to{' '}
            <span className="metallic-text">Final Master Cut.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A8B0BE]">
            A disciplined six-stage studio workflow engineered for creative precision, clarity, and reliable delivery.
          </p>
        </motion.div>

        {/* Interactive Progress Rail */}
        <div className="mt-12 hidden lg:block">
          <div className="relative h-[2px] w-full bg-white/[0.09]">
            <motion.div
              className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[#DC1F26] via-[#D4AF37] to-[#DC1F26]"
              animate={{
                width: `${((activeStep + 1) / PRODUCTION_PROCESS.length) * 100}%`,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* 6 Animated Scroll-Triggered Timeline Stages */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTION_PROCESS.map((stage, idx) => {
            const isSelected = activeStep === idx;

            return (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setActiveStep(idx)}
                onClick={() => setActiveStep(idx)}
                className={`group relative rounded-xl border p-6 sm:p-7 transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'border-[#DC1F26]/70 bg-[#12141B] shadow-[0_18px_45px_rgba(0,0,0,0.5)]'
                    : 'border-white/[0.08] bg-[#0D0F14] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-2xl font-semibold tracking-tight tabular-nums transition-colors ${
                      isSelected ? 'text-[#DC1F26]' : 'text-[#D4AF37]/80'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#88909E]">
                    Stage {idx + 1} of 6
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {stage.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.7] text-[#A8B0BE]">
                  {stage.summary}
                </p>

                <div className="mt-6 pt-4 border-t border-white/[0.07] text-xs text-[#C8CDD5]">
                  <span className="text-[#88909E]">Output: </span>
                  <span className="font-medium text-white">{stage.deliverable}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
