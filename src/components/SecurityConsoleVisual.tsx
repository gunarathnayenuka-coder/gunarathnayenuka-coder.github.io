import { motion } from 'framer-motion';
import { Lock, ShieldCheck, Terminal as TerminalIcon } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { HERO_FEATURED_BADGES } from '../data/badges';
import { PROFILE } from '../data/profile';

interface TerminalEntry {
  command: string;
  output: string[];
}

const COMMAND_RESPONSES: Record<string, string[]> = {
  whoami: [
    'Yenuka Gunarathna — On-site · Remote · Hybrid (Sri Lanka)',
    'BSc (Hons) Cyber Security & Digital Forensics · Kingston University',
    '25+ Production Web Systems · Intigriti Researcher (@yenuka_2006)',
  ],
  domains: [
    '[01] AppSec & APIs     -> OWASP Top 10, IDOR/BOLA, AuthN/AuthZ, Source Audit',
    '[02] Bug Bounty        -> Intigriti (@yenuka_2006), Authorized VDP & PoCs',
    '[03] DevSecOps & Cloud -> Linux Hardening, Cloudflare DNS, Docker, CI/CD',
    '[04] Full-Stack Builds -> React, Next.js, TypeScript, Python/FastAPI, Node.js',
  ],
  labs: [
    'Cisco Credly :: Ethical Hacker & Intro to Cybersecurity (Verified)',
    'Hack The Box :: @Yenuka111 — Script Kiddie (Lvl 34 Skilled · 27 Badges)',
    'TryHackMe    :: @gunarathnayenuka — 17 Verified Badges (4 Epic <1%)',
    'Intigriti    :: @yenuka_2006 — Active Web & API Security Researcher',
  ],
  tools: [
    'Security : Burp Suite, OWASP ZAP, Nmap, Wireshark, Nikto, Wazuh, Kali',
    'Stack    : Python, FastAPI, Flask, TypeScript, React, Next.js, Node, PHP',
    'Infra    : Docker, GitHub Actions, Linux, Cloudflare, MySQL, PostgreSQL',
  ],
  help: ['Commands: whoami | domains | labs | tools | clear'],
};

const QUICK_COMMANDS = ['whoami', 'domains', 'labs', 'tools'] as const;

