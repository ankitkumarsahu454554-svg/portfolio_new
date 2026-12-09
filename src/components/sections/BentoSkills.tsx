'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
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
  category: string;
  icon: React.ReactNode;
}

interface SkillCategory {
  id: string;
  tabKey: string;
  title: string;
  badge: string;
  accent: string;
  icon: React.ReactNode;
  colSpan: string;
  skills: SkillItem[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    tabKey: 'AI & ML',
    title: 'AI & Machine Learning',
    badge: 'Core Intelligence',
    accent: '#38D9FF',
    icon: <Brain className="h-4 w-4 text-[#38D9FF]" />,
    colSpan: 'lg:col-span-8 md:col-span-12',
    skills: [
      { name: 'PyTorch', category: 'AI & Machine Learning', icon: <SiPytorch className="h-4 w-4 text-[#EE4C2C]" /> },
      { name: 'TensorFlow', category: 'AI & Machine Learning', icon: <SiTensorflow className="h-4 w-4 text-[#FF6F00]" /> },
      { name: 'Scikit-learn', category: 'AI & Machine Learning', icon: <SiScikitlearn className="h-4 w-4 text-[#F7931E]" /> },
      { name: 'Neural Networks', category: 'AI & Machine Learning', icon: <Brain className="h-4 w-4 text-[#38D9FF]" /> },
      { name: 'Supervised Learning', category: 'AI & Machine Learning', icon: <Activity className="h-4 w-4 text-[#38D9FF]" /> },
      { name: 'Model Evaluation & Tuning', category: 'AI & Machine Learning', icon: <Sparkles className="h-4 w-4 text-[#C7FF55]" /> },
    ],
  },
  {
    id: 'languages',
    tabKey: 'Languages',
    title: 'Programming Languages',
    badge: 'Algorithms & Systems',
    accent: '#C7FF55',
    icon: <Code2 className="h-4 w-4 text-[#C7FF55]" />,
    colSpan: 'lg:col-span-4 md:col-span-6',
    skills: [
      { name: 'Python', category: 'Programming Languages', icon: <SiPython className="h-4 w-4 text-[#3776AB]" /> },
      { name: 'C++', category: 'Programming Languages', icon: <SiCplusplus className="h-4 w-4 text-[#00599C]" /> },
      { name: 'TypeScript', category: 'Programming Languages', icon: <SiTypescript className="h-4 w-4 text-[#3178C6]" /> },
      { name: 'JavaScript', category: 'Programming Languages', icon: <SiJavascript className="h-4 w-4 text-[#F7DF1E]" /> },
      { name: 'Go', category: 'Programming Languages', icon: <SiGo className="h-4 w-4 text-[#00ADD8]" /> },
      { name: 'SQL', category: 'Programming Languages', icon: <Database className="h-4 w-4 text-[#9AA5B5]" /> },
    ],
  },
  {
    id: 'data-science',
    tabKey: 'Data Science',
    title: 'Data Science & Analytics',
    badge: 'Numerical & EDA',
    accent: '#38D9FF',
    icon: <BarChart3 className="h-4 w-4 text-[#38D9FF]" />,
    colSpan: 'lg:col-span-6 md:col-span-6',
    skills: [
      { name: 'Pandas', category: 'Data Science & Analytics', icon: <SiPandas className="h-4 w-4 text-[#F5F7FA]" /> },
      { name: 'NumPy', category: 'Data Science & Analytics', icon: <SiNumpy className="h-4 w-4 text-[#4DABF7]" /> },
      { name: 'Data Preprocessing', category: 'Data Science & Analytics', icon: <Layers className="h-4 w-4 text-[#38D9FF]" /> },
      { name: 'Exploratory Data Analysis (EDA)', category: 'Data Science & Analytics', icon: <BarChart3 className="h-4 w-4 text-[#38D9FF]" /> },
      { name: 'Statistical Modeling', category: 'Data Science & Analytics', icon: <Cpu className="h-4 w-4 text-[#C7FF55]" /> },
      { name: 'Matplotlib / Seaborn', category: 'Data Science & Analytics', icon: <BarChart3 className="h-4 w-4 text-[#9AA5B5]" /> },
    ],
  },
  {
    id: 'frameworks',
    tabKey: 'Frameworks',
    title: 'Frameworks & Libraries',
    badge: 'Web & APIs',
    accent: '#38D9FF',
    icon: <Layers className="h-4 w-4 text-[#38D9FF]" />,
    colSpan: 'lg:col-span-6 md:col-span-6',
    skills: [
      { name: 'React', category: 'Frameworks & Libraries', icon: <SiReact className="h-4 w-4 text-[#61DAFB]" /> },
      { name: 'Next.js', category: 'Frameworks & Libraries', icon: <SiNextdotjs className="h-4 w-4 text-[#F5F7FA]" /> },
      { name: 'FastAPI', category: 'Frameworks & Libraries', icon: <SiFastapi className="h-4 w-4 text-[#009688]" /> },
      { name: 'Node.js', category: 'Frameworks & Libraries', icon: <SiNodedotjs className="h-4 w-4 text-[#339933]" /> },
      { name: 'Tailwind CSS', category: 'Frameworks & Libraries', icon: <SiTailwindcss className="h-4 w-4 text-[#06B6D4]" /> },
      { name: 'Framer Motion', category: 'Frameworks & Libraries', icon: <SiFramer className="h-4 w-4 text-[#38D9FF]" /> },
    ],
  },
  {
    id: 'databases',
    tabKey: 'Databases',
    title: 'Databases & Storage',
    badge: 'Relational Persistence',
    accent: '#C7FF55',
    icon: <Database className="h-4 w-4 text-[#C7FF55]" />,
    colSpan: 'lg:col-span-5 md:col-span-6',
    skills: [
      { name: 'PostgreSQL', category: 'Databases & Storage', icon: <SiPostgresql className="h-4 w-4 text-[#4169E1]" /> },
      { name: 'MySQL', category: 'Databases & Storage', icon: <SiMysql className="h-4 w-4 text-[#4479A1]" /> },
      { name: 'SQLite', category: 'Databases & Storage', icon: <SiSqlite className="h-4 w-4 text-[#66D9E8]" /> },
    ],
  },
  {
    id: 'tools',
    tabKey: 'Tools',
    title: 'Developer Tools & Platforms',
    badge: 'Workflow & Deployment',
    accent: '#38D9FF',
    icon: <Wrench className="h-4 w-4 text-[#38D9FF]" />,
    colSpan: 'lg:col-span-7 md:col-span-6',
    skills: [
      { name: 'Git', category: 'Developer Tools & Platforms', icon: <SiGit className="h-4 w-4 text-[#F05032]" /> },
      { name: 'GitHub', category: 'Developer Tools & Platforms', icon: <SiGithub className="h-4 w-4 text-[#F5F7FA]" /> },
      { name: 'Linux / Bash', category: 'Developer Tools & Platforms', icon: <SiLinux className="h-4 w-4 text-[#FCC624]" /> },
      { name: 'Docker (Basics)', category: 'Developer Tools & Platforms', icon: <SiDocker className="h-4 w-4 text-[#2496ED]" /> },
      { name: 'Postman', category: 'Developer Tools & Platforms', icon: <SiPostman className="h-4 w-4 text-[#FF6C37]" /> },
      { name: 'VS Code', category: 'Developer Tools & Platforms', icon: <VscCode className="h-4 w-4 text-[#007ACC]" /> },
      { name: 'Vercel', category: 'Developer Tools & Platforms', icon: <SiVercel className="h-4 w-4 text-[#F5F7FA]" /> },
    ],
  },
];

