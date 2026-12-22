import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { HERO_FEATURED_BADGES } from '../data/badges';
import { PROFILE } from '../data/profile';
import { BadgeMarqueeRibbon } from './BadgeMarqueeRibbon';

const HERO_EDITORIAL_CARDS = [
  {
    index: '01',
    tag: 'APPSEC & OWASP',
    code: 'YG · 01/03',
    title: 'Web & API Security',
    image: './images/cyber-core.jpg',
    borderColor: '#ff6b35',
  },
  {
    index: '02',
    tag: 'DEVSECOPS & CLOUD',
    code: 'YG · 02/03',
    title: 'Hardened Infrastructure',
    image: './images/cloud-devsecops.jpg',
    borderColor: '#10b981',
  },
];

const SPECTRUM_DOTS = ['#ff6b35', '#e63946', '#f59e0b', '#10b981', '#0ea5e9'];

export function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative bg-white pt-20">
      <div className="bg-swiss-grid relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl flex-col justify-between px-5 pt-10 pb-8 sm:px-8 lg:px-12 lg:pt-14">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 50% — Monumental Swiss-Editorial Solid + Hollow Stroke Typography */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-5 font-mono text-[11px] font-medium tracking-[0.38em] uppercase text-[#111111]/50"
            >
              CYBER SECURITY · DEVOPS · FULL-STACK
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.05 }}
              className="font-display text-[3.4rem] leading-[0.94] font-black tracking-[-0.05em] uppercase sm:text-[5rem] xl:text-[6.2rem]"
            >
              <span className="block text-[#111111]">CYBER</span>
              <span className="text-stroke-dark mt-1 block">SECURITY</span>
              <span className="mt-1 block text-[#ff6b35]">ENGINEER.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="mt-7 max-w-lg"
            >
              <p className="text-[11px] font-bold tracking-[0.26em] uppercase text-[#111111]">
                {PROFILE.name} — {PROFILE.degreeBadge}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#111111]/65 sm:text-base">
                {PROFILE.heroDescription}
              </p>
            </motion.div>

            {/* Primary Editorial CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="group inline-flex items-center gap-3 bg-[#111111] px-7 py-4 text-[11px] font-bold tracking-[0.28em] uppercase text-white transition-colors hover:bg-[#ff6b35]"
              >
                Explore Work
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              {PROFILE.cvUrl && (
                <a
                  href={PROFILE.cvUrl}
                  download="Yenuka_Gunarathna_CV.pdf"
                  className="inline-flex items-center gap-2.5 border border-[#111111]/20 bg-white px-6 py-4 text-[11px] font-bold tracking-[0.26em] uppercase text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#fafaf8]"
                >
                  <Download className="h-3.5 w-3.5 text-[#ff6b35]" aria-hidden="true" />
                  Download CV
                </a>
              )}
            </motion.div>

            {/* Compact Earned Official Badge Icons Preview */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="mt-8 inline-flex flex-wrap items-center gap-3.5 rounded-xl border border-[#111111]/10 bg-[#fafaf8] px-4 py-2.5"
            >
              <div className="flex -space-x-1.5">
                {HERO_FEATURED_BADGES.map((b) => (
                  <a
                    key={b.id}
                    href={b.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    title={`${b.title} — ${b.topic}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#111111] p-1 shadow-xs transition-transform hover:z-10 hover:scale-115"
                  >
                    {b.iconUrl && (
                      <img src={b.iconUrl} alt={b.title} className="h-full w-full object-contain" />
                    )}
                  </a>
                ))}
              </div>
              <div>
                <a
                  href="#certifications"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('certifications');
                  }}
                  className="text-xs font-bold text-[#111111] transition-colors hover:text-[#ff6b35]"
                >
                  Verified Earned Security Badges →
                </a>
                <p className="font-mono text-[10px] tracking-wider uppercase text-[#111111]/50">
                  Hack The Box · TryHackMe · Kingston Univ.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right 50% — Staggered Asymmetric Editorial Gallery Cards (Inspired by Reference Hero!) */}
          <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:col-span-6">
            {HERO_EDITORIAL_CARDS.map((card, idx) => (
              <motion.div
                key={card.index}
                initial={{ opacity: 0, y: idx === 0 ? 28 : -16 }}
                animate={{ opacity: 1, y: idx === 0 ? 36 : 0 }}
                transition={{ duration: 0.65, delay: 0.12 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ borderBottom: `3px solid ${card.borderColor}` }}
                className="group relative aspect-[3/4] overflow-hidden bg-[#111111] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.16)]"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/35"
                  aria-hidden="true"
                />

                {/* Top Editorial Index Label */}
                <div className="absolute top-4 left-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-white/85">
                  <span>{card.index}</span>
                  <span className="h-px w-4 bg-white/50" />
                  <span>{card.tag}</span>
                </div>

                {/* Bottom Card Title & Corner Coordinate */}
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                  <p className="font-display text-sm font-bold tracking-wide text-white sm:text-base">
                    {card.title}
                  </p>
                  <span className="font-mono text-[9.5px] tracking-widest text-white/60">
                    {card.code}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Architectural Hero HUD Bar */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/10 pt-5 font-mono text-[10.5px] tracking-[0.26em] uppercase text-[#111111]/55">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-2.5 py-1 font-semibold tracking-[0.18em] text-emerald-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              AVAILABLE FOR HIRING
            </span>
            <span className="hidden sm:inline">SCROLL TO EXPLORE →</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {SPECTRUM_DOTS.map((c) => (
                <span
                  key={c}
                  style={{ backgroundColor: c }}
                  className="h-1.5 w-2.5 rounded-full"
                />
              ))}
            </div>
            <span className="ml-1 font-semibold text-[#111111]/75">
              {PROFILE.location}
            </span>
          </div>

          <span className="hidden md:inline">SRI LANKA · 2026</span>
        </div>
      </div>

      {/* Smooth-Gliding Official Earned Badges Ribbon */}
      <BadgeMarqueeRibbon />
    </section>
  );
}
