import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Layers, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from '../data/projects';
import { ProjectSchematic } from './ProjectSchematic';
import { SectionHeader } from './SectionHeader';

const CATEGORY_BADGE_STYLES: Record<string, string> = {
  Cybersecurity: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200',
  'Full-Stack': 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
  Infrastructure: 'border-violet-400/40 bg-violet-500/15 text-violet-200',
};

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="relative py-18 sm:py-22 lg:py-24">
      <div className="section-hairline mx-auto mb-16 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="05"
            eyebrow="Featured Work"
            title="Selected Engineering, Security & Infrastructure Builds."
            description="Verified cybersecurity, full-stack, and production infrastructure builds across eSupport Technology (25+ client projects), Intigriti research, and public GitHub repositories."
          />

          {/* Vibrant Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="mb-10 flex shrink-0 flex-wrap gap-2 lg:mb-14 lg:flex-nowrap"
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
                  className={`rounded-full border px-4 py-2 text-xs font-bold tracking-wider uppercase transition-all ${
                    active
                      ? 'border-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-500 text-slate-950 shadow-[0_0_20px_-4px_rgba(34,211,238,0.65)]'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Vibrant Editorial Project Cards */}
        <div className="space-y-7">
          {filteredProjects.map((project, idx) => {
            const catStyle =
              CATEGORY_BADGE_STYLES[project.category] ??
              'border-cyan-400/35 bg-cyan-500/15 text-cyan-200';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.48, delay: idx * 0.04 }}
                className="surface-panel surface-panel-hover group overflow-hidden rounded-2xl"
              >
                <div className="grid lg:grid-cols-12">
                  {/* Colorful Visual Preview */}
                  <div className="relative min-h-[220px] border-b border-white/10 lg:col-span-5 lg:min-h-[300px] lg:border-r lg:border-b-0">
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
                        <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.14em] uppercase">
                          <span className="text-cyan-300">{project.number}</span>
                          <span className="text-slate-600">//</span>
                          <span className="text-slate-300">{project.categoryLabel}</span>
                        </div>
                        <span
                          className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase ${catStyle}`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-display text-2xl font-extrabold text-white transition-colors group-hover:text-cyan-300 sm:text-[1.65rem]">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                        {project.description}
                      </p>

                      {/* Engineering Contribution */}
                      <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                        <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-emerald-300">
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>My Engineering Contribution</span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-300/90">
                          {project.contribution}
                        </p>
                      </div>

                      {/* Tech Stack */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/10 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-100"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-aurora inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-slate-950"
                        >
                          <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                          {project.githubUrl.includes('intigriti.com')
                            ? 'View Intigriti Profile'
                            : 'View Repository'}
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] text-slate-300">
                          <ShieldCheck className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                          Private Production / Client Build
                        </span>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/12 px-4 py-2 text-xs font-bold text-cyan-200 transition-colors hover:bg-cyan-500/22"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          Live Preview
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