export function SecurityConsoleVisual() {
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [history, setHistory] = useState<TerminalEntry[]>([
    { command: 'whoami', output: COMMAND_RESPONSES.whoami },
  ]);
  const [input, setInput] = useState('');
  const logContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [history, consoleOpen]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    const response = COMMAND_RESPONSES[cmd] ?? [
      `Unknown command "${cmd}". Try: whoami, domains, labs, tools`,
    ];
    setHistory((prev) => [...prev.slice(-3), { command: cmd, output: response }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[540px] flex-col items-center">
      {/* Giant Glowing Circular Neon Portal Centerpiece */}
      <div className="relative flex aspect-square w-full max-w-[430px] items-center justify-center sm:max-w-[465px]">
        {/* Ambient Soft Sky & Indigo Halo */}
        <div
          className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-indigo-500/20 via-sky-400/15 to-teal-400/15 blur-3xl"
          aria-hidden="true"
        />

        {/* Outer Rotating Orbital Dashed HUD Ring */}
        <svg
          viewBox="0 0 500 500"
          className="animate-orbit-slow pointer-events-none absolute -inset-5 h-[calc(100%+40px)] w-[calc(100%+40px)]"
          aria-hidden="true"
        >
          <circle
            cx="250"
            cy="250"
            r="242"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.24"
            strokeWidth="1.2"
            strokeDasharray="10 14"
          />
          <circle cx="250" cy="8" r="3.5" fill="#38BDF8" />
          <circle cx="492" cy="250" r="3" fill="#2DD4BF" />
          <circle cx="250" cy="492" r="3" fill="#818CF8" />
        </svg>

        {/* Inner Counter-Rotating Technical Arc Ring */}
        <svg
          viewBox="0 0 500 500"
          className="animate-orbit-reverse pointer-events-none absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)]"
          aria-hidden="true"
        >
          <circle
            cx="250"
            cy="250"
            r="244"
            fill="none"
            stroke="#818CF8"
            strokeOpacity="0.28"
            strokeWidth="1.6"
            strokeDasharray="70 110 25 90"
          />
        </svg>

        {/* Luminous Soft-Ringed Circular Portal with Bespoke 3D Holographic Cyber Core */}
        <div className="portal-ring-glow relative h-full w-full overflow-hidden rounded-full border border-sky-400/55 bg-[#091224]">
          <img
            src="./images/cyber-core.jpg"
            alt="3D Holographic Glassmorphic Cyber Security Shield & Defense Rings"
            className="h-full w-full scale-[1.18] object-cover object-center brightness-105 contrast-105"
          />
          {/* Soft Midnight-Slate Rim Vignette */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-[#070D1A]/55 via-transparent to-sky-400/10"
            aria-hidden="true"
          />
          <div
            className="light-flare pointer-events-none absolute -inset-10 opacity-35"
            aria-hidden="true"
          />
        </div>

        {/* Signature Soft-Glow Padlock Emblem on Lower-Left Rim */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="padlock-glow absolute bottom-8 -left-2 z-20 flex h-20 w-20 items-center justify-center rounded-full border border-sky-400/55 bg-[#0D172B]/92 backdrop-blur-xl sm:bottom-10 sm:-left-5 sm:h-24 sm:w-24"
          aria-hidden="true"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-sky-400/30 bg-sky-400/10 sm:h-16 sm:w-16">
            <Lock className="h-7 w-7 text-sky-300 drop-shadow-[0_0_10px_rgba(56,189,248,0.65)] sm:h-8 sm:w-8" />
          </div>
        </motion.div>

        {/* Top-Right Floating Glass Availability Badge (On-site · Remote · Hybrid + Clean YG Shield Emblem) */}
        <motion.div
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="surface-panel absolute -top-1 right-0 z-20 flex items-center gap-2.5 rounded-full border-sky-400/30 py-1.5 pr-4 pl-2 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.85)] sm:top-2 sm:-right-4"
        >
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 via-sky-400 to-indigo-500 p-[1.5px]">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0A1324] font-display text-xs font-extrabold text-sky-200">
              {PROFILE.monogram}
            </div>
            <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-[#0B1528] bg-emerald-400" />
          </div>
          <div className="leading-tight">
            <p className="font-display text-xs font-bold text-white">Open to Hiring</p>
            <p className="font-mono text-[10px] text-sky-300">On-site · Remote · Hybrid</p>
          </div>
        </motion.div>

        {/* Bottom-Right Floating Visual Badge Icons Pill (No plain numbers!) */}
        <motion.a
          href="#certifications"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="surface-panel surface-panel-hover absolute right-0 -bottom-2 z-20 flex items-center gap-2.5 rounded-2xl border-[#00E5FF]/40 px-3 py-2 sm:-right-4 sm:bottom-4"
        >
          <div className="flex -space-x-2">
            {HERO_FEATURED_BADGES.slice(0, 3).map((b) => (
              <span
                key={b.id}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#00E5FF]/45 bg-[#041E38] p-1"
              >
                {b.iconUrl && (
                  <img src={b.iconUrl} alt={b.title} className="h-full w-full object-contain" />
                )}
              </span>
            ))}
          </div>
          <div className="leading-tight">
            <p className="font-display text-xs font-bold text-white">Verified Badges</p>
            <p className="font-mono text-[10px] text-[#7DF9FF]">HTB · TryHackMe ↗</p>
          </div>
        </motion.a>
      </div>

      {/* Optional Sleek Expandable Interactive Console Pill */}
      <div className="mt-7 w-full max-w-[465px]">
        <button
          type="button"
          onClick={() => setConsoleOpen((prev) => !prev)}
          aria-expanded={consoleOpen}
          className="surface-panel flex w-full items-center justify-between rounded-xl border-[#00E5FF]/30 px-4 py-2.5 font-mono text-xs text-sky-100 transition-colors hover:border-[#00E5FF]/65"
        >
          <span className="flex items-center gap-2">
            <TerminalIcon className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
            <span className="text-[#00E5FF]">yenuka@sec-ops:~$</span>
            <span className="hidden text-sky-200/80 sm:inline">interactive profile console</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00E5FF]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#7DF9FF]">
            <ShieldCheck className="h-3 w-3" aria-hidden="true" />
            {consoleOpen ? 'Hide' : 'Launch'}
          </span>
        </button>

        {consoleOpen && (
          <div className="surface-panel mt-2 rounded-xl border-[#00E5FF]/35 p-3.5">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="rounded-md border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#7DF9FF] transition-colors hover:bg-[#00E5FF]/25 hover:text-white"
                >
                  {cmd}
                </button>
              ))}
            </div>

            <div
              ref={logContainerRef}
              className="h-28 overflow-y-auto rounded-lg border border-[#00E5FF]/20 bg-[#021020] p-2.5 font-mono text-[11px] leading-relaxed"
              aria-live="polite"
            >
              {history.length === 0 ? (
                <p className="text-sky-300/60">Cleared. Click a command above or type &quot;help&quot;.</p>
              ) : (
                history.map((entry, idx) => (
                  <div key={`${entry.command}-${idx}`} className="mb-2 last:mb-0">
                    <div className="text-[#00E5FF]">$ {entry.command}</div>
                    <div className="mt-0.5 space-y-0.5 pl-3 text-sky-100/90">
                      {entry.output.map((line, lineIdx) => (
                        <div key={lineIdx}>{line}</div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSubmit} className="mt-2 flex items-center gap-2">
              <label htmlFor="hero-terminal-input" className="sr-only">
                Run terminal command
              </label>
              <input
                id="hero-terminal-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type: domains, labs, tools..."
                autoComplete="off"
                className="flex-1 rounded-lg border border-[#00E5FF]/25 bg-[#021020] px-3 py-1.5 font-mono text-xs text-white placeholder:text-sky-300/45 focus:border-[#00E5FF] focus:outline-none"
              />
              <button
                type="submit"
                className="btn-aurora rounded-lg px-3.5 py-1.5 font-mono text-[11px] font-extrabold text-[#021428]"
              >
                Run
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
