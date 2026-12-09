'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import { SOCIAL_LINKS } from '@/lib/constants';
import { Magnetic } from '@/components/ui/Magnetic';

interface OverlayLink {
  num: string;
  title: string;
  href: string;
  subtitle: string;
}

const QUICK_LINKS = [
  { title: 'About', href: '/#about' },
  { title: 'Skills', href: '/#skills' },
  { title: 'Projects', href: '/#projects' },
  { title: 'Experience', href: '/#experience' },
  { title: 'Resume', href: '/resume' },
  { title: 'Contact', href: '/#contact' },
];

const OVERLAY_LINKS: OverlayLink[] = [
  { num: '01', title: 'About', href: '/#about', subtitle: 'Background & Academic Focus' },
  { num: '02', title: 'Skills', href: '/#skills', subtitle: 'Languages, ML & Engineering Stack' },
  { num: '03', title: 'Projects', href: '/#projects', subtitle: 'AI, Clinical Data & Systems' },
  { num: '04', title: 'Experience', href: '/#experience', subtitle: 'Internships & University Track' },
  { num: '05', title: 'Certifications', href: '/#achievements', subtitle: 'Honors & Verified Milestones' },
  { num: '06', title: 'Resume', href: '/resume', subtitle: 'Curriculum Vitae PDF' },
  { num: '07', title: 'Contact', href: '/#contact', subtitle: 'Collaborations & Inquiries' },
];

export function FloatingNavbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [overlayCursor, setOverlayCursor] = useState({ x: 50, y: 50 });
  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { scrollY, scrollYProgress } = useScroll();

  // Hide on scroll-down, return on scroll-up
  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (isMenuOpen) {
      setIsVisible(true);
      return;
    }
    if (latest > 110 && latest > lastScrollY) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setLastScrollY(latest);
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
    }, 80);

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

  const handleOverlayMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOverlayCursor({ x, y });
  };

  return (
    <>
      {/* Gradient Scroll-Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left bg-gradient-to-r from-[#22D3EE] via-[#22D3EE] to-[#A3E635]"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      {/* Floating Glass Pill Header */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{
          y: isVisible ? 0 : -100,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 sm:top-5 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none"
      >
        <div className="pointer-events-auto flex items-center justify-between gap-2 sm:gap-5 rounded-full border border-white/[0.08] bg-[#0B0F14]/80 px-4 sm:px-5 py-2 backdrop-blur-xl shadow-[0_16px_40px_-14px_rgba(0,0,0,0.85)] max-w-4xl w-full sm:w-auto">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 pr-2 lg:pr-4 lg:border-r border-white/[0.08]"
            data-cursor="pointer"
          >
            <span className="h-2 w-2 rounded-full bg-[#22D3EE] shadow-[0_0_10px_#22D3EE] group-hover:bg-[#A3E635] transition-colors" />
            <span className="font-heading text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#F5F7FA] whitespace-nowrap">
              Ankit Kumar Sahu
            </span>
          </Link>

          {/* Quick Pill Nav Links (Desktop lg+) */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {QUICK_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href === '/#projects' && pathname === '/projects');
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-full font-mono text-[11px] tracking-[0.08em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#22D3EE] bg-[#22D3EE]/10'
                      : 'text-[#9AA4B2] hover:text-[#F5F7FA] hover:bg-white/[0.04]'
                  }`}
                  data-cursor="pointer"
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>

          {/* Right: Resume quick icon + Menu trigger */}
          <div className="flex items-center gap-2">
            <Link
              href="/resume"
              className="hidden sm:inline-flex lg:hidden items-center gap-1.5 rounded-full border border-white/10 bg-[#10161E] px-3 py-1.5 font-mono text-[11px] text-[#9AA4B2] hover:text-[#22D3EE] hover:border-[#22D3EE]/40 transition-colors"
            >
              <FileText className="h-3 w-3" />
              <span>Resume</span>
            </Link>

            <Magnetic strength={0.2}>
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setIsMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isMenuOpen}
                aria-controls="neural-nav-overlay"
                className="group inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#05070A] transition-all cursor-pointer"
                data-cursor="pointer"
              >
                <span className="flex flex-col gap-[3.5px] w-3.5" aria-hidden="true">
                  <span className="h-[1.5px] w-full bg-current transition-all group-hover:w-2.5" />
                  <span className="h-[1.5px] w-2.5 bg-current transition-all group-hover:w-full" />
                </span>
                <span>Menu</span>
              </button>
            </Magnetic>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen Clip-Path Overlay Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="neural-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Full screen navigation"
            onMouseMove={handleOverlayMouseMove}
            initial={{ clipPath: 'circle(0% at 92% 4%)', opacity: 0.6 }}
            animate={{ clipPath: 'circle(150% at 92% 4%)', opacity: 1 }}
            exit={{ clipPath: 'circle(0% at 92% 4%)', opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[90] bg-[#05070A]/98 backdrop-blur-2xl flex flex-col justify-between overflow-y-auto"
          >
            {/* Cursor-Reactive Radial Glow Backdrop */}
            <div
              className="pointer-events-none fixed inset-0 transition-opacity duration-300"
              style={{
                background: `radial-gradient(620px circle at ${overlayCursor.x}% ${overlayCursor.y}%, rgba(34, 211, 238, 0.12), rgba(139, 92, 246, 0.05) 45%, transparent 72%)`,
              }}
              aria-hidden="true"
            />

            {/* Overlay Top Bar */}
            <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 h-20 flex items-center justify-between border-b border-white/[0.08]">
              <Link
                href="/"
                onClick={handleClose}
                className="font-heading text-sm font-semibold tracking-[0.16em] uppercase text-[#F5F7FA]"
              >
                Ankit Kumar Sahu
              </Link>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B0F14] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F7FA] hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors cursor-pointer"
                data-cursor="pointer"
              >
                <X className="h-4 w-4" />
                <span>Close</span>
              </button>
            </div>

            {/* Numbered Links */}
            <nav
              aria-label="Section directory"
              className="relative z-10 mx-auto w-full max-w-5xl px-6 sm:px-10 py-8 flex-1 flex flex-col justify-center"
            >
              <ul className="divide-y divide-white/[0.07]">
                {OVERLAY_LINKS.map((item, idx) => {
                  const isActive = pathname === item.href;
                  return (
                    <motion.li
                      key={item.num}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.1 + idx * 0.055,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={handleClose}
                        className="group flex items-center justify-between py-4 sm:py-5"
                        data-cursor="pointer"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-8">
                          <span
                            className={`font-mono text-xs sm:text-sm tracking-[0.16em] ${
                              isActive ? 'text-[#A3E635]' : 'text-[#22D3EE]'
                            }`}
                          >
                            {item.num}
                          </span>
                          <div>
                            <span className="font-heading text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#F5F7FA] group-hover:text-[#22D3EE] transition-colors block">
                              {item.title}
                            </span>
                            <span className="font-mono text-[11px] text-[#9AA4B2] hidden sm:block mt-0.5">
                              {item.subtitle}
                            </span>
                          </div>
                        </div>

                        <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6 text-white/30 group-hover:text-[#A3E635] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom Social Strip */}
            <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 py-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <span className="font-mono text-xs text-[#9AA4B2]">
                B-Tech CSE (Data Science) • NIST University
              </span>

              <div className="flex flex-wrap items-center gap-6">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#9AA4B2] hover:text-[#22D3EE] transition-colors"
                    data-cursor="open"
                  >
                    <span>{s.label}</span>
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
