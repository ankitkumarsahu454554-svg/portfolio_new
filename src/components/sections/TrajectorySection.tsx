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
  accent: 'cyan' | 'lime';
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
    accent: 'cyan',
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
    accent: 'cyan',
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
    accent: 'lime',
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
    offset: ['start 0.78', 'end 0.65'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-24 md:py-32 border-t border-white/[0.08] overflow-hidden">
      <div id="trajectory" className="absolute -top-24 left-0 pointer-events-none" />

      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="flex-1">
            <SectionHeader
              index="04"
              tag="EDUCATION & EXPERIENCE"
              title="Academic & Industry Timeline"
              subtitle="Track Record"
              description="Internships, technical training, and B-Tech Computer Science & Engineering studies at NIST University."
              className="mb-0 md:mb-0"
            />
          </div>

          <Link
            href="/resume"
            className="inline-flex items-center gap-2.5 self-start md:self-auto px-5 py-3 rounded-full border border-white/[0.12] bg-[#0B0F14] hover:border-[#22D3EE] text-[#F5F7FA] hover:text-[#22D3EE] font-mono text-xs tracking-[0.14em] uppercase transition-all shrink-0"
            data-cursor="pointer"
          >
            <FileText className="w-4 h-4 text-[#22D3EE]" />
            <span>Open Resume</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div ref={timelineRef} className="relative pl-6 sm:pl-10 lg:pl-14">
          {/* Background Static Rail */}
          <div
            className="absolute left-2 sm:left-4 lg:left-6 top-2 bottom-2 w-[2px] bg-white/[0.08] rounded-full"
            aria-hidden="true"
          />

          {/* Scroll-Drawn Active Line */}
          <motion.div
            style={{ scaleY: prefersReducedMotion ? 1 : lineScaleY }}
            className="origin-top absolute left-2 sm:left-4 lg:left-6 top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-[#22D3EE] via-[#22D3EE] to-[#A3E635] shadow-[0_0_16px_rgba(34,211,238,0.5)]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {TIMELINE_DATA.map((node, index) => {
              const isLime = node.accent === 'lime';

              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  {/* Node Dot on Timeline */}
                  <div
                    className={`absolute -left-[22px] sm:-left-[30px] lg:-left-[38px] top-7 flex h-7 w-7 items-center justify-center rounded-full border bg-[#05070A] ${
                      isLime
                        ? 'border-[#A3E635] text-[#A3E635] shadow-[0_0_14px_rgba(163,230,53,0.45)]'
                        : 'border-[#22D3EE] text-[#22D3EE] shadow-[0_0_14px_rgba(34,211,238,0.45)]'
                    }`}
                  >
                    {node.type === 'experience' && <Briefcase className="w-3.5 h-3.5" />}
                    {node.type === 'training' && <Cpu className="w-3.5 h-3.5" />}
                    {node.type === 'education' && <GraduationCap className="w-3.5 h-3.5" />}
                  </div>

                  <SpotlightCard
                    spotlightColor={isLime ? 'rgba(163, 230, 53, 0.12)' : 'rgba(34, 211, 238, 0.14)'}
                    className="rounded-3xl p-6 sm:p-8"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-4 mb-5">
                      <div>
                        <span
                          className={`inline-block px-3 py-0.5 rounded-full font-mono text-[11px] font-semibold border mb-2 ${
                            isLime
                              ? 'border-[#A3E635]/30 bg-[#A3E635]/10 text-[#A3E635]'
                              : 'border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]'
                          }`}
                        >
                          {node.badge}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-heading font-semibold text-[#F5F7FA]">
                          {node.roleOrDegree}
                        </h3>
                        <p className="text-sm font-mono text-[#22D3EE] mt-1">
                          {node.institution}
                        </p>
                      </div>

                      <div className="text-left sm:text-right font-mono text-xs text-[#9AA4B2] space-y-1.5">
                        <div className="flex items-center sm:justify-end gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#22D3EE]" />
                          <span>{node.period}</span>
                        </div>
                        <div className="flex items-center sm:justify-end gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{node.location}</span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-2.5 mb-5">
                      {node.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-xs sm:text-sm text-[#9AA4B2] leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] mt-2 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-2">
                      {node.tags.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 rounded-lg bg-[#05070A] border border-white/[0.08] font-mono text-xs text-[#9AA4B2]"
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
