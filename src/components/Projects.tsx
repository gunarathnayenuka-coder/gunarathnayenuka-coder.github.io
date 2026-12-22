import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Layers, Settings2 } from 'lucide-react';
import { useState } from 'react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from '../data/projects';
import { ProjectSchematic } from './ProjectSchematic';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="relative py-20 sm:py-24 lg:py-28">
      <div className="section-hairline mx-auto mb-20 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="05"
            eyebrow="Featured Work"
            title="Selected Engineering, Security & Infrastructure Initiatives."
            description="Verified cybersecurity, full-stack, and production infrastructure builds across eSupport Technology (25+ client projects), Intigriti research, and public GitHub repositories."
          />

          {/* Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="mb-12 flex shrink-0 flex-wrap gap-2 lg:mb-16 lg:flex-nowrap"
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
                  className={`rounded-md border px-3.5 py-2 font-mono text-xs tracking-wider uppercase transition-colors ${
                    active
                      ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                      : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Large Project Showcase Cards */}
        <div className="space-y-8">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="surface-panel surface-panel-hover group overflow-hidden rounded-xl"
            >
              <div className="grid lg:grid-cols-12">
                {/* Visual Preview / Configurable Screenshot Slot */}
                <div className="relative min-h-[240px] border-b border-slate-800/80 lg:col-span-5 lg:min-h-[320px] lg:border-r lg:border-b-0">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ProjectSchematic type={project.schematic} title={project.title} />
                  )}
                </div>

                {/* Project Content */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] uppercase">
                        <span className="font-semibold text-emerald-400">{project.number}</span>
                        <span className="text-slate-600">//</span>
                        <span className="text-slate-400">{project.categoryLabel}</span>
                      </div>
                      <span className="rounded border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase text-cyan-300">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-slate-50 transition-colors group-hover:text-emerald-300 sm:text-[1.7rem]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {project.description}
                    </p>

                    {/* My Contribution */}
                    <div className="mt-5 rounded-md border border-slate-800/90 bg-[#060B15]/80 p-4">
                      <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-emerald-400">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Engineering Contribution</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {project.contribution}
                      </p>
                    </div>

                    {/* Tech Stack */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-slate-800 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Verified Links / Enterprise Status Indicators */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 font-mono text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20"
                      >
                        <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                        {project.githubUrl.includes('intigriti.com')
                          ? 'View Intigriti Profile'
                          : 'View Repository'}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-slate-900/50 px-3.5 py-2 font-mono text-[11px] text-slate-400">
                        <Settings2 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        Private Production / Client Repository
                      </span>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 font-mono text-xs font-medium text-cyan-300 transition-colors hover:bg-cyan-500/20"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        Live Preview
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
