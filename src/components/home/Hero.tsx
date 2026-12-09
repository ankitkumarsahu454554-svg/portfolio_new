'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Magnetic } from '@/components/ui/Magnetic';
import { TextScramble } from '@/components/ui/TextScramble';
import { SITE_CONFIG, SOCIAL_LINKS } from '@/lib/constants';
import { useIsTouchDevice, useMediaQuery } from '@/hooks/useMediaQuery';

const ROLES = [
  'Data Science Student',
  'AI & ML Enthusiast',
  'Software Developer',
];

const ORBIT_CHIPS = [
  { label: 'Python', pos: '-top-3 -left-4 sm:-left-7', delay: 0.45, depth: 1.2 },
  { label: 'ML', pos: 'top-10 -right-5 sm:-right-8', delay: 0.55, depth: -1.1 },
  { label: 'SQL', pos: 'bottom-16 -left-5 sm:-left-8', delay: 0.65, depth: 0.9 },
  { label: 'Data Science', pos: '-bottom-3 right-2 sm:-right-6', delay: 0.75, depth: -1.3 },
];

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  GitHub: <Github className="h-4 w-4" />,
  LinkedIn: <Linkedin className="h-4 w-4" />,
  Email: <Mail className="h-4 w-4" />,
};

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchDevice();
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 24, stiffness: 180, mass: 0.35 });
  const smoothY = useSpring(mouseY, { damping: 24, stiffness: 180, mass: 0.35 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const chipShiftX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const chipShiftY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const handleFrameMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || prefersReducedMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleFrameLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const ease = [0.16, 1, 0.3, 1] as const;
  const nameWords = ['Ankit', 'Kumar', 'Sahu'];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden pt-24 pb-12 sm:pt-32 sm:pb-16 flex flex-col justify-center"
    >
      {/* Sticky Vertical Social Rail (Desktop) */}
      <aside
        aria-label="Social links"
        className="hidden xl:flex fixed left-4 2xl:left-7 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3"
      >
        <div className="h-10 w-[1px] bg-gradient-to-b from-transparent to-white/20" aria-hidden="true" />
        {SOCIAL_LINKS.map((social, idx) => (
          <motion.div
            key={social.label}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.35 + idx * 0.08, ease }}
          >
            <Magnetic strength={0.3}>
              <a
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-[#0B0F14]/85 text-[#9AA4B2] backdrop-blur-md transition-all duration-300 hover:border-[#22D3EE]/60 hover:text-[#22D3EE] hover:shadow-[0_0_20px_-4px_rgba(34,211,238,0.5)]"
                data-cursor="open"
              >
                {SOCIAL_ICONS[social.label]}
                {/* Hover Tooltip */}
                <span className="pointer-events-none absolute left-12 whitespace-nowrap rounded-lg border border-white/10 bg-[#0B0F14] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F5F7FA] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 shadow-xl">
                  {social.label}
                </span>
              </a>
            </Magnetic>
          </motion.div>
        ))}
        <div className="h-10 w-[1px] bg-gradient-to-b from-white/20 to-transparent" aria-hidden="true" />
      </aside>

      <Container size="wide" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT / MAIN TYPOGRAPHIC COLUMN (7 cols) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 order-2 lg:order-1">
            {/* Mono Scramble Label */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease }}
              className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#0B0F14]/90 px-3.5 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#A3E635] shrink-0" />
              <TextScramble
                text="COMPUTER SCIENCE & ENGINEERING • DATA SCIENCE"
                className="font-mono text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#22D3EE]"
              />
            </motion.div>

            {/* Staggered Split-Text Reveal of Name */}
            <div className="space-y-3">
              <h1 className="font-heading text-[clamp(2.85rem,6.5vw,5.75rem)] font-bold tracking-[-0.04em] leading-[0.98] text-[#F5F7FA]">
                <span className="flex flex-wrap gap-x-4 sm:gap-x-5">
                  {nameWords.map((word, idx) => (
                    <span key={word} className="inline-block overflow-hidden py-1">
                      <motion.span
                        initial={{ y: '105%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.85,
                          delay: 0.14 + idx * 0.07,
                          ease,
                        }}
                        className={`inline-block ${
                          idx === 2
                            ? 'bg-gradient-to-r from-[#22D3EE] to-[#A3E635] bg-clip-text text-transparent'
                            : ''
                        }`}
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </span>
              </h1>

              {/* Self-Drawing Gradient Underline */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.38, ease }}
                className="origin-left h-[2px] w-44 sm:w-64 rounded-full bg-gradient-to-r from-[#22D3EE] via-[#22D3EE] to-[#A3E635]"
                aria-hidden="true"
              />
            </div>

            {/* Rotating Role Line */}
            <div className="h-9 sm:h-11 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={roleIndex}
                  initial={{ y: 22, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -22, opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                  className="flex items-center gap-3 font-mono text-base sm:text-xl text-[#A3E635] font-medium"
                >
                  <span className="h-2 w-2 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]" />
                  <span>{ROLES[roleIndex]}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Intro Copy */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease }}
              className="max-w-xl font-sans text-base sm:text-lg leading-relaxed text-[#9AA4B2]"
            >
              Undergraduate at <span className="text-[#F5F7FA] font-medium">NIST University</span> specializing in{' '}
              <span className="text-[#F5F7FA] font-medium">Data Science, AI &amp; Machine Learning</span>, and building
              practical software systems from clinical healthcare pipelines to enterprise security tools.
            </motion.p>

            {/* Primary & Ghost CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.44, ease }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Magnetic strength={0.25}>
                <Link
                  href="/#contact"
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#22D3EE] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#05070A] shadow-[0_0_32px_-6px_rgba(34,211,238,0.65)] transition-transform duration-300 hover:scale-[1.03]"
                  data-cursor="pointer"
                >
                  {/* Shimmer Sweep */}
                  <span
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/55 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    aria-hidden="true"
                  />
                  <span className="relative z-10">Let&apos;s Connect</span>
                  <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Magnetic>

              <Magnetic strength={0.25}>
                <Link
                  href="/#projects"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-[#0B0F14]/80 px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#F5F7FA] backdrop-blur-md transition-all duration-300 hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
                  data-cursor="pointer"
                >
                  <span>View Projects</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Magnetic>
            </motion.div>

            {/* Compact Social Pills on < xl viewports */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.52, ease }}
              className="flex xl:hidden flex-wrap items-center gap-3 pt-2"
            >
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0B0F14] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-[#9AA4B2] hover:border-[#22D3EE]/50 hover:text-[#22D3EE] transition-colors"
                >
                  {SOCIAL_ICONS[social.label]}
                  <span>{social.label}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT COLUMN: 3D-Tilting Glass Portrait Frame + Rotating Border + Orbiting Chips (5 cols) */}
          <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
            <motion.div
              ref={frameRef}
              onMouseMove={handleFrameMove}
              onMouseLeave={handleFrameLeave}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease }}
              style={
                !isTouch && !prefersReducedMotion
                  ? {
                      rotateX,
                      rotateY,
                      transformPerspective: 1000,
                    }
                  : undefined
              }
              className="relative w-[240px] sm:w-[290px] md:w-[320px] xl:w-[350px] will-change-transform"
            >
              {/* Ambient Violet + Cyan Back Glow */}
              <div
                className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#22D3EE]/25 via-[#8B5CF6]/20 to-[#A3E635]/20 blur-[55px] opacity-80"
                aria-hidden="true"
              />

              {/* Rotating Cyan-to-Lime Gradient Glass Frame */}
              <div className="relative rounded-3xl p-[2px] overflow-hidden shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]">
                <div
                  className="portrait-conic-ring pointer-events-none absolute -inset-[50%] bg-[conic-gradient(from_0deg,#22D3EE,transparent_35%,#A3E635_65%,transparent_88%,#22D3EE)]"
                  aria-hidden="true"
                />

                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[22px] bg-[#0B0F14]">
                  {/* Photo with Radial Mask + Edge Blend to eliminate flat cream backdrop clash */}
                  <div
                    className="relative h-full w-full"
                    style={{
                      WebkitMaskImage:
                        'radial-gradient(ellipse 84% 88% at 50% 44%, black 52%, rgba(0,0,0,0.65) 74%, transparent 98%)',
                      maskImage:
                        'radial-gradient(ellipse 84% 88% at 50% 44%, black 52%, rgba(0,0,0,0.65) 74%, transparent 98%)',
                    }}
                  >
                    <Image
                      src={SITE_CONFIG.profileImagePath}
                      alt="Ankit Kumar Sahu"
                      fill
                      sizes="(max-width: 640px) 240px, (max-width: 1024px) 320px, 350px"
                      priority
                      className="object-cover object-top contrast-[1.06] saturate-[0.94]"
                    />
                  </div>

                  {/* Subtle Duotone Ambient Edge, Top & Bottom Integration */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05070A]/75 via-transparent to-[#05070A]"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 shadow-[inset_0_0_52px_18px_#05070A]"
                    aria-hidden="true"
                  />

                  {/* Subtle Scanline Shimmer */}
                  <div
                    className="scanline-shimmer pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#22D3EE]/[0.12] to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Orbiting Tech Chips with Parallax */}
              {ORBIT_CHIPS.map((chip) => (
                <motion.div
                  key={chip.label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: chip.delay, ease }}
                  style={
                    !isTouch && !prefersReducedMotion
                      ? {
                          x: chipShiftX,
                          y: chipShiftY,
                        }
                      : undefined
                  }
                  className={`hidden sm:flex absolute ${chip.pos} z-20 items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#0B0F14]/90 px-3 py-1.5 font-mono text-[11px] font-medium text-[#F5F7FA] backdrop-blur-xl shadow-xl`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
                  <span>{chip.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 sm:mt-16 flex items-center justify-between border-t border-white/[0.08] pt-6"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9AA4B2]">
            NIST University • 2024 — 2028
          </span>

          <a
            href="#about"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#22D3EE] hover:text-[#A3E635] transition-colors"
            data-cursor="pointer"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
