'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, ArrowUpRight, FileCheck2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { ACHIEVEMENTS } from '@/lib/constants';

/**
 * Verified Achievements & Honors section alternating warm peach, yellow, and pure-white cards.
 * Each card with a verified credential marks "Certificate" cleanly at the top-right end.
 */
export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-24 md:py-28 border-t border-[#F0DFD3] bg-[#FFF9F5] overflow-hidden"
    >
      <Container size="wide">
        <SectionHeader
          index="05"
          tag="CERTIFICATIONS & HONORS"
          title="Achievements & Verified"
          subtitle="Credentials"
          description="National hackathon recognition, academic excellence at NIST University, and verified technical credentials."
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
                  spotlightColor={
                    isTopAward
                      ? 'rgba(241, 45, 54, 0.14)'
                      : 'rgba(255, 212, 59, 0.22)'
                  }
                  className={`h-full p-6 flex flex-col justify-between ${
                    isTopAward
                      ? 'border-[#F12D36]/40 bg-gradient-to-br from-white via-[#FFE1D2]/55 to-[#FFD43B]/35'
                      : 'bg-white'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] min-w-0 ${
                          isTopAward ? 'text-[#F12D36]' : 'text-[#74645C]'
                        }`}
                      >
                        {isTopAward ? (
                          <Award className="h-4 w-4 text-[#F12D36] shrink-0" />
                        ) : (
                          <ShieldCheck className="h-4 w-4 text-[#FF6500] shrink-0" />
                        )}
                        <span className="truncate">{ach.organization}</span>
                      </span>

                      {ach.certificateUrl ? (
                        <a
                          href={ach.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View certificate for ${ach.title}`}
                          className="shrink-0 inline-flex items-center gap-1 rounded-full border border-[#F12D36]/30 bg-[#FFE1D2] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F12D36] hover:bg-[#F12D36] hover:text-white transition-colors"
                          data-cursor="open"
                        >
                          <FileCheck2 className="h-3 w-3" />
                          <span>Certificate</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="shrink-0 rounded-full bg-[#FFF2E8] px-2 py-0.5 font-mono text-[10px] font-bold text-[#F12D36]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      )}
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading text-lg font-bold text-[#342923] leading-snug">
                        {ach.title}
                      </h3>

                      {ach.badgeImageUrl && (
                        <a
                          href={ach.certificateUrl || ach.badgeImageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 relative h-11 w-11 rounded-xl border border-[#F0DFD3] bg-white overflow-hidden shadow-xs hover:scale-105 transition-transform"
                          title="Verified Digital Badge"
                          data-cursor="open"
                        >
                          <Image
                            src={ach.badgeImageUrl}
                            alt={`${ach.title} Verified Badge`}
                            fill
                            sizes="44px"
                            className="object-contain p-0.5"
                          />
                        </a>
                      )}
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-[#74645C] leading-relaxed">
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
