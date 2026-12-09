'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GraduationCap, Download, Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { PinnedAboutSection } from '@/components/sections/PinnedAboutSection';
import { BentoSkills } from '@/components/sections/BentoSkills';
import { PhotoReelStrip } from '@/components/sections/PhotoReelStrip';

export function AboutView() {
  return (
    <main className="pt-24 sm:pt-28 pb-20 bg-[#030405] text-[#F5F7FA] min-h-screen overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-start relative"
          >
            <div
              className="pointer-events-none absolute -inset-4 rounded-full bg-[#38D9FF]/[0.1] blur-[70px]"
              aria-hidden="true"
            />
            <div className="relative w-full max-w-[270px] sm:max-w-[300px] overflow-hidden rounded-2xl border border-white/[0.14] bg-[#080B10] shadow-2xl">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={SITE_CONFIG.profileImagePath}
                  alt="Ankit Kumar Sahu"
                  fill
                  sizes="(max-width: 640px) 270px, 300px"
                  priority
                  className="object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#030405] via-[#030405]/30 to-transparent"
                  aria-hidden="true"
                />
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
            <div className="inline-flex items-center gap-2 rounded-full border border-[#38D9FF]/30 bg-[#38D9FF]/10 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#38D9FF]">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>NIST University • B-Tech CSE (Data Science)</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-[#F5F7FA] leading-[1.08] tracking-tight">
              Building practical software and{' '}
              <span className="text-[#38D9FF]">intelligent systems</span> through computer science.
            </h1>

            <p className="font-sans text-base sm:text-lg text-[#F5F7FA]/90 leading-relaxed">
              I am a Computer Science &amp; Engineering undergraduate at{' '}
              <strong className="text-[#F5F7FA] font-semibold">NIST University</strong> (CGPA {SITE_CONFIG.cgpa}) specializing in Data Science, with strong interests in Artificial Intelligence, Machine Learning, and Software Development.
            </p>

            <p className="font-sans text-sm sm:text-base text-[#9AA5B5] leading-relaxed">
              Through my projects in phenotype-driven healthcare AI, automated clinical intake platforms, and NIST-compliant data sanitization—alongside industry internship experience at{' '}
              <strong className="text-[#F5F7FA] font-medium">Unified Mentor Pvt. Ltd</strong>—I focus on writing reliable code, validating models empirically, and solving real-world engineering challenges.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/resume"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#38D9FF] text-[#030405] font-mono text-xs font-semibold uppercase tracking-[0.16em] transition-all hover:bg-[#5ce2ff]"
                data-cursor="pointer"
              >
                <Download className="w-4 h-4" />
                <span>View Resume</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0D1118] border border-white/15 hover:border-[#38D9FF] font-mono text-xs text-[#F5F7FA] hover:text-[#38D9FF] font-semibold uppercase tracking-[0.16em] transition-all"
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
      <PhotoReelStrip />
      <BentoSkills />
    </main>
  );
}
