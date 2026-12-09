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
    <main className="pt-28 pb-20 text-[#F5F7FA] min-h-screen overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-start relative"
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[310px] rounded-3xl p-[2px] overflow-hidden shadow-2xl">
              <div
                className="portrait-conic-ring pointer-events-none absolute -inset-[50%] bg-[conic-gradient(from_0deg,#22D3EE,transparent_35%,#A3E635_65%,transparent_88%,#22D3EE)]"
                aria-hidden="true"
              />
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[22px] bg-[#0B0F14]">
                <div
                  className="relative h-full w-full"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 84% 88% at 50% 44%, black 52%, rgba(0,0,0,0.65) 74%, transparent 98%)',
                    maskImage:
                      'radial-gradient(ellipse 84% 88% at 50% 44%, black 52%, rgba(0,0,0,0.65) 74%, transparent 98%)',
                  }}
                >
                  <Image
                    src={SITE_CONFIG.profileImagePath}
                    alt="Ankit Kumar Sahu"
                    fill
                    sizes="(max-width: 640px) 280px, 310px"
                    priority
                    className="object-cover object-top"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05070A]/70 via-transparent to-[#05070A]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_48px_16px_#05070A]"
                  aria-hidden="true"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#0B0F14] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#22D3EE]">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>NIST University • B-Tech CSE (Data Science)</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F7FA] leading-[1.06] tracking-[-0.03em]">
              Engineering intelligent systems through{' '}
              <span className="bg-gradient-to-r from-[#22D3EE] to-[#A3E635] bg-clip-text text-transparent">
                Data Science &amp; AI
              </span>
              .
            </h1>

            <p className="font-sans text-base sm:text-lg text-[#9AA4B2] leading-relaxed">
              I am an undergraduate Computer Science &amp; Engineering student at{' '}
              <strong className="text-[#F5F7FA] font-semibold">NIST University</strong> ({SITE_CONFIG.cgpa} CGPA) specializing in Data Science, with interests in Artificial Intelligence, Machine Learning, and Software Development.
            </p>

            <p className="font-sans text-sm sm:text-base text-[#9AA4B2] leading-relaxed">
              Through hands-on projects in phenotype-driven healthcare AI, medical OCR triage, and NIST-compliant storage sanitization—alongside industry internship experience at{' '}
              <strong className="text-[#F5F7FA] font-medium">Unified Mentor Pvt. Ltd</strong>—I focus on building dependable, empirically validated software.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/resume"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#22D3EE] text-[#05070A] font-mono text-xs font-semibold uppercase tracking-[0.16em] transition-all hover:bg-[#4de0f5]"
                data-cursor="pointer"
              >
                <Download className="w-4 h-4" />
                <span>View Resume</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0B0F14] border border-white/[0.12] hover:border-[#22D3EE] font-mono text-xs text-[#F5F7FA] hover:text-[#22D3EE] font-semibold uppercase tracking-[0.16em] transition-all"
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
