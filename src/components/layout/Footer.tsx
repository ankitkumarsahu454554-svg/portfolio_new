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
    <footer className="relative border-t border-white/[0.08] bg-[#05070A] py-12 text-[#9AA4B2]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/[0.08]">
          <div>
            <Link
              href="/"
              className="font-heading text-lg font-bold tracking-tight text-[#F5F7FA] hover:text-[#22D3EE] transition-colors"
            >
              Ankit Kumar Sahu
            </Link>
            <p className="mt-1 font-mono text-xs text-[#9AA4B2]">
              {SITE_CONFIG.degree} • {SITE_CONFIG.university}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 font-mono text-xs">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#9AA4B2] hover:text-[#22D3EE] transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1 text-[#9AA4B2] hover:text-[#A3E635] transition-colors"
              >
                <span>{s.label}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#6E7887]">
          <p>© {new Date().getFullYear()} Ankit Kumar Sahu. Built with Next.js &amp; TypeScript.</p>

          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0B0F14] px-4 py-2 text-[#22D3EE] hover:border-[#22D3EE]/50 hover:text-[#A3E635] transition-colors cursor-pointer"
              data-cursor="pointer"
            >
              <span>Back to Top</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
