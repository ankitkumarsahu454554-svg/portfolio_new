'use client';

import React from 'react';
import { TrajectorySection } from '@/components/sections/TrajectorySection';
import { PromptWarsEventSection } from '@/components/sections/PromptWarsEventSection';
import { ACHIEVEMENTS } from '@/lib/constants';
import { Award } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export function ExperienceView() {
  return (
    <main className="pt-20 pb-20 bg-[#030405] text-[#F5F7FA] min-h-screen">
      <TrajectorySection />

      {/* Verified Certifications & Honors */}
      <section className="py-16 md:py-24 border-t border-white/[0.08]">
        <Container size="wide">
          <div className="mb-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#38D9FF] block mb-2">
              Credentials &amp; Honors
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-semibold text-[#F5F7FA]">
              Certifications &amp; Recognition
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.title}
                className="rounded-2xl future-surface p-6 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-[#C7FF55] font-mono text-[11px] uppercase tracking-wider">
                  <Award className="h-4 w-4 shrink-0" />
                  <span>{ach.organization}</span>
                </div>
                <h3 className="font-heading text-base font-semibold text-[#F5F7FA]">
                  {ach.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#9AA5B5] leading-relaxed">
                  {ach.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <PromptWarsEventSection />
    </main>
  );
}
