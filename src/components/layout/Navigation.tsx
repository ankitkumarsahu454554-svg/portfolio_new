'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS } from '@/lib/constants';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#F0DFD3] bg-white/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F0DFD3] bg-[#FFF9F5] text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-colors cursor-pointer"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>

        <Link
          href="/"
          className="font-heading text-sm sm:text-base font-bold tracking-[0.14em] uppercase text-[#342923]"
        >
          ANKIT KUMAR SAHU
        </Link>

        <nav className="hidden md:flex items-center gap-5 font-mono text-xs font-semibold">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? 'text-[#F12D36]' : 'text-[#74645C] hover:text-[#342923]'}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="md:hidden border-t border-[#F0DFD3] bg-white px-6 py-4 space-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 font-mono text-sm font-semibold text-[#342923] hover:text-[#F12D36]"
              >
                {item.title}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
