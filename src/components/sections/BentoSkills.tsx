'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import {
  SiPython,
  SiCplusplus,
  SiTypescript,
  SiJavascript,
  SiGo,
  SiPytorch,
  SiTensorflow,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiReact,
  SiNextdotjs,
  SiFastapi,
  SiNodedotjs,
  SiTailwindcss,
  SiFramer,
  SiPostgresql,
  SiMysql,
  SiSqlite,
  SiGit,
  SiGithub,
  SiLinux,
  SiDocker,
  SiPostman,
  SiVercel,
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import {
  Brain,
  Code2,
  Database,
  Layers,
  Wrench,
  BarChart3,
  Sparkles,
  Cpu,
  Activity,
} from 'lucide-react';

interface SkillItem {
  name: string;
  icon: React.ReactNode;
}

interface SkillCategory {
  id: string;
  tabKey: string;
  title: string;
  badge: string;
  accentBg: string;
  accentBorder: string;
  icon: React.ReactNode;
  colSpan: string;
  skills: SkillItem[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    tabKey: 'AI & ML',
    title: 'Artificial Intelligence & Machine Learning',
    badge: 'Core Intelligence',
    accentBg: 'bg-[#FF642D] text-white',
    accentBorder: 'border-[#FF642D]/35',
    icon: <Brain className="h-4 w-4" />,
    colSpan: 'lg:col-span-8 md:col-span-12',
    skills: [
      { name: 'PyTorch', icon: <SiPytorch className="h-4 w-4 text-[#EE4C2C]" /> },
      { name: 'TensorFlow', icon: <SiTensorflow className="h-4 w-4 text-[#FF6F00]" /> },
      { name: 'Scikit-learn', icon: <SiScikitlearn className="h-4 w-4 text-[#F7931E]" /> },
      { name: 'Neural Networks', icon: <Brain className="h-4 w-4 text-[#FF642D]" /> },
      { name: 'Supervised Learning', icon: <Activity className="h-4 w-4 text-[#FFB800]" /> },
      { name: 'Model Evaluation & Tuning', icon: <Sparkles className="h-4 w-4 text-[#1E8E5A]" /> },
    ],
  },
  {
    id: 'languages',
    tabKey: 'Languages',
    title: 'Programming Languages',
    badge: 'Syntax & Algorithms',
    accentBg: 'bg-[#FFB800] text-[#35261F]',
    accentBorder: 'border-[#FFB800]/50',
    icon: <Code2 className="h-4 w-4" />,
    colSpan: 'lg:col-span-4 md:col-span-6',
    skills: [
      { name: 'Python', icon: <SiPython className="h-4 w-4 text-[#D97706]" /> },
      { name: 'C++', icon: <SiCplusplus className="h-4 w-4 text-[#FF642D]" /> },
      { name: 'TypeScript', icon: <SiTypescript className="h-4 w-4 text-[#F36C55]" /> },
      { name: 'JavaScript', icon: <SiJavascript className="h-4 w-4 text-[#FFB800]" /> },
      { name: 'Go', icon: <SiGo className="h-4 w-4 text-[#1E8E5A]" /> },
      { name: 'SQL', icon: <Database className="h-4 w-4 text-[#69554C]" /> },
    ],
  },
  {
    id: 'data-science',
    tabKey: 'Data Science',
    title: 'Data Science',
    badge: 'Numerical & EDA',
    accentBg: 'bg-[#F36C55] text-white',
    accentBorder: 'border-[#F36C55]/35',
    icon: <BarChart3 className="h-4 w-4" />,
    colSpan: 'lg:col-span-6 md:col-span-6',
    skills: [
      { name: 'Pandas', icon: <SiPandas className="h-4 w-4 text-[#35261F]" /> },
      { name: 'NumPy', icon: <SiNumpy className="h-4 w-4 text-[#FF642D]" /> },
      { name: 'Data Preprocessing', icon: <Layers className="h-4 w-4 text-[#FF642D]" /> },
      { name: 'Exploratory Data Analysis (EDA)', icon: <BarChart3 className="h-4 w-4 text-[#FFB800]" /> },
      { name: 'Statistical Modeling', icon: <Cpu className="h-4 w-4 text-[#1E8E5A]" /> },
      { name: 'Matplotlib / Seaborn', icon: <BarChart3 className="h-4 w-4 text-[#F36C55]" /> },
    ],
  },
  {
    id: 'frameworks',
    tabKey: 'Frameworks',
    title: 'Frameworks & Libraries',
    badge: 'Web & APIs',
    accentBg: 'bg-[#FFE15A] text-[#35261F]',
    accentBorder: 'border-[#FFB800]/50',
    icon: <Layers className="h-4 w-4" />,
    colSpan: 'lg:col-span-6 md:col-span-6',
    skills: [
      { name: 'React', icon: <SiReact className="h-4 w-4 text-[#FF642D]" /> },
      { name: 'Next.js', icon: <SiNextdotjs className="h-4 w-4 text-[#35261F]" /> },
      { name: 'FastAPI', icon: <SiFastapi className="h-4 w-4 text-[#1E8E5A]" /> },
      { name: 'Node.js', icon: <SiNodedotjs className="h-4 w-4 text-[#1E8E5A]" /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss className="h-4 w-4 text-[#FF642D]" /> },
      { name: 'Framer Motion', icon: <SiFramer className="h-4 w-4 text-[#FFB800]" /> },
    ],
  },
  {
    id: 'databases',
    tabKey: 'Databases',
    title: 'Databases',
    badge: 'Relational Persistence',
    accentBg: 'bg-[#1E8E5A] text-white',
    accentBorder: 'border-[#1E8E5A]/30',
    icon: <Database className="h-4 w-4" />,
    colSpan: 'lg:col-span-5 md:col-span-6',
    skills: [
      { name: 'PostgreSQL', icon: <SiPostgresql className="h-4 w-4 text-[#FF642D]" /> },
      { name: 'MySQL', icon: <SiMysql className="h-4 w-4 text-[#FFB800]" /> },
      { name: 'SQLite', icon: <SiSqlite className="h-4 w-4 text-[#1E8E5A]" /> },
    ],
  },
  {
    id: 'tools',
    tabKey: 'Tools',
    title: 'Tools & Platforms',
    badge: 'Workflow & Deployment',
    accentBg: 'bg-[#35261F] text-white',
    accentBorder: 'border-[#E9DCCF]',
    icon: <Wrench className="h-4 w-4" />,
    colSpan: 'lg:col-span-7 md:col-span-6',
    skills: [
      { name: 'Git', icon: <SiGit className="h-4 w-4 text-[#F05032]" /> },
      { name: 'GitHub', icon: <SiGithub className="h-4 w-4 text-[#35261F]" /> },
      { name: 'Linux / Bash', icon: <SiLinux className="h-4 w-4 text-[#FFB800]" /> },
      { name: 'Docker (Basics)', icon: <SiDocker className="h-4 w-4 text-[#FF642D]" /> },
      { name: 'Postman', icon: <SiPostman className="h-4 w-4 text-[#FF6C37]" /> },
      { name: 'VS Code', icon: <VscCode className="h-4 w-4 text-[#F36C55]" /> },
      { name: 'Vercel', icon: <SiVercel className="h-4 w-4 text-[#35261F]" /> },
    ],
  },
];

