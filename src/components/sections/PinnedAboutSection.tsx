'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EDUCATION_DATA } from '@/lib/constants';
import { User, Cpu, Compass, GraduationCap, ArrowRight } from 'lucide-react';

const CHAPTERS = [
  {
    id: '01',
    title: 'Who I Am',
    subtitle: 'Foundation & Academic Rigor',
    icon: <User className="h-4 w-4" />,
    lead: 'A Computer Science & Engineering undergraduate at NIST University with an 8.75 / 10 CGPA.',
    paragraphs: [
      'My academic focus is grounded in understanding algorithmic foundations from first principles, translating mathematical concepts into reliable software, and applying structured analytical thinking to real-world data.',
      'Rather than treating machine learning models as opaque black boxes, I emphasize data quality, statistical validation, feature behavior, and reproducible evaluation.',
    ],
    highlight: '8.75 / 10 CGPA • NIST University • B-Tech CSE (Data Science)',
  },
  {
    id: '02',
    title: 'What I Build',
    subtitle: 'Applied AI & Software Systems',
    icon: <Cpu className="h-4 w-4" />,
    lead: 'Healthcare machine learning models, clinical intake software, and enterprise data sanitization tools.',
    paragraphs: [
      'Built an end-to-end phenotype-driven rare disease ranking system in PyTorch using Human Phenotype Ontology (HPO) representations, evaluated with Top-K accuracy and Mean Reciprocal Rank (MRR).',
      'Developed MediKiosk for automated patient case intake and clinical OCR, alongside SecureWipe Enterprise v2.0, a storage sanitization utility aligned with NIST SP 800-88 standards.',
    ],
    highlight: 'PyTorch • FastAPI • React • Go / Rust • NIST SP 800-88',
  },
  {
    id: '03',
    title: 'What I Seek',
    subtitle: 'Research & Engineering Opportunities',
    icon: <Compass className="h-4 w-4" />,
    lead: 'Contributing to impactful AI/ML research, intelligent software systems, and engineering teams.',
    paragraphs: [
      'I am motivated by building dependable software that solves tangible problems—ranging from clinical decision support to high-throughput backend architectures.',
      'Currently seeking internships, research collaborations, and software/ML engineering roles where strong fundamentals and continuous learning create meaningful impact.',
    ],
    highlight: 'Internships • AI/ML Research • Software Engineering',
  },
];

export function PinnedAboutSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="about" className="relative py-24 md:py-32 border-t border-white/[0.08] overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 right-10 w-96 h-96 bg-[#38D9FF]/[0.05] rounded-full blur-[130px] -z-10"
        aria-hidden="true"
      />

      <Container size="wide">
        <SectionHeader
          index="01"
          tag="About"
          title="Background & Engineering Focus"
          subtitle="Academic & Technical Profile"
          description="An overview of my academic training at NIST University, core technical interests, and engineering approach."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Chapter Selector & Education Snapshot */}
          <div className="lg:col-span-4 space-y-3">
            {CHAPTERS.map((ch, idx) => {
              const isSelected = activeTab === idx;
              return (
                <button
                  key={ch.id}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                    isSelected
                      ? 'border-[#38D9FF]/50 bg-[#0D1118] shadow-[0_0_28px_-8px_rgba(56,217,255,0.22)]'
                      : 'border-white/[0.08] bg-[#080B10] hover:border-white/20 hover:bg-[#0D1118]/80'
                  }`}
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                        isSelected
                          ? 'border-[#38D9FF]/50 bg-[#38D9FF]/10 text-[#38D9FF]'
                          : 'border-white/10 bg-[#030405] text-[#9AA5B5] group-hover:text-[#F5F7FA]'
                      }`}
                    >
                      {ch.icon}
                    </div>
                    <div>
                      <span
                        className={`font-mono text-[10px] tracking-[0.16em] uppercase block ${
                          isSelected ? 'text-[#38D9FF]' : 'text-[#6C7787]'
                        }`}
                      >
                        {ch.id} — Chapter
                      </span>
                      <h3 className="font-heading text-base font-semibold text-[#F5F7FA] leading-tight">
                        {ch.title}
                      </h3>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 transition-transform ${
                      isSelected
                        ? 'translate-x-1 text-[#38D9FF]'
                        : 'text-[#6C7787] group-hover:translate-x-0.5 group-hover:text-[#F5F7FA]'
                    }`}
                  />
                </button>
              );
            })}

            {/* Formal Education Snapshot */}
            <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#080B10] p-5 space-y-2.5">
              <div className="flex items-center gap-2.5 text-[#38D9FF] border-b border-white/[0.08] pb-3 font-mono text-[11px] tracking-[0.16em] uppercase font-semibold">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>
              <p className="font-heading text-sm text-[#F5F7FA] font-semibold leading-snug">
                {EDUCATION_DATA[0].degree}
              </p>
              <p className="font-sans text-xs text-[#9AA5B5]">
                {EDUCATION_DATA[0].institution}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="px-2.5 py-0.5 rounded-full bg-[#C7FF55]/10 text-[#C7FF55] font-mono text-xs font-semibold border border-[#C7FF55]/25">
                  {EDUCATION_DATA[0].grade}
                </span>
                <span className="font-mono text-[11px] text-[#9AA5B5]">
                  {EDUCATION_DATA[0].duration}
                </span>
              </div>
              <p className="font-mono text-[11px] text-[#6C7787]">
                {EDUCATION_DATA[0].location}
              </p>
            </div>
          </div>

          {/* Right Column: Animated Chapter Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-white/[0.1] bg-[#080B10] p-7 sm:p-10 shadow-2xl relative overflow-hidden"
              >
                <span
                  className="absolute top-4 right-6 font-display text-7xl text-white/[0.04] select-none pointer-events-none"
                  aria-hidden="true"
                >
                  {CHAPTERS[activeTab].id}
                </span>

                <div className="space-y-6 relative z-10">
                  <div>
                    <span className="font-mono text-[11px] text-[#38D9FF] font-semibold tracking-[0.18em] uppercase block">
                      {CHAPTERS[activeTab].subtitle}
                    </span>
                    <h3 className="font-heading text-2xl sm:text-4xl font-semibold text-[#F5F7FA] mt-1.5">
                      {CHAPTERS[activeTab].title}
                    </h3>
                  </div>

                  <div className="border-l-2 border-[#38D9FF] pl-4 py-1.5 bg-gradient-to-r from-[#38D9FF]/[0.06] to-transparent">
                    <p className="font-sans text-lg sm:text-xl font-medium text-[#F5F7FA] leading-snug">
                      &ldquo;{CHAPTERS[activeTab].lead}&rdquo;
                    </p>
                  </div>

                  <div className="space-y-4 font-sans text-sm sm:text-base text-[#9AA5B5] leading-relaxed">
                    {CHAPTERS[activeTab].paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-[#0D1118] px-4 py-3 font-mono text-xs text-[#C7FF55] flex flex-wrap items-center justify-between gap-2">
                    <span className="tracking-wide">{CHAPTERS[activeTab].highlight}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
