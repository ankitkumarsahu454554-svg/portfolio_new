import React from 'react';
import Link from 'next/link';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="relative min-h-[85vh] flex items-center justify-center pt-28 pb-16 text-[#F5F7FA] overflow-hidden">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#22D3EE]/30 bg-[#0B0F14] text-[#22D3EE] font-mono text-xs uppercase tracking-[0.18em] mb-6">
          404 — Not Found
        </span>

        <h1 className="font-heading text-5xl sm:text-7xl font-bold tracking-tight text-[#F5F7FA] leading-none">
          Page <span className="text-[#22D3EE]">Not Found</span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-[#9AA4B2] max-w-md mx-auto leading-relaxed">
          The page you requested does not exist or has been moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#22D3EE] text-[#05070A] font-mono text-xs font-semibold tracking-[0.16em] uppercase transition-all hover:bg-[#4de0f5]"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-[#0B0F14] text-[#F5F7FA] hover:border-[#22D3EE] hover:text-[#22D3EE] font-mono text-xs font-semibold tracking-[0.16em] uppercase transition-all"
          >
            <Compass className="w-4 h-4 text-[#22D3EE]" />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
