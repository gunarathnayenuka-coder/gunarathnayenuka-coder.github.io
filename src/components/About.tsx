import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28">
      <div className="section-hairline mx-auto mb-20 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <SectionHeader
              index="01"
              eyebrow="Professional Introduction"
              title={PROFILE.aboutHeading}
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="space-y-5 text-base leading-relaxed text-slate-300"
            >
              <p className="text-lg font-medium leading-relaxed text-slate-100">
                {PROFILE.aboutLead}
              </p>
              <p className="text-slate-400">{PROFILE.aboutSecondary}</p>
            </motion.div>

            {/* Editorial Operating Principle Block */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-8 border-l-2 border-emerald-500/60 bg-slate-900/40 px-5 py-4"
            >
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-emerald-400">
                Engineering Ethos
              </p>
              <p className="mt-2 font-mono text-sm leading-relaxed text-slate-200">
                Authorized testing only. Reproducible evidence over assumptions. Fix root causes,
                not surface symptoms.
              </p>
            </motion.div>
          </div>

          {/* Right Editorial Architectural Index */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-800/80 border-y border-slate-800/80">
              {PROFILE.aboutPillars.map((pillar, idx) => (
                <motion.article
                  key={pillar.index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="group grid gap-4 py-7 transition-colors sm:grid-cols-12 sm:items-start sm:gap-6"
                >
                  <div className="flex items-center gap-3 sm:col-span-2">
                    <span className="font-mono text-xs font-semibold tracking-[0.18em] text-emerald-400">
                      {pillar.index}
                    </span>
                    <span className="h-px flex-1 bg-slate-800 transition-colors group-hover:bg-emerald-500/50 sm:hidden" />
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-bold text-slate-100 transition-colors group-hover:text-emerald-300">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
                      {pillar.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
