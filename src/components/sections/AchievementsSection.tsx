'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Award,
  ShieldCheck,
  ArrowUpRight,
  FileCheck2,
  Maximize2,
  Sparkles,
  Building2,
  Hash,
  Calendar,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { Lightbox, LightboxItem } from '@/components/ui/Lightbox';
import { ACHIEVEMENTS } from '@/lib/constants';

/**
 * Verified Achievements & Recognition section featuring the Official CampusCrew
 * Ambassador spotlight card (with click-to-enlarge original certificate) plus
 * the balanced 3-column grid of honors and verified credentials.
 */
export function AchievementsSection() {
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const featuredAchievements = ACHIEVEMENTS.filter((ach) => ach.featured);
  const standardAchievements = ACHIEVEMENTS.filter((ach) => !ach.featured);

  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-24 md:py-28 border-t border-[#F0DFD3] bg-[#FFF9F5] overflow-hidden"
    >
      <Container size="wide">
        <SectionHeader
          index="05"
          tag="ACHIEVEMENTS & RECOGNITION"
          title="Achievements & Verified"
          subtitle="Credentials"
          description="Official ambassadorship, national hackathon recognition, academic excellence at NIST University, and verified technical credentials."
        />

        {/* Featured Ambassador / Spotlight Achievement Cards */}
        {featuredAchievements.length > 0 && (
          <div className="mb-8 space-y-6">
            {featuredAchievements.map((ach) => {
              const previewSrc = ach.certificatePreviewUrl || ach.certificateUrl;
              const openPreview = () => {
                if (!previewSrc) return;
                setLightboxItem({
                  src: previewSrc,
                  alt: `${ach.title} — ${ach.organization} Certificate for Ankit Kumar Sahu`,
                  title: `${ach.title} · ${ach.organization}`,
                  caption: `${ach.institution ? `${ach.institution} · ` : ''}${
                    ach.ambassadorId ? `Ambassador ID: ${ach.ambassadorId} · ` : ''
                  }${ach.appointmentDate || ''}`.trim(),
                });
              };

              return (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <SpotlightCard
                    spotlightColor="rgba(255, 101, 0, 0.16)"
                    className="relative overflow-hidden border-[#FF6500]/45 bg-gradient-to-br from-white via-[#FFF2E8] to-[#FFE1D2]/70 p-6 sm:p-8 shadow-[0_22px_56px_rgba(255,101,0,0.12)] hover:border-[#F12D36] transition-colors"
                  >
                    {/* Subtle futuristic geometric watermark */}
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-[#FF6500]/15"
                      viewBox="0 0 240 240"
                      fill="none"
                    >
                      <circle cx="120" cy="120" r="42" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 4" />
                      <circle cx="120" cy="120" r="78" stroke="currentColor" strokeWidth="1.1" />
                      <circle cx="120" cy="120" r="112" stroke="currentColor" strokeWidth="0.9" strokeDasharray="6 6" />
                    </svg>

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
                      {/* Original Certificate Thumbnail — exact 16:10 aspect, zero cropping */}
                      {previewSrc && (
                        <div className="lg:col-span-5 space-y-2.5">
                          <button
                            type="button"
                            onClick={openPreview}
                            aria-label={`Enlarge certificate for ${ach.title}`}
                            data-cursor="view"
                            className="group/cert relative block w-full overflow-hidden rounded-2xl border-2 border-[#F0DFD3] bg-white shadow-[0_14px_34px_rgba(52,41,35,0.1)] hover:border-[#F12D36] transition-all duration-300 cursor-zoom-in"
                          >
                            <div className="relative aspect-[16/10] w-full bg-white">
                              <Image
                                src={previewSrc}
                                alt={`${ach.title} — ${ach.organization} official certificate`}
                                fill
                                quality={90}
                                sizes="(max-width: 1024px) 100vw, 560px"
                                className="object-contain transition-transform duration-500 ease-out group-hover/cert:scale-[1.02]"
                              />
                            </div>
                            <span className="pointer-events-none hidden sm:inline-flex absolute right-3 bottom-3 items-center gap-1.5 rounded-full border border-[#F0DFD3] bg-white/95 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#342923] shadow-sm opacity-0 group-hover/cert:opacity-100 transition-opacity duration-200">
                              <Maximize2 className="h-3 w-3 text-[#F12D36]" />
                              <span>Expand</span>
                            </span>
                          </button>

                          <div className="flex items-center justify-between gap-2 px-1">
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#74645C]">
                              Original Certificate · Click to Enlarge
                            </span>
                            <button
                              type="button"
                              onClick={openPreview}
                              className="sm:hidden inline-flex items-center gap-1 rounded-full border border-[#F12D36]/30 bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F12D36]"
                              aria-label={`Open full certificate for ${ach.title}`}
                            >
                              <Maximize2 className="h-3 w-3" />
                              <span>View</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Branding, Official Badge & Details */}
                      <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2.5">
                            {/* CampusCrew Branding Mark */}
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6500]/30 bg-white px-3.5 py-1.5 shadow-xs">
                              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#F12D36] to-[#FF6500] text-white">
                                <Sparkles className="h-3 w-3" />
                              </span>
                              <span className="font-heading text-xs font-bold tracking-tight text-[#342923]">
                                {ach.organization}
                              </span>
                              <span className="h-3 w-px bg-[#F0DFD3]" aria-hidden="true" />
                              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FF6500]">
                                Ambassador Program
                              </span>
                            </div>

                            {/* Official Ambassador Badge */}
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_6px_18px_rgba(241,45,54,0.28)]">
                              <Award className="h-3.5 w-3.5 text-[#FFD43B]" />
                              <span>{ach.badgeLabel || 'Official Ambassador'}</span>
                            </span>
                          </div>

                          <div>
                            <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#342923] leading-tight">
                              {ach.title}
                            </h3>
                            <p className="mt-2 font-sans text-sm sm:text-base text-[#74645C] leading-relaxed max-w-2xl">
                              {ach.description}
                            </p>
                          </div>

                          {/* Verified Appointment Details */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                            {ach.institution && (
                              <div className="rounded-2xl border border-[#F0DFD3] bg-white p-3.5">
                                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#F12D36] mb-1">
                                  <Building2 className="h-3 w-3" />
                                  <span>Institution</span>
                                </span>
                                <p className="font-heading text-sm sm:text-base font-bold text-[#342923]">
                                  {ach.institution}
                                </p>
                              </div>
                            )}

                            {ach.ambassadorId && (
                              <div className="rounded-2xl border border-[#FF8A00]/40 bg-[#FFD43B]/35 p-3.5">
                                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#342923] mb-1">
                                  <Hash className="h-3 w-3 text-[#F12D36]" />
                                  <span>Ambassador ID</span>
                                </span>
                                <p className="font-mono text-sm sm:text-base font-bold text-[#342923] tabular-nums">
                                  {ach.ambassadorId}
                                </p>
                              </div>
                            )}

                            {ach.appointmentDate && (
                              <div className="rounded-2xl border border-[#F0DFD3] bg-[#FFF9F5] p-3.5">
                                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#FF6500] mb-1">
                                  <Calendar className="h-3 w-3" />
                                  <span>Appointment</span>
                                </span>
                                <p className="font-heading text-sm sm:text-base font-bold text-[#342923]">
                                  {ach.appointmentDate}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#F0DFD3]">
                          <button
                            type="button"
                            onClick={openPreview}
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-white shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
                            data-cursor="view"
                          >
                            <Maximize2 className="h-3.5 w-3.5" />
                            <span>View Full Certificate</span>
                          </button>

                          {ach.certificateUrl && (
                            <a
                              href={ach.certificateUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#F0DFD3] bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-colors"
                              data-cursor="open"
                            >
                              <FileCheck2 className="h-3.5 w-3.5 text-[#F12D36]" />
                              <span>Open Original</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Balanced 3x3 Grid of Achievements & Credentials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {standardAchievements.map((ach, idx) => {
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

      <Lightbox
        items={lightboxItem ? [lightboxItem] : []}
        initialIndex={0}
        isOpen={lightboxItem !== null}
        onClose={() => setLightboxItem(null)}
      />
    </section>
  );
}
