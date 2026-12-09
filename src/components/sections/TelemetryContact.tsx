'use client';

import React, { useState } from 'react';
import { useToast } from '@/components/ui/Toast';
import { SITE_CONFIG } from '@/lib/constants';
import {
  Mail,
  Copy,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ArrowUpRight,
  ChevronUp,
  Check,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';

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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 pb-12 border-t border-white/[0.08] bg-[#030405] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-[#38D9FF]/[0.05] rounded-full blur-[130px] -z-10"
        aria-hidden="true"
      />

      <Container size="wide">
        {/* Heading */}
        <div className="mb-16 md:mb-20 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#38D9FF]/30 bg-[#38D9FF]/10 text-[#38D9FF] font-mono text-[11px] uppercase tracking-[0.18em] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C7FF55]" />
            <span>Contact</span>
          </span>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-heading font-semibold tracking-tight text-[#F5F7FA] leading-[1.08]">
            Let&apos;s connect on AI, Data Science, and{' '}
            <span className="text-[#38D9FF]">Software Engineering</span>.
          </h2>

          <p className="mt-5 text-base sm:text-lg text-[#9AA5B5] leading-relaxed">
            Open to internship applications, research collaborations, and software development opportunities.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {/* Email */}
          <div className="p-7 rounded-3xl future-surface flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-xs text-[#38D9FF] font-semibold uppercase tracking-[0.16em] flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </span>
                <span className="font-mono text-[10px] text-[#C7FF55] px-2.5 py-0.5 rounded-full bg-[#C7FF55]/10 border border-[#C7FF55]/25">
                  Primary
                </span>
              </div>

              <p className="font-heading text-lg font-semibold text-[#F5F7FA] mb-2 break-all">
                {SITE_CONFIG.email}
              </p>
              <p className="font-sans text-xs text-[#9AA5B5] mb-6 leading-relaxed">
                Direct channel for internships, research discussions, and engineering roles.
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#38D9FF] text-[#030405] font-mono text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#5ce2ff] transition-colors"
                data-cursor="open"
              >
                <span>Send Email</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#0D1118] border border-white/10 hover:border-[#38D9FF]/50 text-xs font-mono text-[#F5F7FA] hover:text-[#38D9FF] transition-colors cursor-pointer"
                data-cursor="pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C7FF55]" />
                    <span className="text-[#C7FF55]">Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#9AA5B5]" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Direct Details */}
          <div className="p-7 rounded-3xl future-surface flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-xs text-[#38D9FF] font-semibold uppercase tracking-[0.16em] flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Location &amp; Phone
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 bg-[#0D1118] p-3.5 rounded-2xl border border-white/[0.08]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#38D9FF]/10 text-[#38D9FF] border border-[#38D9FF]/25 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-[#6C7787] uppercase block">Phone</span>
                    <a
                      href={`tel:${SITE_CONFIG.phone}`}
                      className="font-heading text-sm font-semibold text-[#F5F7FA] hover:text-[#38D9FF] transition-colors"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-[#0D1118] p-3.5 rounded-2xl border border-white/[0.08]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C7FF55]/10 text-[#C7FF55] border border-[#C7FF55]/25 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-[#6C7787] uppercase block">Campus &amp; City</span>
                    <span className="font-heading text-sm font-semibold text-[#F5F7FA] block">
                      {SITE_CONFIG.location}
                    </span>
                    <span className="font-mono text-[11px] text-[#9AA5B5]">
                      {SITE_CONFIG.university}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-white/[0.08]">
              <span className="font-mono text-[11px] text-[#9AA5B5]">
                {SITE_CONFIG.status}
              </span>
            </div>
          </div>

          {/* Verified Profiles */}
          <div className="p-7 rounded-3xl future-surface flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-xs text-[#38D9FF] font-semibold uppercase tracking-[0.16em] flex items-center gap-2">
                  <Github className="w-4 h-4" />
                  Profiles
                </span>
              </div>

              <p className="font-sans text-xs text-[#9AA5B5] mb-5">
                Source code repositories and professional profile:
              </p>

              <div className="space-y-3">
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl border border-white/[0.08] bg-[#0D1118] hover:border-[#38D9FF]/50 transition-all group"
                  data-cursor="open"
                >
                  <div className="flex items-center gap-3">
                    <Github className="w-5 h-5 text-[#F5F7FA] group-hover:text-[#38D9FF] transition-colors" />
                    <div>
                      <span className="font-heading text-sm font-semibold text-[#F5F7FA] block leading-tight">
                        GitHub
                      </span>
                      <span className="font-mono text-[11px] text-[#9AA5B5]">
                        ankitkumarsahu454554-svg
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#6C7787] group-hover:text-[#38D9FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl border border-white/[0.08] bg-[#0D1118] hover:border-[#38D9FF]/50 transition-all group"
                  data-cursor="open"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-5 h-5 text-[#F5F7FA] group-hover:text-[#38D9FF] transition-colors" />
                    <div>
                      <span className="font-heading text-sm font-semibold text-[#F5F7FA] block leading-tight">
                        LinkedIn
                      </span>
                      <span className="font-mono text-[11px] text-[#9AA5B5]">
                        ankit-kumar-sahu
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#6C7787] group-hover:text-[#38D9FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-white/[0.08]">
              <span className="font-mono text-[11px] text-[#9AA5B5]">
                {SITE_CONFIG.degree} • CGPA {SITE_CONFIG.cgpa}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#6C7787]">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#C7FF55]" />
            <span>Ankit Kumar Sahu © {new Date().getFullYear()} • NIST University</span>
          </div>

          <div className="flex items-center gap-6">
            <span>Next.js &amp; TypeScript</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-[#38D9FF] hover:text-[#C7FF55] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
