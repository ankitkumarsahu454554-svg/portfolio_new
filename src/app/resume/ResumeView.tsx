'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  FileText,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

export function ResumeView() {
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);

  const pdfUrl = `${SITE_CONFIG.resumePath}#zoom=100&navpanes=0&toolbar=1`;
  const rawPdfUrl = SITE_CONFIG.resumePath;

  return (
    <main className="pt-28 pb-24 md:pt-36 md:pb-32 text-[#35261F] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FF642D]/35 bg-[#FFE1C6] text-[#FF642D] font-mono text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FF642D]" />
            <span>Curriculum Vitae</span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl tracking-[0.02em] text-[#35261F] uppercase leading-none">
            Resume &amp; <span className="text-[#FF642D]">Credentials</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#69554C] max-w-2xl leading-relaxed">
            Academic record at NIST University (CGPA {SITE_CONFIG.cgpa}), Data Science &amp; AI/ML projects, and verified technical experience.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8"
        >
          <SpotlightCard className="rounded-3xl p-6 sm:p-7">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border border-[#1E8E5A]/30 bg-[#1E8E5A]/10 font-mono text-xs text-[#1E8E5A] font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Original PDF
                  </span>
                  <span className="font-mono text-xs text-[#35261F] font-bold">
                    Ankit_Kumar_Sahu_Resume.pdf
                  </span>
                  <span className="hidden sm:inline font-mono text-xs text-[#E9DCCF]">•</span>
                  <span className="font-mono text-xs font-bold text-[#FF642D]">
                    100% Scale
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 font-mono text-xs text-[#69554C]">
                  <span>
                    Candidate: <strong className="text-[#35261F]">{SITE_CONFIG.name}</strong>
                  </span>
                  <span>
                    Degree: <strong className="text-[#35261F]">B-Tech CSE (Data Science)</strong>
                  </span>
                  <span>
                    Institution: <strong className="text-[#35261F]">{SITE_CONFIG.university}</strong>
                  </span>
                  <span>
                    CGPA: <strong className="text-[#1E8E5A]">{SITE_CONFIG.cgpa}</strong>
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={rawPdfUrl}
                  download="Ankit_Kumar_Sahu_Resume.pdf"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF642D] text-white font-mono text-xs font-bold uppercase tracking-[0.14em] transition-all hover:bg-[#F36C55] shadow-glow-orange active:scale-[0.98]"
                  data-cursor="open"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>

                <a
                  href={rawPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FFF0B3] border-2 border-[#FFB800] font-mono text-xs text-[#35261F] hover:bg-[#FFE15A] font-bold uppercase tracking-[0.14em] transition-all"
                  data-cursor="open"
                >
                  <ExternalLink className="w-4 h-4 text-[#FF642D]" />
                  <span>Open Full Resume</span>
                </a>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mx-auto max-w-[880px] relative rounded-3xl border-[1.5px] border-[#E9DCCF] bg-white shadow-warm-md overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-[#E9DCCF] bg-[#FFF8EC] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <FileText className="h-4 w-4 text-[#FF642D]" />
              <span className="font-mono text-xs font-bold text-[#35261F]">
                Ankit Kumar Sahu — Resume (100% Scale)
              </span>
            </div>

            <a
              href={rawPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-mono text-xs font-bold text-[#FF642D] hover:underline"
            >
              <span>Open Full Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="sm:hidden flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[#E9DCCF] bg-[#FFF0B3]/50 font-mono text-[11px] text-[#35261F]">
            <span>Tap Open if inline PDF scrolling is limited on mobile.</span>
            <a
              href={rawPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-[#FF642D] font-bold underline"
            >
              Open
            </a>
          </div>

          {!isIframeLoaded && (
            <div className="absolute inset-0 top-12 z-10 flex flex-col items-center justify-center bg-[#FFF8EC]/95 backdrop-blur-sm">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#E9DCCF] border-t-[#FF642D]" />
              <p className="mt-4 font-mono text-xs font-bold text-[#69554C] uppercase tracking-[0.2em]">
                Loading Resume PDF
              </p>
            </div>
          )}

          <div className="relative w-full h-[560px] sm:h-[820px] md:h-[1020px] bg-white">
            <iframe
              src={pdfUrl}
              title="Ankit Kumar Sahu — Resume PDF"
              className="w-full h-full border-0"
              onLoad={() => setIsIframeLoaded(true)}
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#E9DCCF] bg-[#FFF8EC] px-4 py-3 sm:px-6 font-mono text-xs text-[#69554C]">
            <p className="flex items-center gap-2 font-medium">
              <ShieldCheck className="h-4 w-4 text-[#1E8E5A]" />
              <span>Original Resume • {SITE_CONFIG.university}</span>
            </p>

            <a
              href={rawPdfUrl}
              download="Ankit_Kumar_Sahu_Resume.pdf"
              className="text-[#FF642D] hover:underline flex items-center gap-1.5 font-bold"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
