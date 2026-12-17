'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  GraduationCap,
  Briefcase,
  Cpu,
  Calendar,
  MapPin,
  FileText,
  ChevronRight,
  FileCheck2,
  ArrowUpRight,
} from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { EDUCATION_DATA, EXPERIENCE_DATA } from '@/lib/constants';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface TimelineNode {
  id: string;
  type: 'education' | 'experience' | 'training';
  roleOrDegree: string;
  institution: string;
  location: string;
  period: string;
  badge: string;
  accent: 'red' | 'yellow';
  certificateUrl?: string;
  certificateLabel?: string;
  secondaryDocUrl?: string;
  secondaryDocLabel?: string;
  bullets: string[];
  tags: string[];
}

const TIMELINE_DATA: TimelineNode[] = [
  {
    id: 'exp-1',
    type: 'experience',
    roleOrDegree: EXPERIENCE_DATA[0].role,
    institution: EXPERIENCE_DATA[0].organization,
    location: EXPERIENCE_DATA[0].location,
    period: EXPERIENCE_DATA[0].duration,
    badge: 'Industry Internship • UMID300926111651',
    accent: 'red',
    certificateUrl: '/certificates/unified-mentor-offer-letter.pdf',
    certificateLabel: 'Offer Letter',
    bullets: EXPERIENCE_DATA[0].highlights,
    tags: ['Python', 'Scikit-learn', 'Feature Engineering', 'EDA', 'Supervised ML'],
  },
  {
    id: 'exp-2',
    type: 'training',
    roleOrDegree: EXPERIENCE_DATA[1].role,
    institution: EXPERIENCE_DATA[1].organization,
    location: EXPERIENCE_DATA[1].location,
    period: EXPERIENCE_DATA[1].duration,
    badge: 'Technical Training • ISL-885059',
    accent: 'yellow',
    certificateUrl: '/certificates/india-space-lab-certificate.pdf',
    secondaryDocUrl: '/certificates/india-space-lab-completion-letter.pdf',
    secondaryDocLabel: 'Completion Letter',
    bullets: EXPERIENCE_DATA[1].highlights,
    tags: ['Sensor Telemetry', 'GIS Remote Sensing', 'Embedded Systems'],
  },
  {
    id: 'edu-1',
    type: 'education',
    roleOrDegree: EDUCATION_DATA[0].degree,
    institution: EDUCATION_DATA[0].institution,
    location: EDUCATION_DATA[0].location,
    period: EDUCATION_DATA[0].duration,
    badge: EDUCATION_DATA[0].grade,
    accent: 'red',
    bullets: [
      EDUCATION_DATA[0].description,
      'Applied coursework across Data Structures, Object-Oriented Programming (C++), Database Management Systems, and Machine Learning Foundations.',
    ],
    tags: [
      'Data Structures & Algorithms',
      'Machine Learning',
      'DBMS',
      'Probability & Statistics',
      'Linear Algebra',
    ],
  },
];

/**
 * Pure-white Experience & Education section featuring an animated red-orange-yellow timeline spine.
 */
