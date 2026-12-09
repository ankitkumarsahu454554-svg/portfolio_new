import React from 'react';
import Link from 'next/link';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="relative min-h-[85vh] flex items-center justify-center pt-28 pb-16 bg-[#030405] text-[#F5F7FA] overflow-hidden">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[320px] bg-[#38D9FF]/[0.06] rounded-full blur-[120px] -z-10"
        aria-hidden="true"
      />

      <div className="max-w-2xl mx-auto px-4 text-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#38D9FF]/30 bg-[#38D9FF]/10 text-[#38D9FF] font-mono text-xs uppercase tracking-[0.18em] mb-6">
          404 — Not Found
        </span>

        <h1 className="font-heading text-5xl sm:text-7xl font-semibold tracking-tight text-[#F5F7FA] leading-none">
          Page <span className="text-[#38D9FF]">Not Found</span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-[#9AA5B5] max-w-md mx-auto leading-relaxed">
          The page you requested does not exist or has been moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#38D9FF] text-[#030405] font-mono text-xs font-semibold tracking-[0.16em] uppercase transition-all hover:bg-[#5ce2ff]"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-[#0D1118] text-[#F5F7FA] hover:border-[#38D9FF] hover:text-[#38D9FF] font-mono text-xs font-semibold tracking-[0.16em] uppercase transition-all"
          >
            <Compass className="w-4 h-4 text-[#38D9FF]" />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
