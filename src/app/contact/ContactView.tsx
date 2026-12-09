'use client';

import React from 'react';
import { TelemetryContact } from '@/components/sections/TelemetryContact';

export function ContactView() {
  return (
    <main className="pt-16 sm:pt-20 bg-[#030405] text-[#F5F7FA] min-h-screen">
      <TelemetryContact />
    </main>
  );
}
