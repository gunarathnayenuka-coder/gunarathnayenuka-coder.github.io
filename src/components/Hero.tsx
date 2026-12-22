import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SecurityConsoleVisual } from './SecurityConsoleVisual';

const VERIFIED_TRUST_STRIP = [
  {
    label: '25+ Production Builds',
    detail: 'Full-Stack & DevSecOps',
    dot: 'bg-cyan-400',
    href: '#experience',
  },
  {
    label: 'Intigriti (@yenuka_2006)',
    detail: 'Security Researcher',
    dot: 'bg-emerald-400',
    href: 'https://app.intigriti.com/profile/yenuka_2006',
  },
  {
    label: 'Hack The Box',
    detail: 'Script Kiddie · 27 Badges',
    dot: 'bg-lime-400',
    href: 'https://profile.hackthebox.com/profile/01a0cc21-2268-739f-9a96-1f65345930ca',
  },
  {
    label: 'TryHackMe',
    detail: '17 Verified Badges',
    dot: 'bg-rose-400',
    href: 'https://tryhackme.com/p/gunarathnayenuka',
  },
  {
    label: 'Kingston University',
    detail: 'BSc (Hons) Cyber Security',
    dot: 'bg-violet-400',
    href: '#certifications',
  },
];

export function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-24"
    >
      {/* Subtle architectural grid + luminous ambient orbs */}
      <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_25%,#000_45%,transparent_100%)]" />
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-indigo-500/20 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-16 right-0 h-80 w-80 rounded-full bg-cyan-400/20 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Punchy Above-the-Fold Identity & CTAs */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-400/30 bg-gradient-to-r from-emerald-500/15 via-cyan-500/12 to-indigo-500/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-200"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              <span>Available for Cyber Security, DevOps &amp; Full-Stack Roles</span>
              <span className="hidden text-slate-500 sm:inline">•</span>
              <span className="hidden items-center gap-1 text-cyan-200 sm:inline-flex">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.1rem] lg:leading-[1.08]"
            >
              <span className="block">Securing Digital Systems.</span>
              <span className="text-aurora mt-1 block">Engineering What&apos;s Next.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm sm:text-base"
            >
              <span className="font-display font-bold text-white">{PROFILE.name}</span>
              <span className="text-slate-500">•</span>
              <span className="font-semibold text-cyan-300">{PROFILE.role}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="mt-2 inline-flex items-center gap-2 font-mono text-xs text-violet-200/90"
            >
              <ShieldCheck className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <span>{PROFILE.degreeBadge} · Kingston University</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Primary Hiring CTAs — 100% Above the Fold */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="btn-aurora group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold tracking-wider uppercase text-slate-950 sm:px-6 sm:py-3.5"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Explore Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              {PROFILE.cvUrl && (
                <a
                  href={PROFILE.cvUrl}
                  download="Yenuka_Gunarathna_CV.pdf"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/45 bg-cyan-500/12 px-5 py-3 text-xs font-bold tracking-wider uppercase text-cyan-200 transition-all hover:border-cyan-300 hover:bg-cyan-500/22 sm:py-3.5"
                >
                  <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  {PROFILE.cvLabel} (PDF)
                </a>
              )}

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold tracking-wider uppercase text-white transition-all hover:border-violet-400/55 hover:bg-violet-500/15 sm:py-3.5"
              >
                <Mail className="h-4 w-4 text-violet-300" aria-hidden="true" />
                Let&apos;s Connect
              </a>
            </motion.div>
          </div>

          {/* Right Column — Colorful Executive Candidate Spotlight & Console */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <SecurityConsoleVisual />
          </motion.div>
        </div>

        {/* Verified Proof & Platform Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {VERIFIED_TRUST_STRIP.map((item) => {
            const isExternal = item.href.startsWith('http');
            return (
              <a
                key={item.label}
                href={item.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                className="surface-panel surface-panel-hover flex items-center gap-3 rounded-xl px-4 py-3"
              >
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.dot}`} aria-hidden="true" />
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">{item.label}</p>
                  <p className="truncate font-mono text-[10px] text-slate-300/80">{item.detail}</p>
                </div>
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
