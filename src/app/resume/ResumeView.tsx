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

export function ResumeView() {
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);

  const pdfUrl = `${SITE_CONFIG.resumePath}#zoom=100&navpanes=0&toolbar=1`;
  const rawPdfUrl = SITE_CONFIG.resumePath;

  return (
    <main className="pt-28 pb-24 md:pt-36 md:pb-32 bg-[#030405] text-[#F5F7FA] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#38D9FF]/30 bg-[#38D9FF]/10 text-[#38D9FF] font-mono text-[11px] uppercase tracking-[0.18em] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C7FF55]" />
            <span>Curriculum Vitae</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-semibold tracking-tight text-[#F5F7FA]">
            Resume &amp; <span className="text-[#38D9FF]">Credentials</span>
          </h1>

          <p className="mt-3 text-base sm:text-lg text-[#9AA5B5] max-w-2xl leading-relaxed">
            Academic record at NIST University (CGPA {SITE_CONFIG.cgpa}), Data Science &amp; AI/ML projects, and technical experience.
          </p>
        </div>

        {/* Metadata & Direct Actions Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 rounded-3xl future-surface p-6 sm:p-7"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border border-[#C7FF55]/30 bg-[#C7FF55]/10 font-mono text-xs text-[#C7FF55] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Original PDF
                </span>
                <span className="font-mono text-xs text-[#F5F7FA] font-medium">
                  Ankit_Kumar_Sahu_Resume.pdf
                </span>
                <span className="hidden sm:inline font-mono text-xs text-white/25">•</span>
                <span className="font-mono text-xs text-[#38D9FF]">
                  100% Default Scale
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 font-mono text-xs text-[#9AA5B5]">
                <span>
                  Candidate: <strong className="text-[#F5F7FA] font-medium">{SITE_CONFIG.name}</strong>
                </span>
                <span>
                  Degree: <strong className="text-[#F5F7FA] font-medium">B-Tech CSE (Data Science)</strong>
                </span>
                <span>
                  Institution: <strong className="text-[#F5F7FA] font-medium">{SITE_CONFIG.university}</strong>
                </span>
                <span>
                  CGPA: <strong className="text-[#C7FF55] font-medium">{SITE_CONFIG.cgpa}</strong>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={rawPdfUrl}
                download="Ankit_Kumar_Sahu_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#38D9FF] text-[#030405] font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-all hover:bg-[#5ce2ff] active:scale-[0.98]"
                data-cursor="open"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>

              <a
                href={rawPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0D1118] border border-white/15 hover:border-[#38D9FF] font-mono text-xs text-[#F5F7FA] hover:text-[#38D9FF] font-semibold uppercase tracking-[0.14em] transition-all"
                data-cursor="open"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Fullscreen</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Embedded PDF Viewer */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mx-auto max-w-[880px] relative rounded-3xl border border-white/[0.12] bg-[#080B10] shadow-2xl overflow-hidden"
        >
          {/* Viewer Top Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0D1118] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <FileText className="h-4 w-4 text-[#38D9FF]" />
              <span className="font-mono text-xs text-[#F5F7FA]">
                Ankit Kumar Sahu — Resume (100% Scale)
              </span>
            </div>

            <a
              href={rawPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-mono text-xs text-[#38D9FF] hover:text-[#C7FF55] transition-colors"
            >
              <span>Fullscreen</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Quick Note */}
          <div className="sm:hidden flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/[0.08] bg-[#030405] font-mono text-[11px] text-[#9AA5B5]">
            <span>Tap Open Fullscreen if inline PDF scrolling is limited on mobile.</span>
            <a
              href={rawPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-[#38D9FF] underline"
            >
              Open
            </a>
          </div>

          {/* Loader */}
          {!isIframeLoaded && (
            <div className="absolute inset-0 top-12 z-10 flex flex-col items-center justify-center bg-[#080B10]/95 backdrop-blur-sm">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/15 border-t-[#38D9FF]" />
              <p className="mt-4 font-mono text-xs text-[#9AA5B5] uppercase tracking-[0.2em]">
                Loading Resume Document
              </p>
            </div>
          )}

          {/* PDF Frame at 100% scale */}
          <div className="relative w-full h-[560px] sm:h-[820px] md:h-[1020px] bg-[#0D1118]">
            <iframe
              src={pdfUrl}
              title="Ankit Kumar Sahu — Resume PDF"
              className="w-full h-full border-0"
              onLoad={() => setIsIframeLoaded(true)}
            />
          </div>

          {/* Viewer Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0D1118] px-4 py-3 sm:px-6 font-mono text-xs text-[#9AA5B5]">
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#C7FF55]" />
              <span>Original Document • {SITE_CONFIG.university}</span>
            </p>

            <a
              href={rawPdfUrl}
              download="Ankit_Kumar_Sahu_Resume.pdf"
              className="text-[#38D9FF] hover:text-[#C7FF55] flex items-center gap-1.5 transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Save Local Copy</span>
            </a>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
