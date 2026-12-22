import { motion } from 'framer-motion';
import { Award, Download, ExternalLink, GraduationCap, Shield, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { EARNED_BADGES, HTB_LABS_ACHIEVEMENTS } from '../data/badges';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

type BadgeFilter = 'all' | 'htb-academy' | 'tryhackme';

export function Certifications() {
  const [badgeFilter, setBadgeFilter] = useState<BadgeFilter>('all');

  const academicAndLeadership = PROFILE.verifiedCredentials.filter(
    (c) => c.category !== 'Security Training'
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
            eyebrow="Credentials & Earned Badges"
            title="Academic Degrees & Verified Security Badge Vault."
            description="Official university qualifications and directly verifiable offensive & defensive security badges earned across Hack The Box and TryHackMe."
          />

          {PROFILE.cvUrl && (
            <div className="mb-10 shrink-0 lg:mb-14">
              <a
                href={PROFILE.cvUrl}
                download="Yenuka_Gunarathna_CV.pdf"
                className="btn-aurora inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-xs font-extrabold tracking-widest uppercase text-[#021428]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Full CV (PDF)
              </a>
            </div>
          )}
        </div>

        {/* Academic Qualifications & Leadership Cards */}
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
                className="surface-panel surface-panel-hover relative flex flex-col justify-between overflow-hidden rounded-2xl p-5"
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
                    isEdu ? 'from-[#00E5FF] to-[#0066FF]' : 'from-amber-400 to-rose-400'
                  }`}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider uppercase ${
                        isEdu
                          ? 'border-[#00E5FF]/40 bg-[#00E5FF]/12 text-[#7DF9FF]'
                          : 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                      }`}
                    >
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      {cred.category}
                    </span>
                    {cred.date && (
                      <span className="font-mono text-[10px] text-sky-200/60">{cred.date}</span>
                    )}
                  </div>

                  <h3 className="mt-3.5 font-display text-base font-bold text-white">
                    {cred.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-medium text-[#00E5FF]">
                    {cred.issuer}
                  </p>
                  {cred.detail && (
                    <p className="mt-2.5 text-xs leading-relaxed text-sky-100/75">{cred.detail}</p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Visual Verified Badge Icon Wall (Official HTB Academy + TryHackMe Icons!) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="surface-panel mt-10 overflow-hidden rounded-2xl p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#00E5FF]/20 pb-5 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-[#00E5FF]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Verified Official Badge Vault</span>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                Hack The Box &amp; TryHackMe Earned Badges
              </h3>
              <p className="mt-1 text-xs text-sky-100/75">
                Click any badge icon below to open its live official verification page.
              </p>
            </div>

            {/* Platform Filter Pills */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter earned badges">
              {[
                { id: 'all' as const, label: 'All Badges' },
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
                        ? 'btn-aurora border-transparent text-[#021428]'
                        : 'border-[#00E5FF]/25 bg-[#042442]/60 text-sky-100 hover:border-[#00E5FF]/60 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Official Badge Icon Grid (Clean Icon Tiles — No Big Numbers!) */}
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {visibleBadges.map((badge) => {
              const isHTB = badge.platform === 'htb-academy';
              const isEpic = badge.tier === 'Epic';

              return (
                <a
                  key={badge.id}
                  href={badge.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`group relative flex flex-col items-center rounded-xl border p-4 text-center transition-all hover:-translate-y-1 ${
                    isHTB
                      ? 'border-lime-400/20 bg-gradient-to-b from-[#06223C]/80 to-[#031528]/90 hover:border-lime-400/60 hover:shadow-[0_12px_28px_-10px_rgba(159,239,0,0.3)]'
                      : isEpic
                        ? 'border-rose-400/30 bg-gradient-to-b from-[#171835]/80 to-[#041529]/90 hover:border-rose-400/70 hover:shadow-[0_12px_28px_-10px_rgba(244,63,94,0.35)]'
                        : 'border-[#00E5FF]/20 bg-gradient-to-b from-[#06223C]/80 to-[#031528]/90 hover:border-[#00E5FF]/60 hover:shadow-[0_12px_28px_-10px_rgba(0,229,255,0.32)]'
                  }`}
                >
                  {/* Platform Corner Dot */}
                  <span
                    className={`absolute top-2.5 right-2.5 h-2 w-2 rounded-full ${
                      isHTB ? 'bg-lime-400' : isEpic ? 'bg-rose-400' : 'bg-[#00E5FF]'
                    }`}
                    title={isHTB ? 'Hack The Box Academy' : 'TryHackMe'}
                  />

                  {/* Official Badge Artwork */}
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#021224]/70 p-2 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110">
                    {badge.iconUrl ? (
                      <img
                        src={badge.iconUrl}
                        alt={badge.title}
                        loading="lazy"
                        className="h-full w-full object-contain drop-shadow-[0_4px_12px_rgba(0,229,255,0.28)]"
                      />
                    ) : (
                      <Shield className="h-8 w-8 text-[#00E5FF]" />
                    )}
                  </div>

                  <p className="mt-3 font-display text-xs font-bold text-white transition-colors group-hover:text-[#00E5FF]">
                    {badge.title}
                  </p>
                  <span className="mt-1 rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-sky-200/85">
                    {badge.topic}
                  </span>
                </a>
              );
            })}
          </div>

          {/* HTB Labs Rank & Milestone Ribbon */}
          {badgeFilter !== 'tryhackme' && (
            <div className="mt-6 border-t border-[#00E5FF]/15 pt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold tracking-[0.16em] uppercase text-lime-300">
                  Hack The Box Labs Achievements (@Yenuka111)
                </span>
                <div className="flex flex-wrap gap-3">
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
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#00E5FF] hover:underline"
                  >
                    Verify TryHackMe Profile
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {HTB_LABS_ACHIEVEMENTS.map((item) => (
                  <a
                    key={item.title}
                    href="https://profile.hackthebox.com/profile/01a0cc21-2268-739f-9a96-1f65345930ca"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-3.5 py-1.5 text-xs font-semibold text-lime-100 transition-colors hover:border-lime-300 hover:bg-lime-400/20"
                  >
                    <Shield className="h-3.5 w-3.5 text-lime-400" aria-hidden="true" />
                    <span>{item.title}</span>
                    <span className="font-mono text-[10px] text-lime-300/80">· {item.topic}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
