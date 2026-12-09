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
  accent: 'orange' | 'yellow';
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
    badge: 'Industry Internship',
    accent: 'orange',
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
    badge: 'Technical Training',
    accent: 'yellow',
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
    accent: 'orange',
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
      className="relative py-24 md:py-32 border-t border-[#E9DCCF] bg-[#FFE1C6]/35 overflow-hidden"
    >
      <div id="trajectory" className="absolute -top-24 left-0 pointer-events-none" />

      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="flex-1">
            <SectionHeader
              index="04"
              tag="EDUCATION & EXPERIENCE"
              title="Academic & Industry Timeline"
              subtitle="Track Record"
              description="Verified education at NIST University, industry internship, and technical training milestones."
              className="mb-0 md:mb-0"
            />
          </div>

          <Link
            href="/resume"
            className="inline-flex items-center gap-2.5 self-start md:self-auto px-5 py-3 rounded-full border border-[#E9DCCF] bg-white hover:border-[#FF642D] text-[#35261F] hover:text-[#FF642D] font-mono text-xs font-bold tracking-[0.14em] uppercase transition-all shrink-0 shadow-warm-sm"
            data-cursor="pointer"
          >
            <FileText className="w-4 h-4 text-[#FF642D]" />
            <span>Open Resume</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div ref={timelineRef} className="relative pl-7 sm:pl-11 lg:pl-14">
          <div
            className="absolute left-2.5 sm:left-4 lg:left-6 top-2 bottom-2 w-[3px] bg-[#E9DCCF] rounded-full"
            aria-hidden="true"
          />

          <motion.div
            style={{ scaleY: prefersReducedMotion ? 1 : lineScaleY }}
            className="origin-top absolute left-2.5 sm:left-4 lg:left-6 top-2 bottom-2 w-[3px] rounded-full bg-gradient-to-b from-[#FF642D] via-[#F36C55] to-[#FFB800]"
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
                        ? 'border-[#FFB800] text-[#FFB800]'
                        : 'border-[#FF642D] text-[#FF642D]'
                    }`}
                  >
                    {node.type === 'experience' && <Briefcase className="w-4 h-4" />}
                    {node.type === 'training' && <Cpu className="w-4 h-4" />}
                    {node.type === 'education' && <GraduationCap className="w-4 h-4" />}
                  </div>

                  <SpotlightCard
                    spotlightColor={isYellow ? 'rgba(255, 184, 0, 0.16)' : 'rgba(255, 100, 45, 0.14)'}
                    className="rounded-3xl p-6 sm:p-8"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E9DCCF] pb-4 mb-5">
                      <div>
                        <span
                          className={`inline-block px-3 py-0.5 rounded-full font-mono text-[11px] font-bold border mb-2 ${
                            isYellow
                              ? 'border-[#FFB800]/60 bg-[#FFF0B3] text-[#35261F]'
                              : 'border-[#FF642D]/30 bg-[#FFE1C6] text-[#FF642D]'
                          }`}
                        >
                          {node.badge}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#35261F]">
                          {node.roleOrDegree}
                        </h3>
                        <p className="text-sm font-mono font-bold text-[#FF642D] mt-1">
                          {node.institution}
                        </p>
                      </div>

                      <div className="text-left sm:text-right font-mono text-xs text-[#69554C] space-y-1.5 font-medium">
                        <div className="flex items-center sm:justify-end gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#FF642D]" />
                          <span>{node.period}</span>
                        </div>
                        <div className="flex items-center sm:justify-end gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#FFB800]" />
                          <span>{node.location}</span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-2.5 mb-5">
                      {node.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-xs sm:text-sm text-[#69554C] leading-relaxed"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#FF642D] mt-1.5 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-[#E9DCCF] flex flex-wrap gap-2">
                      {node.tags.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 rounded-lg bg-[#FFF8EC] border border-[#E9DCCF] font-mono text-xs font-semibold text-[#35261F]"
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
