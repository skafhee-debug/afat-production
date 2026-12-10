import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, SITE_CONFIG } from '../config/siteConfig';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onNavigateContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Observe major sections for active underline tracking
    const sectionIds = SITE_CONFIG.navLinks.map((l) => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveHash(href);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#060608]/95 border-b border-white/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.6)]'
          : 'bg-gradient-to-b from-[#060608]/90 via-[#060608]/45 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-[74px] max-w-[1380px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Original AFAT PRODUCTION Logo */}
        <a
          href="#home"
          onClick={() => handleLinkClick('#home')}
          aria-label="AFAT PRODUCTION — Home"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC1F26] rounded"
        >
          <img
            src={BRAND_ASSETS.logoPrimary}
            alt="AFAT PRODUCTION"
            referrerPolicy="no-referrer"
            className="h-11 sm:h-12 w-auto object-contain select-none"
          />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {SITE_CONFIG.navLinks.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`relative py-1 text-[13px] font-medium tracking-[0.02em] transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#B5BCC8] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#DC1F26] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA Button + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticButton
            onClick={onNavigateContact}
            className="hidden sm:inline-flex px-5 py-2.5 text-xs sm:text-[13px] font-semibold tracking-[0.04em] text-white bg-[#DC1F26] hover:bg-[#EF2B33] rounded-md shadow-[0_8px_24px_rgba(220,31,38,0.32)] transition-colors"
          >
            Let&apos;s Talk
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-[#0E1015] text-white hover:border-[#DC1F26]/70 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#08090C]/98 px-5 py-5 shadow-2xl">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`flex min-h-[44px] items-center justify-between border-b border-white/[0.06] text-sm font-medium transition-colors ${
                  activeHash === link.href
                    ? 'text-white'
                    : 'text-[#B5BCC8] hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                {activeHash === link.href && (
                  <span className="h-[2px] w-5 bg-[#DC1F26]" aria-hidden="true" />
                )}
              </a>
            ))}
          </nav>

          <div className="mt-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateContact();
              }}
              className="w-full min-h-[46px] rounded-md bg-[#DC1F26] hover:bg-[#EF2B33] px-5 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Let&apos;s Talk
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
