'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, MotionValue } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Counter } from '@/components/ui/Counter';
import { EDUCATION_DATA, PROJECTS, ACHIEVEMENTS } from '@/lib/constants';
import { User, Cpu, Compass, ArrowRight, GraduationCap } from 'lucide-react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const BIO_STATEMENT =
  'I am a Computer Science & Engineering undergraduate at NIST University specializing in Data Science. My work focuses on empirical machine learning, clinical healthcare AI pipelines, and practical software systems built from strong algorithmic fundamentals.';

const CHAPTERS = [
  {
    id: '01',
    title: 'Who I Am',
    subtitle: 'Academic Background',
    icon: <User className="h-4 w-4" />,
    lead: 'Computer Science & Engineering student at NIST University maintaining an 8.75 / 10 CGPA.',
    paragraphs: [
      'My academic training centers on understanding data structures, algorithms, and statistical foundations from first principles, turning mathematical ideas into clean software.',
      'Rather than treating machine learning models as opaque black boxes, I focus on preprocessing integrity, feature behavior, and reproducible evaluation.',
    ],
    highlight: '8.75 / 10 CGPA • NIST University • B-Tech CSE (Data Science)',
  },
  {
    id: '02',
    title: 'What I Build',
    subtitle: 'Applied AI & Software Systems',
    icon: <Cpu className="h-4 w-4" />,
    lead: 'Phenotype-driven rare disease ranking, clinical OCR intake platforms, and NIST-compliant storage sanitization.',
    paragraphs: [
      'Built an end-to-end rare disease prediction architecture in PyTorch using Human Phenotype Ontology (HPO) embeddings, evaluated with Top-K accuracy and Mean Reciprocal Rank (MRR).',
      'Developed MediKiosk for automated patient case taking and medical document OCR, alongside SecureWipe Enterprise v2.0 aligned with NIST SP 800-88 standards.',
    ],
    highlight: 'PyTorch • FastAPI • React • Go / Rust • NIST SP 800-88',
  },
  {
    id: '03',
    title: 'What I Seek',
    subtitle: 'Internships & Research Goals',
    icon: <Compass className="h-4 w-4" />,
    lead: 'Contributing to impactful AI/ML research, intelligent software products, and engineering teams.',
    paragraphs: [
      'I enjoy solving practical real-world problems through computing—from healthcare decision support to dependable backend systems.',
      'Actively seeking software engineering and AI/ML internship and research opportunities.',
    ],
    highlight: 'Internships • AI/ML Research • Software Engineering',
  },
];

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.28, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em] text-[#35261F]">
      {word}
    </motion.span>
  );
}