const MARQUEE_ROW_1 = [
  { name: 'Python', icon: <SiPython className="h-3.5 w-3.5 text-[#3776AB]" /> },
  { name: 'PyTorch', icon: <SiPytorch className="h-3.5 w-3.5 text-[#EE4C2C]" /> },
  { name: 'TensorFlow', icon: <SiTensorflow className="h-3.5 w-3.5 text-[#FF6F00]" /> },
  { name: 'Scikit-learn', icon: <SiScikitlearn className="h-3.5 w-3.5 text-[#F7931E]" /> },
  { name: 'Pandas', icon: <SiPandas className="h-3.5 w-3.5 text-[#F5F7FA]" /> },
  { name: 'NumPy', icon: <SiNumpy className="h-3.5 w-3.5 text-[#4DABF7]" /> },
  { name: 'React', icon: <SiReact className="h-3.5 w-3.5 text-[#61DAFB]" /> },
  { name: 'Next.js', icon: <SiNextdotjs className="h-3.5 w-3.5 text-[#F5F7FA]" /> },
  { name: 'PostgreSQL', icon: <SiPostgresql className="h-3.5 w-3.5 text-[#4169E1]" /> },
  { name: 'Git', icon: <SiGit className="h-3.5 w-3.5 text-[#F05032]" /> },
  { name: 'Docker (Basics)', icon: <SiDocker className="h-3.5 w-3.5 text-[#2496ED]" /> },
];

