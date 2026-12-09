'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GraduationCap, Download, Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { PinnedAboutSection } from '@/components/sections/PinnedAboutSection';
import { BentoSkills } from '@/components/sections/BentoSkills';

/**
 * Dedicated About page combining editorial bio, original portrait, and academic milestones.
 */
export function AboutView() {
  return (
    <main className="pt-28 pb-20 bg-white text-[#342923] min-h-screen overflow-x-hidden">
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
                className="pointer-events-none absolute -inset-3 rounded-[38px] bg-gradient-to-br from-[#F12D36] via-[#FF6500] to-[#FFD43B] rotate-3 opacity-90"
                aria-hidden="true"
              />
              <div className="relative w-[240px] sm:w-[268px] overflow-hidden rounded-[32px] border-[3px] border-white bg-[#FFE1D2] shadow-[0_22px_54px_rgba(241,45,54,0.2)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={SITE_CONFIG.profileImagePath}
                    alt="Ankit Kumar Sahu"
                    fill
                    sizes="(max-width: 640px) 240px, 268px"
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
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F12D36]/30 bg-[#FFE1D2] px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-[#342923]">
              <GraduationCap className="h-3.5 w-3.5 text-[#F12D36]" />
              <span>NIST University • B-Tech CSE (Data Science)</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#342923] leading-[1.06] tracking-[-0.03em]">
              Exploring intelligent systems through{' '}
              <span className="text-gradient-fire">Data Science &amp; Software</span>.
            </h1>

            <p className="font-sans text-base sm:text-lg text-[#74645C] leading-relaxed">
              I am an undergraduate Computer Science &amp; Engineering student at{' '}
              <strong className="text-[#342923] font-bold">NIST University</strong> ({SITE_CONFIG.cgpa} CGPA) specializing in Data Science, with interests in Artificial Intelligence, Machine Learning, and Software Development.
            </p>

            <p className="font-sans text-sm sm:text-base text-[#74645C] leading-relaxed">
              Through my projects in phenotype-driven healthcare AI, automated medical OCR triage, and NIST-compliant data sanitization—alongside internship experience at{' '}
              <strong className="text-[#342923] font-semibold">Unified Mentor Pvt. Ltd</strong>—I focus on strong algorithmic foundations and dependable real-world engineering.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/resume"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white font-mono text-xs font-bold uppercase tracking-[0.16em] shadow-[0_12px_28px_rgba(241,45,54,0.25)] transition-all hover:opacity-95"
                data-cursor="pointer"
              >
                <Download className="w-4 h-4" />
                <span>View Resume</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#FFD43B] border-2 border-[#FF8A00] font-mono text-xs text-[#342923] hover:bg-[#FF8A00] hover:text-white font-bold uppercase tracking-[0.16em] transition-all"
                data-cursor="pointer"
              >
                <Mail className="w-4 h-4" />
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
