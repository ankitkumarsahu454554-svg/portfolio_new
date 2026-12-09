'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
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
import { EDUCATION_DATA, EXPERIENCE_DATA } from '@/lib/constants';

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
    badge: 'Internship',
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
  const [activeNode, setActiveNode] = useState<string>('exp-1');

  return (
    <section id="experience" className="relative py-24 md:py-32 border-t border-white/[0.08] overflow-hidden">
      <div id="trajectory" className="absolute -top-24 left-0 pointer-events-none" />

      <div
        className="pointer-events-none absolute bottom-10 left-10 w-[440px] h-[440px] bg-[#38D9FF]/[0.045] rounded-full blur-[140px] -z-10"
        aria-hidden="true"
      />

      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="flex-1">
            <SectionHeader
              index="04"
              tag="Experience & Education"
              title="Academic & Industry Timeline"
              subtitle="Track Record"
              description="Verified internships, technical training, and ongoing B-Tech Computer Science & Engineering studies at NIST University."
              className="mb-0 md:mb-0"
            />
          </div>

          <Link
            href="/resume"
            className="inline-flex items-center gap-2.5 self-start md:self-auto px-5 py-3 rounded-full border border-white/15 bg-[#0D1118] hover:border-[#38D9FF] text-[#F5F7FA] hover:text-[#38D9FF] font-mono text-xs tracking-[0.14em] uppercase transition-all shrink-0"
            data-cursor="pointer"
          >
            <FileText className="w-4 h-4 text-[#38D9FF]" />
            <span>View Resume</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="relative">
          {/* Vertical line on desktop */}
          <div
            className="hidden lg:block absolute left-7 top-6 bottom-6 w-[1px] bg-gradient-to-b from-[#38D9FF]/60 via-white/15 to-[#C7FF55]/50"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {TIMELINE_DATA.map((node, index) => {
              const isSelected = activeNode === node.id;
              const isLime = node.accent === 'lime';

              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="relative flex flex-col lg:flex-row items-start gap-6 lg:gap-10"
                >
                  {/* Node Icon */}
                  <div
                    className={`hidden lg:flex shrink-0 w-14 h-14 rounded-2xl border items-center justify-center relative z-10 transition-colors ${
                      isSelected
                        ? 'border-[#38D9FF]/60 bg-[#0D1118] text-[#38D9FF]'
                        : 'border-white/10 bg-[#080B10] text-[#9AA5B5]'
                    }`}
                  >
                    {node.type === 'experience' && <Briefcase className="w-5 h-5" />}
                    {node.type === 'training' && <Cpu className="w-5 h-5" />}
                    {node.type === 'education' && <GraduationCap className="w-5 h-5 text-[#C7FF55]" />}
                  </div>

                  {/* Card */}
                  <div
                    onClick={() => setActiveNode(node.id)}
                    className={`w-full p-6 sm:p-8 rounded-3xl border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'border-[#38D9FF]/45 bg-[#0D1118] shadow-[0_24px_48px_-18px_rgba(0,0,0,0.9),0_0_28px_-10px_rgba(56,217,255,0.2)]'
                        : 'border-white/[0.08] bg-[#080B10] hover:border-white/20 hover:bg-[#0D1118]/70'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-4 mb-5">
                      <div>
                        <span
                          className={`inline-block px-3 py-0.5 rounded-full font-mono text-[11px] font-semibold border mb-2 ${
                            isLime
                              ? 'border-[#C7FF55]/30 bg-[#C7FF55]/10 text-[#C7FF55]'
                              : 'border-[#38D9FF]/30 bg-[#38D9FF]/10 text-[#38D9FF]'
                          }`}
                        >
                          {node.badge}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-heading font-semibold text-[#F5F7FA]">
                          {node.roleOrDegree}
                        </h3>
                        <p className="text-sm font-mono text-[#38D9FF] mt-1">
                          {node.institution}
                        </p>
                      </div>

                      <div className="text-left sm:text-right font-mono text-xs text-[#9AA5B5] space-y-1.5">
                        <div className="flex items-center sm:justify-end gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#38D9FF]" />
                          <span>{node.period}</span>
                        </div>
                        <div className="flex items-center sm:justify-end gap-1.5 text-[#6C7787]">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{node.location}</span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-2.5 mb-5">
                      {node.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-xs sm:text-sm text-[#9AA5B5] leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#38D9FF] mt-2 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-white/[0.07] flex flex-wrap gap-2">
                      {node.tags.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 rounded-lg bg-[#030405] border border-white/[0.08] font-mono text-xs text-[#9AA5B5]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
