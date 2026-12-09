'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { NAV_ITEMS, SOCIAL_LINKS } from '@/lib/constants';
import { Magnetic } from '@/components/ui/Magnetic';

export function FloatingNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 24);
  });

  // Close overlay on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Keyboard accessibility: Escape to close + scroll lock + focus management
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
      {/* Subtle 1px Top Reading Progress Line */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[1.5px] z-[100] origin-left bg-gradient-to-r from-[#38D9FF] via-[#38D9FF] to-[#C7FF55]"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      {/* Minimal Futuristic Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#030405]/80 backdrop-blur-xl border-b border-white/[0.08]'
            : 'bg-gradient-to-b from-[#030405]/85 via-[#030405]/40 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12 h-16 sm:h-20 flex items-center justify-between md:grid md:grid-cols-3">
          {/* Left: Clean Hamburger Menu Trigger */}
          <div className="flex items-center justify-start">
            <Magnetic strength={0.18}>
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setIsMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isMenuOpen}
                aria-controls="fullscreen-navigation"
                className="group inline-flex items-center gap-3 py-2 pr-2 text-[#F5F7FA] hover:text-[#38D9FF] transition-colors focus:outline-none cursor-pointer"
                data-cursor="pointer"
              >
                <span className="flex flex-col justify-center gap-[5px] w-6 h-6" aria-hidden="true">
                  <span className="block h-[1.5px] w-6 bg-current transition-all duration-300 group-hover:w-4 group-hover:bg-[#38D9FF]" />
                  <span className="block h-[1.5px] w-4 bg-current transition-all duration-300 group-hover:w-6 group-hover:bg-[#38D9FF]" />
                </span>
                <span className="hidden sm:inline font-mono text-[11px] tracking-[0.22em] uppercase text-[#9AA5B5] group-hover:text-[#F5F7FA] transition-colors">
                  Menu
                </span>
              </button>
            </Magnetic>
          </div>

          {/* Centre: Personal Wordmark */}
          <div className="flex items-center justify-center">
            <Link
              href="/"
              className="group relative inline-flex items-center py-1 font-heading text-[11px] sm:text-xs md:text-sm font-medium tracking-[0.14em] sm:tracking-[0.26em] uppercase text-[#F5F7FA] hover:text-[#38D9FF] transition-colors whitespace-nowrap"
              data-cursor="pointer"
            >
              <span>ANKIT KUMAR SAHU</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#38D9FF] transition-all duration-300 group-hover:w-full" />
            </Link>
          </div>

          {/* Right: Resume & Contact */}
          <nav
            aria-label="Primary quick links"
            className="flex items-center justify-end gap-3.5 sm:gap-7"
          >
            <Link
              href="/resume"
              className={`group relative py-1 font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase transition-colors ${
                pathname === '/resume'
                  ? 'text-[#38D9FF]'
                  : 'text-[#9AA5B5] hover:text-[#F5F7FA]'
              }`}
              data-cursor="pointer"
            >
              <span>Resume</span>
              <span
                className={`absolute bottom-0 left-0 h-[1px] bg-[#38D9FF] transition-all duration-300 ${
                  pathname === '/resume' ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>

            <Link
              href="/contact"
              className={`group relative py-1 font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase transition-colors ${
                pathname === '/contact'
                  ? 'text-[#C7FF55]'
                  : 'text-[#9AA5B5] hover:text-[#F5F7FA]'
              }`}
              data-cursor="pointer"
            >
              <span>Contact</span>
              <span
                className={`absolute bottom-0 left-0 h-[1px] bg-[#C7FF55] transition-all duration-300 ${
                  pathname === '/contact' ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          </nav>
        </div>
      </header>

      {/* Full-Screen Futuristic Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="fullscreen-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[90] bg-[#030405]/98 backdrop-blur-2xl flex flex-col justify-between overflow-y-auto"
          >
            {/* Subtle Animated Overlay Light Field */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <motion.div
                animate={{
                  x: [0, 40, -20, 0],
                  y: [0, -30, 20, 0],
                }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-1/4 left-1/3 w-[520px] h-[520px] rounded-full bg-[#38D9FF]/[0.07] blur-[140px]"
              />
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
                  backgroundSize: '80px 80px',
                }}
              />
            </div>

            {/* Overlay Top Bar */}
            <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-12 h-16 sm:h-20 flex items-center justify-between border-b border-white/[0.08]">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                aria-label="Close navigation menu"
                className="group inline-flex items-center gap-3 py-2 text-[#F5F7FA] hover:text-[#38D9FF] transition-colors cursor-pointer"
                data-cursor="pointer"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 group-hover:border-[#38D9FF]/60 transition-colors">
                  <X className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#9AA5B5] group-hover:text-[#F5F7FA]">
                  Close
                </span>
              </button>

              <span className="font-heading text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#F5F7FA]">
                ANKIT KUMAR SAHU
              </span>

              <span className="hidden sm:inline font-mono text-[11px] tracking-[0.18em] uppercase text-[#9AA5B5]">
                Navigation
              </span>
            </div>

            {/* Center Navigation Links (01 — Home ... 06 — Contact) */}
            <nav
              aria-label="Full screen menu"
              className="relative z-10 mx-auto w-full max-w-5xl px-6 sm:px-10 py-10 sm:py-14 flex-1 flex flex-col justify-center"
            >
              <ul className="divide-y divide-white/[0.07]">
                {NAV_ITEMS.map((item, idx) => {
                  const number = String(idx + 1).padStart(2, '0');
                  const isActive =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname === item.href ||
                        (item.href === '/projects' && pathname === '/work');

                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{
                        duration: 0.42,
                        delay: 0.05 + idx * 0.055,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={handleClose}
                        className="group flex items-center justify-between py-4 sm:py-5 transition-colors"
                        data-cursor="pointer"
                      >
                        <div className="flex items-baseline gap-5 sm:gap-8">
                          <span
                            className={`font-mono text-xs sm:text-sm tracking-[0.16em] transition-colors ${
                              isActive
                                ? 'text-[#38D9FF]'
                                : 'text-[#9AA5B5] group-hover:text-[#38D9FF]'
                            }`}
                          >
                            {number}
                          </span>
                          <span className="font-mono text-xs sm:text-sm text-white/25" aria-hidden="true">
                            —
                          </span>
                          <span
                            className={`font-heading text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight transition-all duration-300 group-hover:translate-x-2 ${
                              isActive
                                ? 'text-[#38D9FF]'
                                : 'text-[#F5F7FA] group-hover:text-white'
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          {isActive && (
                            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#C7FF55]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#C7FF55]" />
                              Active
                            </span>
                          )}
                          <ArrowUpRight
                            className={`h-5 w-5 sm:h-6 sm:w-6 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                              isActive
                                ? 'text-[#38D9FF]'
                                : 'text-white/25 group-hover:text-[#38D9FF]'
                            }`}
                          />
                        </div>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom Verified Profiles Bar */}
            <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-12 py-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="font-mono text-xs text-[#9AA5B5]">
                Computer Science & Engineering (Data Science) • NIST University
              </p>

              <div className="flex flex-wrap items-center gap-6">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#9AA5B5] hover:text-[#38D9FF] transition-colors"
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
