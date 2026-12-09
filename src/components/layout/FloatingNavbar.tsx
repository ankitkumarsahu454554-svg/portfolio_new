'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { NAV_ITEMS, SOCIAL_LINKS } from '@/lib/constants';
import { Magnetic } from '@/components/ui/Magnetic';

const HEADER_LINKS = [
  { title: 'About', href: '/about' },
  { title: 'Projects', href: '/projects' },
  { title: 'Experience', href: '/experience' },
  { title: 'Resume', href: '/resume' },
  { title: 'Contact', href: '/contact' },
];

export function FloatingNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 20);
  });

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isMenuOpen]);

  const handleClose = () => {
    setIsMenuOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      {/* Top Orange-to-Yellow Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] z-[100] origin-left bg-gradient-to-r from-[#FF642D] via-[#F36C55] to-[#FFB800]"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      {/* Minimal Translucent Warm-White Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FFF8EC]/90 backdrop-blur-xl border-b border-[#E9DCCF] shadow-[0_8px_30px_-14px_rgba(53,38,31,0.1)]'
            : 'bg-[#FFF8EC]/70 backdrop-blur-md border-b border-[#E9DCCF]/60'
        }`}
      >
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-10 lg:px-14 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Left: Hamburger Menu Button */}
          <div className="flex items-center">
            <Magnetic strength={0.18}>
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setIsMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isMenuOpen}
                aria-controls="fullscreen-nav-overlay"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#E9DCCF] bg-[#FFFFFF] px-3.5 py-2 text-[#35261F] hover:border-[#FF642D] hover:text-[#FF642D] transition-all cursor-pointer shadow-xs"
                data-cursor="pointer"
              >
                <span className="flex flex-col justify-center gap-[4px] w-4" aria-hidden="true">
                  <span className="block h-[2px] w-4 rounded-full bg-current transition-all duration-300 group-hover:w-3 group-hover:bg-[#FF642D]" />
                  <span className="block h-[2px] w-3 rounded-full bg-current transition-all duration-300 group-hover:w-4 group-hover:bg-[#FF642D]" />
                </span>
                <span className="hidden sm:inline font-mono text-[11px] font-semibold tracking-[0.16em] uppercase">
                  Menu
                </span>
              </button>
            </Magnetic>
          </div>

          {/* Centre: ANKIT KUMAR SAHU Wordmark */}
          <Link
            href="/"
            className="group relative inline-flex items-center gap-2 py-1 font-heading text-xs sm:text-sm md:text-base font-bold tracking-[0.16em] sm:tracking-[0.22em] uppercase text-[#35261F] hover:text-[#FF642D] transition-colors whitespace-nowrap"
            data-cursor="pointer"
          >
            <span className="h-2 w-2 rounded-full bg-[#FF642D]" />
            <span>ANKIT KUMAR SAHU</span>
          </Link>

          {/* Right: About, Projects, Experience, Resume, Contact */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {HEADER_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href === '/projects' && pathname === '/work');

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative py-1.5 font-mono text-xs tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#FF642D] font-bold'
                      : 'text-[#69554C] hover:text-[#35261F] font-medium'
                  }`}
                  data-cursor="pointer"
                >
                  <span>{link.title}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF642D] to-[#FFB800] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Compact Right Links on Tablet/Mobile */}
          <div className="flex lg:hidden items-center gap-2 sm:gap-3">
            <Link
              href="/resume"
              className={`font-mono text-[11px] tracking-[0.1em] uppercase px-2.5 py-1.5 rounded-full border transition-colors ${
                pathname === '/resume'
                  ? 'border-[#FF642D] bg-[#FF642D] text-white font-semibold'
                  : 'border-[#E9DCCF] bg-white text-[#35261F] hover:border-[#FF642D]'
              }`}
            >
              Resume
            </Link>
            <Link
              href="/contact"
              className="hidden sm:inline-flex font-mono text-[11px] tracking-[0.1em] uppercase px-3 py-1.5 rounded-full bg-[#FF642D] text-white font-semibold hover:bg-[#F36C55] transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </header>

      {/* Full-Screen Warm Futuristic Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="fullscreen-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ clipPath: 'circle(0% at 6% 4%)', opacity: 0.7 }}
            animate={{ clipPath: 'circle(150% at 6% 4%)', opacity: 1 }}
            exit={{ clipPath: 'circle(0% at 6% 4%)', opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[90] bg-[#FFF8EC] flex flex-col justify-between overflow-y-auto"
          >
            {/* Geometric Orange & Yellow Decorative Shapes */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
              <div className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-[#FFE1C6]/75 blur-[80px]" />
              <div className="absolute bottom-10 -left-24 h-[380px] w-[380px] rounded-full bg-[#FFF0B3]/80 blur-[80px]" />
              <div className="absolute top-1/4 right-12 hidden md:block h-44 w-44 rounded-3xl border-2 border-[#FFB800]/35 rotate-12" />
            </div>

            {/* Overlay Top Bar */}
            <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 md:px-10 lg:px-14 h-16 sm:h-20 flex items-center justify-between border-b border-[#E9DCCF]">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 rounded-full border border-[#E9DCCF] bg-white px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#35261F] hover:border-[#FF642D] hover:text-[#FF642D] transition-colors cursor-pointer"
                data-cursor="pointer"
              >
                <X className="h-4 w-4" />
                <span>Close</span>
              </button>

              <span className="font-heading text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#35261F]">
                ANKIT KUMAR SAHU
              </span>

              <span className="hidden sm:inline font-mono text-xs uppercase tracking-[0.16em] text-[#FF642D] font-semibold">
                Menu
              </span>
            </div>

            {/* 01 — HOME ... 06 — CONTACT */}
            <nav
              aria-label="Full screen menu"
              className="relative z-10 mx-auto w-full max-w-5xl px-6 sm:px-10 py-8 flex-1 flex flex-col justify-center"
            >
              <ul className="divide-y divide-[#E9DCCF]">
                {NAV_ITEMS.map((item, idx) => {
                  const num = String(idx + 1).padStart(2, '0');
                  const isActive =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname === item.href ||
                        (item.href === '/projects' && pathname === '/work');

                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.08 + idx * 0.055,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={handleClose}
                        className="group flex items-center justify-between py-4 sm:py-5"
                        data-cursor="pointer"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-7">
                          <span
                            className={`font-mono text-xs sm:text-sm font-bold tracking-[0.16em] ${
                              isActive ? 'text-[#FF642D]' : 'text-[#FFB800] group-hover:text-[#FF642D]'
                            }`}
                          >
                            {num}
                          </span>
                          <span className="font-mono text-sm text-[#69554C]" aria-hidden="true">
                            —
                          </span>
                          <span
                            className={`font-display text-4xl sm:text-6xl md:text-7xl tracking-[0.04em] uppercase transition-all duration-300 group-hover:translate-x-2 ${
                              isActive
                                ? 'text-[#FF642D]'
                                : 'text-[#35261F] group-hover:text-[#FF642D]'
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          {isActive && (
                            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FFE15A] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#35261F]">
                              Active
                            </span>
                          )}
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 group-hover:bg-[#FF642D] group-hover:border-[#FF642D] group-hover:text-white ${
                              isActive
                                ? 'border-[#FF642D] bg-[#FF642D] text-white'
                                : 'border-[#E9DCCF] bg-white text-[#35261F]'
                            }`}
                          >
                            <ArrowUpRight className="h-5 w-5" />
                          </span>
                        </div>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom Verified Profiles Strip */}
            <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 md:px-10 lg:px-14 py-6 border-t border-[#E9DCCF] bg-white/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="font-mono text-xs text-[#69554C]">
                Computer Science &amp; Engineering (Data Science) • NIST University
              </p>

              <div className="flex flex-wrap items-center gap-5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35261F] hover:text-[#FF642D] transition-colors"
                    data-cursor="open"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