const MARQUEE_ROW_2 = [
  { name: 'C++', icon: <SiCplusplus className="h-3.5 w-3.5 text-[#00599C]" /> },
  { name: 'TypeScript', icon: <SiTypescript className="h-3.5 w-3.5 text-[#3178C6]" /> },
  { name: 'JavaScript', icon: <SiJavascript className="h-3.5 w-3.5 text-[#F7DF1E]" /> },
  { name: 'Go', icon: <SiGo className="h-3.5 w-3.5 text-[#00ADD8]" /> },
  { name: 'SQL', icon: <Database className="h-3.5 w-3.5 text-[#9AA5B5]" /> },
  { name: 'FastAPI', icon: <SiFastapi className="h-3.5 w-3.5 text-[#009688]" /> },
  { name: 'Node.js', icon: <SiNodedotjs className="h-3.5 w-3.5 text-[#339933]" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss className="h-3.5 w-3.5 text-[#06B6D4]" /> },
  { name: 'Framer Motion', icon: <SiFramer className="h-3.5 w-3.5 text-[#38D9FF]" /> },
  { name: 'MySQL', icon: <SiMysql className="h-3.5 w-3.5 text-[#4479A1]" /> },
  { name: 'Postman', icon: <SiPostman className="h-3.5 w-3.5 text-[#FF6C37]" /> },
  { name: 'Vercel', icon: <SiVercel className="h-3.5 w-3.5 text-[#F5F7FA]" /> },
];

const FILTER_TABS = ['All', 'Languages', 'AI & ML', 'Data Science', 'Frameworks', 'Databases', 'Tools'];

