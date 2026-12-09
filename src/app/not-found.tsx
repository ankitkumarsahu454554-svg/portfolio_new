import React from 'react';
import Link from 'next/link';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="relative min-h-[85vh] flex items-center justify-center pt-28 pb-16 bg-white text-[#342923] overflow-hidden">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#F12D36]/30 bg-[#FFE1D2] text-[#F12D36] font-mono text-xs font-bold uppercase tracking-[0.18em] mb-6">
          404 — Not Found
        </span>

        <h1 className="font-display text-6xl sm:text-8xl tracking-[0.02em] text-[#342923] uppercase leading-none">
          Page <span className="text-gradient-fire">Not Found</span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-[#74645C] max-w-md mx-auto leading-relaxed">
          The page you requested does not exist or has been moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white font-mono text-xs font-bold tracking-[0.16em] uppercase transition-opacity hover:opacity-95"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#FF8A00] bg-[#FFD43B] text-[#342923] hover:bg-[#FF8A00] hover:text-white font-mono text-xs font-bold tracking-[0.16em] uppercase transition-all"
          >
            <Compass className="w-4 h-4" />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
