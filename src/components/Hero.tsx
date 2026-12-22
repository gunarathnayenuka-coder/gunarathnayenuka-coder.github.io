import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Download, MapPin, Shield } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SecurityConsoleVisual } from './SecurityConsoleVisual';

const DISCIPLINE_PILLARS = [
  'BSc (Hons) Cyber Security',
  '25+ Production Web Systems',
  'HTB Script Kiddie · 27 Badges',
  'TryHackMe · 17 Badges',
];

export function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Subtle architectural background grid */}
      <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_45%,transparent_100%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Editorial Identity & CTA */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-md border border-slate-800 bg-slate-900/70 px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] uppercase text-slate-300"
            >
              <Shield className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>Security Engineering Portfolio</span>
              <span className="text-slate-600">//</span>
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="font-display text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]"
            >
              <span className="block">{PROFILE.heroHeadlineLine1}</span>
              <span className="mt-1 block bg-gradient-to-r from-emerald-300 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
                {PROFILE.heroHeadlineLine2}
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-6 border-l-2 border-emerald-500/60 pl-4"
            >
              <p className="font-display text-lg font-bold text-slate-100 sm:text-xl">
                {PROFILE.name}
              </p>
              <p className="mt-0.5 font-mono text-xs tracking-wide text-emerald-300/90 sm:text-[13px]">
                {PROFILE.role}
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-400">
                {PROFILE.degreeBadge} · Kingston University
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="group inline-flex items-center gap-2.5 rounded-md bg-emerald-500 px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.12em] uppercase text-slate-950 transition-all hover:bg-emerald-400 hover:shadow-[0_12px_30px_-10px_rgba(16,185,129,0.55)]"
              >
                Explore My Work
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex items-center gap-2 rounded-md border border-slate-700/90 bg-slate-900/75 px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.12em] uppercase text-slate-100 transition-all hover:border-emerald-500/50 hover:bg-slate-900 hover:text-emerald-300"
              >
                Let&apos;s Connect
                <ArrowDownRight className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              </a>

              {PROFILE.cvUrl && (
                <a
                  href={PROFILE.cvUrl}
                  download="Yenuka_Gunarathna_CV.pdf"
                  className="inline-flex items-center gap-2 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-5 py-3.5 font-mono text-xs font-semibold tracking-[0.12em] uppercase text-emerald-300 transition-colors hover:border-emerald-400 hover:bg-emerald-500/20"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {PROFILE.cvLabel}
                </a>
              )}
            </motion.div>

            {/* Core Disciplines Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-10 border-t border-slate-800/80 pt-6"
            >
              <p className="mb-3 font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500">
                Core Engineering Domains
              </p>
              <div className="flex flex-wrap gap-2">
                {DISCIPLINE_PILLARS.map((pillar) => (
                  <span
                    key={pillar}
                    className="rounded border border-slate-800 bg-[#0A101D]/90 px-3 py-1.5 font-mono text-[11px] text-slate-300"
                  >
                    {pillar}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column — Custom Cybersecurity Visualization & Console */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6"
          >
            <SecurityConsoleVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
