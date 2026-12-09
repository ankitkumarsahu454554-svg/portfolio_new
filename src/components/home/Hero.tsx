'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Github, Linkedin, Mail, FileText } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Magnetic } from '@/components/ui/Magnetic';
import { SITE_CONFIG, SOCIAL_LINKS } from '@/lib/constants';
import { useIsTouchDevice, useMediaQuery } from '@/hooks/useMediaQuery';

const SOCIAL_META: Record<string, { icon: React.ReactNode; chipClass: string }> = {
  GitHub: {
    icon: <Github className="h-4 w-4" />,
    chipClass: 'bg-[#FF642D] text-white border-[#FF642D]',
  },
  LinkedIn: {
    icon: <Linkedin className="h-4 w-4" />,
    chipClass: 'bg-[#FFB800] text-[#35261F] border-[#FFB800]',
  },
  Email: {
    icon: <Mail className="h-4 w-4" />,
    chipClass: 'bg-[#FFFFFF] text-[#FF642D] border-[#E9DCCF]',
  },
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const isTouch = useIsTouchDevice();
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { damping: 26, stiffness: 150, mass: 0.4 });
  const smoothY = useSpring(pointerY, { damping: 26, stiffness: 150, mass: 0.4 });

  const photoX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const photoY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const ringX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const ringY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isTouch || prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full overflow-hidden pt-20 sm:pt-24 pb-8 sm:pb-12 flex flex-col justify-between"
    >
      {/* Asymmetric Colourful Geometric Festival Panel Behind Left/Center */}
      <div
        className="pointer-events-none absolute top-0 left-0 w-full lg:w-[52%] h-[58%] lg:h-full bg-gradient-to-br from-[#FF642D] via-[#F36C55] to-[#FFB800] opacity-[0.11] lg:opacity-[0.14] rounded-br-[80px] lg:rounded-br-[140px] -z-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 left-[12%] h-56 w-56 rounded-full bg-[#FFE15A]/45 blur-[80px] -z-0"
        aria-hidden="true"
      />

      <Container size="wide" className="relative z-10 flex-1 flex flex-col justify-between gap-6 lg:gap-4">
        {/* Main 3-Zone Editorial Composition */}
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center pt-3">
          {/* LEFT: Vertical Social Navigation Rail (Desktop) */}
          <aside
            aria-label="Social profiles"
            className="hidden lg:flex lg:col-span-2 flex-col items-start justify-center"
          >
            <motion.div
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.15, ease }}
              className="origin-top h-10 w-[2px] rounded-full bg-gradient-to-b from-transparent to-[#FF642D] mb-4 ml-5"
              aria-hidden="true"
            />

            <ul className="space-y-3.5">
              {SOCIAL_LINKS.map((social, idx) => {
                const meta = SOCIAL_META[social.label] || SOCIAL_META.Email;
                return (
                  <motion.li
                    key={social.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.55, delay: 0.22 + idx * 0.08, ease }}
                  >
                    <Magnetic strength={0.22}>
                      <a
                        href={social.href}
                        target={social.href.startsWith('http') ? '_blank' : undefined}
                        rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="group flex items-center gap-3 rounded-2xl border border-[#E9DCCF] bg-white/90 pr-4 pl-1.5 py-1.5 shadow-warm-sm transition-all duration-300 hover:border-[#FF642D] hover:-translate-y-0.5 hover:shadow-glow-orange"
                        data-cursor="open"
                      >
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${meta.chipClass}`}
                        >
                          {meta.icon}
                        </span>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#35261F] group-hover:text-[#FF642D] transition-colors">
                          {social.label}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FFE15A] group-hover:bg-[#FF642D] transition-colors" />
                      </a>
                    </Magnetic>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.5, ease }}
              className="origin-top h-10 w-[2px] rounded-full bg-gradient-to-b from-[#FFB800] to-transparent mt-4 ml-5"
              aria-hidden="true"
            />
          </aside>

          {/* CENTRE: Original Profile Photograph (~10-15% smaller, vibrant geometric framing) */}
          <div className="lg:col-span-5 flex justify-center items-center relative py-2">
            {/* Layered Orange, Yellow & Peach Geometric Shapes Behind Portrait */}
            <motion.div
              style={!isTouch && !prefersReducedMotion ? { x: ringX, y: ringY } : undefined}
              initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: -4 }}
              transition={{ duration: 0.9, delay: 0.1, ease }}
              className="pointer-events-none absolute h-[280px] w-[225px] sm:h-[340px] sm:w-[270px] rounded-[44px] bg-gradient-to-br from-[#FF642D] to-[#F36C55] opacity-90 shadow-glow-orange"
              aria-hidden="true"
            />

            <motion.div
              style={!isTouch && !prefersReducedMotion ? { x: ringX, y: ringY } : undefined}
              initial={{ opacity: 0, scale: 0.85, rotate: 8 }}
              animate={{ opacity: 1, scale: 1, rotate: 6 }}
              transition={{ duration: 0.9, delay: 0.16, ease }}
              className="pointer-events-none absolute h-[285px] w-[230px] sm:h-[345px] sm:w-[275px] rounded-[48px] border-2 border-[#FFB800] bg-[#FFF0B3]/35"
              aria-hidden="true"
            />

            {/* Subtle Orbital Ring */}
            <div
              className="pointer-events-none absolute h-[335px] w-[335px] sm:h-[395px] sm:w-[395px] rounded-full border border-dashed border-[#FF642D]/30 animate-spin-slow"
              aria-hidden="true"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#FF642D]" />
              <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#FFB800]" />
            </div>

            {/* Sharp Original Portrait Container */}
            <motion.div
              style={!isTouch && !prefersReducedMotion ? { x: photoX, y: photoY } : undefined}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.18, ease }}
              className="relative z-10 w-[210px] sm:w-[240px] md:w-[260px] lg:w-[275px]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[34px] border-[3px] border-white bg-[#FFE1C6] shadow-[0_24px_60px_-16px_rgba(53,38,31,0.28)]">
                <Image
                  src={SITE_CONFIG.profileImagePath}
                  alt="Ankit Kumar Sahu"
                  fill
                  sizes="(max-width: 640px) 210px, (max-width: 1024px) 260px, 275px"
                  priority
                  className="object-cover object-top"
                />
                {/* Delicate warm corner highlight */}
                <div
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#FF642D]/20 rounded-[31px]"
                  aria-hidden="true"
                />
              </div>
            </motion.div>
          </div>

          {/* MOBILE SOCIAL LINKS (Compact horizontal row) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease }}
            className="flex lg:hidden items-center justify-center gap-2.5 flex-wrap"
          >
            {SOCIAL_LINKS.map((social) => {
              const meta = SOCIAL_META[social.label] || SOCIAL_META.Email;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E9DCCF] bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#35261F] shadow-xs"
                >
                  <span className="text-[#FF642D]">{meta.icon}</span>
                  <span>{social.label}</span>
                </a>
              );
            })}
          </motion.div>

          {/* RIGHT: Clean Professional Introduction Panel */}
          <div className="lg:col-span-5 flex flex-col items-start text-left space-y-3.5 sm:space-y-4 max-w-xl mx-auto lg:mx-0">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease }}
              className="inline-flex items-center gap-2 rounded-full border border-[#FF642D]/30 bg-[#FFE1C6]/75 px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#35261F]"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF642D]" />
              <span>COMPUTER SCIENCE &amp; ENGINEERING</span>
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease }}
              className="font-heading text-3xl sm:text-4xl xl:text-[2.75rem] font-bold tracking-[-0.02em] text-[#35261F] leading-[1.06] uppercase"
            >
              ANKIT KUMAR SAHU
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease }}
              className="space-y-1 border-l-[3px] border-[#FF642D] pl-4"
            >
              <p className="font-heading text-base sm:text-lg font-bold text-[#35261F]">
                Computer Science &amp; Engineering Student
              </p>
              <p className="font-mono text-xs sm:text-sm font-semibold text-[#FF642D]">
                Data Science | AI &amp; Machine Learning
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease }}
              className="font-sans text-sm sm:text-base leading-relaxed text-[#69554C]"
            >
              I enjoy exploring intelligent technologies, building practical software solutions, and solving real-world problems through computer science.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.44, ease }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Magnetic strength={0.22}>
                <Link
                  href="/contact"
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#FF642D] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white shadow-glow-orange transition-all duration-300 hover:bg-[#F36C55] hover:-translate-y-0.5"
                  data-cursor="pointer"
                >
                  <span>LET&apos;S CONNECT</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Magnetic>

              <Magnetic strength={0.22}>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#FFB800] bg-[#FFF0B3] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#35261F] transition-all duration-300 hover:bg-[#FFE15A] hover:-translate-y-0.5"
                  data-cursor="pointer"
                >
                  <FileText className="h-4 w-4 text-[#FF642D]" />
                  <span>VIEW RESUME</span>
                </Link>
              </Magnetic>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM: Huge Bold Condensed Typography */}
        <div className="pt-5 sm:pt-6 border-t border-[#E9DCCF] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-0">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.42, ease }}
                className="font-display text-[clamp(2.65rem,8.4vw,6.75rem)] leading-[0.88] tracking-[0.02em] text-[#35261F] uppercase"
              >
                BUILDING <span className="text-[#FF642D]">IDEAS</span>
                <span className="text-[#FFB800]">.</span>
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.52, ease }}
                className="font-display text-[clamp(2.65rem,8.4vw,6.75rem)] leading-[0.88] tracking-[0.02em] text-[#35261F] uppercase"
              >
                ENGINEERING THE{' '}
                <span className="inline-block bg-[#FFE15A] px-2.5 text-[#35261F] rounded-lg">
                  FUTURE
                </span>
                <span className="text-[#FF642D]">.</span>
              </motion.p>
            </div>
          </div>

          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.72 }}
            className="hidden md:inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#69554C] hover:text-[#FF642D] transition-colors pb-2 shrink-0"
            data-cursor="pointer"
          >
            <span>Explore</span>
            <ArrowDown className="h-4 w-4 animate-bounce text-[#FF642D]" />
          </motion.a>
        </div>
      </Container>
    </section>
  );
}
