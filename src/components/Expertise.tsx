import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Radar, ServerCog, ShieldAlert, Wrench } from 'lucide-react';
import { CYBERSECURITY_EXPERTISE } from '../data/skills';
import { SectionHeader } from './SectionHeader';

const RESEARCH_PLATFORMS = [
  {
    name: 'Hack The Box',
    badge: 'Script Kiddie · Labs & Academy',
    description:
      'Active HTB Labs challenges (Forensics, Hardware, Reversing, Crypto, Mobile, AI/ML), DFIR Sherlocks, and verified HTB Academy badges.',
    href: 'https://profile.hackthebox.com/profile/01a0cc21-2268-739f-9a96-1f65345930ca',
    accent: 'border-lime-400/35 from-lime-400/14 via-emerald-500/8 to-transparent',
    tagColor: 'text-lime-300',
  },
  {
    name: 'TryHackMe',
    badge: 'Red & Blue Team Labs',
    description:
      'Verified hands-on offensive, defensive, SOC simulator, Snort IDS, OSINT, log analysis, IaC security, and security engineering labs.',
    href: 'https://tryhackme.com/p/gunarathnayenuka',
    accent: 'border-rose-400/35 from-rose-500/15 via-orange-500/8 to-transparent',
    tagColor: 'text-rose-300',
  },
  {
    name: 'Intigriti',
    badge: 'Freelance Researcher · @yenuka_2006',
    description:
      'Authorized web, API, source-code, and network vulnerability research with reproducible PoCs and responsible disclosure.',
    href: 'https://app.intigriti.com/profile/yenuka_2006',
    accent: 'border-emerald-400/35 from-emerald-500/15 via-teal-500/8 to-transparent',
    tagColor: 'text-emerald-300',
  },
  {
    name: 'PortSwigger Labs',
    badge: 'Web AppSec Practice',
    description:
      'Deep-dive exploitation & remediation practice across OWASP risks, access control, SSRF, XSS, SQLi, and auth.',
    href: 'https://portswigger.net/web-security',
    accent: 'border-orange-400/35 from-orange-500/15 via-amber-500/8 to-transparent',
    tagColor: 'text-orange-300',
  },
  {
    name: 'Cisco Credly',
    badge: 'Ethical Hacker & Intro to Cyber',
    description:
      'Verified Cisco Networking Academy credentials via Credly covering ethical hacking, pentesting, and network defense.',
    href: 'https://www.credly.com/users/yenuka-gunarathna',
    accent: 'border-sky-400/35 from-sky-500/15 via-blue-500/8 to-transparent',
    tagColor: 'text-sky-300',
  },
] as const;

const DOMAIN_THEMES: Record<
  string,
  {
    icon: typeof ShieldAlert;
    topBar: string;
    iconBox: string;
    check: string;
    codeColor: string;
  }
> = {
  appsec: {
    icon: ShieldAlert,
    topBar: 'from-emerald-400 via-teal-400 to-cyan-400',
    iconBox: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
    check: 'text-emerald-400',
    codeColor: 'text-emerald-300',
  },
  assessment: {
    icon: Radar,
    topBar: 'from-cyan-400 via-sky-400 to-blue-500',
    iconBox: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300',
    check: 'text-cyan-400',
    codeColor: 'text-cyan-300',
  },
  infrastructure: {
    icon: ServerCog,
    topBar: 'from-violet-400 via-indigo-400 to-purple-500',
    iconBox: 'border-violet-400/40 bg-violet-500/15 text-violet-300',
    check: 'text-violet-400',
    codeColor: 'text-violet-300',
  },
  tools: {
    icon: Wrench,
    topBar: 'from-amber-400 via-orange-400 to-rose-400',
    iconBox: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
    check: 'text-amber-400',
    codeColor: 'text-amber-300',
  },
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
    <section id="expertise" className="relative py-18 sm:py-22 lg:py-24">
      <div className="section-hairline mx-auto mb-16 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Cybersecurity Expertise"
          title="Practical Security Across Applications, Assessments & Infrastructure."
          description="Focused on identifying real attack paths, validating risk under authorized scope, and engineering durable technical defenses across web apps, APIs, and Linux infrastructure."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CYBERSECURITY_EXPERTISE.map((domain, idx) => {
            const theme = DOMAIN_THEMES[domain.id] ?? DOMAIN_THEMES.appsec;
            const Icon = theme.icon;
            const isTools = domain.id === 'tools';

            return (
              <motion.article
                key={domain.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.48, delay: idx * 0.06 }}
                className="surface-panel surface-panel-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8"
              >
                {/* Luminous Top Gradient Accent */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.topBar}`}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border ${theme.iconBox}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className={`font-mono text-xs font-bold tracking-[0.16em] ${theme.codeColor}`}>
                      {domain.code}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    {domain.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                    {domain.subtitle}
                  </p>

                  {isTools ? (
                    <div className="mt-6 grid gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-2">
                      {domain.items.map((tool) => (
                        <div
                          key={tool}
                          className="rounded-xl border border-amber-400/20 bg-white/[0.03] px-3.5 py-2.5 transition-colors hover:border-amber-400/50 hover:bg-amber-500/10"
                        >
                          <div className="flex items-center gap-2 font-mono text-xs font-bold text-white">
                            <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
                            <span>{tool}</span>
                          </div>
                          <p className="mt-1 font-mono text-[10.5px] text-slate-300/80">
                            {TOOL_ROLES[tool] ?? 'Authorized Security Tooling'}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                      {domain.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm text-slate-200"
                        >
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 ${theme.check}`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.16em] uppercase text-slate-400">
                  <span>{isTools ? 'Operational Toolkit' : 'Core Practice Area'}</span>
                  <span className={`font-semibold ${theme.codeColor}`}>
                    {domain.items.length} Capabilities
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Vibrant Verified Research & Cyber Ranges Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="surface-panel mt-8 rounded-2xl p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <p className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-cyan-300">
                SEC-05 // Active Research &amp; Verified Cyber Ranges
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                Hack The Box, TryHackMe, Intigriti &amp; Applied Security Platforms
              </h3>
            </div>
            <a
              href="#certifications"
              className="rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/12 px-3.5 py-1 font-mono text-[10.5px] font-semibold tracking-wider uppercase text-[#7DF9FF] transition-colors hover:bg-[#00E5FF]/20"
            >
              View Earned Badge Icons ↓
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {RESEARCH_PLATFORMS.map((platform) => (
              <a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noreferrer"
                className={`group flex flex-col justify-between rounded-xl border bg-gradient-to-br p-4 transition-all hover:-translate-y-1 ${platform.accent}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-[10px] font-bold tracking-wider uppercase ${platform.tagColor}`}>
                      {platform.badge}
                    </span>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 text-slate-300 transition-colors group-hover:text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="mt-2.5 font-display text-base font-bold text-white">
                    {platform.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300/85">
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
