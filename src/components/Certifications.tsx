import { motion } from 'framer-motion';
import { Award, Download, ExternalLink, GraduationCap, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function Certifications() {
  return (
    <section id="certifications" className="relative py-20 sm:py-24 lg:py-28">
      <div className="section-hairline mx-auto mb-20 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="08"
            eyebrow="Education & Verified Training"
            title="Academic Qualifications & Hands-On Security Credentials."
            description="Verified degrees, computing diplomas, and live offensive/defensive cyber range achievements."
          />

          {PROFILE.cvUrl && (
            <div className="mb-12 shrink-0 lg:mb-16">
              <a
                href={PROFILE.cvUrl}
                download="Yenuka_Gunarathna_CV.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase text-emerald-300 transition-colors hover:border-emerald-400 hover:bg-emerald-500/20"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Full CV (PDF)
              </a>
            </div>
          )}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROFILE.verifiedCredentials.map((cred, idx) => {
            const Icon =
              cred.category === 'Education'
                ? GraduationCap
                : cred.category === 'Security Training'
                  ? ShieldCheck
                  : Award;

            return (
              <motion.article
                key={cred.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="surface-panel surface-panel-hover flex flex-col justify-between rounded-lg p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-emerald-300">
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      {cred.category}
                    </span>
                    {cred.date && (
                      <span className="font-mono text-[10.5px] text-slate-500">
                        {cred.date}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-100">
                    {cred.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-cyan-300/90">{cred.issuer}</p>

                  {cred.detail && (
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      {cred.detail}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4 font-mono text-xs text-slate-500">
                  <span>Verified Record</span>
                  {cred.credentialUrl && (
                    <a
                      href={cred.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-emerald-400 transition-colors hover:text-emerald-300"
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
