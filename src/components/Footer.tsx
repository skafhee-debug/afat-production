import React from 'react';
import {
  RotateCcw,
  MapPin,
  Phone,
  Mail,
  Instagram,
  MessageCircle,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  SITE_CONFIG,
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
} from '../config/siteConfig';

interface FooterProps {
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  const year = new Date().getFullYear();
  const telHref = buildTelUrl();
  const emailHref = buildMailtoUrl();
  const whatsappHref = buildWhatsAppUrl();
  const instagramHref = SITE_CONFIG.contact.instagramUrl;

  return (
    <footer className="bg-[#050507] border-t border-white/[0.08] pt-16 pb-24 md:pb-12">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.07]">
          {/* Official Brand & Contact Column */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="AFAT PRODUCTION — Back to top" className="inline-block">
              <img
                src={BRAND_ASSETS.logoPrimary}
                alt="AFAT PRODUCTION Official Logo"
                referrerPolicy="no-referrer"
                className="h-14 w-auto object-contain"
              />
            </a>
            <p className="mt-4 font-display text-sm font-medium tracking-[0.16em] uppercase text-[#E5E8EF]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-2 max-w-sm text-xs sm:text-sm leading-relaxed text-[#8E96A5]">
              {SITE_CONFIG.category} — {SITE_CONFIG.secondaryTagline}
            </p>

            {/* Official Contact Details */}
            <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-[#A8B0BE]">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#DC1F26] shrink-0" />
                <span>{SITE_CONFIG.locationFull}</span>
              </li>
              <li>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37] shrink-0" />
                  <span>{SITE_CONFIG.contact.phoneNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href={emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#D4AF37] shrink-0" />
                  <span>{SITE_CONFIG.contact.emailAddress}</span>
                </a>
              </li>
              <li>
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#DC1F26] shrink-0" />
                  <span>{SITE_CONFIG.contact.instagramHandle}</span>
                </a>
              </li>
            </ul>

            {/* Direct Social & Messaging Icon Row */}
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp AFAT PRODUCTION"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/12 bg-white/[0.03] text-[#25D366] hover:border-[#25D366]/60 hover:bg-[#128C7E]/25 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={telHref}
                aria-label="Call AFAT PRODUCTION"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/12 bg-white/[0.03] text-[#D4AF37] hover:border-[#D4AF37]/60 hover:bg-white/[0.07] transition-colors"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={emailHref}
                aria-label="Email AFAT PRODUCTION"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/12 bg-white/[0.03] text-[#D4AF37] hover:border-[#D4AF37]/60 hover:bg-white/[0.07] transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow AFAT PRODUCTION on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/12 bg-white/[0.03] text-[#DC1F26] hover:border-[#DC1F26]/70 hover:bg-[#DC1F26]/15 transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs tracking-[0.18em] uppercase text-[#D4AF37]">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#A8B0BE]">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#banners" className="hover:text-white transition-colors">
                  Original Banners
                </a>
              </li>
            </ul>
          </div>

          {/* Core Specialties & Replay Intro */}
          <div className="md:col-span-3 flex flex-col justify-between">
            <div>
              <h3 className="font-mono text-xs tracking-[0.18em] uppercase text-[#D4AF37]">
                Specialties
              </h3>
              <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#8E96A5]">
                <li>AI Video Production in Mumbai</li>
                <li>Advertising Agency in Powai</li>
                <li>Cinematic &amp; Luxury Commercials</li>
                <li>Real Estate Video Production</li>
                <li>Professional Video Editing</li>
              </ul>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-2 rounded-md border border-white/12 bg-white/[0.03] hover:border-[#DC1F26]/70 px-3.5 py-2 text-xs font-medium text-[#CFD4DF] hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#DC1F26]" />
                <span>Replay 3D Intro</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7D8594]">
          <p>
            &copy; {year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-[0.12em]">
            {SITE_CONFIG.brandName} · {SITE_CONFIG.locationShort}
          </p>
        </div>
      </div>
    </footer>
  );
};
