import { motion } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { useState } from 'react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from '../data/projects';
import { ProjectSchematic } from './ProjectSchematic';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const getCount = (cat: ProjectCategory) =>
    cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;

  return (
    <section id="projects" className="relative bg-[#111111] py-22 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Spectrum Hairline */}
        <div className="spectrum-bar mb-12 h-[1.5px] w-full opacity-85" aria-hidden="true" />

        <div className="grid items-end justify-between gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-[11px] tracking-[0.38em] uppercase text-white/45">
              02 ——— SELECTED ENGINEERING &amp; SECURITY BUILDS
            </p>
            <h2 className="font-display text-5xl leading-[0.94] font-black tracking-[-0.05em] uppercase sm:text-6xl xl:text-[5.2rem]">
              <span>FEATURED </span>
              <span className="text-stroke-light">WORK</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-white/60 sm:text-[15px] lg:col-span-5">
            Security scanners, full-stack enterprise systems, and hardened production deployments
            engineered with clean architecture and verifiable controls.
          </p>
        </div>

        {/* Sharp Editorial Filter Tabs with Superscript Counts (Exact Reference Dark-Chapter Style!) */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="mt-10 mb-12 flex flex-wrap gap-2.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`border px-5 py-2.5 font-mono text-[10.5px] font-semibold tracking-[0.28em] uppercase transition-colors ${
                  active
                    ? 'border-white bg-white text-[#111111]'
                    : 'border-white/15 bg-transparent text-white/75 hover:border-white/45 hover:text-white'
                }`}
              >
                {category}
                <sup className="ml-1.5 text-[9px] opacity-60">{getCount(category)}</sup>
              </button>
            );
          })}
        </div>

        {/* 3-Column macOS Browser-Window Project Showcase Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const slug = project.id.replace(/-/g, '.') + '.app';
            const cardContent = (
              <>
                {/* macOS Browser Window Chrome */}
                <div className="overflow-hidden border border-white/12 bg-[#171717] transition-colors duration-300 group-hover:border-[#ff6b35]/65">
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#202020] px-3.5 py-2.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <span className="max-w-[180px] truncate rounded bg-black/35 px-2.5 py-0.5 font-mono text-[10px] text-white/60">
                      {slug}
                    </span>
                    {project.githubUrl ? (
                      <ArrowUpRight className="h-3.5 w-3.5 text-white/55 transition-colors group-hover:text-[#ff6b35]" />
                    ) : (
                      <Lock className="h-3 w-3 text-white/35" />
                    )}
                  </div>

                  {/* Preview Canvas */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0e14]">
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <ProjectSchematic type={project.schematic} title={project.title} />
                    )}
                  </div>
                </div>

                {/* Editorial Metadata Below Browser Frame */}
                <div className="mt-4">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.26em] uppercase">
                    <span className="font-semibold text-[#ff6b35]">{project.category}</span>
                    <span className="text-white/35">0{idx + 1}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-bold tracking-wide uppercase text-white transition-colors group-hover:text-[#ff6b35]">
                    {project.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-white/60 sm:text-[13.5px]">
                    {project.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/12 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-white/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            );

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
                className="group"
              >
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block focus-visible:outline-offset-4"
                  >
                    {cardContent}
                  </a>
                ) : (
                  <div>{cardContent}</div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
