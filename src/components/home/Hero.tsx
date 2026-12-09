'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Magnetic } from '@/components/ui/Magnetic';
import { SITE_CONFIG, SOCIAL_LINKS } from '@/lib/constants';

function SocialIcon({ name }: { name: string }) {
  const lower = name.toLowerCase();
  if (lower.includes('github')) return <Github className="h-4 w-4" />;
  if (lower.includes('linkedin')) return <Linkedin className="h-4 w-4" />;
  return <Mail className="h-4 w-4" />;
}

/**
 * Editorial 2100 Bright Colour Edition hero featuring central portrait, vertical social rail,
 * right introduction panel, oversized condensed bottom typography, and geometric motion.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 22 });

  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const blobX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const blobY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const ringX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const ringY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return;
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

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Hero"
      className="relative overflow-hidden bg-white pt-24 pb-10 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16 border-b border-[#F0DFD3]"
    >
      {/* Dynamic Warm Light Fields & Geometric Vector Composition */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full opacity-55 blur-[95px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,212,59,0.55) 0%, rgba(255,101,0,0.22) 52%, transparent 74%)',
          }}
        />
        <div
          className="absolute top-12 -right-24 h-[480px] w-[480px] rounded-full opacity-50 blur-[105px]"
          style={{
            background:
              'radial-gradient(circle, rgba(241,45,54,0.24) 0%, rgba(255,138,0,0.20) 55%, transparent 75%)',
          }}
        />

        {/* Animated diagonal kinetic lines */}
        <svg
          className="hidden sm:block absolute top-16 right-8 w-44 h-44 opacity-55"
          viewBox="0 0 180 180"
          fill="none"
        >
          <motion.circle
            cx="90"
            cy="90"
            r="68"
            stroke="#FF6500"
            strokeWidth="1.5"
            strokeDasharray="8 8"
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '90px', originY: '90px' }}
          />
          <motion.path
            d="M20 140 L160 35"
            stroke="#FFD43B"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.rect
            x="126"
            y="112"
            width="22"
            height="22"
            rx="5"
            fill="#FFE1D2"
            stroke="#F12D36"
            strokeWidth="1.5"
            animate={prefersReduced ? undefined : { y: [112, 102, 112], rotate: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </div>

      <Container size="wide" className="relative z-10">
        {/* Main Editorial 3-Column Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* LEFT COLUMN: Vertical Social Rail (Desktop) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex lg:col-span-2 flex-col items-start gap-4"
          >
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#74645C]">
              Connect
            </span>
            <div className="h-10 w-[2px] rounded-full bg-gradient-to-b from-[#F12D36] to-[#FFD43B]" />
            <div className="flex flex-col gap-3">
              {SOCIAL_LINKS.map((item, idx) => {
                const isExternal = !item.href.startsWith('mailto:');
                const blockBg =
                  idx === 0
                    ? 'bg-white border-[#F0DFD3] hover:border-[#F12D36] hover:bg-[#FFE1D2]/50'
                    : idx === 1
                    ? 'bg-[#FFF9F5] border-[#F0DFD3] hover:border-[#FF6500] hover:bg-[#FFF2E8]'
                    : 'bg-[#FFF2E8] border-[#FFD43B]/60 hover:border-[#FF8A00] hover:bg-[#FFD43B]/35';

                return (
                  <Magnetic key={item.label} strength={0.22}>
                    <a
                      href={item.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      aria-label={item.label}
                      className={`group flex items-center gap-3 rounded-2xl border px-3 py-2.5 transition-all duration-300 shadow-[0_6px_18px_rgba(52,41,35,0.05)] ${blockBg}`}
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#F12D36] to-[#FF6500] text-white transition-transform duration-300 group-hover:scale-110">
                        <SocialIcon name={item.label} />
                      </span>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#342923] group-hover:text-[#F12D36] transition-colors">
                        {item.label}
                      </span>
                    </a>
                  </Magnetic>
                );
              })}
            </div>
            <div className="h-12 w-[2px] rounded-full bg-gradient-to-b from-[#FFD43B] to-transparent" />
          </motion.div>

          {/* CENTER COLUMN: Original Portrait + Vibrant Organic/Geometric Framing */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center py-4 sm:py-6"
            >
              {/* Oversized Organic Orange-Red Gradient Shape behind portrait */}
              <motion.div
                style={prefersReduced ? undefined : { x: blobX, y: blobY }}
                aria-hidden="true"
                className="absolute -inset-6 sm:-inset-8 flex items-center justify-center pointer-events-none"
              >
                <svg
                  viewBox="0 0 360 390"
                  className="w-[290px] sm:w-[330px] md:w-[360px] h-auto drop-shadow-[0_20px_40px_rgba(241,45,54,0.18)]"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="heroOrganicFire" x1="0" y1="0" x2="360" y2="390" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FF6500" />
                      <stop offset="52%" stopColor="#F12D36" />
                      <stop offset="100%" stopColor="#FF8A00" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M174 20C258 14 334 74 342 158C350 242 308 338 222 362C136 386 38 340 20 250C2 160 44 68 112 34C132 24 152 21 174 20Z"
                    fill="url(#heroOrganicFire)"
                    animate={
                      prefersReduced
                        ? undefined
                        : {
                            scale: [1, 1.025, 1],
                            rotate: [0, 3, 0],
                          }
                    }
                    transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ originX: '180px', originY: '195px' }}
                  />
                  {/* Bright Yellow Accent Crescent */}
                  <circle cx="305" cy="84" r="34" fill="#FFD43B" opacity="0.95" />
                  <circle cx="48" cy="300" r="22" fill="#FFE1D2" opacity="0.95" />
                </svg>
              </motion.div>

              {/* Animated Geometric Orbital Rings */}
              <motion.div
                style={prefersReduced ? undefined : { x: ringX, y: ringY }}
                aria-hidden="true"
                className="absolute -inset-9 sm:-inset-12 flex items-center justify-center pointer-events-none"
              >
                <svg viewBox="0 0 400 400" className="w-[310px] sm:w-[360px] md:w-[390px] h-auto" fill="none">
                  <motion.circle
                    cx="200"
                    cy="200"
                    r="182"
                    stroke="#FFD43B"
                    strokeWidth="2"
                    strokeDasharray="14 10"
                    animate={prefersReduced ? undefined : { rotate: 360 }}
                    transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                    style={{ originX: '200px', originY: '200px' }}
                  />
                  <motion.circle
                    cx="200"
                    cy="200"
                    r="164"
                    stroke="#F12D36"
                    strokeWidth="1.25"
                    strokeDasharray="4 10"
                    opacity="0.7"
                    animate={prefersReduced ? undefined : { rotate: -360 }}
                    transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                    style={{ originX: '200px', originY: '200px' }}
                  />
                </svg>
              </motion.div>

              {/* Sharp Original Portrait Container (~10-15% smaller balanced editorial frame) */}
              <motion.div
                style={prefersReduced ? undefined : { x: portraitX, y: portraitY }}
                className="relative z-10 w-[210px] sm:w-[235px] md:w-[255px] lg:w-[268px] aspect-[4/5] rounded-[36px] border-[4px] border-white bg-[#FFF2E8] overflow-hidden shadow-[0_24px_60px_rgba(241,45,54,0.22)]"
              >
                <Image
                  src={SITE_CONFIG.profileImagePath}
                  alt="Portrait of Ankit Kumar Sahu"
                  fill
                  priority
                  sizes="(max-width: 640px) 210px, (max-width: 1024px) 255px, 268px"
                  className="object-cover object-top"
                />
                {/* Subtle bright warm corner accent inside border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#F12D36]/15 rounded-[32px]"
                />
              </motion.div>

              {/* Crisp Bright Yellow Accent Tag below portrait edge */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="absolute -bottom-2.5 z-20 whitespace-nowrap rounded-full border border-[#FF6500]/40 bg-[#FFD43B] px-3.5 py-1 sm:px-4 sm:py-1.5 shadow-[0_8px_20px_rgba(255,101,0,0.22)]"
              >
                <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#342923]">
                  Data Science · AI / ML
                </span>
              </motion.div>
            </motion.div>

            {/* Mobile Compact Social Row */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="mt-6 flex lg:hidden flex-wrap items-center justify-center gap-2.5"
            >
              {SOCIAL_LINKS.map((item) => {
                const isExternal = !item.href.startsWith('mailto:');
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-2 rounded-full border border-[#F0DFD3] bg-[#FFF9F5] px-3.5 py-2 text-xs font-semibold text-[#342923] shadow-sm hover:border-[#F12D36] hover:bg-[#FFE1D2] transition-colors"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#F12D36] to-[#FF6500] text-white">
                      <SocialIcon name={item.label} />
                    </span>
                    <span className="font-mono uppercase tracking-wider">{item.label}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Professional Introduction */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F12D36]/30 bg-[#FFE1D2] px-3.5 py-1.5 mb-4"
            >
              <span className="h-2.5 w-2.5 rounded-sm bg-[#F12D36]" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#342923]">
                Computer Science &amp; Engineering
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-3xl sm:text-4xl xl:text-[2.75rem] font-bold tracking-tight text-[#342923] leading-[1.08]"
            >
              ANKIT KUMAR{' '}
              <span className="text-gradient-fire">SAHU</span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-2 font-heading text-base sm:text-lg font-semibold text-[#F12D36]"
            >
              Computer Science &amp; Engineering Student
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-3 flex flex-wrap items-center gap-2"
            >
              {['Data Science', 'Artificial Intelligence', 'Machine Learning'].map((topic, i) => (
                <span
                  key={topic}
                  className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold border ${
                    i === 0
                      ? 'bg-[#FFD43B] border-[#FF8A00]/45 text-[#342923]'
                      : i === 1
                      ? 'bg-[#FFF2E8] border-[#FF6500]/30 text-[#FF6500]'
                      : 'bg-[#FFF9F5] border-[#F0DFD3] text-[#342923]'
                  }`}
                >
                  {topic}
                </span>
              ))}
            </motion.div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-4 text-sm sm:text-base text-[#74645C] leading-relaxed max-w-lg"
            >
              I enjoy exploring intelligent technologies, developing practical software solutions, and
              solving real-world problems through computer science.
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic strength={0.22}>
                <Link
                  href="/contact"
                  className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F12D36] via-[#FF6500] to-[#FF8A00] px-6 py-3.5 font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-white shadow-[0_12px_28px_rgba(241,45,54,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(241,45,54,0.38)]"
                >
                  <span className="relative z-10">LET&apos;S CONNECT</span>
                  <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Magnetic>

              <Magnetic strength={0.22}>
                <Link
                  href="/resume"
                  className="group inline-flex items-center gap-2.5 rounded-full border-2 border-[#FF6500] bg-white px-6 py-3 font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#342923] transition-all duration-300 hover:bg-[#FFD43B] hover:border-[#FF6500] hover:-translate-y-0.5"
                >
                  <FileText className="h-4 w-4 text-[#F12D36]" />
                  <span>VIEW RESUME</span>
                </Link>
              </Magnetic>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM ROW: Oversized Expressive Editorial Typography */}
        <div className="mt-10 sm:mt-12 lg:mt-14 pt-6 border-t border-[#F0DFD3]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="overflow-hidden">
              <motion.p
                initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[3.1rem] sm:text-[5rem] md:text-[6.2rem] lg:text-[7.2rem] xl:text-[8.1rem] leading-[0.88] tracking-[0.015em] text-[#342923] uppercase select-none"
              >
                THINK{' '}
                <span className="inline-block bg-[#FFD43B] text-[#342923] px-3 sm:px-4 rounded-xl">
                  BIG
                </span>
                <span className="text-[#F12D36]">.</span>
              </motion.p>

              <motion.p
                initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-1 font-display text-[3.1rem] sm:text-[5rem] md:text-[6.2rem] lg:text-[7.2rem] xl:text-[8.1rem] leading-[0.88] tracking-[0.015em] uppercase select-none"
              >
                <span className="text-gradient-fire">BUILD THE</span>{' '}
                <span className="text-[#342923] underline decoration-[#FF6500] decoration-4 sm:decoration-[6px] underline-offset-4">
                  FUTURE
                </span>
                <span className="text-[#FF6500]">.</span>
              </motion.p>
            </div>

            <motion.a
              href="#about"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="self-start md:self-end inline-flex items-center gap-2 rounded-full border border-[#F0DFD3] bg-[#FFF9F5] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#342923] hover:border-[#F12D36] hover:bg-[#FFE1D2] transition-colors shrink-0"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#F12D36] animate-bounce" />
            </motion.a>
          </div>
        </div>
      </Container>
    </section>
  );
}
