import React from 'react';
import Link from 'next/link';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="relative min-h-[85vh] flex items-center justify-center pt-28 pb-16 text-[#35261F] overflow-hidden">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FF642D]/35 bg-[#FFE1C6] text-[#FF642D] font-mono text-xs font-bold uppercase tracking-[0.18em] mb-6">
          404 — Not Found
        </span>

        <h1 className="font-display text-6xl sm:text-8xl tracking-[0.02em] text-[#35261F] uppercase leading-none">
          Page <span className="text-[#FF642D]">Not Found</span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-[#69554C] max-w-md mx-auto leading-relaxed">
          The page you requested does not exist or has been moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF642D] text-white font-mono text-xs font-bold tracking-[0.16em] uppercase transition-all hover:bg-[#F36C55]"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#FFB800] bg-[#FFF0B3] text-[#35261F] hover:bg-[#FFE15A] font-mono text-xs font-bold tracking-[0.16em] uppercase transition-all"
          >
            <Compass className="w-4 h-4 text-[#FF642D]" />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
