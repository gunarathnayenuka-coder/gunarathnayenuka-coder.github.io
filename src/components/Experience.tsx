import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, ExternalLink, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const ROLE_ACCENTS = [
  {
    node: 'border-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.8)]',
    dot: 'bg-cyan-400',
    org: 'text-cyan-300',
    period: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
    topBar: 'from-cyan-400 via-blue-500 to-indigo-500',
  },
  {
    node: 'border-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.8)]',
    dot: 'bg-emerald-400',
    org: 'text-emerald-300',
    period: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200',
    topBar: 'from-emerald-400 via-teal-400 to-cyan-400',
  },
  {
    node: 'border-violet-400 shadow-[0_0_16px_rgba(167,139,250,0.8)]',
    dot: 'bg-violet-400',
    org: 'text-violet-300',
    period: 'border-violet-400/40 bg-violet-500/15 text-violet-200',
    topBar: 'from-violet-400 via-indigo-400 to-purple-500',
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-18 sm:py-22 lg:py-24">
      <div className="section-hairline mx-auto mb-16 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Professional Experience"
          title="Career Timeline & Hands-On Engineering Operations."
          description="Verified industry experience across full-stack engineering, DevOps deployments, authorized bug bounty research, and executive operations."
        />

        {/* Primary Verified Career Timeline */}
        <div className="relative mb-14">
          <div
            className="pointer-events-none absolute top-2 bottom-2 left-4 w-[2px] bg-gradient-to-b from-cyan-400 via-emerald-400 to-violet-500 sm:left-6"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {PROFILE.verifiedEmployment.map((role, idx) => {
              const accent = ROLE_ACCENTS[idx % ROLE_ACCENTS.length];
              return (
                <motion.article
                  key={role.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="relative pl-12 sm:pl-16"
                >
                  <span
                    className={`absolute top-7 left-[9px] flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[#060918] sm:left-[17px] ${accent.node}`}
                    aria-hidden="true"
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                  </span>

                  <div className="surface-panel surface-panel-hover relative overflow-hidden rounded-2xl p-6 sm:p-8">
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent.topBar}`}
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className={`inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.12em] uppercase ${accent.org}`}>
                          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{role.organization}</span>
                          {role.location && (
                            <>
                              <span className="text-slate-500">•</span>
                              <span className="text-slate-300">{role.location}</span>
                            </>
                          )}
                        </div>
                        <h3 className="mt-2 font-display text-xl font-extrabold text-white sm:text-2xl">
                          {role.role}
                        </h3>
                      </div>

                      <span className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold ${accent.period}`}>
                        {role.period}
                      </span>
                    </div>

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200/90 sm:text-base">
                      {role.summary}
                    </p>

                    {role.highlights.length > 0 && (
                      <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                        {role.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${accent.org}`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {role.linkUrl && (
                      <div className="mt-5 pt-1">
                        <a
                          href={role.linkUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-aurora inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-slate-950"
                        >
                          {role.linkLabel ?? 'Verify Profile'}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Core Operational Tracks */}
        <div className="mb-5 flex items-center gap-2.5 font-mono text-xs font-bold tracking-[0.16em] uppercase text-cyan-300">
          <Terminal className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span>Core Operational Tracks</span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {PROFILE.engineeringActivities.map((activity, idx) => (
            <motion.article
              key={activity.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="surface-panel surface-panel-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-[10.5px] font-bold tracking-[0.16em] uppercase">
                  <span className="text-emerald-400">TRACK {activity.index}</span>
                  <span className="text-slate-600">//</span>
                  <span className="text-cyan-300">{activity.domain}</span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  {activity.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                  {activity.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {activity.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10.5px] text-cyan-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
