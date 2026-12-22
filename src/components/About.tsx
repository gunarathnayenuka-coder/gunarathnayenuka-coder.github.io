import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const PILLAR_STYLES = [
  {
    badge: 'from-emerald-400 to-teal-500 text-slate-950',
    border: 'hover:border-emerald-400/45',
    glow: 'from-emerald-500/12 via-transparent to-transparent',
  },
  {
    badge: 'from-cyan-400 to-blue-500 text-slate-950',
    border: 'hover:border-cyan-400/45',
    glow: 'from-cyan-500/12 via-transparent to-transparent',
  },
  {
    badge: 'from-violet-400 to-indigo-500 text-white',
    border: 'hover:border-violet-400/45',
    glow: 'from-violet-500/14 via-transparent to-transparent',
  },
  {
    badge: 'from-amber-400 to-rose-500 text-slate-950',
    border: 'hover:border-amber-400/45',
    glow: 'from-amber-500/12 via-transparent to-transparent',
  },
];

export function About() {
  return (
    <section id="about" className="relative py-18 sm:py-22 lg:py-24">
      <div className="section-hairline mx-auto mb-16 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <SectionHeader
              index="01"
              eyebrow="Professional Introduction"
              title={PROFILE.aboutHeading}
            />

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.48 }}
              className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              <p className="text-base font-medium leading-relaxed text-white sm:text-lg">
                {PROFILE.aboutLead}
              </p>
              <p className="text-slate-300/85">{PROFILE.aboutSecondary}</p>
            </motion.div>

            {/* Colorful Engineering Ethos Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.48, delay: 0.08 }}
              className="mt-7 rounded-xl border border-cyan-400/30 bg-gradient-to-br from-emerald-500/12 via-cyan-500/10 to-indigo-500/14 p-5"
            >
              <p className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-cyan-300">
                Engineering Standard
              </p>
              <p className="mt-2 font-mono text-xs leading-relaxed text-slate-100 sm:text-sm">
                Authorized testing only. Reproducible evidence over assumptions. Fix root causes,
                not surface symptoms.
              </p>
            </motion.div>
          </div>

          {/* Right Colorful 2x2 Bento Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PROFILE.aboutPillars.map((pillar, idx) => {
              const style = PILLAR_STYLES[idx % PILLAR_STYLES.length];
              return (
                <motion.article
                  key={pillar.index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`surface-panel surface-panel-hover relative overflow-hidden rounded-2xl p-6 ${style.border}`}
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.glow}`}
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${style.badge} font-mono text-xs font-extrabold`}
                    >
                      {pillar.index}
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                      {pillar.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
