import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

const STEP_COLORS = ['#ff6b35', '#e63946', '#f59e0b', '#10b981'];

export function SecurityApproach() {
  return (
    <section id="approach" className="relative bg-[#111111] py-22 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="mb-4 font-mono text-[11px] tracking-[0.38em] uppercase text-white/45">
          06 ——— CONTINUOUS ENGINEERING LIFECYCLE
        </p>

        <h2 className="font-display text-5xl leading-[0.94] font-black tracking-[-0.05em] uppercase sm:text-6xl xl:text-[5rem]">
          <span>SECURITY </span>
          <span className="text-stroke-light">PROCESS.</span>
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
          {PROFILE.securityApproachHeading} Every engagement follows a disciplined four-phase
          methodology from architectural discovery to post-patch verification.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROFILE.securityApproachSteps.map((step, idx) => {
            const color = STEP_COLORS[idx % STEP_COLORS.length];
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                style={{ borderTop: `3px solid ${color}` }}
                className="flex flex-col justify-between border border-t-0 border-white/10 bg-[#171717] p-6 transition-colors hover:bg-[#1d1d1d]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      style={{ color }}
                      className="font-mono text-xs font-bold tracking-[0.25em]"
                    >
                      PHASE {step.number}
                    </span>
                    <span className="font-display text-3xl font-black text-white/12">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-black tracking-wide uppercase text-white">
                    {step.phase}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                    {step.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-white/10 pt-4">
                  {step.focusPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 font-mono text-[11px] text-white/60"
                    >
                      <span
                        style={{ backgroundColor: color }}
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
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
    </section>
  );
}
