import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Layers, Lock } from 'lucide-react';
import { useState } from 'react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from '../data/projects';
import { ProjectSchematic } from './ProjectSchematic';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const CATEGORY_BADGE_STYLES: Record<string, string> = {
  Cybersecurity: 'border-teal-400/40 bg-teal-500/15 text-teal-200',
  'Full-Stack': 'border-sky-400/40 bg-sky-500/15 text-sky-200',
  Infrastructure: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200',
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
            title="Selected Security, Full-Stack & Cloud Builds."
            description="Verified cybersecurity scanners, multi-role web platforms, and hardened production infrastructure builds."
          />

          {/* Friendly Pill Filter */}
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
                  className={`rounded-full border px-4 py-2 font-display text-xs font-bold tracking-wider uppercase transition-all ${
                    active
                      ? 'btn-aurora border-transparent text-slate-950'
                      : 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-sky-400/45 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern 2-Column Dark-Glass macOS Browser-Window Bento Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isFlagship = idx === 0 && selectedCategory === 'All';
            const slug = project.id.replace(/-/g, '.') + '.sec';
            const catStyle =
              CATEGORY_BADGE_STYLES[project.category] ??
              'border-sky-400/35 bg-sky-500/15 text-sky-200';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.48, delay: (idx % 2) * 0.05 }}
                className={isFlagship ? 'md:col-span-2' : ''}
              >
                <SpotlightCard className="group h-full rounded-2xl">
                  <div className={`grid h-full ${isFlagship ? 'lg:grid-cols-12' : 'grid-cols-1'}`}>
                    {/* Dark-Glass macOS Browser Window Preview */}
                    <div
                      className={`overflow-hidden border-b border-white/10 bg-[#050A16] ${
                        isFlagship
                          ? 'lg:col-span-6 lg:border-r lg:border-b-0'
                          : ''
                      }`}
                    >
                      <div className="flex items-center justify-between border-b border-white/10 bg-[#0B1428]/90 px-3.5 py-2.5">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                        </div>
                        <span className="max-w-[200px] truncate rounded-md border border-white/10 bg-black/30 px-2.5 py-0.5 font-mono text-[10px] text-sky-200/75">
                          {slug}
                        </span>
                        {project.githubUrl ? (
                          <ArrowUpRight className="h-3.5 w-3.5 text-sky-300" />
                        ) : (
                          <Lock className="h-3 w-3 text-slate-500" />
                        )}
                      </div>

                      <div className="relative aspect-[16/9] w-full overflow-hidden">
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

                    {/* Card Details */}
                    <div
                      className={`flex flex-col justify-between p-6 sm:p-7 ${
                        isFlagship ? 'lg:col-span-6' : ''
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-sky-300">
                            {project.number} · {project.categoryLabel}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${catStyle}`}
                          >
                            {project.status}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-xl font-extrabold text-white transition-colors group-hover:text-sky-300 sm:text-2xl">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                          {project.description}
                        </p>

                        <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-teal-300">
                            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Engineering Contribution</span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-300/90">
                            {project.contribution}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-white/10 bg-sky-500/10 px-2.5 py-1 font-mono text-[10.5px] font-medium text-sky-100"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {project.githubUrl && (
                        <div className="mt-5 border-t border-white/10 pt-4">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-aurora inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-xs font-extrabold tracking-wider uppercase text-slate-950"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {project.githubUrl.includes('intigriti.com')
                              ? 'View Intigriti Profile'
                              : 'View Repository'}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