export function BentoSkills() {
  const [activeTab, setActiveTab] = useState('All');
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  const displayedCategories =
    activeTab === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.tabKey === activeTab);

  return (
    <section id="skills" className="relative py-24 md:py-32 border-t border-white/[0.08] overflow-hidden">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] bg-[#38D9FF]/[0.04] rounded-full blur-[140px] -z-10"
        aria-hidden="true"
      />

      <Container size="wide">
        <SectionHeader
          index="02"
          tag="Technical Stack"
          title="Skills & Engineering Toolkit"
          subtitle="Core Competencies"
          description="Languages, machine learning frameworks, data analytics libraries, and developer tools applied across coursework and projects."
        />

        {/* Dual-Row Marquee */}
        <div className="relative mb-10 w-full overflow-hidden border-y border-white/[0.08] bg-[#080B10]/80 py-3.5 rounded-2xl">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#030405] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#030405] to-transparent z-10" />

          <div className="flex w-max animate-marquee gap-3 mb-2.5 hover:[animation-play-state:paused]">
            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
              <span
                key={`m1-${item.name}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0D1118] px-3.5 py-1.5 font-mono text-xs text-[#9AA5B5] select-none transition-colors hover:border-[#38D9FF]/45 hover:text-[#F5F7FA]"
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </span>
            ))}
          </div>

          <div className="flex w-max animate-marquee-reverse gap-3 hover:[animation-play-state:paused]">
            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
              <span
                key={`m2-${item.name}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0D1118] px-3.5 py-1.5 font-mono text-xs text-[#9AA5B5] select-none transition-colors hover:border-[#C7FF55]/45 hover:text-[#F5F7FA]"
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-10 flex items-center justify-start sm:justify-center overflow-x-auto pb-2 scrollbar-none">
          <div className="flex items-center gap-1.5 p-1.5 rounded-full border border-white/[0.1] bg-[#080B10]">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-4 py-2 font-mono text-xs font-medium rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                    isActive ? 'text-[#030405] font-semibold' : 'text-[#9AA5B5] hover:text-[#F5F7FA]'
                  }`}
                  data-cursor="pointer"
                >
                  <span className="relative z-10">{tab}</span>
                  {isActive && (
                    <motion.div
                      layoutId="skills-tab-pill"
                      className="absolute inset-0 rounded-full bg-[#38D9FF]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Showcase Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <AnimatePresence mode="popLayout">
            {displayedCategories.map((cat, idx) => {
              const isAIMLHero = cat.id === 'ai-ml';

              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative flex flex-col justify-between rounded-3xl future-surface p-6 sm:p-8 ${cat.colSpan}`}
                >
                  <div>
                    <div className="flex items-start justify-between border-b border-white/[0.08] pb-5 mb-6">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0D1118]">
                          {cat.icon}
                        </div>
                        <div>
                          <span className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-[#38D9FF] block">
                            {cat.badge}
                          </span>
                          <h3 className="font-heading text-xl font-semibold text-[#F5F7FA]">
                            {cat.title}
                          </h3>
                        </div>
                      </div>

                      <span className="font-mono text-[11px] text-[#9AA5B5] px-2.5 py-1 rounded-full border border-white/10 bg-[#0D1118]">
                        {cat.skills.length}
                      </span>
                    </div>

                    {isAIMLHero && (
                      <div className="mb-6 rounded-2xl border border-[#38D9FF]/20 bg-[#030405]/70 p-4 sm:p-5">
                        <div className="flex items-center justify-between mb-3 border-b border-white/[0.07] pb-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38D9FF]">
                            Pipeline Architecture: Rare Disease Prediction AI
                          </span>
                          <span className="font-mono text-[10px] text-[#9AA5B5] hidden sm:inline">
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
                              className="rounded-xl border border-white/[0.07] bg-[#0D1118] p-2.5"
                            >
                              <span className="font-mono text-[9px] text-[#6C7787] uppercase block">
                                Stage {stage.step}
                              </span>
                              <span className="font-heading text-xs font-semibold text-[#F5F7FA]">
                                {stage.name}
                              </span>
                              <span className="font-mono text-[10px] text-[#38D9FF] block mt-0.5">
                                {stage.sub}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2.5">
                      {cat.skills.map((skill) => {
                        const isHovered = hoveredSkill?.name === skill.name;

                        return (
                          <div
                            key={skill.name}
                            onMouseEnter={() => setHoveredSkill(skill)}
                            onMouseLeave={() => setHoveredSkill(null)}
                            className="relative"
                          >
                            <motion.span
                              whileHover={{ y: -2 }}
                              transition={{ duration: 0.18 }}
                              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.09] bg-[#0D1118] px-3.5 py-2 font-mono text-xs text-[#F5F7FA] transition-colors duration-200 hover:border-[#38D9FF]/50"
                            >
                              <span className="flex items-center justify-center">{skill.icon}</span>
                              <span>{skill.name}</span>
                            </motion.span>

                            <AnimatePresence>
                              {isHovered && (
                                <motion.div
                                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                                  transition={{ duration: 0.14 }}
                                  className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-30 w-max rounded-lg border border-white/15 bg-[#0D1118] px-3 py-1.5 shadow-2xl"
                                >
                                  <p className="font-heading text-xs font-semibold text-[#F5F7FA]">
                                    {skill.name}
                                  </p>
                                  <p className="font-mono text-[10px] text-[#9AA5B5]">
                                    {skill.category}
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
