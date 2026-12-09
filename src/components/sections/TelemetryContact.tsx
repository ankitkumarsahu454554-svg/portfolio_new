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

/**
 * Bold saturated red-orange contact section with white and bright-yellow verified contact panels.
 */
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
      className="relative py-20 sm:py-24 md:py-32 border-t border-[#F0DFD3] bg-gradient-to-br from-[#F12D36] via-[#FF6500] to-[#FF8A00] text-white overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#FFD43B]/35 blur-[80px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-white/20 blur-[80px]"
        aria-hidden="true"
      />

      <Container size="wide" className="relative z-10">
        <div className="mb-14 md:mb-16 max-w-4xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#342923] font-mono text-[11px] font-bold uppercase tracking-[0.18em] mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#F12D36]" />
            <span>Contact</span>
          </span>

          <h2 className="font-display text-[clamp(3rem,8vw,6.4rem)] tracking-[0.02em] leading-[0.9] text-white uppercase">
            LET&apos;S CONNECT &amp;{' '}
            <span className="inline-block bg-[#FFD43B] text-[#342923] px-3 rounded-xl">
              BUILD TOGETHER.
            </span>
          </h2>

          <p className="mt-5 text-base sm:text-lg text-[#FFF9F5] max-w-2xl leading-relaxed font-medium">
            Open to Computer Science, Data Science, AI/ML internships, research opportunities, and
            software engineering roles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Card */}
          <div className="rounded-3xl bg-white border-2 border-[#FFF2E8] p-7 text-[#342923] shadow-[0_20px_50px_rgba(52,41,35,0.16)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F12D36] flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFD43B] font-mono text-[10px] font-bold text-[#342923] uppercase">
                  Primary
                </span>
              </div>

              <p className="font-heading text-lg font-bold text-[#342923] mb-2 break-all">
                {SITE_CONFIG.email}
              </p>
              <p className="font-sans text-xs text-[#74645C] mb-6 leading-relaxed">
                Direct email for internship inquiries, research collaborations, or technical
                discussions.
              </p>
            </div>

            <div className="space-y-2.5">
              <Magnetic strength={0.18} className="w-full">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white font-mono text-xs font-bold uppercase tracking-[0.14em] hover:opacity-95 transition-opacity"
                  data-cursor="open"
                >
                  <span>Send Email</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#FFF9F5] border border-[#F0DFD3] hover:border-[#F12D36] text-xs font-mono font-bold text-[#342923] hover:text-[#F12D36] transition-colors cursor-pointer"
                data-cursor="pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#F12D36]" />
                    <span className="text-[#F12D36]">Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#74645C]" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Location & Phone Card */}
          <div className="rounded-3xl bg-[#FFF9F5] border-2 border-[#FFD43B] p-7 text-[#342923] shadow-[0_20px_50px_rgba(52,41,35,0.16)] flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6500] flex items-center gap-2 mb-5">
                <Phone className="w-4 h-4" />
                Direct Details
              </span>

              <div className="space-y-4">
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#F0DFD3] bg-white p-4 hover:border-[#F12D36] transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F12D36] to-[#FF6500] text-white shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase text-[#74645C] block">
                      Phone
                    </span>
                    <span className="font-heading text-sm font-bold text-[#342923]">
                      {SITE_CONFIG.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-[#F0DFD3] bg-white p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFD43B] text-[#342923] shrink-0">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase text-[#74645C] block">
                      Campus &amp; City
                    </span>
                    <span className="font-heading text-sm font-bold text-[#342923] block">
                      {SITE_CONFIG.location}
                    </span>
                    <span className="font-mono text-[11px] text-[#74645C]">
                      {SITE_CONFIG.university}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#F0DFD3]">
              <span className="font-mono text-[11px] font-semibold text-[#74645C]">
                {SITE_CONFIG.status}
              </span>
            </div>
          </div>

          {/* GitHub, LinkedIn & Resume Card */}
          <div className="rounded-3xl bg-white border-2 border-[#FFF2E8] p-7 text-[#342923] shadow-[0_20px_50px_rgba(52,41,35,0.16)] flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F12D36] flex items-center gap-2 mb-5">
                <Github className="w-4 h-4" />
                Profiles &amp; Resume
              </span>

              <div className="space-y-3">
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#F0DFD3] bg-[#FFF9F5] p-4 hover:border-[#F12D36] transition-colors"
                  data-cursor="open"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-5 w-5 text-[#342923] group-hover:text-[#F12D36] transition-colors" />
                    <div>
                      <span className="font-heading text-sm font-bold text-[#342923] block">
                        GitHub
                      </span>
                      <span className="font-mono text-[11px] text-[#74645C]">
                        ankitkumarsahu454554-svg
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#74645C] group-hover:text-[#F12D36]" />
                </a>

                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#F0DFD3] bg-[#FFF9F5] p-4 hover:border-[#FF6500] transition-colors"
                  data-cursor="open"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-[#342923] group-hover:text-[#FF6500] transition-colors" />
                    <div>
                      <span className="font-heading text-sm font-bold text-[#342923] block">
                        LinkedIn
                      </span>
                      <span className="font-mono text-[11px] text-[#74645C]">
                        ankit-kumar-sahu
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#74645C] group-hover:text-[#FF6500]" />
                </a>

                <Link
                  href="/resume"
                  className="group flex items-center justify-between rounded-2xl border border-[#FF8A00]/60 bg-[#FFD43B] p-4 hover:bg-[#FF8A00] hover:text-white transition-colors"
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-[#F12D36] group-hover:text-white transition-colors" />
                    <div>
                      <span className="font-heading text-sm font-bold block">
                        Resume PDF
                      </span>
                      <span className="font-mono text-[11px] opacity-80">
                        View or download CV
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
