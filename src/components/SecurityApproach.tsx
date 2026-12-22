import { motion } from 'framer-motion';
import { CheckCheck, Compass, SearchCheck, ShieldPlus } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const STEP_THEMES = [
  {
    icon: Compass,
    badge: 'from-emerald-400 to-teal-500 text-slate-950',
    label: 'text-emerald-300',
    border: 'hover:border-emerald-400/45',
    dot: 'bg-emerald-400',
  },
  {
    icon: SearchCheck,
    badge: 'from-cyan-400 to-sky-500 text-slate-950',
    label: 'text-cyan-300',
    border: 'hover:border-cyan-400/45',
    dot: 'bg-cyan-400',
  },
  {
    icon: ShieldPlus,
    badge: 'from-violet-400 to-indigo-500 text-white',
    label: 'text-violet-300',
    border: 'hover:border-violet-400/45',
    dot: 'bg-violet-400',
  },
  {
    icon: CheckCheck,
    badge: 'from-amber-400 to-rose-500 text-slate-950',
    label: 'text-amber-300',
    border: 'hover:border-amber-400/45',
    dot: 'bg-amber-400',
  },
];

export function SecurityApproach() {
  return (
    <section id="approach" className="relative py-18 sm:py-22 lg:py-24">
      <div className="section-hairline mx-auto mb-16 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="My Security Approach"
          title={PROFILE.securityApproachHeading}
          description="A structured, repeatable engineering lifecycle built to map attack surfaces accurately, validate real weaknesses under authorized scope, and confirm every remediation."
        />

        <div className="relative">
          {/* Colorful Animated Connecting Rail */}
          <div
            className="pointer-events-none absolute top-[3.1rem] right-10 left-10 hidden h-[2px] overflow-hidden bg-white/10 lg:block"
            aria-hidden="true"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-full w-full bg-gradient-to-r from-emerald-400 via-cyan-400 via-60% to-rose-400"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROFILE.securityApproachSteps.map((step, idx) => {
              const theme = STEP_THEMES[idx % STEP_THEMES.length];
              const Icon = theme.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className={`surface-panel surface-panel-hover relative flex flex-col justify-between rounded-2xl p-6 ${theme.border}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg ${theme.badge}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-2xl font-extrabold text-white/15">
                        {step.number}
                      </span>
                    </div>

                    <div className="mt-6">
                      <span className={`font-mono text-xs font-bold tracking-[0.2em] ${theme.label}`}>
                        {step.number} — {step.phase}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-100">
                      {step.summary}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-white/10 pt-4">
                    {step.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 font-mono text-[11px] leading-relaxed text-slate-300"
                      >
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
