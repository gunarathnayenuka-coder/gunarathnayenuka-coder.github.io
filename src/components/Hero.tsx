import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HERO_FEATURED_BADGES } from '../data/badges';
import { PROFILE } from '../data/profile';
import { BadgeMarqueeRibbon } from './BadgeMarqueeRibbon';
import { SecurityConsoleVisual } from './SecurityConsoleVisual';

const CYCLING_SPECIALTIES = [
  'Application & API Security (OWASP)',
  'Authorized Bug Bounty & Pentesting',
  'Linux Hardening & Cloud DevSecOps',
  'Full-Stack Systems Architecture',
];

export function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % CYCLING_SPECIALTIES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-22"
    >
      {/* Signature Hexagonal Honeycomb Mesh Backdrop */}
      <div
        className="bg-hex-mesh pointer-events-none absolute inset-0 opacity-85 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_35%,#000_55%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Subtle Biometric Fingerprint Watermark SVG */}
      <svg
        viewBox="0 0 320 320"
        className="pointer-events-none absolute top-16 left-[35%] hidden h-[360px] w-[360px] opacity-[0.07] lg:block"
        aria-hidden="true"
      >
        <g fill="none" stroke="#7DD3FC" strokeWidth="2.2" strokeLinecap="round">
          <path d="M160 40 C95 40 48 90 48 158 C48 210 66 250 96 280" />
          <path d="M160 62 C108 62 70 104 70 158 C70 202 86 238 114 266" />
          <path d="M160 84 C122 84 92 117 92 158 C92 194 106 226 132 252" />
          <path d="M160 106 C135 106 114 130 114 158 C114 186 126 212 148 236" />
          <path d="M160 128 C147 128 136 141 136 158 C136 178 148 198 166 218" />
          <path d="M160 40 C225 40 272 90 272 158 C272 198 258 232 234 260" />
          <path d="M160 62 C212 62 250 104 250 158 C250 192 238 222 214 246" />
          <path d="M160 84 C198 84 228 117 228 158 C228 186 216 212 194 234" />
          <path d="M160 106 C185 106 206 130 206 158 C206 178 196 198 178 218" />
        </g>
        <circle cx="160" cy="158" r="14" fill="#38BDF8" fillOpacity="0.3" />
      </svg>

      {/* Soft Ambient Light Beams */}
      <div
        className="light-flare pointer-events-none absolute -top-20 left-[20%] h-[520px] w-40 rotate-[24deg] opacity-25"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column — Modern Approachable SaaS + Cyber Identity */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-sky-200 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
              </span>
              <span>OPEN TO OPPORTUNITIES</span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 text-slate-200">
                <MapPin className="h-3 w-3 text-sky-300" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </motion.div>

            {/* Clean Modern Geometric Bold + Light Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-display text-5xl leading-[1.05] tracking-normal sm:text-6xl lg:text-[4.35rem]"
            >
              <span className="text-cyber-glow font-extrabold">Cyber</span>{' '}
              <span className="font-light text-slate-100">Security</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-2.5 flex flex-wrap items-center gap-2"
            >
              <span className="font-display text-xl font-bold tracking-wide text-white sm:text-2xl">
                {PROFILE.name}
              </span>
              <span className="text-slate-500">·</span>
              <div className="relative h-7 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={CYCLING_SPECIALTIES[roleIdx]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28 }}
                    className="block font-display text-base font-medium text-sky-300 sm:text-lg"
                  >
                    {CYCLING_SPECIALTIES[roleIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="mt-2 inline-flex items-center gap-2 rounded-lg border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-200"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
              <span>{PROFILE.degreeBadge} · Kingston University</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Official Earned Security Badge Icon Dock */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur-md"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {HERO_FEATURED_BADGES.map((badge) => (
                    <a
                      key={badge.id}
                      href={badge.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      title={`${badge.title} — ${badge.topic}`}
                      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-sky-400/35 bg-[#0A1528] p-1.5 shadow-md transition-transform hover:z-10 hover:scale-115 hover:border-sky-300"
                    >
                      {badge.iconUrl && (
                        <img
                          src={badge.iconUrl}
                          alt={badge.title}
                          className="h-full w-full object-contain"
                        />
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
                    className="font-display text-xs font-bold text-white transition-colors hover:text-sky-300 sm:text-sm"
                  >
                    Official Earned Security Badges
                  </a>
                  <p className="font-mono text-[10px] text-sky-300/85">
                    Hack The Box · TryHackMe · Inspect Vault ↓
                  </p>
                </div>
              </div>

              <span
                className="hidden font-mono text-xs text-slate-400 sm:inline"
                aria-hidden="true"
              >
                &lt;AppSec /&gt;
              </span>
            </motion.div>

            {/* Primary Pill CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="btn-aurora group inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-xs font-extrabold tracking-[0.14em] uppercase text-slate-950 sm:px-7 sm:py-3.5"
              >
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
                  className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/10 px-5 py-3 font-display text-xs font-bold tracking-[0.12em] uppercase text-sky-200 transition-all hover:border-sky-300 hover:bg-sky-400/20 hover:text-white sm:py-3.5"
                >
                  <Download className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  Download CV
                </a>
              )}

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-display text-xs font-bold tracking-[0.12em] uppercase text-white transition-all hover:border-sky-400/50 hover:bg-white/[0.08] sm:py-3.5"
              >
                <Mail className="h-4 w-4 text-sky-300" aria-hidden="true" />
                Hire Me
              </a>
            </motion.div>
          </div>

          {/* Right Column — 3D Holographic Cyber Portal + Neon Padlock */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <SecurityConsoleVisual />
          </motion.div>
        </div>

        {/* Infinite Smooth-Gliding Official Earned Badges Marquee Ribbon */}
        <BadgeMarqueeRibbon />
      </div>
    </section>
  );
}
