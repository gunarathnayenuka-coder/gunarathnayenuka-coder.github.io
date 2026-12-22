import { motion } from 'framer-motion';
import { Award, Download, ExternalLink, GraduationCap, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function Certifications() {
  return (
    <section id="certifications" className="relative py-18 sm:py-22 lg:py-24">
      <div className="section-hairline mx-auto mb-16 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="08"
            eyebrow="Education & Verified Training"
            title="Academic Qualifications & Hands-On Security Credentials."
            description="Verified degrees, computing diplomas, and live offensive/defensive cyber range achievements."
          />

          {PROFILE.cvUrl && (
            <div className="mb-10 shrink-0 lg:mb-14">
              <a
                href={PROFILE.cvUrl}
                download="Yenuka_Gunarathna_CV.pdf"
                className="btn-aurora inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold tracking-wider uppercase text-slate-950"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Full CV (PDF)
              </a>
            </div>
          )}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROFILE.verifiedCredentials.map((cred, idx) => {
            const isEdu = cred.category === 'Education';
            const isSec = cred.category === 'Security Training';
            const Icon = isEdu ? GraduationCap : isSec ? ShieldCheck : Award;

            const badgeStyle = isEdu
              ? 'border-violet-400/40 bg-violet-500/15 text-violet-200'
              : isSec
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                : 'border-amber-400/40 bg-amber-500/15 text-amber-200';

            const topBar = isEdu
              ? 'from-violet-400 to-indigo-500'
              : isSec
                ? 'from-emerald-400 to-cyan-400'
                : 'from-amber-400 to-rose-400';

            return (
              <motion.article
                key={cred.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="surface-panel surface-panel-hover relative flex flex-col justify-between overflow-hidden rounded-2xl p-6"
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${topBar}`}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold tracking-[0.12em] uppercase ${badgeStyle}`}
                    >
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      {cred.category}
                    </span>
                    {cred.date && (
                      <span className="font-mono text-[10.5px] font-medium text-slate-400">
                        {cred.date}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {cred.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-medium text-cyan-300">{cred.issuer}</p>

                  {cred.detail && (
                    <p className="mt-3 text-xs leading-relaxed text-slate-300/85">
                      {cred.detail}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
                  <span>Verified Record</span>
                  {cred.credentialUrl && (
                    <a
                      href={cred.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-cyan-300 transition-colors hover:text-emerald-300"
                    >
                      Verify Live
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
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
