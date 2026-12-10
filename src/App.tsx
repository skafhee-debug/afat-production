import { useCallback, useEffect, useState } from 'react';
import { PortfolioItem } from './config/siteConfig';
import { CinematicIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { BannerGallery } from './components/BannerGallery';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { IndustriesSection } from './components/IndustriesSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingContactBar } from './components/FloatingContactBar';
import {
  CinemaPlayerModal,
  ImageLightboxModal,
} from './components/CinemaModals';

const INTRO_SESSION_KEY = 'afat_production_intro_seen_v1';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const [showreelOpen, setShowreelOpen] = useState(false);
  const [activePortfolioItem, setActivePortfolioItem] =
    useState<PortfolioItem | null>(null);

  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedNote, setPreselectedNote] = useState('');
  const [contactFocusTrigger, setContactFocusTrigger] = useState(0);

  // Sync canonical URL & og:url dynamically on client for SEO accuracy
  useEffect(() => {
    try {
      const canonicalUrl = window.location.origin + window.location.pathname;
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonicalUrl;

      let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
      if (!ogUrl) {
        ogUrl = document.createElement('meta');
        ogUrl.setAttribute('property', 'og:url');
        document.head.appendChild(ogUrl);
      }
      ogUrl.content = canonicalUrl;
    } catch {
      // Ignore in restricted environments
    }
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Ignore storage failures
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowIntro(true);
  }, []);

  const scrollToContact = useCallback(
    (service?: string, note?: string) => {
      if (service) setPreselectedService(service);
      if (note) setPreselectedNote(note);
      setContactFocusTrigger((n) => n + 1);
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    []
  );

  const handleOpenLightbox = useCallback(
    (src: string, title: string, subtitle?: string) => {
      setLightboxImage({ src, title, subtitle });
    },
    []
  );

  const handleWatchShowreel = useCallback(() => {
    setActivePortfolioItem(null);
    setShowreelOpen(true);
  }, []);

  const handleSelectProject = useCallback((item: PortfolioItem) => {
    setActivePortfolioItem(item);
    setShowreelOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#060608] text-[#F5F5F7]">
      {/* Skippable Once-Per-Session Cinematic 3D Logo Intro */}
      <CinematicIntro visible={showIntro} onComplete={handleIntroComplete} />

      {/* Sticky Transparent Luxury Navigation Bar */}
      <Navbar onNavigateContact={() => scrollToContact()} />

      {/* Main Semantically Crawlable Content */}
      <main>
        <HeroSection
          onStartProject={() => scrollToContact()}
          onWatchShowreel={handleWatchShowreel}
          onGetFreeQuote={() =>
            scrollToContact(
              undefined,
              'I would like to request a free quote for a commercial video production project.'
            )
          }
        />

        <AboutSection
          onOpenLightbox={handleOpenLightbox}
          onStartProject={() => scrollToContact()}
        />

        <BannerGallery onOpenLightbox={handleOpenLightbox} />

        <ServicesSection
          onEnquireService={(serviceTitle) =>
            scrollToContact(
              serviceTitle,
              `Interested in ${serviceTitle} for our brand.`
            )
          }
        />

        <PortfolioSection
          onSelectProject={handleSelectProject}
          onWatchShowreel={handleWatchShowreel}
        />

        <IndustriesSection
          onEnquireIndustry={(industryName) =>
            scrollToContact(
              undefined,
              `Looking for cinematic advertising & AI video production tailored for the ${industryName} industry.`
            )
          }
        />

        <ProcessSection />

        <WhyChooseSection onOpenLightbox={handleOpenLightbox} />

        <ContactSection
          preselectedService={preselectedService}
          preselectedNote={preselectedNote}
          focusTrigger={contactFocusTrigger}
        />
      </main>

      <Footer onReplayIntro={handleReplayIntro} />

      {/* Floating Animated WhatsApp Button + Mobile Sticky Contact Bar */}
      <FloatingContactBar />

      {/* Fullscreen Lightbox for Uncropped Banners & Studio Photos */}
      <ImageLightboxModal
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />

      {/* Fullscreen Cinema Showreel & Portfolio Preview Modal */}
      <CinemaPlayerModal
        open={showreelOpen}
        initialProject={activePortfolioItem}
        onClose={() => setShowreelOpen(false)}
        onEnquireProject={(projectTitle) =>
          scrollToContact(
            undefined,
            `Interested in a production similar to "${projectTitle}".`
          )
        }
      />
    </div>
  );
}
