import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, ExternalLink, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  const hasVerifiedEmployment = PROFILE.verifiedEmployment.length > 0;

  return (
    <section id="experience" className="relative py-20 sm:py-24 lg:py-28">
      <div className="section-hairline mx-auto mb-20 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Professional Experience"
          title="Career Timeline & Hands-On Engineering Operations."
          description="Verified industry experience across full-stack engineering, DevOps deployments, authorized bug bounty research, and executive operations."
        />

        {/* Primary Verified Career Timeline */}
        {hasVerifiedEmployment && (
          <div className="relative mb-16">
            <div
              className="pointer-events-none absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-emerald-400/80 via-cyan-400/40 to-transparent sm:left-6"
              aria-hidden="true"
            />

            <div className="space-y-6">
              {PROFILE.verifiedEmployment.map((role, idx) => (
                <motion.article
                  key={role.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="relative pl-12 sm:pl-16"
                >
                  <span
                    className="absolute top-7 left-[10px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-emerald-400 bg-[#05080F] shadow-[0_0_12px_rgba(16,185,129,0.65)] sm:left-[18px]"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>

                  <div className="surface-panel surface-panel-hover rounded-xl p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-emerald-400">
                          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{role.organization}</span>
                          {role.location && (
                            <>
                              <span className="text-slate-600">//</span>
                              <span className="text-cyan-300">{role.location}</span>
                            </>
                          )}
                        </div>
                        <h3 className="mt-2 font-display text-xl font-bold text-slate-50 sm:text-2xl">
                          {role.role}
                        </h3>
                      </div>

                      <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-medium text-emerald-300">
                        {role.period}
                      </span>
                    </div>

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                      {role.summary}
                    </p>

                    {role.highlights.length > 0 && (
                      <ul className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-5">
                        {role.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/85"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {role.linkUrl && (
                      <div className="mt-5 pt-2">
                        <a
                          href={role.linkUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 font-mono text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20"
                        >
                          {role.linkLabel ?? 'Verify Profile'}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* Practical Engineering Capability Tracks */}
        <div className="mb-6 flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] uppercase text-slate-400">
          <Terminal className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span>Core Operational Tracks</span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {PROFILE.engineeringActivities.map((activity, idx) => (
            <motion.article
              key={activity.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="surface-panel surface-panel-hover flex flex-col justify-between rounded-lg p-6"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-[10.5px] tracking-[0.16em] uppercase">
                  <span className="font-semibold text-emerald-400">TRACK {activity.index}</span>
                  <span className="text-slate-600">//</span>
                  <span className="text-cyan-300">{activity.domain}</span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-slate-100">
                  {activity.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {activity.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                {activity.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-slate-800 bg-[#060B15] px-2.5 py-1 font-mono text-[10.5px] text-slate-300"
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
