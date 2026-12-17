'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { NAV_ITEMS, SOCIAL_LINKS } from '@/lib/constants';
import { Magnetic } from '@/components/ui/Magnetic';

const HEADER_LINKS = [
  { title: 'Projects', href: '/projects' },
  { title: 'About', href: '/about' },
  { title: 'CV', href: '/cv' },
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
    setIsScrolled(latest > 16);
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
      {/* Top Red-Orange-Yellow Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] z-[100] origin-left bg-gradient-to-r from-[#F12D36] via-[#FF6500] to-[#FFD43B]"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      {/* Minimal Translucent Warm-White Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-[#F0DFD3] shadow-[0_8px_28px_rgba(241,45,54,0.08)]'
            : 'bg-[#FFF9F5]/90 backdrop-blur-md border-b border-[#F0DFD3]/70'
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
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#F0DFD3] bg-[#FFFFFF] px-3.5 py-2 text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-all cursor-pointer shadow-xs"
                data-cursor="pointer"
              >
                <span className="flex flex-col justify-center gap-[4px] w-4" aria-hidden="true">
                  <span className="block h-[2px] w-4 rounded-full bg-current transition-all duration-300 group-hover:w-3 group-hover:bg-[#F12D36]" />
                  <span className="block h-[2px] w-3 rounded-full bg-current transition-all duration-300 group-hover:w-4 group-hover:bg-[#FF6500]" />
                </span>
                <span className="hidden sm:inline font-mono text-[11px] font-bold tracking-[0.16em] uppercase">
                  Menu
                </span>
              </button>
            </Magnetic>
          </div>

          {/* Centre: ANKIT KUMAR SAHU */}
          <Link
            href="/"
            className="group relative inline-flex items-center gap-2 py-1 font-heading text-xs sm:text-sm md:text-base font-bold tracking-[0.16em] sm:tracking-[0.22em] uppercase text-[#342923] hover:text-[#F12D36] transition-colors whitespace-nowrap"
            data-cursor="pointer"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#F12D36] to-[#FF6500]" />
            <span>ANKIT KUMAR SAHU</span>
          </Link>

          {/* Right: Projects, About, CV, Contact */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {HEADER_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href === '/projects' && pathname === '/work') ||
                (link.href === '/cv' && pathname === '/resume');

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative py-1.5 font-mono text-xs tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#F12D36] font-bold'
                      : 'text-[#74645C] hover:text-[#342923] font-semibold'
                  }`}
                  data-cursor="pointer"
                >
                  <span>{link.title}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#F12D36] via-[#FF6500] to-[#FFD43B] transition-all duration-300 ${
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
              href="/cv"
              className={`font-mono text-[11px] font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-full border transition-colors ${
                pathname === '/cv' || pathname === '/resume'
                  ? 'border-[#F12D36] bg-[#F12D36] text-white'
                  : 'border-[#F0DFD3] bg-white text-[#342923] hover:border-[#FF6500]'
              }`}
            >
              CV
            </Link>
            <Link
              href="/contact"
              className="hidden sm:inline-flex font-mono text-[11px] font-bold tracking-[0.1em] uppercase px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white hover:opacity-95 transition-opacity"
            >
              Contact
            </Link>
          </div>
        </div>
      </header>

      {/* Full-Screen Bright Navigation Overlay */}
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
            className="fixed inset-0 z-[90] bg-[#FFFFFF] flex flex-col justify-between overflow-y-auto"
          >
            {/* Geometric Orange, Red & Yellow Decorative Accents */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
              <div className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-[#FFE1D2]/80 blur-[80px]" />
              <div className="absolute bottom-8 -left-24 h-[380px] w-[380px] rounded-full bg-[#FFD43B]/35 blur-[80px]" />
              <div className="absolute top-1/4 right-14 hidden md:block h-44 w-44 rounded-3xl border-2 border-[#FF6500]/30 rotate-12" />
            </div>

            {/* Overlay Top Bar */}
            <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 md:px-10 lg:px-14 h-16 sm:h-20 flex items-center justify-between border-b border-[#F0DFD3]">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 rounded-full border border-[#F0DFD3] bg-[#FFF9F5] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-colors cursor-pointer"
                data-cursor="pointer"
              >
                <X className="h-4 w-4" />
                <span>Close</span>
              </button>

              <span className="font-heading text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#342923]">
                ANKIT KUMAR SAHU
              </span>

              <span className="hidden sm:inline font-mono text-xs uppercase tracking-[0.16em] text-[#F12D36] font-bold">
                Navigation
              </span>
            </div>

            {/* 01 — HOME ... 06 — CONTACT */}
            <nav
              aria-label="Full screen menu"
              className="relative z-10 mx-auto w-full max-w-5xl px-6 sm:px-10 py-8 flex-1 flex flex-col justify-center"
            >
              <ul className="divide-y divide-[#F0DFD3]">
                {NAV_ITEMS.map((item, idx) => {
                  const num = String(idx + 1).padStart(2, '0');
                  const isActive =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname === item.href ||
                        (item.href === '/projects' && pathname === '/work') ||
                        (item.href === '/cv' && pathname === '/resume');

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
                              isActive ? 'text-[#F12D36]' : 'text-[#FF6500] group-hover:text-[#F12D36]'
                            }`}
                          >
                            {num}
                          </span>
                          <span className="font-mono text-sm text-[#74645C]" aria-hidden="true">
                            —
                          </span>
                          <span
                            className={`font-display text-4xl sm:text-6xl md:text-7xl tracking-[0.04em] uppercase transition-all duration-300 group-hover:translate-x-2 ${
                              isActive
                                ? 'text-[#F12D36]'
                                : 'text-[#342923] group-hover:text-[#FF6500]'
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          {isActive && (
                            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FFD43B] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#342923]">
                              Active
                            </span>
                          )}
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 group-hover:bg-gradient-to-tr group-hover:from-[#F12D36] group-hover:to-[#FF6500] group-hover:border-[#F12D36] group-hover:text-white ${
                              isActive
                                ? 'border-[#F12D36] bg-[#F12D36] text-white'
                                : 'border-[#F0DFD3] bg-[#FFF9F5] text-[#342923]'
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
            <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 md:px-10 lg:px-14 py-6 border-t border-[#F0DFD3] bg-[#FFF9F5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="font-mono text-xs text-[#74645C]">
                Computer Science &amp; Engineering (Data Science) • NIST University
              </p>

              <div className="flex flex-wrap items-center gap-5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#342923] hover:text-[#F12D36] transition-colors"
                    data-cursor="open"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#FF6500]" />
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
