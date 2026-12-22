import { motion } from 'framer-motion';
import {
  CloudCog,
  Code2,
  Container,
  Database,
  GitBranch,
  Layers,
  TerminalSquare,
} from 'lucide-react';
import { DEVOPS_ARCHITECTURE, FULLSTACK_GROUPS } from '../data/skills';
import { SectionHeader } from './SectionHeader';

const STACK_ACCENTS = ['#ff6b35', '#10b981', '#0ea5e9', '#f59e0b'];
const STACK_ICONS = [Layers, Code2, Database, TerminalSquare];
const DEVOPS_ICONS = [GitBranch, Container, CloudCog];
const DEVOPS_COLORS = ['#ff6b35', '#10b981', '#0ea5e9'];

export function Skills() {
  return (
    <section id="skills" className="relative bg-[#fafaf8] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="04"
          eyebrow="Full-Stack & DevSecOps Arsenal"
          title="ENGINEERING"
          highlightWord="STACK."
          description="Modern frontend, backend, relational/NoSQL data layers, and connected Linux/Cloudflare CI/CD delivery pipelines."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FULLSTACK_GROUPS.map((group, idx) => {
            const color = STACK_ACCENTS[idx % STACK_ACCENTS.length];
            const Icon = STACK_ICONS[idx % STACK_ICONS.length];

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                style={{ borderTop: `3px solid ${color}` }}
                className="flex flex-col justify-between rounded-b-xl border border-t-0 border-[#111111]/10 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      style={{ backgroundColor: `${color}14`, color }}
                      className="flex h-10 w-10 items-center justify-center rounded-lg"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#111111]/40">
                      {group.code}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-extrabold text-[#111111]">
                    {group.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#111111]/60">
                    {group.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#111111]/8 pt-4">
                  {group.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#111111]/10 bg-[#fafaf8] px-2.5 py-1 font-mono text-[11px] font-medium text-[#111111]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Connected 3-Stage DevOps & Infrastructure Topology */}
        <div className="mt-14 rounded-2xl border border-[#111111]/10 bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.035)] sm:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#111111]/10 pb-5">
            <span className="font-mono text-[11px] font-bold tracking-[0.28em] uppercase text-[#111111]">
              DEVOPS &amp; PRODUCTION DELIVERY TOPOLOGY
            </span>
            <span className="font-mono text-[11px] text-[#111111]/55">
              Source → Automated CI/CD → Hardened Linux → Cloudflare Edge
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {DEVOPS_ARCHITECTURE.map((layer, idx) => {
              const Icon = DEVOPS_ICONS[idx % DEVOPS_ICONS.length];
              const color = DEVOPS_COLORS[idx % DEVOPS_COLORS.length];

              return (
                <div
                  key={layer.id}
                  className="flex flex-col justify-between rounded-xl border border-[#111111]/10 bg-[#fafaf8] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        style={{ color }}
                        className="font-mono text-[10.5px] font-bold tracking-[0.2em]"
                      >
                        {layer.stage}
                      </span>
                      <span
                        style={{ backgroundColor: `${color}15`, color }}
                        className="flex h-9 w-9 items-center justify-center rounded-lg"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h4 className="mt-4 font-display text-lg font-extrabold text-[#111111]">
                      {layer.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#111111]/65">
                      {layer.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#111111]/8 pt-4">
                    {layer.components.map((comp) => (
                      <span
                        key={comp}
                        className="rounded-md border border-[#111111]/10 bg-white px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#111111]/80"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
