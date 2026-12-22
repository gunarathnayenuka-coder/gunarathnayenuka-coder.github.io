import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Radar, ServerCog, ShieldAlert, Wrench } from 'lucide-react';
import { CYBERSECURITY_EXPERTISE } from '../data/skills';
import { SectionHeader } from './SectionHeader';

const RESEARCH_PLATFORMS = [
  {
    name: 'Intigriti',
    badge: 'Freelance Researcher · @yenuka_2006',
    description:
      'Authorized web, API, source-code, and network vulnerability research with reproducible PoCs and responsible disclosure.',
    href: 'https://app.intigriti.com/profile/yenuka_2006',
  },
  {
    name: 'Hack The Box',
    badge: '27 Verified Badges · Script Kiddie · Lvl 34 Skilled',
    description:
      '25 active HTB Labs challenges (Forensics, Hardware, Reversing, Crypto, Mobile, AI/ML), 5 DFIR Sherlocks, and 20 HTB Academy badges.',
    href: 'https://profile.hackthebox.com/profile/01a0cc21-2268-739f-9a96-1f65345930ca',
  },
  {
    name: 'TryHackMe',
    badge: '17 Verified Badges · Cyber Ranges',
    description:
      'Verified hands-on offensive, defensive, SOC simulator, Snort IDS, OSINT, log analysis, and security engineering labs.',
    href: 'https://tryhackme.com/p/gunarathnayenuka',
  },
  {
    name: 'PortSwigger Labs',
    badge: 'Web AppSec Practice',
    description:
      'Deep-dive exploitation & remediation practice across OWASP risks, access control, SSRF, XSS, SQLi, and auth.',
    href: 'https://portswigger.net/web-security',
  },
  {
    name: 'Cisco Networking',
    badge: 'Network Defense',
    description:
      'Foundational TCP/IP routing, DNS architecture, packet inspection, and network defense fundamentals.',
    href: 'https://www.cisco.com',
  },
] as const;

const DOMAIN_ICONS: Record<string, typeof ShieldAlert> = {
  appsec: ShieldAlert,
  assessment: Radar,
  infrastructure: ServerCog,
  tools: Wrench,
};

const TOOL_ROLES: Record<string, string> = {
  'Burp Suite': 'Web & API Proxy Testing',
  'OWASP ZAP': 'Active & Passive Web Audit',
  Nmap: 'Network & Service Discovery',
  Nikto: 'Web Server Config Analysis',
  Wazuh: 'Host & Security Monitoring',
};

export function Expertise() {
  return (
    <section id="expertise" className="relative py-20 sm:py-24 lg:py-28">
      <div className="section-hairline mx-auto mb-20 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Cybersecurity Expertise"
          title="Practical Security Across Applications, Assessments & Infrastructure."
          description="Focused on identifying real attack paths, validating risk under authorized scope, and engineering durable technical defenses across web apps, APIs, and Linux infrastructure."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CYBERSECURITY_EXPERTISE.map((domain, idx) => {
            const Icon = DOMAIN_ICONS[domain.id] ?? ShieldAlert;
            const isTools = domain.id === 'tools';

            return (
              <motion.article
                key={domain.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: idx * 0.07 }}
                className="surface-panel surface-panel-hover group relative flex flex-col justify-between overflow-hidden rounded-lg p-6 sm:p-8"
              >
                {/* Top Accent Line */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-500/0 via-emerald-400/50 to-cyan-400/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:border-emerald-400/50 group-hover:bg-emerald-500/15">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.18em] text-slate-500">
                      {domain.code}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-slate-50">
                    {domain.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {domain.subtitle}
                  </p>

                  {isTools ? (
                    <div className="mt-6 grid gap-2.5 border-t border-slate-800/80 pt-5 sm:grid-cols-2">
                      {domain.items.map((tool) => (
                        <div
                          key={tool}
                          className="rounded-md border border-slate-800/90 bg-[#070D19] px-3.5 py-2.5 transition-colors hover:border-emerald-500/45"
                        >
                          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-slate-100">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                            <span>{tool}</span>
                          </div>
                          <p className="mt-1 font-mono text-[10.5px] text-slate-400">
                            {TOOL_ROLES[tool] ?? 'Authorized Security Tooling'}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-5">
                      {domain.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm text-slate-300"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-emerald-400/85"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-800/60 pt-4 font-mono text-[10px] tracking-[0.16em] uppercase text-slate-500">
                  <span>{isTools ? 'Operational Toolkit' : 'Core Practice Area'}</span>
                  <span className="text-emerald-400/80">{domain.items.length} Capabilities</span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Offensive Research, Bug Bounty & Cyber Ranges Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="surface-panel mt-8 rounded-xl p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-emerald-400">
                SEC-05 // Active Research &amp; Cyber Ranges
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-100">
                Bug Bounty, TryHackMe &amp; Applied Security Platforms
              </h3>
            </div>
            <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] tracking-wider uppercase text-emerald-300">
              Authorized Scope &amp; Continuous Labs
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RESEARCH_PLATFORMS.map((platform) => (
              <a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-lg border border-slate-800/90 bg-[#060B15] p-4 transition-colors hover:border-emerald-500/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-wider uppercase text-cyan-300">
                      {platform.badge}
                    </span>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover:text-emerald-400"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-slate-100 transition-colors group-hover:text-emerald-300">
                    {platform.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {platform.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
