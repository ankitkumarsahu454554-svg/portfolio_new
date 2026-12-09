'use client';

import React from 'react';
import Link from 'next/link';
import { SITE_CONFIG, SOCIAL_LINKS, NAV_ITEMS } from '@/lib/constants';
import { ArrowUpRight, ChevronUp } from 'lucide-react';
import { Magnetic } from '@/components/ui/Magnetic';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#E9DCCF] bg-[#FFF8EC] py-12 text-[#69554C]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#E9DCCF]">
          <div>
            <Link
              href="/"
              className="font-heading text-lg font-bold tracking-tight text-[#35261F] hover:text-[#FF642D] transition-colors"
            >
              Ankit Kumar Sahu
            </Link>
            <p className="mt-1 font-mono text-xs text-[#69554C]">
              {SITE_CONFIG.degree} • {SITE_CONFIG.university}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 font-mono text-xs font-semibold">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#69554C] hover:text-[#FF642D] transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs font-semibold">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1 text-[#35261F] hover:text-[#FF642D] transition-colors"
              >
                <span>{s.label}</span>
                <ArrowUpRight className="h-3 w-3 text-[#FF642D]" />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#69554C]">
          <p>© {new Date().getFullYear()} Ankit Kumar Sahu. Built with Next.js &amp; TypeScript.</p>

          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E9DCCF] bg-white px-4 py-2 font-bold text-[#35261F] hover:border-[#FF642D] hover:text-[#FF642D] transition-colors cursor-pointer shadow-xs"
              data-cursor="pointer"
            >
              <span>Back to Top</span>
              <ChevronUp className="w-3.5 h-3.5 text-[#FF642D]" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
