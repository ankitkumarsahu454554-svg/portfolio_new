'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useToast } from '@/components/ui/Toast';
import { SITE_CONFIG } from '@/lib/constants';
import { Container } from '@/components/ui/Container';
import { Magnetic } from '@/components/ui/Magnetic';
import {
  Mail,
  Copy,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ArrowUpRight,
  Check,
  FileText,
} from 'lucide-react';

export function TelemetryContact() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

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

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 border-t border-[#E9DCCF] bg-gradient-to-br from-[#FF642D] via-[#F36C55] to-[#FFB800] text-white overflow-hidden"
    >
      {/* Subtle Decorative Warm Geometric Accents */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#FFE15A]/30 blur-[80px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#FFF8EC]/20 blur-[80px]"
        aria-hidden="true"
      />

      <Container size="wide" className="relative z-10">
        {/* Large Editorial Headline */}
        <div className="mb-14 md:mb-16 max-w-4xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF8EC] text-[#35261F] font-mono text-[11px] font-bold uppercase tracking-[0.18em] mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#FF642D]" />
            <span>Contact</span>
          </span>

          <h2 className="font-display text-[clamp(3rem,8vw,6.4rem)] tracking-[0.02em] leading-[0.9] text-white uppercase">
            LET&apos;S CONNECT &amp;{' '}
            <span className="inline-block bg-[#FFE15A] text-[#35261F] px-3 rounded-xl">
              BUILD TOGETHER.
            </span>
          </h2>

          <p className="mt-5 text-base sm:text-lg text-[#FFF8EC] max-w-2xl leading-relaxed font-medium">
            Open to Computer Science, Data Science, AI/ML internships, research opportunities, and software engineering roles.
          </p>
        </div>

        {/* Direct Verified Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email */}
          <div className="rounded-3xl bg-[#FFF8EC] border-2 border-white p-7 text-[#35261F] shadow-warm-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF642D] flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFE15A] font-mono text-[10px] font-bold text-[#35261F] uppercase">
                  Primary
                </span>
              </div>

              <p className="font-heading text-lg font-bold text-[#35261F] mb-2 break-all">
                {SITE_CONFIG.email}
              </p>
              <p className="font-sans text-xs text-[#69554C] mb-6 leading-relaxed">
                Direct email for internship inquiries, research collaborations, or technical discussions.
              </p>
            </div>

            <div className="space-y-2.5">
              <Magnetic strength={0.18} className="w-full">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#FF642D] text-white font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#F36C55] transition-colors"
                  data-cursor="open"
                >
                  <span>Send Email</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-white border border-[#E9DCCF] hover:border-[#FF642D] text-xs font-mono font-bold text-[#35261F] hover:text-[#FF642D] transition-colors cursor-pointer"
                data-cursor="pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1E8E5A]" />
                    <span className="text-[#1E8E5A]">Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#69554C]" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Location & Phone */}
          <div className="rounded-3xl bg-white border-2 border-[#FFF0B3] p-7 text-[#35261F] shadow-warm-md flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF642D] flex items-center gap-2 mb-5">
                <Phone className="w-4 h-4" />
                Direct Details
              </span>

              <div className="space-y-4">
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#E9DCCF] bg-[#FFF8EC] p-4 hover:border-[#FF642D] transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF642D] text-white shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase text-[#69554C] block">
                      Phone
                    </span>
                    <span className="font-heading text-sm font-bold text-[#35261F]">
                      {SITE_CONFIG.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-[#E9DCCF] bg-[#FFF8EC] p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFB800] text-[#35261F] shrink-0">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase text-[#69554C] block">
                      Campus &amp; City
                    </span>
                    <span className="font-heading text-sm font-bold text-[#35261F] block">
                      {SITE_CONFIG.location}
                    </span>
                    <span className="font-mono text-[11px] text-[#69554C]">
                      {SITE_CONFIG.university}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#E9DCCF]">
              <span className="font-mono text-[11px] font-semibold text-[#69554C]">
                {SITE_CONFIG.status}
              </span>
            </div>
          </div>

          {/* GitHub, LinkedIn & Resume */}
          <div className="rounded-3xl bg-[#FFF8EC] border-2 border-white p-7 text-[#35261F] shadow-warm-md flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF642D] flex items-center gap-2 mb-5">
                <Github className="w-4 h-4" />
                Profiles &amp; Resume
              </span>

              <div className="space-y-3">
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#E9DCCF] bg-white p-4 hover:border-[#FF642D] transition-colors"
                  data-cursor="open"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-5 w-5 text-[#35261F] group-hover:text-[#FF642D] transition-colors" />
                    <div>
                      <span className="font-heading text-sm font-bold text-[#35261F] block">GitHub</span>
                      <span className="font-mono text-[11px] text-[#69554C]">ankitkumarsahu454554-svg</span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#69554C] group-hover:text-[#FF642D]" />
                </a>

                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#E9DCCF] bg-white p-4 hover:border-[#FFB800] transition-colors"
                  data-cursor="open"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-[#35261F] group-hover:text-[#FF642D] transition-colors" />
                    <div>
                      <span className="font-heading text-sm font-bold text-[#35261F] block">LinkedIn</span>
                      <span className="font-mono text-[11px] text-[#69554C]">ankit-kumar-sahu</span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#69554C] group-hover:text-[#FF642D]" />
                </a>

                <Link
                  href="/resume"
                  className="group flex items-center justify-between rounded-2xl border border-[#FFB800] bg-[#FFF0B3] p-4 hover:bg-[#FFE15A] transition-colors"
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-[#FF642D]" />
                    <div>
                      <span className="font-heading text-sm font-bold text-[#35261F] block">Resume PDF</span>
                      <span className="font-mono text-[11px] text-[#69554C]">View or download CV</span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#35261F]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
