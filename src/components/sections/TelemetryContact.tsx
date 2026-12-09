'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/Toast';
import { SITE_CONFIG } from '@/lib/constants';
import { Container } from '@/components/ui/Container';
import { Magnetic } from '@/components/ui/Magnetic';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import {
  Mail,
  Copy,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ArrowUpRight,
  Check,
  Send,
  Loader2,
} from 'lucide-react';

export function TelemetryContact() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    type: 'idle' | 'success' | 'fallback' | 'error';
    text?: string;
    fallbackMailto?: string;
  }>({ type: 'idle' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      showToast(`Copied ${SITE_CONFIG.email} to clipboard`, 'success');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast('Could not access clipboard.', 'info');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormStatus({ type: 'idle' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          fax_number: honeypot,
        }),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setFormStatus({
          type: 'success',
          text: data.message || 'Message delivered directly to Ankit Kumar Sahu.',
        });
        showToast('Message delivered!', 'success');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else if (data.fallbackMailto) {
        setFormStatus({
          type: 'fallback',
          text: data.error,
          fallbackMailto: data.fallbackMailto,
        });
      } else {
        setFormStatus({
          type: 'error',
          text: data.error || 'Could not send message. Please email directly.',
        });
      }
    } catch {
      setFormStatus({
        type: 'fallback',
        text: `Network error. Please send your message directly to ${SITE_CONFIG.email}.`,
        fallbackMailto: `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(message)}`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 border-t border-white/[0.08] overflow-hidden"
    >
      <Container size="wide">
        {/* Huge Headline */}
        <div className="mb-14 md:mb-18 max-w-4xl">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE] font-mono text-[11px] uppercase tracking-[0.18em] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A3E635]" />
            <span>06 — Contact</span>
          </span>

          <h2 className="text-[clamp(2.4rem,6vw,4.8rem)] font-heading font-bold tracking-[-0.035em] text-[#F5F7FA] leading-[1.02]">
            Let&apos;s build something{' '}
            <span className="bg-gradient-to-r from-[#22D3EE] to-[#A3E635] bg-clip-text text-transparent">
              intelligent
            </span>
            .
          </h2>

          <p className="mt-5 text-base sm:text-lg text-[#9AA4B2] max-w-2xl leading-relaxed">
            Open to internship applications, AI/ML research collaborations, and software development roles.
          </p>

          {/* Magnetic Email CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Magnetic strength={0.22}>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#22D3EE] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#05070A] shadow-[0_0_28px_-4px_rgba(34,211,238,0.6)] transition-transform hover:scale-[1.02]"
                data-cursor="open"
              >
                <Mail className="w-4 h-4" />
                <span>{SITE_CONFIG.email}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#0B0F14] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F5F7FA] hover:border-[#22D3EE]/50 hover:text-[#22D3EE] transition-colors cursor-pointer"
              data-cursor="pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#A3E635]" />
                  <span className="text-[#A3E635]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#9AA4B2]" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Form + Direct Channels Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Working Contact Form with Animated Focus States */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="rounded-3xl p-6 sm:p-8" spotlightColor="rgba(34, 211, 238, 0.12)">
              <div className="mb-6 flex items-center justify-between border-b border-white/[0.08] pb-4">
                <h3 className="font-heading text-xl font-semibold text-[#F5F7FA]">
                  Send a Message
                </h3>
                <span className="font-mono text-[11px] text-[#9AA4B2]">
                  Direct Dispatch
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot */}
                <input
                  type="text"
                  name="fax_number"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="group space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9AA4B2] group-focus-within:text-[#22D3EE] transition-colors block"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Collaborator Name"
                      className="w-full rounded-xl border border-white/[0.1] bg-[#05070A] px-4 py-3 font-sans text-sm text-[#F5F7FA] placeholder-[#6E7887] transition-all duration-300 focus:border-[#22D3EE] focus:bg-[#0B0F14] focus:shadow-[0_0_20px_-6px_rgba(34,211,238,0.4)] focus:outline-none"
                    />
                  </div>

                  <div className="group space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9AA4B2] group-focus-within:text-[#22D3EE] transition-colors block"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/[0.1] bg-[#05070A] px-4 py-3 font-sans text-sm text-[#F5F7FA] placeholder-[#6E7887] transition-all duration-300 focus:border-[#22D3EE] focus:bg-[#0B0F14] focus:shadow-[0_0_20px_-6px_rgba(34,211,238,0.4)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="group space-y-2">
                  <label
                    htmlFor="contact-subject"
                    className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9AA4B2] group-focus-within:text-[#22D3EE] transition-colors block"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship / ML Research / Software Role"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#05070A] px-4 py-3 font-sans text-sm text-[#F5F7FA] placeholder-[#6E7887] transition-all duration-300 focus:border-[#22D3EE] focus:bg-[#0B0F14] focus:shadow-[0_0_20px_-6px_rgba(34,211,238,0.4)] focus:outline-none"
                  />
                </div>

                <div className="group space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9AA4B2] group-focus-within:text-[#22D3EE] transition-colors block"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    minLength={10}
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, research topic, or engineering project..."
                    className="w-full rounded-xl border border-white/[0.1] bg-[#05070A] px-4 py-3 font-sans text-sm text-[#F5F7FA] placeholder-[#6E7887] transition-all duration-300 focus:border-[#22D3EE] focus:bg-[#0B0F14] focus:shadow-[0_0_20px_-6px_rgba(34,211,238,0.4)] focus:outline-none resize-y"
                  />
                </div>

                {formStatus.type !== 'idle' && (
                  <div
                    className={`rounded-xl border p-4 font-mono text-xs leading-relaxed ${
                      formStatus.type === 'success'
                        ? 'border-[#A3E635]/40 bg-[#A3E635]/10 text-[#A3E635]'
                        : 'border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#F5F7FA]'
                    }`}
                  >
                    <p>{formStatus.text}</p>
                    {formStatus.fallbackMailto && (
                      <a
                        href={formStatus.fallbackMailto}
                        className="mt-2 inline-flex items-center gap-1.5 text-[#22D3EE] underline font-semibold"
                      >
                        <span>Open in Default Email Client</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#A3E635] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#05070A] transition-opacity hover:opacity-95 disabled:opacity-60 cursor-pointer"
                  data-cursor="pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </SpotlightCard>
          </motion.div>

          {/* Direct Channels & Social Links */}
          <div className="lg:col-span-5 space-y-5">
            <SpotlightCard className="rounded-3xl p-6 sm:p-7" spotlightColor="rgba(163, 230, 53, 0.12)">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#22D3EE] block mb-4">
                Direct Channels
              </span>

              <div className="space-y-3.5">
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#05070A] p-4 hover:border-[#22D3EE]/45 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE] shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase text-[#6E7887] block">Phone</span>
                    <span className="font-heading text-sm font-semibold text-[#F5F7FA]">{SITE_CONFIG.phone}</span>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#05070A] p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A3E635]/30 bg-[#A3E635]/10 text-[#A3E635] shrink-0">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase text-[#6E7887] block">Location</span>
                    <span className="font-heading text-sm font-semibold text-[#F5F7FA] block">
                      {SITE_CONFIG.location}
                    </span>
                    <span className="font-mono text-[11px] text-[#9AA4B2]">{SITE_CONFIG.university}</span>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="rounded-3xl p-6 sm:p-7" spotlightColor="rgba(34, 211, 238, 0.14)">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#22D3EE] block mb-4">
                Profiles
              </span>

              <div className="space-y-3">
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#05070A] p-4 hover:border-[#22D3EE]/50 transition-colors"
                  data-cursor="open"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-5 w-5 text-[#F5F7FA] group-hover:text-[#22D3EE] transition-colors" />
                    <div>
                      <span className="font-heading text-sm font-semibold text-[#F5F7FA] block">GitHub</span>
                      <span className="font-mono text-[11px] text-[#9AA4B2]">ankitkumarsahu454554-svg</span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#6E7887] group-hover:text-[#22D3EE] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#05070A] p-4 hover:border-[#A3E635]/50 transition-colors"
                  data-cursor="open"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-[#F5F7FA] group-hover:text-[#A3E635] transition-colors" />
                    <div>
                      <span className="font-heading text-sm font-semibold text-[#F5F7FA] block">LinkedIn</span>
                      <span className="font-mono text-[11px] text-[#9AA4B2]">ankit-kumar-sahu</span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#6E7887] group-hover:text-[#A3E635] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
