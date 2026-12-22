import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

const PILLAR_ACCENTS = [
  { color: '#ff6b35', head: 'OWASP', sub: 'WEB & API SECURITY' },
  { color: '#10b981', head: 'BSc (Hons)', sub: 'CYBER SECURITY & FORENSICS' },
  { color: '#e63946', head: 'INTIGRITI', sub: 'AUTHORIZED BUG BOUNTY' },
  { color: '#f59e0b', head: 'DEVSECOPS', sub: 'LINUX, DOCKER & CI/CD' },
];

const SPECIALTY_CHIPS = [
  { label: 'Web & API Security', bg: 'rgba(255, 107, 53, 0.08)', border: '#ff6b35', text: '#c2410c' },
  { label: 'Vulnerability Assessment', bg: 'rgba(230, 57, 70, 0.08)', border: '#e63946', text: '#be123c' },
  { label: 'Bug Bounty & VDP', bg: 'rgba(245, 158, 11, 0.10)', border: '#f59e0b', text: '#b45309' },
  { label: 'Full-Stack Engineering', bg: 'rgba(16, 185, 129, 0.09)', border: '#10b981', text: '#047857' },
  { label: 'Linux Hardening', bg: 'rgba(14, 165, 233, 0.09)', border: '#0ea5e9', text: '#0369a1' },
  { label: 'Cloudflare & DNS', bg: 'rgba(255, 107, 53, 0.08)', border: '#ff6b35', text: '#c2410c' },
  { label: 'GitHub Actions CI/CD', bg: 'rgba(16, 185, 129, 0.09)', border: '#10b981', text: '#047857' },
  { label: 'Digital Forensics', bg: 'rgba(230, 57, 70, 0.08)', border: '#e63946', text: '#be123c' },
];

export function About() {
  return (
    <section id="about" className="bg-warm-glow relative bg-[#fafaf8] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="mb-5 font-mono text-[11px] tracking-[0.38em] uppercase text-[#111111]/45">
          01 ——— PROFESSIONAL OVERVIEW · {PROFILE.location}
        </p>

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Monumental Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <h2 className="font-display text-5xl leading-[0.92] font-black tracking-[-0.05em] uppercase text-[#111111] sm:text-6xl xl:text-[5.2rem]">
              <span className="block">BEYOND</span>
              <span className="block">CODE.</span>
              <span className="block text-[#ff6b35]">SECURITY.</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#111111]/75 sm:text-[17px]">
              {PROFILE.aboutLead}
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#111111]/60">
              {PROFILE.aboutSecondary}
            </p>
          </motion.div>

          {/* Right 2x2 Color-Rule Editorial Pillars (Exact Friendly Agency Layout!) */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6 lg:pt-4">
            {PROFILE.aboutPillars.map((pillar, idx) => {
              const accent = PILLAR_ACCENTS[idx % PILLAR_ACCENTS.length];
              return (
                <motion.article
                  key={pillar.index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  style={{ borderTop: `2px solid ${accent.color}` }}
                  className="pt-5"
                >
                  <p
                    style={{ color: accent.color }}
                    className="font-display text-3xl font-black tracking-tight sm:text-4xl"
                  >
                    {accent.head}
                  </p>
                  <p className="mt-1.5 font-mono text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#111111]/55">
                    {accent.sub}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#111111]/70">
                    {pillar.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Full-Width 5-Hue Spectrum Hairline Rule */}
        <div className="spectrum-bar my-14 h-[1.5px] w-full" aria-hidden="true" />

        {/* Friendly Tinted Specialty Chips */}
        <div className="flex flex-wrap gap-3">
          {SPECIALTY_CHIPS.map((chip) => (
            <span
              key={chip.label}
              style={{
                backgroundColor: chip.bg,
                borderColor: `${chip.border}55`,
                color: chip.text,
              }}
              className="border px-4 py-2 font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase"
            >
              {chip.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
