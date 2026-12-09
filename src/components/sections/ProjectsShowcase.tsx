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
    <section id="projects" className="relative py-24 md:py-32 border-t border-[#E9DCCF] bg-[#FFFFFF] overflow-hidden">
      <Container size="wide">
        <SectionHeader
          index="03"
          tag="FEATURED PROJECTS"
          title="Engineering Projects"
          subtitle="Applied AI & Systems"
          description="Genuine machine learning, healthcare intake, and enterprise security projects with problem statements and technical details."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {PROJECTS.map((project, idx) => {
            const isFeaturedWide = idx === 0;
            const coverImage = project.images?.[0];

            return (
              <motion.div
                key={project.id}
                layoutId={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={isFeaturedWide ? 'lg:col-span-12' : 'lg:col-span-6'}
              >
                <SpotlightCard
                  enableTilt
                  spotlightColor="rgba(255, 100, 45, 0.14)"
                  onClick={() => setSelectedProject(project)}
                  className="group h-full cursor-pointer rounded-3xl p-6 sm:p-8 border-[#E9DCCF] hover:border-[#FF642D]"
                  data-cursor="view"
                >
                  <div
                    className={`grid grid-cols-1 ${
                      isFeaturedWide ? 'lg:grid-cols-12 gap-8 items-center' : 'gap-6'
                    }`}
                  >
                    {/* Preview Image */}
                    {coverImage && (
                      <div
                        className={`${
                          isFeaturedWide ? 'lg:col-span-6' : ''
                        } relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#E9DCCF] bg-[#FFF8EC]`}
                      >
                        <Image
                          src={coverImage.src}
                          alt={coverImage.alt}
                          fill
                          sizes={isFeaturedWide ? '(max-width: 1024px) 100vw, 680px' : '(max-width: 1024px) 100vw, 560px'}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    )}

                    {/* Project Body */}
                    <div className={`${isFeaturedWide ? 'lg:col-span-6' : ''} flex flex-col justify-between space-y-5`}>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="px-3 py-1 rounded-full bg-[#FF642D] text-white font-bold tracking-[0.14em]">
                            PROJECT {project.id}
                          </span>
                          <span className="rounded-full border border-[#FFB800]/60 bg-[#FFF0B3] px-3 py-1 text-[10px] font-bold text-[#35261F] uppercase tracking-wider">
                            {project.category}
                          </span>
                        </div>

                        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#35261F] group-hover:text-[#FF642D] transition-colors leading-snug">
                          {project.title}
                        </h3>

                        <p className="font-sans text-sm sm:text-base text-[#69554C] leading-relaxed">
                          {project.summary}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          <div className="rounded-2xl border border-[#E9DCCF] bg-[#FFF8EC] p-3.5">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF642D] block mb-1">
                              Problem
                            </span>
                            <p className="font-sans text-xs text-[#69554C] line-clamp-3 leading-relaxed">
                              {project.problem}
                            </p>
                          </div>
                          <div className="rounded-2xl border border-[#E9DCCF] bg-[#FFE1C6]/45 p-3.5">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#35261F] block mb-1">
                              Contribution
                            </span>
                            <p className="font-sans text-xs text-[#69554C] line-clamp-3 leading-relaxed">
                              {project.contribution}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#E9DCCF] space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-[#E9DCCF] bg-[#FFF8EC] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#35261F]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#FF642D] group-hover:text-[#35261F] transition-colors">
                            <span>Inspect Case Study</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>

                          <div className="flex items-center gap-2">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FFB800] bg-[#FFF0B3] text-[#35261F] hover:bg-[#FFB800] transition-colors"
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
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E9DCCF] bg-[#FFF8EC] text-[#35261F] hover:border-[#FF642D] hover:bg-[#FF642D] hover:text-white transition-colors"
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

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E9DCCF] pt-6">
          <p className="font-mono text-xs text-[#69554C]">
            Click any project card to inspect the full case study and architecture diagrams.
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-[#FF642D] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#F36C55] transition-colors"
            data-cursor="pointer"
          >
            <span>Open Projects Page</span>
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
