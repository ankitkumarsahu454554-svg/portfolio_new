'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, MotionValue } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Counter } from '@/components/ui/Counter';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { EDUCATION_DATA, PROJECTS, ACHIEVEMENTS } from '@/lib/constants';
import { User, Cpu, Compass, ArrowRight, GraduationCap } from 'lucide-react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const BIO_STATEMENT =
  'I am a Computer Science & Engineering undergraduate at NIST University specializing in Data Science. My work focuses on empirical machine learning, clinical healthcare AI pipelines, and dependable software systems engineered from first principles.';

const CHAPTERS = [
  {
    id: '01',
    title: 'Who I Am',
    subtitle: 'Foundation & Academic Rigor',
    icon: <User className="h-4 w-4" />,
    lead: 'Computer Science & Engineering student at NIST University maintaining an 8.75 / 10 CGPA.',
    paragraphs: [
      'My academic focus centers on understanding algorithms from first principles, translating mathematical models into clean code, and validating systems against real datasets.',
      'Rather than treating machine learning as a black box, I prioritize preprocessing integrity, statistical rigor, and reproducible evaluation.',
    ],
    highlight: '8.75 / 10 CGPA • NIST University • B-Tech CSE (Data Science)',
  },
  {
    id: '02',
    title: 'What I Build',
    subtitle: 'Applied AI & Software Systems',
    icon: <Cpu className="h-4 w-4" />,
    lead: 'Phenotype-driven rare disease ranking, clinical OCR triage platforms, and NIST-compliant storage utilities.',
    paragraphs: [
      'Built an end-to-end rare disease prediction network in PyTorch using Human Phenotype Ontology (HPO) embeddings, evaluated with Top-K accuracy and Mean Reciprocal Rank (MRR).',
      'Engineered MediKiosk for automated patient case intake and medical document OCR, and SecureWipe Enterprise v2.0 for NIST SP 800-88 compliant media sanitization.',
    ],
    highlight: 'PyTorch • FastAPI • React • Go / Rust • NIST SP 800-88',
  },
  {
    id: '03',
    title: 'What I Seek',
    subtitle: 'Research & Engineering Impact',
    icon: <Compass className="h-4 w-4" />,
    lead: 'Contributing to impactful AI/ML research, intelligent products, and software engineering teams.',
    paragraphs: [
      'I enjoy building practical technology solutions that address real-world bottlenecks—from healthcare diagnostics to low-level systems engineering.',
      'Actively seeking internships, research collaborations, and software/ML engineering opportunities.',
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
  const opacity = useTransform(progress, range, [0.24, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em] text-[#F5F7FA]">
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
    <section id="about" className="relative py-24 md:py-32 border-t border-white/[0.08] overflow-hidden">
      <Container size="wide">
        <SectionHeader
          index="01"
          tag="ABOUT"
          title="Background & Engineering Philosophy"
          subtitle="Academic & Technical Profile"
          description="An overview of my Data Science coursework at NIST University, empirical engineering approach, and goals."
        />

        {/* Word-by-Word Scroll Highlight Statement */}
        <div ref={bioRef} className="mb-14 rounded-3xl border border-white/[0.08] bg-[#0B0F14]/80 p-7 sm:p-10 md:p-12 backdrop-blur-md">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#22D3EE] block mb-4">
            Overview
          </span>
          <p className="font-heading text-xl sm:text-2xl md:text-3xl font-medium leading-[1.4] tracking-tight">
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

        {/* Real Verified Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-14">
          <SpotlightCard className="p-6" spotlightColor="rgba(34, 211, 238, 0.16)">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AA4B2] block">
              Academic CGPA
            </span>
            <div className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#22D3EE]">
              <Counter value={8.75} decimals={2} />
              <span className="text-sm text-[#9AA4B2] font-normal ml-1.5">/ 10</span>
            </div>
            <span className="font-mono text-[11px] text-[#9AA4B2] block mt-1.5">
              NIST University
            </span>
          </SpotlightCard>

          <SpotlightCard className="p-6" spotlightColor="rgba(163, 230, 53, 0.14)">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AA4B2] block">
              Graduation Cohort
            </span>
            <div className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#A3E635]">
              <Counter value={2028} />
            </div>
            <span className="font-mono text-[11px] text-[#9AA4B2] block mt-1.5">
              2024 — 2028 B-Tech
            </span>
          </SpotlightCard>

          <SpotlightCard className="p-6" spotlightColor="rgba(34, 211, 238, 0.16)">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AA4B2] block">
              Engineered Systems
            </span>
            <div className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#F5F7FA]">
              <Counter value={PROJECTS.length} prefix="0" />
            </div>
            <span className="font-mono text-[11px] text-[#9AA4B2] block mt-1.5">
              AI, Healthcare &amp; Security
            </span>
          </SpotlightCard>

          <SpotlightCard className="p-6" spotlightColor="rgba(163, 230, 53, 0.14)">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AA4B2] block">
              Honors &amp; Certs
            </span>
            <div className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#F5F7FA]">
              <Counter value={ACHIEVEMENTS.length} prefix="0" />
            </div>
            <span className="font-mono text-[11px] text-[#9AA4B2] block mt-1.5">
              Verified Credentials
            </span>
          </SpotlightCard>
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
                      ? 'border-[#22D3EE]/50 bg-[#0B0F14] shadow-[0_0_28px_-8px_rgba(34,211,238,0.22)]'
                      : 'border-white/[0.08] bg-[#0B0F14]/60 hover:border-white/20 hover:bg-[#0B0F14]'
                  }`}
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                        isSelected
                          ? 'border-[#22D3EE]/50 bg-[#22D3EE]/10 text-[#22D3EE]'
                          : 'border-white/10 bg-[#05070A] text-[#9AA4B2] group-hover:text-[#F5F7FA]'
                      }`}
                    >
                      {ch.icon}
                    </div>
                    <div>
                      <span
                        className={`font-mono text-[10px] tracking-[0.16em] uppercase block ${
                          isSelected ? 'text-[#22D3EE]' : 'text-[#6E7887]'
                        }`}
                      >
                        {ch.id} — Chapter
                      </span>
                      <h3 className="font-heading text-base font-semibold text-[#F5F7FA]">
                        {ch.title}
                      </h3>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 transition-transform ${
                      isSelected ? 'translate-x-1 text-[#22D3EE]' : 'text-[#6E7887] group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}

            <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#0B0F14] p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#22D3EE] border-b border-white/[0.08] pb-2.5 font-mono text-[11px] tracking-[0.16em] uppercase font-semibold">
                <GraduationCap className="h-4 w-4" />
                <span>Degree Track</span>
              </div>
              <p className="font-heading text-sm text-[#F5F7FA] font-semibold">
                {EDUCATION_DATA[0].degree}
              </p>
              <p className="font-mono text-xs text-[#9AA4B2]">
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
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-white/[0.08] bg-[#0B0F14] p-7 sm:p-10 relative overflow-hidden"
              >
                <div className="space-y-5 relative z-10">
                  <div>
                    <span className="font-mono text-[11px] text-[#22D3EE] font-semibold tracking-[0.18em] uppercase block">
                      {CHAPTERS[activeTab].subtitle}
                    </span>
                    <h3 className="font-heading text-2xl sm:text-4xl font-bold text-[#F5F7FA] mt-1.5">
                      {CHAPTERS[activeTab].title}
                    </h3>
                  </div>

                  <div className="border-l-2 border-[#22D3EE] pl-4 py-1.5 bg-gradient-to-r from-[#22D3EE]/[0.07] to-transparent">
                    <p className="font-sans text-lg sm:text-xl font-medium text-[#F5F7FA] leading-snug">
                      &ldquo;{CHAPTERS[activeTab].lead}&rdquo;
                    </p>
                  </div>

                  <div className="space-y-4 font-sans text-sm sm:text-base text-[#9AA4B2] leading-relaxed">
                    {CHAPTERS[activeTab].paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-[#05070A] px-4 py-3 font-mono text-xs text-[#A3E635]">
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
