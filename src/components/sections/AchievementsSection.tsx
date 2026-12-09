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
    <section
      id="achievements"
      className="relative py-24 md:py-28 border-t border-[#E9DCCF] bg-[#FFF8EC] overflow-hidden"
    >
      <Container size="wide">
        <SectionHeader
          index="05"
          tag="CERTIFICATIONS & HONORS"
          title="Achievements & Verified Credentials"
          subtitle="Competitions & Certifications"
          description="National hackathon recognition, academic excellence at NIST University, and verified technical training."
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
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightCard
                  spotlightColor={isTopAward ? 'rgba(255, 100, 45, 0.14)' : 'rgba(255, 184, 0, 0.16)'}
                  className={`h-full p-6 flex flex-col justify-between ${
                    isTopAward ? 'border-[#FF642D]/45 bg-gradient-to-br from-white to-[#FFF0B3]/40' : ''
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] ${
                          isTopAward ? 'text-[#FF642D]' : 'text-[#69554C]'
                        }`}
                      >
                        {isTopAward ? (
                          <Award className="h-4 w-4 text-[#FF642D] shrink-0" />
                        ) : (
                          <ShieldCheck className="h-4 w-4 text-[#1E8E5A] shrink-0" />
                        )}
                        <span className="line-clamp-1">{ach.organization}</span>
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#8A7469]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-bold text-[#35261F] leading-snug">
                      {ach.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm text-[#69554C] leading-relaxed">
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
