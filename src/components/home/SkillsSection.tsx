'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TECHNICAL_SKILLS } from '@/lib/constants';
import { Code2, Cpu, Terminal } from 'lucide-react';

export function SkillsSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#FFF2E8] border-t border-[#F0DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#F12D36] uppercase mb-3 block">
            Technical Stack
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#342923]">
            Languages, AI Frameworks &amp; Engineering Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECHNICAL_SKILLS.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-3xl border border-[#F0DFD3] bg-white p-6 shadow-xs"
            >
              <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#F0DFD3]">
                {idx % 3 === 0 ? (
                  <Code2 className="w-4 h-4 text-[#F12D36]" />
                ) : idx % 3 === 1 ? (
                  <Cpu className="w-4 h-4 text-[#FF6500]" />
                ) : (
                  <Terminal className="w-4 h-4 text-[#FF8A00]" />
                )}
                <h3 className="font-heading text-base font-bold text-[#342923]">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[#F0DFD3] bg-[#FFF9F5] px-3 py-1 font-mono text-xs font-medium text-[#342923]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
