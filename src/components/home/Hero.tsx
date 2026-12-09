'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Magnetic } from '@/components/ui/Magnetic';
import { SITE_CONFIG, SOCIAL_LINKS } from '@/lib/constants';
import { NeuralFlowCanvas } from './NeuralFlowCanvas';
import { useIsTouchDevice, useMediaQuery } from '@/hooks/useMediaQuery';

const SOCIAL_ICON_MAP: Record<string, React.ReactNode> = {
  GitHub: <Github className="h-4 w-4" />,
  LinkedIn: <Linkedin className="h-4 w-4" />,
  Email: <Mail className="h-4 w-4" />,
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const isTouch = useIsTouchDevice();
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 160, mass: 0.4 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [18, -18]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isTouch || prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const revealEase = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full overflow-hidden pt-20 sm:pt-24 pb-10 sm:pb-14 flex flex-col justify-between bg-[#030405]"
    >
      {/* Nearly Invisible Neural Network Canvas */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-75">
        <NeuralFlowCanvas />
      </div>

      {/* Soft Atmospheric Lighting */}
      <div
        className="pointer-events-none absolute top-[18%] left-1/2 -translate-x-1/2 h-[520px] w-[520px] rounded-full bg-[#38D9FF]/[0.07] blur-[140px] z-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[8%] right-[12%] h-[340px] w-[340px] rounded-full bg-[#C7FF55]/[0.035] blur-[130px] z-0"
        aria-hidden="true"
      />

      <Container size="wide" className="relative z-10 flex-1 flex flex-col justify-between gap-8 lg:gap-6">
        {/* Top / Main 3-Zone Editorial Composition */}
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center pt-4 lg:pt-6">
          {/* LEFT RAIL: Vertical Social Navigation (Desktop) */}
          <aside
            aria-label="Social profiles"
            className="hidden lg:flex lg:col-span-2 flex-col items-start justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scaleY: 0 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: revealEase }}
              className="origin-top h-12 w-[1px] bg-gradient-to-b from-transparent to-white/20 mb-5 ml-5"
              aria-hidden="true"
            />

            <ul className="space-y-4">
              {SOCIAL_LINKS.map((social, idx) => (
                <motion.li
                  key={social.label}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.25 + idx * 0.1,
                    ease: revealEase,
                  }}
                >
                  <a
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="group flex items-center gap-3.5 text-[#9AA5B5] hover:text-[#F5F7FA] transition-colors"
                    data-cursor="open"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-[#080B10]/90 text-[#9AA5B5] transition-all duration-300 group-hover:border-[#38D9FF]/60 group-hover:text-[#38D9FF] group-hover:shadow-[0_0_20px_-4px_rgba(56,217,255,0.45)] group-hover:-translate-y-0.5">
                      {SOCIAL_ICON_MAP[social.label]}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.2em] uppercase transition-transform duration-300 group-hover:translate-x-1">
                      {social.label}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, scaleY: 0 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{ duration: 0.7, delay: 0.55, ease: revealEase }}
              className="origin-top h-12 w-[1px] bg-gradient-to-b from-white/20 to-transparent mt-5 ml-5"
              aria-hidden="true"
            />
          </aside>

          {/* CENTER: Prominent Original Portrait */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            {/* Soft Atmospheric Backlight */}
            <motion.div
              style={
                !isTouch && !prefersReducedMotion
                  ? { x: glowX, y: glowY }
                  : undefined
              }
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.1, ease: revealEase }}
              className="pointer-events-none absolute h-[320px] w-[260px] sm:h-[400px] sm:w-[320px] rounded-full bg-gradient-to-b from-[#38D9FF]/20 via-[#38D9FF]/8 to-transparent blur-[70px]"
              aria-hidden="true"
            />

            <motion.div
              style={
                !isTouch && !prefersReducedMotion
                  ? { x: portraitX, y: portraitY }
                  : undefined
              }
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.15, ease: revealEase }}
              className="relative w-[240px] sm:w-[290px] md:w-[320px] lg:w-[340px] xl:w-[370px]"
            >
              {/* Clean Architectural Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/[0.14] bg-[#080B10] shadow-[0_32px_90px_-18px_rgba(0,0,0,0.95),0_0_40px_-14px_rgba(56,217,255,0.2)]">
                <Image
                  src={SITE_CONFIG.profileImagePath}
                  alt="Ankit Kumar Sahu"
                  fill
                  sizes="(max-width: 640px) 240px, (max-width: 1024px) 320px, 370px"
                  priority
                  className="object-cover object-top"
                />

                {/* Subtle Deep-Black Bottom & Edge Integration */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030405] via-[#030405]/40 to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.08] rounded-2xl"
                  aria-hidden="true"
                />
              </div>
            </motion.div>
          </div>

          {/* MOBILE SOCIAL ROW (Compact horizontal row on < lg) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: revealEase }}
            className="flex lg:hidden items-center justify-center gap-3 flex-wrap"
          >
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#080B10] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9AA5B5] hover:border-[#38D9FF]/60 hover:text-[#38D9FF] transition-colors"
              >
                {SOCIAL_ICON_MAP[social.label]}
                <span>{social.label}</span>
              </a>
            ))}
          </motion.div>

          {/* RIGHT PANEL: Editorial Introduction */}
          <div className="lg:col-span-5 flex flex-col items-start text-left space-y-4 sm:space-y-5 max-w-xl mx-auto lg:mx-0">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.2, ease: revealEase }}
                className="font-mono text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#38D9FF]"
              >
                COMPUTER SCIENCE &amp; ENGINEERING
              </motion.p>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.28, ease: revealEase }}
                className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F5F7FA] leading-[1.08]"
              >
                Ankit Kumar Sahu
              </motion.h1>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.35, ease: revealEase }}
              className="origin-left h-[1px] w-20 bg-gradient-to-r from-[#38D9FF] to-[#C7FF55]/60"
              aria-hidden="true"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38, ease: revealEase }}
              className="font-sans text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#F5F7FA]/90"
            >
              Computer Science &amp; Engineering student specializing in Data Science, with interests in Artificial Intelligence, Machine Learning, and Software Development.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.46, ease: revealEase }}
              className="font-sans text-sm leading-relaxed text-[#9AA5B5]"
            >
              I enjoy building practical technology solutions, exploring intelligent systems, and solving real-world problems through computing.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.54, ease: revealEase }}
              className="pt-2"
            >
              <Magnetic strength={0.22}>
                <Link
                  href="/#contact"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#38D9FF]/50 bg-[#0D1118] px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#F5F7FA] transition-all duration-300 hover:border-[#38D9FF] hover:text-[#030405] hover:shadow-[0_0_32px_-4px_rgba(56,217,255,0.5)]"
                  data-cursor="pointer"
                >
                  <span
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-[#38D9FF] to-[#C7FF55] transition-transform duration-300 ease-out group-hover:translate-x-0"
                    aria-hidden="true"
                  />
                  <span className="relative z-10">LET&apos;S CONNECT</span>
                  <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Magnetic>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM OVERSIZED EDITORIAL TYPOGRAPHY */}
        <div className="pt-5 sm:pt-6 border-t border-white/[0.08] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-0 overflow-hidden">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.45, ease: revealEase }}
                className="font-display text-[clamp(2.6rem,8.5vw,6.8rem)] leading-[0.88] tracking-[0.02em] text-[#F5F7FA] uppercase"
              >
                I BUILD <span className="text-white/95">SOFTWARE</span>
                <span className="text-[#C7FF55]">.</span>
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.56, ease: revealEase }}
                className="font-display text-[clamp(2.6rem,8.5vw,6.8rem)] leading-[0.88] tracking-[0.02em] text-[#F5F7FA] uppercase"
              >
                I EXPLORE <span className="text-[#38D9FF]">INTELLIGENCE</span>
                <span className="text-[#C7FF55]">.</span>
              </motion.p>
            </div>
          </div>

          {/* Subtle Scroll Cue */}
          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="hidden md:inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] uppercase text-[#9AA5B5] hover:text-[#38D9FF] transition-colors pb-2 shrink-0"
            data-cursor="pointer"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </motion.a>
        </div>
      </Container>
    </section>
  );
}
