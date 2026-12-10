import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone, Instagram } from 'lucide-react';
import {
  SITE_CONFIG,
  buildTelUrl,
  buildWhatsAppUrl,
} from '../config/siteConfig';

export const FloatingContactBar: React.FC = () => {
  const whatsappHref = buildWhatsAppUrl();
  const telHref = buildTelUrl();
  const instagramHref = SITE_CONFIG.contact.instagramUrl;

  return (
    <>
      {/* Floating Animated WhatsApp Button (Desktop & Tablet) */}
      <motion.a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp AFAT PRODUCTION"
        initial={{ opacity: 0, y: 16, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -3, scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full border border-[#25D366]/45 bg-[#128C7E] hover:bg-[#16A394] px-4 py-3 text-xs font-semibold text-white shadow-[0_14px_34px_rgba(18,140,126,0.45)] transition-colors"
      >
        <span className="relative flex h-5 w-5 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping motion-reduce:animate-none"
          />
          <MessageCircle className="relative h-4 w-4" />
        </span>
        <span>WhatsApp Us</span>
      </motion.a>

      {/* Sticky Mobile Contact Bar: Call, WhatsApp, Instagram */}
      <nav
        aria-label="Quick mobile contact bar"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 grid grid-cols-3 border-t border-white/12 bg-[#08090D]/96 backdrop-blur-md shadow-[0_-8px_24px_rgba(0,0,0,0.65)]"
      >
        <a
          href={telHref}
          className="flex h-14 items-center justify-center gap-1.5 text-xs font-semibold text-white active:bg-white/10"
        >
          <Phone className="h-4 w-4 text-[#D4AF37]" />
          <span>Call</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center gap-1.5 border-x border-white/10 bg-[#128C7E] text-xs font-semibold text-white active:bg-[#16A394]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>

        <a
          href={instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center gap-1.5 text-xs font-semibold text-white active:bg-white/10"
        >
          <Instagram className="h-4 w-4 text-[#DC1F26]" />
          <span>Instagram</span>
        </a>
      </nav>
    </>
  );
};
