import React from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Film,
  Package,
  Building2,
  UtensilsCrossed,
  Gem,
  Hotel,
  Dumbbell,
  ShoppingBag,
  Scissors,
  Smartphone,
  CalendarDays,
  Compass,
  BookOpen,
  Megaphone,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES_LIST, ServiceItem } from '../config/siteConfig';
import { TiltCard } from './TiltCard';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

const ICON_MAP: Record<ServiceItem['icon'], React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  film: Film,
  package: Package,
  building: Building2,
  utensils: UtensilsCrossed,
  gem: Gem,
  hotel: Hotel,
  dumbbell: Dumbbell,
  'shopping-bag': ShoppingBag,
  scissors: Scissors,
  smartphone: Smartphone,
  calendar: CalendarDays,
  compass: Compass,
  'book-open': BookOpen,
  megaphone: Megaphone,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onEnquireService,
}) => {
  return (
    <section
      id="services"
      className="relative bg-[#060608] py-24 sm:py-32 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#DC1F26]">
              Our Services
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-[-0.02em] leading-[1.08] text-white"
              style={{
                fontSize: 'clamp(1.85rem, 3.3vw, 3.1rem)',
                textWrap: 'balance',
              }}
            >
              End-to-End Advertising &amp;{' '}
              <span className="metallic-text">AI Video Production.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#A8B0BE]">
            Fifteen specialized production disciplines — uniting AI cinematography, commercial direction, and studio post-production for brands in Mumbai and across India.
          </p>
        </motion.div>

        {/* Interactive 3D Service Cards Grid (All 15 Services) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.map((service, idx) => {
            const IconComponent = ICON_MAP[service.icon];
            const isFeatured = idx === 0;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={isFeatured ? 'md:col-span-2 lg:col-span-1' : ''}
              >
                <TiltCard maxTilt={5.5} className="h-full rounded-xl">
                  <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D0F14] transition-colors duration-300 hover:border-white/[0.22]">
                    {/* Cinematic Image Header */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090C]">
                      <ResilientImage
                        src={service.image}
                        alt={`${service.title} — AFAT PRODUCTION`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0F14] via-[#0D0F14]/35 to-transparent"
                      />

                      {/* Clean Index & Animated Icon Overlay */}
                      <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between">
                        <span className="font-mono text-xs font-medium tracking-[0.14em] text-white/80 tabular-nums drop-shadow">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/75 text-[#D4AF37] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:border-[#DC1F26]/70 group-hover:text-white">
                          <IconComponent className="h-4 w-4" />
                        </span>
                      </div>
                    </div>

                    {/* Service Body */}
                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <p className="text-xs font-medium tracking-[0.06em] text-[#D4AF37]">
                          {service.shortTag}
                        </p>
                        <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.01em] text-white">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-sm leading-[1.68] text-[#A8B0BE]">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/[0.07]">
                        <button
                          type="button"
                          onClick={() => onEnquireService(service.title)}
                          className="inline-flex w-full min-h-[42px] items-center justify-between rounded-md border border-white/12 bg-white/[0.03] px-4 py-2 text-xs sm:text-[13px] font-semibold text-white transition-all duration-200 hover:border-[#DC1F26] hover:bg-[#DC1F26] cursor-pointer"
                        >
                          <span>Enquire Now</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
