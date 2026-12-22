import { motion } from 'framer-motion';
import { CheckCheck, Compass, SearchCheck, ShieldPlus } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const STEP_ICONS = [Compass, SearchCheck, ShieldPlus, CheckCheck];

export function SecurityApproach() {
  return (
    <section id="approach" className="relative py-20 sm:py-24 lg:py-28">
      <div className="section-hairline mx-auto mb-20 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="My Security Approach"
          title={PROFILE.securityApproachHeading}
          description="A structured, repeatable engineering lifecycle built to map attack surfaces accurately, validate real weaknesses under authorized scope, and confirm every remediation."
        />

        <div className="relative">
          {/* Animated Desktop Connecting Rail */}
          <div
            className="pointer-events-none absolute top-[3.1rem] right-10 left-10 hidden h-[2px] overflow-hidden bg-slate-800 lg:block"
            aria-hidden="true"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-full w-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-400"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROFILE.securityApproachSteps.map((step, idx) => {
              const Icon = STEP_ICONS[idx] ?? Compass;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.48, delay: idx * 0.08 }}
                  className="surface-panel surface-panel-hover relative flex flex-col justify-between rounded-lg p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-md border border-emerald-500/40 bg-[#07111F] text-emerald-300 shadow-[0_0_24px_-8px_rgba(16,185,129,0.5)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-2xl font-bold tracking-tight text-slate-700">
                        {step.number}
                      </span>
                    </div>

                    <div className="mt-6 flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold tracking-[0.2em] text-emerald-400">
                        {step.number} — {step.phase}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-200">
                      {step.summary}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-slate-800/80 pt-4">
                    {step.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 font-mono text-[11px] leading-relaxed text-slate-400"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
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
