'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { EDUCATION_DATA, EXPERIENCE_DATA, ACHIEVEMENTS } from '@/lib/constants';
import { ArrowUpRight, GraduationCap, Briefcase, Trophy } from 'lucide-react';

export function ExperiencePreview() {
  return (
    <section className="py-20 sm:py-24 bg-[#FFF9F5] border-t border-[#F0DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#F12D36] uppercase mb-3 block">
              Track Record
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#342923]">
              Academic &amp; Internship Milestones
            </h2>
          </div>

          <Link
            href="/experience"
            className="inline-flex items-center gap-2 rounded-full border border-[#F0DFD3] bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-colors"
          >
            <span>Full Timeline</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-[#F0DFD3] bg-white p-6 space-y-3"
          >
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#F12D36]">
              <GraduationCap className="w-4 h-4" />
              <span>EDUCATION</span>
            </div>
            <h3 className="font-heading text-lg font-bold text-[#342923]">
              {EDUCATION_DATA[0]?.degree}
            </h3>
            <p className="text-xs font-mono text-[#FF6500] font-semibold">
              {EDUCATION_DATA[0]?.institution} • {EDUCATION_DATA[0]?.grade}
            </p>
            <p className="text-xs text-[#74645C] leading-relaxed">
              {EDUCATION_DATA[0]?.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-3xl border border-[#FF6500]/30 bg-[#FFE1D2]/60 p-6 space-y-3"
          >
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#F12D36]">
              <Briefcase className="w-4 h-4" />
              <span>INTERNSHIP</span>
            </div>
            <h3 className="font-heading text-lg font-bold text-[#342923]">
              {EXPERIENCE_DATA[0]?.role}
            </h3>
            <p className="text-xs font-mono text-[#FF6500] font-semibold">
              {EXPERIENCE_DATA[0]?.organization} • {EXPERIENCE_DATA[0]?.duration}
            </p>
            <p className="text-xs text-[#74645C] leading-relaxed">
              {EXPERIENCE_DATA[0]?.highlights[0]}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="rounded-3xl border border-[#FF8A00]/45 bg-[#FFD43B]/45 p-6 space-y-3"
          >
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#342923]">
              <Trophy className="w-4 h-4 text-[#F12D36]" />
              <span>HONOR</span>
            </div>
            <h3 className="font-heading text-lg font-bold text-[#342923]">
              {ACHIEVEMENTS[0]?.title}
            </h3>
            <p className="text-xs font-mono text-[#F12D36] font-semibold">
              {ACHIEVEMENTS[0]?.organization}
            </p>
            <p className="text-xs text-[#342923] leading-relaxed">
              {ACHIEVEMENTS[0]?.description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