export function PinnedAboutSection() {
  const [activeTab, setActiveTab] = useState(0);
  const bioRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const { scrollYProgress } = useScroll({
    target: bioRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  const words = BIO_STATEMENT.split(' ');

  return (
    <section id="about" className="relative py-24 md:py-32 border-t border-[#E9DCCF] bg-[#FFFFFF] overflow-hidden">
      <Container size="wide">
        <SectionHeader
          index="01"
          tag="ABOUT ME"
          title="Background & Problem-Solving Approach"
          subtitle="NIST University"
          description="Computer Science & Engineering (Data Science) studies, technical interests, and software development goals."
        />

        {/* Word-by-Word Scroll Highlight Statement on Peach Card */}
        <div
          ref={bioRef}
          className="mb-12 rounded-3xl border border-[#F36C55]/25 bg-gradient-to-br from-[#FFF8EC] via-[#FFE1C6]/45 to-[#FFF0B3]/50 p-7 sm:p-10 md:p-12"
        >
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF642D] block mb-4">
            Overview
          </span>
          <p className="font-heading text-xl sm:text-2xl md:text-3xl font-semibold leading-[1.4] tracking-tight text-[#35261F]">
            {prefersReducedMotion
              ? BIO_STATEMENT
              : words.map((word, idx) => {
                  const start = idx / words.length;
                  const end = Math.min(start + 1.5 / words.length, 1);
                  return (
                    <ScrollWord
                      key={`${word}-${idx}`}
                      word={word}
                      progress={scrollYProgress}
                      range={[start, end]}
                    />
                  );
                })}
          </p>
        </div>

        {/* Colour-Blocked Verified Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-14">
          <div className="rounded-2xl border border-[#FF642D]/30 bg-[#FFF8EC] p-6">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#69554C] block">
              Academic CGPA
            </span>
            <div className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#FF642D]">
              <Counter value={8.75} decimals={2} />
              <span className="text-sm text-[#69554C] font-normal ml-1.5">/ 10</span>
            </div>
            <span className="font-mono text-[11px] text-[#69554C] block mt-1.5">
              NIST University
            </span>
          </div>

          <div className="rounded-2xl border border-[#FFB800]/50 bg-[#FFF0B3]/65 p-6">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#69554C] block">
              Graduation Year
            </span>
            <div className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#35261F]">
              <Counter value={2028} />
            </div>
            <span className="font-mono text-[11px] text-[#69554C] block mt-1.5">
              2024 — 2028 Cohort
            </span>
          </div>

          <div className="rounded-2xl border border-[#F36C55]/35 bg-[#FFE1C6]/65 p-6">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#69554C] block">
              Completed Projects
            </span>
            <div className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#35261F]">
              <Counter value={PROJECTS.length} prefix="0" />
            </div>
            <span className="font-mono text-[11px] text-[#69554C] block mt-1.5">
              AI, Data &amp; Systems
            </span>
          </div>

          <div className="rounded-2xl border border-[#1E8E5A]/30 bg-[#FFF8EC] p-6">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#69554C] block">
              Honors &amp; Certs
            </span>
            <div className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#1E8E5A]">
              <Counter value={ACHIEVEMENTS.length} prefix="0" />
            </div>
            <span className="font-mono text-[11px] text-[#69554C] block mt-1.5">
              Verified Credentials
            </span>
          </div>
        </div>

        {/* Interactive Chapter Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-3">
            {CHAPTERS.map((ch, idx) => {
              const isSelected = activeTab === idx;
              return (
                <button
                  key={ch.id}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                    isSelected
                      ? 'border-[#FF642D] bg-[#FFF8EC] shadow-glow-orange'
                      : 'border-[#E9DCCF] bg-white hover:border-[#FFB800] hover:bg-[#FFF8EC]/60'
                  }`}
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                        isSelected
                          ? 'border-[#FF642D] bg-[#FF642D] text-white'
                          : 'border-[#E9DCCF] bg-[#FFF8EC] text-[#69554C] group-hover:text-[#FF642D]'
                      }`}
                    >
                      {ch.icon}
                    </div>
                    <div>
                      <span
                        className={`font-mono text-[10px] font-bold tracking-[0.16em] uppercase block ${
                          isSelected ? 'text-[#FF642D]' : 'text-[#8A7469]'
                        }`}
                      >
                        {ch.id} — Chapter
                      </span>
                      <h3 className="font-heading text-base font-bold text-[#35261F]">
                        {ch.title}
                      </h3>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 transition-transform ${
                      isSelected ? 'translate-x-1 text-[#FF642D]' : 'text-[#8A7469] group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}

            <div className="mt-4 rounded-2xl border border-[#FFB800]/50 bg-[#FFF0B3]/50 p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#FF642D] border-b border-[#E9DCCF] pb-2.5 font-mono text-[11px] tracking-[0.16em] uppercase font-bold">
                <GraduationCap className="h-4 w-4" />
                <span>Degree Track</span>
              </div>
              <p className="font-heading text-sm text-[#35261F] font-bold">
                {EDUCATION_DATA[0].degree}
              </p>
              <p className="font-mono text-xs text-[#69554C]">
                {EDUCATION_DATA[0].institution} • {EDUCATION_DATA[0].duration}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border-[1.5px] border-[#E9DCCF] bg-[#FFF8EC] p-7 sm:p-10 relative overflow-hidden shadow-warm-sm"
              >
                <span
                  className="pointer-events-none absolute top-3 right-6 font-display text-8xl text-[#FF642D]/10 select-none"
                  aria-hidden="true"
                >
                  {CHAPTERS[activeTab].id}
                </span>

                <div className="space-y-5 relative z-10">
                  <div>
                    <span className="font-mono text-[11px] text-[#FF642D] font-bold tracking-[0.18em] uppercase block">
                      {CHAPTERS[activeTab].subtitle}
                    </span>
                    <h3 className="font-heading text-2xl sm:text-4xl font-bold text-[#35261F] mt-1.5">
                      {CHAPTERS[activeTab].title}
                    </h3>
                  </div>

                  <div className="border-l-4 border-[#FFB800] pl-4 py-2 bg-white/80 rounded-r-xl">
                    <p className="font-sans text-lg sm:text-xl font-semibold text-[#35261F] leading-snug">
                      &ldquo;{CHAPTERS[activeTab].lead}&rdquo;
                    </p>
                  </div>

                  <div className="space-y-4 font-sans text-sm sm:text-base text-[#69554C] leading-relaxed">
                    {CHAPTERS[activeTab].paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  <div className="rounded-xl border border-[#FFB800]/50 bg-[#FFE15A]/45 px-4 py-3 font-mono text-xs font-bold text-[#35261F]">
                    {CHAPTERS[activeTab].highlight}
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
