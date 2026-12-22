import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Download, GraduationCap, Shield } from 'lucide-react';
import { useState } from 'react';
import { EARNED_BADGES, HTB_LABS_ACHIEVEMENTS } from '../data/badges';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

type BadgeFilter = 'all' | 'htb-academy' | 'tryhackme';

const EDU_ACCENTS = ['#ff6b35', '#10b981', '#0ea5e9', '#f59e0b'];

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
    <section id="certifications" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="07"
            eyebrow="Academic Degrees & Earned Badges"
            title="CREDENTIALS &"
            highlightWord="BADGES."
            description="University degrees, computing diplomas, and official earned security badges across Hack The Box and TryHackMe."
          />

          {PROFILE.cvUrl && (
            <div className="mb-12 shrink-0 lg:mb-16">
              <a
                href={PROFILE.cvUrl}
                download="Yenuka_Gunarathna_CV.pdf"
                className="inline-flex items-center gap-2.5 bg-[#111111] px-6 py-3.5 text-[11px] font-bold tracking-[0.26em] uppercase text-white transition-colors hover:bg-[#ff6b35]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Full CV
              </a>
            </div>
          )}
        </div>

        {/* Academic Qualifications Row */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {academicAndLeadership.map((cred, idx) => {
            const color = EDU_ACCENTS[idx % EDU_ACCENTS.length];
            const Icon = cred.category === 'Education' ? GraduationCap : Award;

            return (
              <motion.article
                key={cred.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                style={{ borderTop: `3px solid ${color}` }}
                className="flex flex-col justify-between rounded-b-xl border border-t-0 border-[#111111]/10 bg-[#fafaf8] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ backgroundColor: `${color}15`, color }}
                      className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider uppercase"
                    >
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      {cred.category}
                    </span>
                    {cred.date && (
                      <span className="font-mono text-[10px] text-[#111111]/45">{cred.date}</span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-base font-extrabold text-[#111111]">
                    {cred.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#111111]/65">
                    {cred.issuer}
                  </p>
                  {cred.detail && (
                    <p className="mt-2.5 text-xs leading-relaxed text-[#111111]/60">{cred.detail}</p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Official Earned Security Badge Icon Vault (Compact Friendly Jewel Tiles — No Plain Counters!) */}
        <div className="mt-14 rounded-2xl border border-[#111111]/10 bg-[#fafaf8] p-6 sm:p-9">
          <div className="mb-7 flex flex-col justify-between gap-4 border-b border-[#111111]/10 pb-5 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-[10.5px] font-bold tracking-[0.28em] uppercase text-[#ff6b35]">
                OFFICIAL EARNED BADGE COLLECTION
              </p>
              <h3 className="mt-1 font-display text-2xl font-black tracking-tight text-[#111111]">
                Hack The Box &amp; TryHackMe Badges
              </h3>
              <p className="mt-1 text-xs text-[#111111]/60">
                Select any official badge icon to inspect its live verification record.
              </p>
            </div>

            {/* Filter Buttons */}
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
                    className={`rounded-lg border px-4 py-2 font-mono text-[10.5px] font-bold tracking-[0.18em] uppercase transition-colors ${
                      active
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-[#111111]/15 bg-white text-[#111111]/75 hover:border-[#111111]/40 hover:text-[#111111]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dense Jewel-Case Official Badge Icon Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
            {visibleBadges.map((badge) => {
              const isHTB = badge.platform === 'htb-academy';
              return (
                <a
                  key={badge.id}
                  href={badge.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col items-center rounded-xl border border-[#111111]/10 bg-white p-3.5 text-center shadow-[0_4px_14px_rgba(0,0,0,0.025)] transition-all hover:-translate-y-1 hover:border-[#ff6b35]/55 hover:shadow-[0_14px_28px_rgba(0,0,0,0.07)]"
                >
                  {/* Dark Contrast Medal Housing so Official Colorful Badge Art Pops */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#111111] p-2 shadow-xs transition-transform duration-300 group-hover:scale-110">
                    {badge.iconUrl ? (
                      <img
                        src={badge.iconUrl}
                        alt={badge.title}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <Shield className="h-7 w-7 text-[#ff6b35]" />
                    )}
                  </div>

                  <p className="mt-2.5 line-clamp-1 text-xs font-bold text-[#111111] group-hover:text-[#ff6b35]">
                    {badge.title}
                  </p>
                  <span
                    className={`mt-1 rounded px-1.5 py-0.5 font-mono text-[9.5px] font-medium ${
                      isHTB
                        ? 'bg-emerald-500/10 text-emerald-800'
                        : 'bg-[#ff6b35]/10 text-[#c2410c]'
                    }`}
                  >
                    {badge.topic}
                  </span>
                </a>
              );
            })}
          </div>

          {/* HTB Labs Milestones Strip */}
          {badgeFilter !== 'tryhackme' && (
            <div className="mt-7 border-t border-[#111111]/10 pt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold tracking-[0.22em] uppercase text-[#111111]/55">
                  HACK THE BOX LABS MILESTONES (@YENUKA111)
                </span>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="https://profile.hackthebox.com/profile/01a0cc21-2268-739f-9a96-1f65345930ca"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#111111] hover:text-[#ff6b35]"
                  >
                    HTB Profile
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://tryhackme.com/p/gunarathnayenuka"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#111111] hover:text-[#ff6b35]"
                  >
                    TryHackMe Profile
                    <ArrowUpRight className="h-3.5 w-3.5" />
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#111111]/12 bg-white px-3 py-1.5 text-xs font-semibold text-[#111111] transition-colors hover:border-[#10b981] hover:text-emerald-700"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
                    <span>{item.title}</span>
                    <span className="font-mono text-[10px] text-[#111111]/50">· {item.topic}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
