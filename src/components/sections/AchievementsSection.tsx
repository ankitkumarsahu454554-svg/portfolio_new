'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { ACHIEVEMENTS } from '@/lib/constants';

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-24 md:py-28 border-t border-white/[0.08] overflow-hidden">
      <Container size="wide">
        <SectionHeader
          index="05"
          tag="CERTIFICATIONS & ACHIEVEMENTS"
          title="Honors, Hackathons & Credentials"
          subtitle="Verified Milestones"
          description="Competition rankings, academic recognition, and technical certifications across AI, Machine Learning, and Data Science."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((ach, idx) => {
            const isTopAward = idx < 2;
            return (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightCard
                  spotlightColor={isTopAward ? 'rgba(163, 230, 53, 0.15)' : 'rgba(34, 211, 238, 0.13)'}
                  className="h-full p-6 flex flex-col justify-between rounded-2xl"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
                          isTopAward ? 'text-[#A3E635]' : 'text-[#22D3EE]'
                        }`}
                      >
                        {isTopAward ? (
                          <Award className="h-4 w-4 shrink-0" />
                        ) : (
                          <ShieldCheck className="h-4 w-4 shrink-0" />
                        )}
                        <span className="line-clamp-1">{ach.organization}</span>
                      </span>
                      <span className="font-mono text-[10px] text-[#6E7887]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-semibold text-[#F5F7FA] leading-snug">
                      {ach.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm text-[#9AA4B2] leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