export function TrajectorySection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.8', 'end 0.65'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 md:py-32 border-t border-[#F0DFD3] bg-white overflow-hidden"
    >
      <div id="trajectory" className="absolute -top-24 left-0 pointer-events-none" />

      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="flex-1">
            <SectionHeader
              index="04"
              tag="EDUCATION & EXPERIENCE"
              title="Academic & Industry"
              subtitle="Track Record"
              description="Verified education at NIST University, industry internship, and technical training milestones."
              className="mb-0 md:mb-0"
            />
          </div>

          <Link
            href="/cv"
            className="inline-flex items-center gap-2.5 self-start md:self-auto px-5 py-3 rounded-full border border-[#F0DFD3] bg-[#FFF9F5] hover:border-[#F12D36] text-[#342923] hover:text-[#F12D36] font-mono text-xs font-bold tracking-[0.14em] uppercase transition-all shrink-0 shadow-sm"
            data-cursor="pointer"
          >
            <FileText className="w-4 h-4 text-[#F12D36]" />
            <span>Open CV</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div ref={timelineRef} className="relative pl-7 sm:pl-11 lg:pl-14">
          <div
            className="absolute left-2.5 sm:left-4 lg:left-6 top-2 bottom-2 w-[3px] bg-[#FFE1D2] rounded-full"
            aria-hidden="true"
          />

          <motion.div
            style={{ scaleY: prefersReducedMotion ? 1 : lineScaleY }}
            className="origin-top absolute left-2.5 sm:left-4 lg:left-6 top-2 bottom-2 w-[3px] rounded-full bg-gradient-to-b from-[#F12D36] via-[#FF6500] to-[#FFD43B]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {TIMELINE_DATA.map((node, index) => {
              const isYellow = node.accent === 'yellow';

              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <div
                    className={`absolute -left-[25px] sm:-left-[34px] lg:-left-[42px] top-7 flex h-8 w-8 items-center justify-center rounded-xl border-2 bg-white shadow-sm ${
                      isYellow
                        ? 'border-[#FF8A00] text-[#FF6500]'
                        : 'border-[#F12D36] text-[#F12D36]'
                    }`}
                  >
                    {node.type === 'experience' && <Briefcase className="w-4 h-4" />}
                    {node.type === 'training' && <Cpu className="w-4 h-4" />}
                    {node.type === 'education' && <GraduationCap className="w-4 h-4" />}
                  </div>

                  <SpotlightCard
                    spotlightColor={isYellow ? 'rgba(255, 212, 59, 0.24)' : 'rgba(241, 45, 54, 0.12)'}
                    className={`rounded-3xl p-6 sm:p-8 ${
                      isYellow ? 'bg-[#FFF9F5]' : 'bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F0DFD3] pb-4 mb-5">
                      <div>
                        <span
                          className={`inline-block px-3 py-0.5 rounded-full font-mono text-[11px] font-bold border mb-2 ${
                            isYellow
                              ? 'border-[#FF8A00]/50 bg-[#FFD43B] text-[#342923]'
                              : 'border-[#F12D36]/30 bg-[#FFE1D2] text-[#F12D36]'
                          }`}
                        >
                          {node.badge}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#342923]">
                          {node.roleOrDegree}
                        </h3>
                        <p className="text-sm font-mono font-bold text-[#FF6500] mt-1">
                          {node.institution}
                        </p>
                      </div>

                      <div className="text-left sm:text-right font-mono text-xs text-[#74645C] space-y-2 font-medium">
                        {node.certificateUrl && (
                          <div className="flex flex-wrap sm:justify-end items-center gap-2">
                            {node.secondaryDocUrl && node.secondaryDocLabel && (
                              <a
                                href={node.secondaryDocUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-[#F0DFD3] bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#342923] hover:border-[#FF6500] hover:text-[#F12D36] transition-colors"
                                data-cursor="open"
                              >
                                <FileText className="w-3 h-3 text-[#FF6500]" />
                                <span>{node.secondaryDocLabel}</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </a>
                            )}
                            <a
                              href={node.certificateUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-[#F12D36]/30 bg-[#FFE1D2] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F12D36] hover:bg-[#F12D36] hover:text-white transition-colors"
                              data-cursor="open"
                            >
                              <FileCheck2 className="w-3 h-3" />
                              <span>{node.certificateLabel || 'Certificate'}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                          </div>
                        )}
                        <div className="flex items-center sm:justify-end gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#F12D36]" />
                          <span>{node.period}</span>
                        </div>
                        <div className="flex items-center sm:justify-end gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#FF8A00]" />
                          <span>{node.location}</span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-2.5 mb-5">
                      {node.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-xs sm:text-sm text-[#74645C] leading-relaxed"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#F12D36] mt-1.5 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-[#F0DFD3] flex flex-wrap gap-2">
                      {node.tags.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 rounded-lg bg-[#FFF2E8] border border-[#F0DFD3] font-mono text-xs font-semibold text-[#342923]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
