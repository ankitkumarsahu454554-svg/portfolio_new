'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, EngineeringProject } from '@/lib/constants';
import { ProjectCaseStudyModal } from '@/components/sections/ProjectCaseStudyModal';

export function FeaturedWorksPreview() {
  const featured = PROJECTS.slice(0, 3);
  const [selectedProject, setSelectedProject] = useState<EngineeringProject | null>(null);

  return (
    <section className="py-20 sm:py-24 bg-white border-t border-[#F0DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#F12D36] uppercase mb-3 block">
              Featured Projects
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#342923]">
              Applied AI &amp; Software Systems
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-[#F0DFD3] bg-[#FFF9F5] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-colors"
          >
            <span>All Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer rounded-3xl border border-[#F0DFD3] bg-[#FFF9F5] p-6 hover:border-[#F12D36] transition-all"
            >
              {project.images?.[0] && (
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-white border border-[#F0DFD3] mb-5">
                  <Image
                    src={project.images[0].src}
                    alt={project.images[0].alt}
                    fill
                    sizes="400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}

              <span className="inline-block rounded-full bg-[#FFD43B] px-3 py-0.5 font-mono text-[10px] font-bold text-[#342923] mb-2">
                {project.category}
              </span>
              <h3 className="font-heading text-xl font-bold text-[#342923] group-hover:text-[#F12D36] transition-colors">
                {project.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#74645C] line-clamp-2">
                {project.summary}
              </p>

              <div className="mt-4 pt-3 border-t border-[#F0DFD3] flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#F12D36]">Inspect Case Study</span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="text-[#342923] hover:text-[#F12D36]"
                  aria-label="GitHub repository"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <ProjectCaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