const MARQUEE_ROW_1 = [
  'Python',
  'PyTorch',
  'TensorFlow',
  'Scikit-learn',
  'Pandas',
  'NumPy',
  'React',
  'Next.js',
  'PostgreSQL',
  'Git',
];

const MARQUEE_ROW_2 = [
  'C++',
  'TypeScript',
  'JavaScript',
  'Go',
  'SQL',
  'FastAPI',
  'Node.js',
  'Tailwind CSS',
  'MySQL',
  'Vercel',
];

const FILTER_TABS = ['All', 'Languages', 'AI & ML', 'Data Science', 'Frameworks', 'Databases', 'Tools'];

export function BentoSkills() {
  const [activeTab, setActiveTab] = useState('All');

  const displayedCategories =
    activeTab === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.tabKey === activeTab);

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 border-t border-[#E9DCCF] bg-[#FFF0B3]/45 overflow-hidden"
    >
      <Container size="wide">
        <SectionHeader
          index="02"
          tag="TECHNICAL SKILLS"
          title="Skills & Engineering Toolkit"
          subtitle="Core Stack"
          description="Organized across programming languages, AI & machine learning, data science, frameworks, databases, and developer tools."
        />

        {/* Dual-Row Marquee */}
        <div className="relative mb-10 w-full overflow-hidden border-y border-[#E9DCCF] bg-white/85 py-3.5 rounded-2xl shadow-warm-sm">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#FFF8EC] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#FFF8EC] to-transparent z-10" />

          <div className="flex w-max animate-marquee gap-3 mb-2.5 hover:[animation-play-state:paused]">
            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((name, idx) => (
              <span
                key={`m1-${name}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#E9DCCF] bg-[#FFF8EC] px-4 py-1.5 font-mono text-xs font-semibold text-[#35261F] select-none"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF642D]" />
                <span>{name}</span>
              </span>
            ))}
          </div>

          <div className="flex w-max animate-marquee-reverse gap-3 hover:[animation-play-state:paused]">
            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((name, idx) => (
              <span
                key={`m2-${name}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#FFB800]/50 bg-[#FFF0B3]/70 px-4 py-1.5 font-mono text-xs font-semibold text-[#35261F] select-none"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFB800]" />
                <span>{name}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-10 flex items-center justify-start sm:justify-center overflow-x-auto pb-2 scrollbar-none">
          <div className="flex items-center gap-1.5 p-1.5 rounded-full border border-[#E9DCCF] bg-white shadow-warm-sm">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-4 py-2 font-mono text-xs font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                    isActive ? 'text-white' : 'text-[#69554C] hover:text-[#35261F]'
                  }`}
                  data-cursor="pointer"
                >
                  <span className="relative z-10">{tab}</span>
                  {isActive && (
                    <motion.div
                      layoutId="skills-tab-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF642D] to-[#FFB800]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Bento Grid (No arbitrary percentage bars) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <AnimatePresence mode="popLayout">
            {displayedCategories.map((cat, idx) => {
              const isAIMLHero = cat.id === 'ai-ml';

              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className={cat.colSpan}
                >
                  <SpotlightCard
                    spotlightColor="rgba(255, 184, 0, 0.16)"
                    className={`h-full p-6 sm:p-8 flex flex-col justify-between ${cat.accentBorder}`}
                  >
                    <div>
                      <div className="flex items-start justify-between border-b border-[#E9DCCF] pb-5 mb-6">
                        <div className="flex items-center gap-3.5">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${cat.accentBg}`}>
                            {cat.icon}
                          </div>
                          <div>
                            <span className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[#FF642D] block">
                              {cat.badge}
                            </span>
                            <h3 className="font-heading text-xl font-bold text-[#35261F]">
                              {cat.title}
                            </h3>
                          </div>
                        </div>

                        <span className="font-mono text-[11px] font-bold text-[#69554C] px-2.5 py-1 rounded-full border border-[#E9DCCF] bg-[#FFF8EC]">
                          {cat.skills.length}
                        </span>
                      </div>

                      {isAIMLHero && (
                        <div className="mb-6 rounded-2xl border border-[#FFB800]/50 bg-[#FFF8EC] p-4 sm:p-5">
                          <div className="flex items-center justify-between mb-3 border-b border-[#E9DCCF] pb-2">
                            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#FF642D]">
                              Pipeline Example: Rare Disease Prediction AI
                            </span>
                            <span className="font-mono text-[10px] font-bold text-[#35261F] hidden sm:inline">
                              PyTorch
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                            {[
                              { step: '01', name: 'Phenotypes', sub: 'Input Vectors' },
                              { step: '02', name: 'HPO Ontology', sub: 'Semantic Map' },
                              { step: '03', name: 'Neural Ranker', sub: 'PyTorch Model' },
                              { step: '04', name: 'Evaluation', sub: 'Top-K & MRR' },
                            ].map((stage) => (
                              <div
                                key={stage.step}
                                className="rounded-xl border border-[#E9DCCF] bg-white p-2.5"
                              >
                                <span className="font-mono text-[9px] font-bold text-[#69554C] uppercase block">
                                  Stage {stage.step}
                                </span>
                                <span className="font-heading text-xs font-bold text-[#35261F]">
                                  {stage.name}
                                </span>
                                <span className="font-mono text-[10px] font-semibold text-[#FF642D] block mt-0.5">
                                  {stage.sub}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2.5">
                        {cat.skills.map((skill) => (
                          <span
                            key={skill.name}
                            className="inline-flex items-center gap-2 rounded-xl border border-[#E9DCCF] bg-[#FFF8EC] px-3.5 py-2 font-mono text-xs font-semibold text-[#35261F] transition-all hover:border-[#FF642D] hover:bg-[#FFE1C6]/50"
                          >
                            <span className="flex items-center justify-center">{skill.icon}</span>
                            <span>{skill.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
