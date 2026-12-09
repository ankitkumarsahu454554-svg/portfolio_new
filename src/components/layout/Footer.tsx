'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG, SOCIAL_LINKS, NAV_ITEMS } from '@/lib/constants';
import { ArrowUpRight, Mail, Phone, MapPin, ChevronUp } from 'lucide-react';

export function Footer() {
  const pathname = usePathname();

  if (pathname === '/' || pathname === '/contact') {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#030405] pt-16 pb-12 text-[#9AA5B5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 pb-12 border-b border-white/[0.08]">
          {/* Identity */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="font-heading text-xl font-semibold tracking-tight text-[#F5F7FA]">
                Ankit Kumar Sahu
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#C7FF55]" />
            </div>

            <p className="max-w-md font-sans text-sm leading-relaxed text-[#9AA5B5]">
              Computer Science & Engineering (Data Science) undergraduate at{' '}
              <span className="text-[#F5F7FA] font-medium">NIST University</span>, focusing on
              Artificial Intelligence, Machine Learning, and practical Software Development.
            </p>

            <div className="pt-2 font-mono text-xs text-[#9AA5B5] space-y-2">
              <p className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 text-[#38D9FF]" />
                <span>{SITE_CONFIG.location}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 text-[#38D9FF]" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-[#F5F7FA] hover:text-[#38D9FF] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 text-[#38D9FF]" />
                <span>{SITE_CONFIG.phone}</span>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3 lg:col-span-3 lg:col-start-7">
            <h4 className="font-mono text-[11px] tracking-[0.2em] text-[#F5F7FA] uppercase font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2.5 font-mono text-xs">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#9AA5B5] transition-colors hover:text-[#38D9FF]"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Profiles */}
          <div className="space-y-3 lg:col-span-3">
            <h4 className="font-mono text-[11px] tracking-[0.2em] text-[#F5F7FA] uppercase font-semibold">
              Profiles
            </h4>
            <ul className="space-y-2.5 font-mono text-xs">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group inline-flex items-center gap-1.5 text-[#9AA5B5] transition-colors hover:text-[#38D9FF]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#6C7787] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#38D9FF]" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <a
                href={SITE_CONFIG.resumePath}
                download="Ankit_Kumar_Sahu_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0D1118] px-4 py-2 font-mono text-xs text-[#F5F7FA] hover:border-[#38D9FF] hover:text-[#38D9FF] transition-all"
              >
                <span>Download Resume PDF</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 font-mono text-xs text-[#6C7787] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Ankit Kumar Sahu. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span>NIST University • B-Tech CSE (Data Science)</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#38D9FF] hover:text-[#C7FF55] transition-colors cursor-pointer"
            >
              <span>Top</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
