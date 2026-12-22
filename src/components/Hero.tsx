import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { HERO_FEATURED_BADGES } from '../data/badges';
import { PROFILE } from '../data/profile';
import { SecurityConsoleVisual } from './SecurityConsoleVisual';

const VERIFIED_TRUST_STRIP = [
  {
    label: 'Hack The Box',
    detail: 'Script Kiddie · Labs & Academy',
    dot: 'bg-lime-400',
    href: 'https://profile.hackthebox.com/profile/01a0cc21-2268-739f-9a96-1f65345930ca',
  },
  {
    label: 'TryHackMe',
    detail: 'Red & Blue Team Labs',
    dot: 'bg-rose-400',
    href: 'https://tryhackme.com/p/gunarathnayenuka',
  },
  {
    label: 'Intigriti (@yenuka_2006)',
    detail: 'Security Researcher',
    dot: 'bg-emerald-400',
    href: 'https://app.intigriti.com/profile/yenuka_2006',
  },
  {
    label: 'Kingston University',
    detail: 'BSc (Hons) Cyber Security',
    dot: 'bg-indigo-400',
    href: '#certifications',
  },
  {
    label: 'Full-Stack & DevSecOps',
    detail: 'Production Web Engineering',
    dot: 'bg-[#00E5FF]',
    href: '#projects',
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
      {/* Signature Hexagonal Honeycomb Mesh Backdrop */}
      <div
        className="bg-hex-mesh pointer-events-none absolute inset-0 opacity-85 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_35%,#000_55%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Biometric Fingerprint Watermark SVG (Inspired by reference, elevated!) */}
      <svg
        viewBox="0 0 320 320"
        className="pointer-events-none absolute top-14 left-[36%] hidden h-[340px] w-[340px] opacity-[0.14] lg:block"
        aria-hidden="true"
      >
        <g fill="none" stroke="#00E5FF" strokeWidth="2.4" strokeLinecap="round">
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
        <circle cx="160" cy="158" r="14" fill="#00E5FF" fillOpacity="0.45" />
      </svg>

      {/* Diagonal Optical Light Beams */}
      <div
        className="light-flare pointer-events-none absolute -top-20 left-[20%] h-[520px] w-40 rotate-[24deg] opacity-35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 left-0 h-72 w-72 rounded-full bg-[#00E5FF]/15 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column — Signature Bold/Light Titillium Web Cyber Identity */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#00E5FF]/40 bg-[#042442]/80 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#7DF9FF] shadow-[0_0_24px_-6px_rgba(0,229,255,0.45)]"
            >
              <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
              <span>TECHNOLOGICAL PROTECTION &amp; ENGINEERING</span>
              <span className="hidden text-sky-400/50 sm:inline">•</span>
              <span className="hidden items-center gap-1 text-white sm:inline-flex">
                <MapPin className="h-3 w-3 text-[#00E5FF]" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </motion.div>

            {/* Iconic Reference-Inspired Bold + Light Electric Cyan Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.25rem]"
            >
              <span className="text-cyber-glow font-black">Cyber</span>{' '}
              <span className="font-light text-[#7DF9FF]">Security</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-2 font-display text-lg font-semibold tracking-[0.16em] uppercase text-white sm:text-2xl"
            >
              {PROFILE.name}{' '}
              <span className="font-light text-[#00E5FF]">· Engineer &amp; DevSecOps</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="mt-2 inline-flex items-center gap-2 font-mono text-xs text-[#7DF9FF]/90"
            >
              <ShieldCheck className="h-4 w-4 text-[#00F5D4]" aria-hidden="true" />
              <span>{PROFILE.degreeBadge} · Kingston University</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-sky-100/85 sm:text-base"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Visual Earned Security Badge Icon Showcase (Replaces plain numbers with real earned icons!) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[#00E5FF]/20 py-4"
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
                      className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#00E5FF]/45 bg-[#041E38] p-1.5 shadow-[0_0_16px_-4px_rgba(0,229,255,0.55)] transition-transform hover:z-10 hover:scale-110 hover:border-[#00E5FF]"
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
                    className="font-display text-sm font-bold text-white transition-colors hover:text-[#00E5FF]"
                  >
                    Verified Security Badges &amp; Credentials
                  </a>
                  <p className="font-mono text-[10.5px] text-[#7DF9FF]/85">
                    Hack The Box · TryHackMe · Click to inspect all ↗
                  </p>
                </div>
              </div>

              <div className="hidden font-mono text-xs leading-relaxed text-sky-300/75 sm:block">
                <p>tag:_&lt;AppSec&gt;_</p>
                <p className="text-[#00E5FF]/80">&lt;/DevSecOps&gt;</p>
              </div>
            </motion.div>

            {/* Glowing Neon-Cyan Pill CTAs + Signature _</>_ Emblem */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="mt-6 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="btn-aurora group inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-xs font-extrabold tracking-[0.16em] uppercase text-[#021428] sm:px-7 sm:py-3.5"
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
                  className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/55 bg-[#042442]/80 px-5 py-3 font-display text-xs font-bold tracking-[0.14em] uppercase text-[#7DF9FF] transition-all hover:border-[#00E5FF] hover:bg-[#00E5FF]/20 hover:text-white sm:py-3.5"
                >
                  <Download className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                  Download CV
                </a>
              )}

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 font-display text-xs font-bold tracking-[0.14em] uppercase text-white transition-all hover:border-[#00E5FF]/60 hover:bg-[#00E5FF]/12 sm:py-3.5"
              >
                <Mail className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                Hire Me
              </a>

              <span
                className="hidden font-mono text-lg font-light tracking-widest text-[#00E5FF]/70 xl:inline"
                aria-hidden="true"
              >
                _&lt;/:&gt;
              </span>
            </motion.div>
          </div>

          {/* Right Column — Giant Glowing Circular Cyber Portal + Neon Padlock */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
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
                  <p className="truncate font-display text-xs font-bold text-white">{item.label}</p>
                  <p className="truncate font-mono text-[10px] text-sky-200/75">{item.detail}</p>
                </div>
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
