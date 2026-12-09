'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PROJECTS, EngineeringProject } from '@/lib/constants';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';

export function ProjectsShowcase() {
  const [selectedProject, setSelectedProject] = useState<EngineeringProject | null>(null);

  return (
    <section id="projects" className="relative py-24 md:py-32 border-t border-white/[0.08] overflow-hidden">
      <div
        className="pointer-events-none absolute top-1/3 -left-32 w-96 h-96 bg-[#38D9FF]/[0.05] rounded-full blur-[140px] -z-10"
        aria-hidden="true"
      />

      <Container size="wide">
        <SectionHeader
          index="03"
          tag="Selected Work"
          title="Engineering Projects"
          subtitle="AI, Data Science & Systems"
          description="Selected machine learning models, clinical healthcare software, and enterprise security utilities with documented architectures."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {PROJECTS.map((project, idx) => {
            const coverImage = project.images?.[0];

            return (
              <motion.article
                key={project.id}
                layoutId={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedProject(project)}
                className="group relative flex flex-col justify-between rounded-3xl future-surface p-6 sm:p-7 cursor-pointer overflow-hidden"
                data-cursor="view"
              >
                <div className="space-y-5">
                  {/* Visual Schematic / Preview */}
                  {coverImage && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#030405]">
                      <Image
                        src={coverImage.src}
                        alt={coverImage.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 440px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}

                  {/* Meta Row */}
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#38D9FF] font-semibold tracking-[0.16em]">
                      {project.id}
                    </span>
                    <span className="rounded-full border border-white/10 bg-[#0D1118] px-3 py-1 text-[10px] text-[#9AA5B5] uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#F5F7FA] group-hover:text-[#38D9FF] transition-colors leading-snug">
                    {project.title}
                  </h3>

                  {/* Summary */}
                  <p className="font-sans text-sm text-[#9AA5B5] leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>

                  {/* Evaluation / Compliance Note */}
                  {project.metrics && (
                    <div className="rounded-xl border border-white/[0.08] bg-[#0D1118] px-3.5 py-2.5 font-mono text-[11px] text-[#C7FF55]/90">
                      {project.metrics}
                    </div>
                  )}
                </div>

                {/* Bottom Tech & Actions */}
                <div className="pt-6 border-t border-white/[0.08] mt-6 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-[#0D1118] px-2.5 py-1 font-mono text-[11px] text-[#9AA5B5]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded-lg border border-white/[0.08] px-2 py-1 font-mono text-[10px] text-[#6C7787]">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F5F7FA] group-hover:text-[#38D9FF] transition-colors">
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#38D9FF]" />
                    </span>

                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0D1118] text-[#9AA5B5] hover:border-[#C7FF55] hover:text-[#C7FF55] transition-colors"
                          aria-label={`Live demo for ${project.title}`}
                          data-cursor="open"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0D1118] text-[#9AA5B5] hover:border-[#38D9FF] hover:text-[#38D9FF] transition-colors"
                        aria-label={`GitHub source for ${project.title}`}
                        data-cursor="open"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Footer link to dedicated Projects page */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
          <p className="font-mono text-xs text-[#9AA5B5]">
            Click any project to inspect problem statements, architecture diagrams, and technical details.
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#38D9FF] hover:text-[#C7FF55] transition-colors"
            data-cursor="pointer"
          >
            <span>Open Projects Archive</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <ProjectCaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </Container>
    </section>
  );
}
