import { motion } from 'framer-motion';
import {
  CloudCog,
  Code2,
  Container,
  Database,
  GitBranch,
  Layers,
  TerminalSquare,
  Workflow,
} from 'lucide-react';
import { DEVOPS_ARCHITECTURE, FULLSTACK_GROUPS } from '../data/skills';
import { SectionHeader } from './SectionHeader';

const GROUP_ICONS: Record<string, typeof Code2> = {
  frontend: Layers,
  backend: Code2,
  databases: Database,
  devtools: TerminalSquare,
};

const DEVOPS_ICONS: Record<string, typeof Workflow> = {
  automation: GitBranch,
  runtime: Container,
  edge: CloudCog,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24 lg:py-28">
      <div className="section-hairline mx-auto mb-20 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* SECTION 05 — FULL-STACK DEVELOPMENT */}
        <SectionHeader
          index="03"
          eyebrow="Full-Stack Engineering"
          title="Modern Full-Stack Architecture Built with Security in Mind."
          description="Hands-on engineering across frontend interfaces, structured backend services, relational and document databases, and modern developer tooling."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FULLSTACK_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="surface-panel surface-panel-hover flex flex-col justify-between rounded-lg p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-700/80 bg-slate-900/80 text-cyan-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-slate-500">
                      {group.code}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-slate-100">
                    {group.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {group.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-5">
                  {group.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-800 bg-[#060B15] px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* SECTION 06 — DEVOPS & INFRASTRUCTURE */}
        <div className="mt-24">
          <SectionHeader
            index="04"
            eyebrow="DevOps & Infrastructure"
            title="Connected Delivery Pipelines & Production Operations."
            description="Bridging application code and production reliability through automated CI/CD, Linux administration, containerization, DNS routing, and Cloudflare edge architecture."
          />

          <div className="surface-panel relative overflow-hidden rounded-xl p-6 sm:p-8 lg:p-10">
            <div className="bg-cyber-dots pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

            {/* Pipeline Header Bar */}
            <div className="relative mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 pb-5">
              <div className="flex items-center gap-2.5">
                <Workflow className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-slate-200">
                  Infrastructure &amp; Deployment Topology
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                Code → Automated Build → Hardened Host → Edge Delivery
              </span>
            </div>

            {/* Connected 3-Stage Architecture */}
            <div className="relative grid gap-6 lg:grid-cols-3 lg:gap-8">
              {/* Connecting desktop rail */}
              <div
                className="pointer-events-none absolute top-14 right-12 left-12 hidden h-px bg-gradient-to-r from-emerald-500/40 via-cyan-400/50 to-emerald-500/40 lg:block"
                aria-hidden="true"
              />

              {DEVOPS_ARCHITECTURE.map((layer, idx) => {
                const Icon = DEVOPS_ICONS[layer.id] ?? Workflow;
                return (
                  <motion.div
                    key={layer.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.48, delay: idx * 0.08 }}
                    className="relative flex flex-col justify-between rounded-lg border border-slate-800/90 bg-[#060B14]/95 p-6 transition-colors hover:border-emerald-500/40"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[10px] tracking-[0.18em] text-emerald-400">
                          {layer.stage}
                        </span>
                        <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-md border border-emerald-500/35 bg-[#0A1322] text-emerald-300">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-bold text-slate-100">
                        {layer.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {layer.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-5">
                      {layer.components.map((component) => (
                        <span
                          key={component}
                          className="inline-flex items-center gap-1.5 rounded border border-slate-800 bg-slate-900/75 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                          <span className="h-1 w-1 rounded-full bg-cyan-400" aria-hidden="true" />
                          {component}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
