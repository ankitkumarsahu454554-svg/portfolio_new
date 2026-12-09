'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { PROJECTS, EngineeringProject } from '@/lib/constants';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';

export function ProjectsShowcase() {
  const [selectedProject, setSelectedProject] = useState<EngineeringProject | null>(null);

  return (
    <section id="projects" className="relative py-24 md:py-32 border-t border-white/[0.08] overflow-hidden">
      <Container size="wide">
        <SectionHeader
          index="03"
          tag="FEATURED WORK"
          title="Engineering Projects"
          subtitle="Bento Archive"
          description="Machine learning architectures, clinical healthcare platforms, and cryptographic storage utilities."
        />

        {/* Bento Grid: Featured wide card + 2 column cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {PROJECTS.map((project, idx) => {
            const isHeroBento = idx === 0;
            const coverImage = project.images?.[0];

            return (
              <motion.div
                key={project.id}
                layoutId={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={isHeroBento ? 'lg:col-span-12' : 'lg:col-span-6'}
              >
                <SpotlightCard
                  enableTilt
                  spotlightColor={
                    idx === 0
                      ? 'rgba(34, 211, 238, 0.16)'
                      : idx === 1
                      ? 'rgba(163, 230, 53, 0.14)'
                      : 'rgba(139, 92, 246, 0.16)'
                  }
                  onClick={() => setSelectedProject(project)}
                  className="group h-full cursor-pointer rounded-3xl p-6 sm:p-8"
                  data-cursor="view"
                >
                  <div
                    className={`grid grid-cols-1 ${
                      isHeroBento ? 'lg:grid-cols-12 gap-8 items-center' : 'gap-6'
                    }`}
                  >
                    {/* Preview Image with Hover Zoom */}
                    {coverImage && (
                      <div
                        className={`${
                          isHeroBento ? 'lg:col-span-6' : ''
                        } relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#05070A]`}
                      >
                        <Image
                          src={coverImage.src}
                          alt={coverImage.alt}
                          fill
                          sizes={isHeroBento ? '(max-width: 1024px) 100vw, 680px' : '(max-width: 1024px) 100vw, 560px'}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070A]/60 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity"
                          aria-hidden="true"
                        />
                      </div>
                    )}

                    {/* Project Details */}
                    <div className={`${isHeroBento ? 'lg:col-span-6' : ''} flex flex-col justify-between space-y-5`}>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="text-[#22D3EE] font-semibold tracking-[0.16em]">
                            PROJECT {project.id}
                          </span>
                          <span className="rounded-full border border-white/[0.08] bg-[#05070A] px-3 py-1 text-[10px] text-[#9AA4B2] uppercase tracking-wider">
                            {project.category}
                          </span>
                        </div>

                        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F7FA] group-hover:text-[#22D3EE] transition-colors leading-snug">
                          {project.title}
                        </h3>

                        <p className="font-sans text-sm sm:text-base text-[#9AA4B2] leading-relaxed">
                          {project.summary}
                        </p>

                        {project.metrics && (
                          <div className="rounded-xl border border-white/[0.08] bg-[#05070A]/80 px-3.5 py-2.5 font-mono text-[11px] text-[#A3E635]">
                            {project.metrics}
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-white/[0.08] space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-white/[0.08] bg-[#05070A] px-2.5 py-1 font-mono text-[11px] text-[#9AA4B2]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F5F7FA] group-hover:text-[#22D3EE] transition-colors">
                            <span>Inspect Case Study</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#22D3EE]" />
                          </span>

                          <div className="flex items-center gap-2">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#05070A] text-[#9AA4B2] hover:border-[#A3E635] hover:text-[#A3E635] transition-colors"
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
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#05070A] text-[#9AA4B2] hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors"
                              aria-label={`GitHub source for ${project.title}`}
                              data-cursor="open"
                            >
                              <Github className="h-4 w-4" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
          <p className="font-mono text-xs text-[#9AA4B2]">
            Click any card to inspect problem statements, system architecture, and technical details.
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE] hover:text-[#A3E635] transition-colors"
            data-cursor="pointer"
          >
            <span>Open Full Projects Archive</span>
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
