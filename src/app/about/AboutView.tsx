'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GraduationCap, Download, Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { PinnedAboutSection } from '@/components/sections/PinnedAboutSection';
import { BentoSkills } from '@/components/sections/BentoSkills';

export function AboutView() {
  return (
    <main className="pt-28 pb-20 text-[#35261F] min-h-screen overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-start relative"
          >
            <div className="relative">
              <div
                className="pointer-events-none absolute -inset-3 rounded-[38px] bg-gradient-to-br from-[#FF642D] to-[#FFB800] rotate-3 opacity-85"
                aria-hidden="true"
              />
              <div className="relative w-[250px] sm:w-[275px] overflow-hidden rounded-[32px] border-[3px] border-white bg-[#FFE1C6] shadow-warm-md">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={SITE_CONFIG.profileImagePath}
                    alt="Ankit Kumar Sahu"
                    fill
                    sizes="(max-width: 640px) 250px, 275px"
                    priority
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF642D]/30 bg-[#FFE1C6]/75 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-[#35261F]">
              <GraduationCap className="h-3.5 w-3.5 text-[#FF642D]" />
              <span>NIST University • B-Tech CSE (Data Science)</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#35261F] leading-[1.06] tracking-[-0.03em]">
              Exploring intelligent systems through{' '}
              <span className="text-gradient-solar">Data Science &amp; Software</span>.
            </h1>

            <p className="font-sans text-base sm:text-lg text-[#69554C] leading-relaxed">
              I am an undergraduate Computer Science &amp; Engineering student at{' '}
              <strong className="text-[#35261F] font-bold">NIST University</strong> ({SITE_CONFIG.cgpa} CGPA) specializing in Data Science, with interests in Artificial Intelligence, Machine Learning, and Software Development.
            </p>

            <p className="font-sans text-sm sm:text-base text-[#69554C] leading-relaxed">
              Through my projects in phenotype-driven healthcare AI, automated medical OCR triage, and NIST-compliant data sanitization—alongside internship experience at{' '}
              <strong className="text-[#35261F] font-semibold">Unified Mentor Pvt. Ltd</strong>—I focus on strong algorithmic foundations and dependable real-world engineering.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/resume"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#FF642D] text-white font-mono text-xs font-bold uppercase tracking-[0.16em] shadow-glow-orange transition-all hover:bg-[#F36C55]"
                data-cursor="pointer"
              >
                <Download className="w-4 h-4" />
                <span>View Resume</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#FFF0B3] border-2 border-[#FFB800] font-mono text-xs text-[#35261F] hover:bg-[#FFE15A] font-bold uppercase tracking-[0.16em] transition-all"
                data-cursor="pointer"
              >
                <Mail className="w-4 h-4 text-[#FF642D]" />
                <span>Contact</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <PinnedAboutSection />
      <BentoSkills />
    </main>
  );
}
