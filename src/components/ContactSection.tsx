import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  MessageCircle,
  Phone,
  Mail,
  Instagram,
  MapPin,
  Copy,
  Check,
  Send,
  FileText,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  SERVICES_LIST,
  SITE_CONFIG,
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  preselectedService: string;
  preselectedNote: string;
  focusTrigger: number;
}

interface FormState {
  fullName: string;
  businessName: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  details: string;
}

function triggerExternalLink(url: string, newTab: boolean): void {
  const link = document.createElement('a');
  link.href = url;
  if (newTab) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
  preselectedNote,
  focusTrigger,
}) => {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    businessName: '',
    phone: '',
    email: '',
    service: SERVICES_LIST[0].title,
    budget: BUDGET_OPTIONS[1],
    details: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [submittedUrls, setSubmittedUrls] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);
  const [dispatchNotice, setDispatchNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedNote) {
      setForm((prev) => ({
        ...prev,
        details: prev.details.includes(preselectedNote)
          ? prev.details
          : preselectedNote,
      }));
    }
  }, [preselectedNote]);

  useEffect(() => {
    if (focusTrigger > 0) {
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 550);
      return () => window.clearTimeout(timer);
    }
  }, [focusTrigger]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.details.trim() || form.details.trim().length < 10) {
      nextErrors.details =
        'Please share a brief overview of your project (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const formatInquiryText = (): string => {
    return [
      `Hello ${SITE_CONFIG.brandName}!`,
      `I would like to submit a new project inquiry:`,
      ``,
      `• Full Name: ${form.fullName.trim()}`,
      `• Business / Brand: ${form.businessName.trim() || 'Not specified'}`,
      `• Phone Number: ${form.phone.trim()}`,
      `• Email Address: ${form.email.trim()}`,
      `• Required Service: ${form.service}`,
      `• Estimated Budget: ${form.budget}`,
      `• Project Details: ${form.details.trim()}`,
    ].join('\n');
  };

  const handleDispatch = (channel: 'whatsapp' | 'email') => {
    if (!validate()) return;
    const brief = formatInquiryText();
    const waUrl = buildWhatsAppUrl(brief);
    const mailtoUrl = buildMailtoUrl(
      `Project Inquiry: ${form.service} — ${form.businessName.trim() || form.fullName.trim()}`,
      brief
    );

    setSubmittedBrief(brief);
    setSubmittedUrls({ whatsappUrl: waUrl, mailtoUrl });

    if (channel === 'whatsapp') {
      setDispatchNotice(
        'Your structured project inquiry is ready and opening in WhatsApp (+91 9867307854).'
      );
      triggerExternalLink(waUrl, true);
    } else {
      setDispatchNotice(
        'Your structured project inquiry is ready and opening in your email client (afatprods@gmail.com).'
      );
      triggerExternalLink(mailtoUrl, false);
    }
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setDispatchNotice('Select and copy the brief text directly from the summary box.');
    }
  };

  const defaultWhatsAppHref = buildWhatsAppUrl();
  const telHref = buildTelUrl();
  const directEmailHref = buildMailtoUrl();
  const instagramHref = SITE_CONFIG.contact.instagramUrl;

  return (
    <section
      id="contact"
      className="relative bg-[#090A0E] py-24 sm:py-32 border-t border-white/[0.06]"
    >
      {/* Subtle Crimson & Gold Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[380px] w-[720px] opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(220,31,38,0.32) 0%, rgba(212,175,55,0.12) 48%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Headline, Official Contact Details & Functional Direct CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#DC1F26]">
              Contact &amp; Project Inquiry
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-[-0.02em] leading-[1.06] text-white"
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              LET&apos;S CREATE SOMETHING{' '}
              <span className="gold-metallic-text">EXTRAORDINARY.</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base leading-[1.72] text-[#A8B0BE]">
              Share your brand goals, campaign timeline, and creative vision. Our Powai studio team responds directly with tailored concepts and transparent production quotes.
            </p>

            {/* Official Studio Contact Details */}
            <div className="mt-8 space-y-4 border-t border-white/[0.08] pt-7 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 text-[#DC1F26] shrink-0" />
                <div>
                  <p className="font-medium text-white">Studio Location</p>
                  <p className="text-[#A8B0BE]">{SITE_CONFIG.locationFull}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 text-[#D4AF37] shrink-0" />
                <div>
                  <p className="font-medium text-white">Phone &amp; WhatsApp</p>
                  <a
                    href={telHref}
                    className="text-[#A8B0BE] hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.contact.phoneNumber}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 text-[#D4AF37] shrink-0" />
                <div>
                  <p className="font-medium text-white">Official Email</p>
                  <a
                    href={directEmailHref}
                    className="text-[#A8B0BE] hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.contact.emailAddress}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Instagram className="mt-0.5 h-5 w-5 text-[#DC1F26] shrink-0" />
                <div>
                  <p className="font-medium text-white">Instagram</p>
                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#A8B0BE] hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.contact.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            {/* Functional Action CTAs */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={defaultWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#128C7E] hover:bg-[#16A394] px-4 py-2.5 text-xs sm:text-[13px] font-semibold text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={telHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/15 bg-[#12141B] hover:border-[#D4AF37] px-4 py-2.5 text-xs sm:text-[13px] font-semibold text-white transition-colors"
              >
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                <span>Call Now</span>
              </a>

              <a
                href={directEmailHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/15 bg-[#12141B] hover:border-[#D4AF37] px-4 py-2.5 text-xs sm:text-[13px] font-semibold text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-[#D4AF37]" />
                <span>Email Us</span>
              </a>

              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/15 bg-[#12141B] hover:border-[#DC1F26]/70 px-4 py-2.5 text-xs sm:text-[13px] font-semibold text-white transition-colors"
              >
                <Instagram className="h-4 w-4 text-[#DC1F26]" />
                <span>Follow on Instagram</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setForm((prev) => ({
                    ...prev,
                    details:
                      prev.details ||
                      'I would like to request a free production quote for my brand.',
                  }));
                  nameInputRef.current?.focus();
                }}
                className="sm:col-span-2 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/15 bg-[#12141B] hover:border-white/35 px-4 py-2.5 text-xs sm:text-[13px] font-semibold text-white transition-colors cursor-pointer"
              >
                <FileText className="h-4 w-4 text-[#DC1F26]" />
                <span>Get a Free Quote</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Validated Project Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                handleDispatch('whatsapp');
              }}
              className="glass-panel rounded-2xl p-6 sm:p-8 lg:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-white/[0.08]">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    Start Your Project
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#9EA5B2]">
                    Complete the brief below to send directly via WhatsApp or Email.
                  </p>
                </div>
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#D4AF37]">
                  Powai · Mumbai
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="inquiry-fullName"
                    className="block text-xs font-medium text-[#D5DAE3] mb-2"
                  >
                    Full Name <span className="text-[#DC1F26]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="inquiry-fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Your full name"
                    className="w-full min-h-[44px] rounded-md border border-white/12 bg-[#08090D] px-3.5 py-2.5 text-sm text-white placeholder:text-[#666E7D] focus:border-[#DC1F26] focus:outline-none transition-colors"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#F87171]">{errors.fullName}</p>
                  )}
                </div>

                {/* Business Name */}
                <div>
                  <label
                    htmlFor="inquiry-businessName"
                    className="block text-xs font-medium text-[#D5DAE3] mb-2"
                  >
                    Business Name
                  </label>
                  <input
                    id="inquiry-businessName"
                    type="text"
                    value={form.businessName}
                    onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                    placeholder="Brand or company name"
                    className="w-full min-h-[44px] rounded-md border border-white/12 bg-[#08090D] px-3.5 py-2.5 text-sm text-white placeholder:text-[#666E7D] focus:border-[#DC1F26] focus:outline-none transition-colors"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-xs font-medium text-[#D5DAE3] mb-2"
                  >
                    Phone Number <span className="text-[#DC1F26]">*</span>
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full min-h-[44px] rounded-md border border-white/12 bg-[#08090D] px-3.5 py-2.5 text-sm text-white placeholder:text-[#666E7D] focus:border-[#DC1F26] focus:outline-none transition-colors"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#F87171]">{errors.phone}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium text-[#D5DAE3] mb-2"
                  >
                    Email Address <span className="text-[#DC1F26]">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@company.com"
                    className="w-full min-h-[44px] rounded-md border border-white/12 bg-[#08090D] px-3.5 py-2.5 text-sm text-white placeholder:text-[#666E7D] focus:border-[#DC1F26] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#F87171]">{errors.email}</p>
                  )}
                </div>

                {/* Required Service */}
                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block text-xs font-medium text-[#D5DAE3] mb-2"
                  >
                    Required Service
                  </label>
                  <select
                    id="inquiry-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full min-h-[44px] rounded-md border border-white/12 bg-[#08090D] px-3.5 py-2.5 text-sm text-white focus:border-[#DC1F26] focus:outline-none transition-colors"
                  >
                    {SERVICES_LIST.map((srv) => (
                      <option key={srv.id} value={srv.title} className="bg-[#08090D] text-white">
                        {srv.title}
                      </option>
                    ))}
                    <option value="Custom Advertising Campaign" className="bg-[#08090D] text-white">
                      Custom Advertising Campaign
                    </option>
                  </select>
                </div>

                {/* Estimated Budget */}
                <div>
                  <label
                    htmlFor="inquiry-budget"
                    className="block text-xs font-medium text-[#D5DAE3] mb-2"
                  >
                    Estimated Budget
                  </label>
                  <select
                    id="inquiry-budget"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="w-full min-h-[44px] rounded-md border border-white/12 bg-[#08090D] px-3.5 py-2.5 text-sm text-white focus:border-[#DC1F26] focus:outline-none transition-colors"
                  >
                    {BUDGET_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#08090D] text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Project Details */}
              <div className="mt-5">
                <label
                  htmlFor="inquiry-details"
                  className="block text-xs font-medium text-[#D5DAE3] mb-2"
                >
                  Project Details <span className="text-[#DC1F26]">*</span>
                </label>
                <textarea
                  id="inquiry-details"
                  rows={4}
                  value={form.details}
                  onChange={(e) => {
                    setForm({ ...form, details: e.target.value });
                    if (errors.details) setErrors({ ...errors, details: undefined });
                  }}
                  placeholder="Tell us about your product, space, target audience, desired video format (16:9 / 9:16), and launch timeline..."
                  className="w-full rounded-md border border-white/12 bg-[#08090D] px-3.5 py-3 text-sm text-white placeholder:text-[#666E7D] focus:border-[#DC1F26] focus:outline-none transition-colors resize-y"
                />
                {errors.details && (
                  <p className="mt-1.5 text-xs text-[#F87171]">{errors.details}</p>
                )}
              </div>

              {/* Form Submit Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  type="submit"
                  className="min-h-[48px] gap-2.5 rounded-md bg-[#DC1F26] hover:bg-[#EF2B33] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(220,31,38,0.3)] transition-colors"
                >
                  <Send className="h-4 w-4" />
                  <span>Start Your Project (WhatsApp)</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={() => handleDispatch('email')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/18 bg-[#12141B] hover:border-[#D4AF37] px-5 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  <Mail className="h-4 w-4 text-[#D4AF37]" />
                  <span>Send via Email</span>
                </button>
              </div>

              {/* Validation / Dispatch Confirmation State */}
              {dispatchNotice && (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-[#D4AF37]/35 bg-[#12110C] p-4 sm:p-5"
                >
                  <p className="text-xs sm:text-sm font-medium text-[#F6E29C]">
                    {dispatchNotice}
                  </p>

                  {submittedBrief && (
                    <div className="mt-3">
                      <pre className="max-h-48 overflow-auto rounded-md border border-white/10 bg-black/60 p-3 font-mono text-[11px] leading-relaxed text-[#D5DAE3] whitespace-pre-wrap">
                        {submittedBrief}
                      </pre>
                      <div className="mt-3 flex flex-wrap items-center gap-2.5">
                        {submittedUrls && (
                          <>
                            <a
                              href={submittedUrls.whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-md bg-[#128C7E] hover:bg-[#16A394] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>Open in WhatsApp</span>
                              <ExternalLink className="h-3 w-3 opacity-80" />
                            </a>
                            <a
                              href={submittedUrls.mailtoUrl}
                              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 hover:bg-white/10 px-3.5 py-2 text-xs font-medium text-white transition-colors"
                            >
                              <Mail className="h-3.5 w-3.5 text-[#D4AF37]" />
                              <span>Open Email App</span>
                            </a>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={handleCopyBrief}
                          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 hover:bg-white/10 px-3.5 py-2 text-xs font-medium text-white transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span>Brief Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Brief</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
