'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  MotionValue,
} from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Counter } from '@/components/ui/Counter';
import {
  EDUCATION_DATA,
  PROJECTS,
  ACHIEVEMENTS,
  SITE_CONFIG,
} from '@/lib/constants';
import {
  User,
  Cpu,
  Compass,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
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
  const opacity = useTransform(progress, range, [0.3, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em] text-[#342923]">
      {word}
    </motion.span>
  );
}

/**
 * Bright editorial About section on warm-white canvas with peach and bright yellow panels.
 */
export function PinnedAboutSection() {
  const [activeTab, setActiveTab] = useState(0);
  const bioRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const { scrollYProgress } = useScroll({
    target: bioRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  const words = BIO_STATEMENT.split(' ');
  const activeChapter = CHAPTERS[activeTab];

  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 md:py-32 border-t border-[#F0DFD3] bg-[#FFF9F5] overflow-hidden"
    >
      <Container size="wide">
        <SectionHeader
          index="01"
          tag="ABOUT ME"
          title="Background & Problem-Solving"
          subtitle="NIST University"
          description="Computer Science & Engineering (Data Science) studies, technical interests, and practical software development goals."
        />

        {/* Editorial Overview Statement + Embedded Portrait Thumbnail */}
        <div
          ref={bioRef}
          className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-[#FF6500]/25 bg-gradient-to-br from-[#FFFFFF] via-[#FFE1D2]/55 to-[#FFD43B]/30 p-6 sm:p-10 md:p-12 shadow-[0_14px_38px_rgba(241,45,54,0.06)]"
        >
          <div className="lg:col-span-9">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFD43B] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#342923] mb-5">
              Academic Overview
            </span>
            <p className="font-heading text-xl sm:text-2xl md:text-3xl font-semibold leading-[1.38] tracking-tight text-[#342923]">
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

          <div className="lg:col-span-3 flex flex-col items-center lg:items-end gap-3">
            <div className="relative w-32 sm:w-36 aspect-[4/5] rounded-2xl border-2 border-[#FF6500] bg-white overflow-hidden shadow-[0_12px_28px_rgba(241,45,54,0.16)]">
              <Image
                src={SITE_CONFIG.profileImagePath}
                alt="Ankit Kumar Sahu portrait"
                fill
                sizes="144px"
                className="object-cover object-top"
              />
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#F12D36] hover:text-[#FF6500] transition-colors"
            >
              <span>Full Profile</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Colour-Blocked Verified Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-14">
          <div className="rounded-2xl border border-[#F12D36]/30 bg-white p-5 sm:p-6 shadow-sm">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#74645C] block">
              Academic CGPA
            </span>
            <div className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#F12D36]">
              <Counter value={8.75} decimals={2} />
              <span className="text-sm text-[#74645C] font-normal ml-1.5">/ 10</span>
            </div>
            <span className="font-mono text-[11px] text-[#74645C] block mt-1.5">
              NIST University
            </span>
          </div>

          <div className="rounded-2xl border border-[#FF8A00]/45 bg-[#FFD43B]/80 p-5 sm:p-6 shadow-sm">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#342923] block">
              Graduation Cohort
            </span>
            <div className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#342923]">
              <Counter value={2028} />
            </div>
            <span className="font-mono text-[11px] text-[#74645C] block mt-1.5">
              2024 — 2028 Cohort
            </span>
          </div>

          <div className="rounded-2xl border border-[#FF6500]/35 bg-[#FFE1D2] p-5 sm:p-6 shadow-sm">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#74645C] block">
              Completed Projects
            </span>
            <div className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#342923]">
              <Counter value={PROJECTS.length} prefix="0" />
            </div>
            <span className="font-mono text-[11px] text-[#74645C] block mt-1.5">
              AI, Data &amp; Systems
            </span>
          </div>

          <div className="rounded-2xl border border-[#F12D36]/25 bg-gradient-to-br from-[#F12D36] to-[#FF6500] p-5 sm:p-6 text-white shadow-[0_12px_28px_rgba(241,45,54,0.18)]">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/85 block">
              Honors &amp; Certs
            </span>
            <div className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-white">
              <Counter value={ACHIEVEMENTS.length} prefix={ACHIEVEMENTS.length < 10 ? '0' : ''} />
            </div>
            <span className="font-mono text-[11px] text-white/85 block mt-1.5">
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
                      ? 'border-[#F12D36] bg-white shadow-[0_12px_30px_rgba(241,45,54,0.12)]'
                      : 'border-[#F0DFD3] bg-[#FFF2E8]/60 hover:border-[#FF6500] hover:bg-white'
                  }`}
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                        isSelected
                          ? 'border-[#F12D36] bg-gradient-to-br from-[#F12D36] to-[#FF6500] text-white'
                          : 'border-[#F0DFD3] bg-white text-[#74645C] group-hover:text-[#F12D36]'
                      }`}
                    >
                      {ch.icon}
                    </div>
                    <div>
                      <span
                        className={`font-mono text-[10px] font-bold tracking-[0.16em] uppercase block ${
                          isSelected ? 'text-[#F12D36]' : 'text-[#74645C]'
                        }`}
                      >
                        {ch.id} — {ch.subtitle}
                      </span>
                      <h3 className="font-heading text-base font-bold text-[#342923]">
                        {ch.title}
                      </h3>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform duration-300 ${
                      isSelected
                        ? 'text-[#F12D36] translate-x-1'
                        : 'text-[#74645C] group-hover:text-[#FF6500]'
                    }`}
                  />
                </button>
              );
            })}

            {/* Academic Degree Card */}
            <div className="rounded-2xl border border-[#F0DFD3] bg-white p-5 space-y-2.5 shadow-sm">
              <div className="flex items-center gap-2 text-[#F12D36]">
                <GraduationCap className="h-4 w-4" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                  Undergraduate Degree
                </span>
              </div>
              <p className="font-heading text-sm font-bold text-[#342923]">
                {EDUCATION_DATA[0]?.degree}
              </p>
              <p className="font-mono text-xs text-[#74645C]">
                {EDUCATION_DATA[0]?.institution} • {EDUCATION_DATA[0]?.duration}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[EDUCATION_DATA[0]?.grade, EDUCATION_DATA[0]?.location, 'Data Science Track']
                  .filter(Boolean)
                  .map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#FFF2E8] border border-[#F0DFD3] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#342923]"
                    >
                      {item}
                    </span>
                  ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-[#F0DFD3] bg-white p-7 sm:p-10 shadow-[0_18px_44px_rgba(241,45,54,0.08)] space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0DFD3] pb-5">
                  <div className="flex items-center gap-3">
                    <span className="rounded-xl bg-gradient-to-br from-[#F12D36] to-[#FF6500] px-3 py-1 font-mono text-xs font-bold text-white">
                      {activeChapter.id}
                    </span>
                    <div>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FF6500] block">
                        {activeChapter.subtitle}
                      </span>
                      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#342923]">
                        {activeChapter.title}
                      </h3>
                    </div>
                  </div>

                  <span className="rounded-full border border-[#FF8A00]/45 bg-[#FFD43B] px-3.5 py-1 font-mono text-[11px] font-bold text-[#342923]">
                    {activeChapter.highlight}
                  </span>
                </div>

                <p className="font-heading text-lg sm:text-xl font-semibold text-[#342923] leading-snug">
                  {activeChapter.lead}
                </p>

                <div className="space-y-4">
                  {activeChapter.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="font-sans text-sm sm:text-base text-[#74645C] leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
