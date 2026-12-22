import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Radar, ServerCog, ShieldAlert, Wrench } from 'lucide-react';
import { CYBERSECURITY_EXPERTISE } from '../data/skills';
import { SectionHeader } from './SectionHeader';

const DOMAIN_ACCENTS = ['#ff6b35', '#e63946', '#10b981', '#0ea5e9'];
const DOMAIN_ICONS = [ShieldAlert, Radar, ServerCog, Wrench];

const RESEARCH_PLATFORMS = [
  {
    name: 'Hack The Box',
    badge: 'Script Kiddie · Labs & Academy',
    description:
      'Active HTB Labs challenges (Forensics, Hardware, Reversing, Crypto, Mobile, AI/ML), DFIR Sherlocks, and verified HTB Academy badges.',
    href: 'https://profile.hackthebox.com/profile/01a0cc21-2268-739f-9a96-1f65345930ca',
    color: '#10b981',
  },
  {
    name: 'TryHackMe',
    badge: 'Red & Blue Team Labs',
    description:
      'Verified hands-on offensive, defensive, SOC simulator, Snort IDS, OSINT, log analysis, IaC security, and security engineering labs.',
    href: 'https://tryhackme.com/p/gunarathnayenuka',
    color: '#e63946',
  },
  {
    name: 'Intigriti',
    badge: 'Researcher · @yenuka_2006',
    description:
      'Authorized web, API, source-code, and network vulnerability research with reproducible PoCs and responsible disclosure.',
    href: 'https://app.intigriti.com/profile/yenuka_2006',
    color: '#ff6b35',
  },
  {
    name: 'PortSwigger Labs',
    badge: 'Web AppSec Practice',
    description:
      'Deep-dive exploitation & remediation practice across OWASP risks, access control, SSRF, XSS, SQLi, and auth.',
    href: 'https://portswigger.net/web-security',
    color: '#f59e0b',
  },
  {
    name: 'Cisco Networking',
    badge: 'Network Defense',
    description:
      'Foundational TCP/IP routing, DNS architecture, packet inspection, and network defense fundamentals.',
    href: 'https://www.cisco.com',
    color: '#0ea5e9',
  },
] as const;

export function Expertise() {
  return (
    <section id="expertise" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          eyebrow="Cybersecurity Specialization"
          title="DEFENSE-IN-DEPTH"
          highlightWord="EXPERTISE."
          description="Practical security engineering across web applications, APIs, authorized vulnerability assessments, and hardened Linux infrastructure."
        />

        {/* Swiss Architectural 2x2 Grid */}
        <div className="grid border-t border-l border-[#111111]/10 md:grid-cols-2">
          {CYBERSECURITY_EXPERTISE.map((domain, idx) => {
            const accent = DOMAIN_ACCENTS[idx % DOMAIN_ACCENTS.length];
            const Icon = DOMAIN_ICONS[idx % DOMAIN_ICONS.length];

            return (
              <motion.article
                key={domain.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group relative flex flex-col justify-between border-r border-b border-[#111111]/10 bg-white p-7 transition-colors hover:bg-[#fafaf8] sm:p-10"
              >
                <div
                  style={{ backgroundColor: accent }}
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <div
                      style={{ backgroundColor: `${accent}14`, color: accent }}
                      className="flex h-11 w-11 items-center justify-center rounded-lg"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.25em] text-[#111111]/40">
                      0{idx + 1} // {domain.code}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-[#111111]">
                    {domain.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#111111]/65">
                    {domain.subtitle}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#111111]/8 pt-5">
                    {domain.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#111111]/80"
                      >
                        <Check
                          style={{ color: accent }}
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Active Cyber Ranges & Bug Bounty Platforms Strip */}
        <div className="mt-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] font-semibold tracking-[0.32em] uppercase text-[#111111]/55">
              ACTIVE RESEARCH &amp; CYBER RANGE PLATFORMS
            </p>
            <a
              href="#certifications"
              className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-[#ff6b35] hover:underline"
            >
              Inspect Official Badge Icons ↓
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {RESEARCH_PLATFORMS.map((platform) => (
              <a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noreferrer"
                style={{ borderTop: `3px solid ${platform.color}` }}
                className="group flex flex-col justify-between rounded-b-xl border border-t-0 border-[#111111]/10 bg-[#fafaf8] p-5 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-[0_16px_36px_rgba(0,0,0,0.06)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ color: platform.color }}
                      className="font-mono text-[10px] font-bold tracking-wider uppercase"
                    >
                      {platform.badge}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#111111]/40 transition-colors group-hover:text-[#111111]" />
                  </div>
                  <h4 className="mt-2.5 font-display text-base font-extrabold text-[#111111]">
                    {platform.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#111111]/65">
                    {platform.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
