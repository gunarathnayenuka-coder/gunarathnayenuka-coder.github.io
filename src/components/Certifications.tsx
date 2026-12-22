import { motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Shield,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { EARNED_BADGES, HTB_LABS_ACHIEVEMENTS } from '../data/badges';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

type BadgeFilter = 'all' | 'cisco' | 'htb-academy' | 'tryhackme';

export function Certifications() {
  const [badgeFilter, setBadgeFilter] = useState<BadgeFilter>('all');

  const officialCertifications = PROFILE.verifiedCredentials.filter(
    (c) => c.category === 'Certification'
  );
  const academicAndLeadership = PROFILE.verifiedCredentials.filter(
    (c) => c.category !== 'Security Training' && c.category !== 'Certification'
  );

  const visibleBadges =
    badgeFilter === 'all'
      ? EARNED_BADGES
      : EARNED_BADGES.filter((b) => b.platform === badgeFilter);

  return (
    <section id="certifications" className="relative py-18 sm:py-22 lg:py-24">
      <div className="section-hairline mx-auto mb-16 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="08"
            eyebrow="Credentials, Certificates & Earned Badges"
            title="Certifications, Degrees & Verified Badge Vault."
            description="Official Cisco Networking Academy certificates verified via Credly, honours university qualifications, and earned Hack The Box & TryHackMe badges."
          />

          {PROFILE.cvUrl && (
            <div className="mb-10 shrink-0 lg:mb-14">
              <a
                href={PROFILE.cvUrl}
                download="Yenuka_Gunarathna_CV.pdf"
                className="btn-aurora inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-xs font-extrabold tracking-widest uppercase text-slate-950"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Full CV (PDF)
              </a>
            </div>
          )}
        </div>

        {/* Official Verified Cisco Certifications Showcase */}
        <div className="mb-6 grid gap-6 md:grid-cols-2">
          {officialCertifications.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <SpotlightCard className="h-full rounded-2xl p-6">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-teal-400 to-emerald-400"
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {cert.badgeImageUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-22 w-22 shrink-0 items-center justify-center rounded-2xl border border-sky-400/30 bg-[#050A16] p-2 shadow-lg transition-transform hover:scale-105"
                    >
                      <img
                        src={cert.badgeImageUrl}
                        alt={cert.title}
                        className="h-full w-full object-contain"
                      />
                    </a>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider uppercase text-emerald-200">
                        <BadgeCheck className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                        Verified Certificate
                      </span>
                      {cert.date && (
                        <span className="font-mono text-[10.5px] text-sky-200/80">
                          {cert.date}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-extrabold text-white sm:text-xl">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-sky-300">
                      {cert.issuer}
                    </p>

                    {cert.detail && (
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-300/90">
                        {cert.detail}
                      </p>
                    )}

                    {cert.credentialId && (
                      <p className="mt-2 font-mono text-[10px] text-slate-400">
                        Credential ID: {cert.credentialId}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-2.5">
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-aurora inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-display text-[11px] font-extrabold tracking-wider uppercase text-slate-950"
                        >
                          Verify on Credly
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {cert.certificatePdfUrl && (
                        <a
                          href={cert.certificatePdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-400/10 px-4 py-1.5 font-display text-[11px] font-bold tracking-wider uppercase text-sky-200 transition-colors hover:border-sky-300 hover:bg-sky-400/20 hover:text-white"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          Certificate PDF
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>

        {/* Academic Qualifications & Leadership Spotlight Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {academicAndLeadership.map((cred, idx) => {
            const isEdu = cred.category === 'Education';
            const Icon = isEdu ? GraduationCap : Award;

            return (
              <motion.article
                key={cred.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <SpotlightCard className="h-full rounded-2xl p-5">
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
                      isEdu ? 'from-teal-400 via-sky-400 to-indigo-500' : 'from-amber-400 to-rose-400'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider uppercase ${
                        isEdu
                          ? 'border-sky-400/35 bg-sky-400/12 text-sky-200'
                          : 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                      }`}
                    >
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      {cred.category}
                    </span>
                    {cred.date && (
                      <span className="font-mono text-[10px] text-slate-400">{cred.date}</span>
                    )}
                  </div>

                  <h3 className="mt-3.5 font-display text-base font-bold text-white">
                    {cred.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-medium text-sky-300">
                    {cred.issuer}
                  </p>
                  {cred.detail && (
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300/85">{cred.detail}</p>
                  )}
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>

        {/* Compact Frosted Jewel-Case Official Badge Vault (Cisco + HTB + TryHackMe) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="surface-panel mt-10 overflow-hidden rounded-2xl p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-white/10 pb-5 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-sky-300">
                <ShieldCheck className="h-4 w-4 text-teal-400" aria-hidden="true" />
                <span>Verified Official Badge Vault</span>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                Cisco Credly, Hack The Box &amp; TryHackMe Badges
              </h3>
              <p className="mt-1 text-xs text-slate-300/80">
                Click any official badge icon below to open its live Credly, HTB, or TryHackMe verification page.
              </p>
            </div>

            {/* Platform Filter Pills */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter earned badges">
              {[
                { id: 'all' as const, label: 'All Badges' },
                { id: 'cisco' as const, label: 'Cisco Credly' },
                { id: 'htb-academy' as const, label: 'Hack The Box' },
                { id: 'tryhackme' as const, label: 'TryHackMe' },
              ].map((tab) => {
                const active = badgeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setBadgeFilter(tab.id)}
                    className={`rounded-full border px-4 py-1.5 font-display text-xs font-bold tracking-wider uppercase transition-all ${
                      active
                        ? 'btn-aurora border-transparent text-slate-950'
                        : 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-sky-400/50 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sleek 6-Column Jewel-Case Official Badge Icon Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
            {visibleBadges.map((badge) => {
              const isCisco = badge.platform === 'cisco';
              const isHTB = badge.platform === 'htb-academy';
              const isEpic = badge.tier === 'Epic';

              return (
                <a
                  key={badge.id}
                  href={badge.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`group relative flex flex-col items-center rounded-xl border p-3.5 text-center transition-all hover:-translate-y-1 ${
                    isCisco
                      ? 'border-sky-400/30 bg-sky-400/[0.05] hover:border-sky-300 hover:bg-sky-400/[0.12]'
                      : isHTB
                        ? 'border-white/10 bg-white/[0.025] hover:border-lime-400/55 hover:bg-lime-400/[0.06]'
                        : isEpic
                          ? 'border-white/10 bg-white/[0.025] hover:border-rose-400/60 hover:bg-rose-400/[0.06]'
                          : 'border-white/10 bg-white/[0.025] hover:border-sky-400/55 hover:bg-sky-400/[0.06]'
                  }`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#050A16]/85 p-2 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110">
                    {badge.iconUrl ? (
                      <img
                        src={badge.iconUrl}
                        alt={badge.title}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <Shield className="h-7 w-7 text-sky-300" />
                    )}
                  </div>

                  <p className="mt-2.5 line-clamp-1 font-display text-xs font-bold text-white transition-colors group-hover:text-sky-200">
                    {badge.title}
                  </p>
                  <span className="mt-1 rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[9.5px] text-slate-300">
                    {badge.topic}
                  </span>
                </a>
              );
            })}
          </div>

          {/* HTB Labs Milestones & Live Profile Links */}
          <div className="mt-6 border-t border-white/10 pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] font-bold tracking-[0.16em] uppercase text-lime-300">
                Hack The Box Labs Achievements (@Yenuka111) &amp; Live Profiles
              </span>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://www.credly.com/users/yenuka-gunarathna"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-300 hover:underline"
                >
                  Verify Credly Profile
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href="https://profile.hackthebox.com/profile/01a0cc21-2268-739f-9a96-1f65345930ca"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-lime-300 hover:underline"
                >
                  Verify HTB Profile
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href="https://tryhackme.com/p/gunarathnayenuka"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-sky-300 hover:underline"
                >
                  Verify TryHackMe Profile
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {badgeFilter !== 'tryhackme' && badgeFilter !== 'cisco' && (
              <div className="flex flex-wrap gap-2">
                {HTB_LABS_ACHIEVEMENTS.map((item) => (
                  <a
                    key={item.title}
                    href="https://profile.hackthebox.com/profile/01a0cc21-2268-739f-9a96-1f65345930ca"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-lime-400/25 bg-lime-400/10 px-3.5 py-1.5 text-xs font-semibold text-lime-100 transition-colors hover:border-lime-300 hover:bg-lime-400/20"
                  >
                    <Shield className="h-3.5 w-3.5 text-lime-400" aria-hidden="true" />
                    <span>{item.title}</span>
                    <span className="font-mono text-[10px] text-lime-300/80">· {item.topic}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
