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

const GROUP_THEMES: Record<
  string,
  {
    icon: typeof Code2;
    iconClass: string;
    pillClass: string;
    barClass: string;
  }
> = {
  frontend: {
    icon: Layers,
    iconClass: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300',
    pillClass: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-100 hover:border-cyan-300',
    barClass: 'from-cyan-400 to-blue-500',
  },
  backend: {
    icon: Code2,
    iconClass: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
    pillClass: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-100 hover:border-emerald-300',
    barClass: 'from-emerald-400 to-teal-500',
  },
  databases: {
    icon: Database,
    iconClass: 'border-violet-400/40 bg-violet-500/15 text-violet-300',
    pillClass: 'border-violet-400/25 bg-violet-500/10 text-violet-100 hover:border-violet-300',
    barClass: 'from-violet-400 to-indigo-500',
  },
  devtools: {
    icon: TerminalSquare,
    iconClass: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
    pillClass: 'border-amber-400/25 bg-amber-500/10 text-amber-100 hover:border-amber-300',
    barClass: 'from-amber-400 to-rose-400',
  },
};

const DEVOPS_STYLES = [
  {
    icon: GitBranch,
    accent: 'border-indigo-400/35 from-indigo-500/15 to-transparent',
    badge: 'text-indigo-300',
    dot: 'bg-indigo-400',
  },
  {
    icon: Container,
    accent: 'border-cyan-400/35 from-cyan-500/15 to-transparent',
    badge: 'text-cyan-300',
    dot: 'bg-cyan-400',
  },
  {
    icon: CloudCog,
    accent: 'border-emerald-400/35 from-emerald-500/15 to-transparent',
    badge: 'text-emerald-300',
    dot: 'bg-emerald-400',
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-18 sm:py-22 lg:py-24">
      <div className="section-hairline mx-auto mb-16 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Full-Stack Engineering"
          title="Modern Full-Stack Architecture Built with Security in Mind."
          description="Hands-on engineering across frontend interfaces, structured backend services, relational and document databases, and AI-assisted developer workflows."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FULLSTACK_GROUPS.map((group, idx) => {
            const theme = GROUP_THEMES[group.id] ?? GROUP_THEMES.frontend;
            const Icon = theme.icon;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="surface-panel surface-panel-hover relative flex flex-col justify-between overflow-hidden rounded-2xl p-6"
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.barClass}`}
                  aria-hidden="true"
                />
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${theme.iconClass}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-slate-400">
                      {group.code}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {group.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300/85">
                    {group.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {group.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${theme.pillClass}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* DEVOPS & INFRASTRUCTURE */}
        <div className="mt-20">
          <SectionHeader
            index="04"
            eyebrow="DevOps & Infrastructure"
            title="Connected Delivery Pipelines & Production Operations."
            description="Bridging application code and production reliability through automated CI/CD, Linux administration, containerization, DNS routing, and Cloudflare edge architecture."
          />

          <div className="surface-panel relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10">
            <div className="bg-cyber-dots pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

            <div className="relative mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div className="flex items-center gap-2.5">
                <Workflow className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span className="font-mono text-xs font-bold tracking-[0.14em] uppercase text-white">
                  Infrastructure &amp; Deployment Topology
                </span>
              </div>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[10.5px] font-medium text-cyan-200">
                Code → Automated Build → Hardened Host → Edge Delivery
              </span>
            </div>

            <div className="relative grid gap-6 lg:grid-cols-3 lg:gap-8">
              <div
                className="pointer-events-none absolute top-14 right-12 left-12 hidden h-[2px] bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 opacity-70 lg:block"
                aria-hidden="true"
              />

              {DEVOPS_ARCHITECTURE.map((layer, idx) => {
                const style = DEVOPS_STYLES[idx % DEVOPS_STYLES.length];
                const Icon = style.icon;
                return (
                  <motion.div
                    key={layer.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className={`relative flex flex-col justify-between rounded-xl border bg-gradient-to-br p-6 transition-transform hover:-translate-y-1 ${style.accent}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className={`font-mono text-[10.5px] font-bold tracking-[0.16em] ${style.badge}`}>
                          {layer.stage}
                        </span>
                        <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#080E24] text-white">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-bold text-white">
                        {layer.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                        {layer.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                      {layer.components.map((component) => (
                        <span
                          key={component}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#070C1D]/90 px-2.5 py-1 font-mono text-[11px] text-slate-100"
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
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
