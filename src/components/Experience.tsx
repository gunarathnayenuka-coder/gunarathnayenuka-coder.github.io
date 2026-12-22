import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const ROLE_COLORS = ['#ff6b35', '#10b981', '#0ea5e9'];

export function Experience() {
  return (
    <section id="experience" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="05"
          eyebrow="Career & Operations"
          title="PROFESSIONAL"
          highlightWord="EXPERIENCE."
          description="Verified industry roles spanning full-stack web delivery, DevOps infrastructure, authorized bug bounty research, and executive operations."
        />

        {/* Swiss Hairline Career Index */}
        <div className="divide-y divide-[#111111]/10 border-y border-[#111111]/10">
          {PROFILE.verifiedEmployment.map((role, idx) => {
            const color = ROLE_COLORS[idx % ROLE_COLORS.length];

            return (
              <motion.article
                key={role.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10"
              >
                {/* Left Meta Column */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3">
                    <span
                      style={{ color }}
                      className="font-mono text-sm font-bold tracking-widest"
                    >
                      0{idx + 1}
                    </span>
                    <span style={{ backgroundColor: color }} className="h-[2px] w-7" />
                    <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#111111]/55">
                      {role.period}
                    </span>
                  </div>

                  <p className="mt-3 font-display text-lg font-extrabold text-[#111111]">
                    {role.organization}
                  </p>
                  {role.location && (
                    <p className="mt-0.5 font-mono text-xs text-[#111111]/50">{role.location}</p>
                  )}
                </div>

                {/* Right Role Details */}
                <div className="lg:col-span-8">
                  <h3 className="font-display text-2xl font-black tracking-tight text-[#111111] sm:text-3xl">
                    {role.role}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#111111]/70">
                    {role.summary}
                  </p>

                  {role.highlights.length > 0 && (
                    <ul className="mt-5 space-y-2">
                      {role.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#111111]/75"
                        >
                          <Check
                            style={{ color }}
                            className="mt-0.5 h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {role.linkUrl && (
                    <div className="mt-5">
                      <a
                        href={role.linkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border border-[#111111]/20 bg-[#fafaf8] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#111111] transition-colors hover:border-[#ff6b35] hover:bg-[#ff6b35] hover:text-white"
                      >
                        {role.linkLabel ?? 'Verify Profile'}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
