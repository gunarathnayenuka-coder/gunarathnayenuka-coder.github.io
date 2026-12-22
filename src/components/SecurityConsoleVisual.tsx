import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { PROFILE } from '../data/profile';

interface TerminalEntry {
  command: string;
  output: string[];
}

const COMMAND_RESPONSES: Record<string, string[]> = {
  whoami: [
    'Yenuka Gunarathna — Colombo, Sri Lanka',
    'BSc (Hons) Cyber Security & Digital Forensics · Kingston University',
    'eSupport Technology (25+ Web Projects) · Intigriti Researcher (@yenuka_2006)',
  ],
  domains: [
    '[01] AppSec & APIs     -> OWASP Top 10, IDOR/BOLA, AuthN/AuthZ, Source Audit',
    '[02] Bug Bounty        -> Intigriti (@yenuka_2006), Authorized VDP & PoCs',
    '[03] DevSecOps & Cloud -> Linux Hardening, Cloudflare DNS, Docker, CI/CD',
    '[04] Full-Stack Builds -> React, Next.js, TypeScript, Python/FastAPI, Node.js',
  ],
  labs: [
    'Hack The Box :: @Yenuka111 — Script Kiddie (Lvl 34 Skilled · 27 Badges)',
    'TryHackMe    :: @gunarathnayenuka — 17 Verified Badges (4 Epic <1%)',
    'Intigriti    :: @yenuka_2006 — Active Web & API Security Researcher',
    'PortSwigger  :: Deep OWASP Exploitation & Cisco Network Defense',
  ],
  tools: [
    'Security : Burp Suite, OWASP ZAP, Nmap, Wireshark, Nikto, Wazuh, Kali',
    'Stack    : Python, FastAPI, Flask, TypeScript, React, Next.js, Node, PHP',
    'Infra    : Docker, GitHub Actions, Linux, Cloudflare, MySQL, PostgreSQL',
  ],
  help: ['Commands: whoami | domains | labs | tools | clear'],
};

const QUICK_COMMANDS = ['whoami', 'domains', 'labs', 'tools'] as const;

const HIGHLIGHT_METRICS = [
  {
    value: '25+',
    label: 'Web Systems',
    sub: 'eSupport Technology',
    icon: Code2,
    gradient: 'from-cyan-500/20 via-blue-500/15 to-transparent',
    border: 'border-cyan-400/35',
    text: 'text-cyan-300',
  },
  {
    value: '44',
    label: 'Cyber Badges',
    sub: '27 HTB · 17 THM',
    icon: ShieldCheck,
    gradient: 'from-emerald-500/20 via-teal-500/15 to-transparent',
    border: 'border-emerald-400/35',
    text: 'text-emerald-300',
  },
  {
    value: 'BSc',
    label: 'Hons Degree',
    sub: 'Cyber Security · UK',
    icon: GraduationCap,
    gradient: 'from-violet-500/22 via-indigo-500/15 to-transparent',
    border: 'border-violet-400/35',
    text: 'text-violet-300',
  },
  {
    value: 'Lvl 34',
    label: 'HTB Skilled',
    sub: 'Script Kiddie Rank',
    icon: Award,
    gradient: 'from-amber-500/20 via-rose-500/15 to-transparent',
    border: 'border-amber-400/35',
    text: 'text-amber-300',
  },
];

export function SecurityConsoleVisual() {
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      command: 'whoami',
      output: COMMAND_RESPONSES.whoami,
    },
  ]);
  const [input, setInput] = useState('');
  const logContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [history]);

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
    <div className="relative mx-auto w-full max-w-xl">
      {/* Luminous Multi-Color Aurora Halo */}
      <div
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-emerald-500/25 via-cyan-500/20 to-violet-500/30 opacity-80 blur-2xl"
        aria-hidden="true"
      />

      <div className="surface-panel relative overflow-hidden rounded-2xl border border-white/15">
        {/* Vibrant Top Gradient Accent Bar */}
        <div
          className="h-1 w-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-500"
          aria-hidden="true"
        />

        {/* Executive Candidate Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-4">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-emerald-400 via-cyan-400 to-violet-500 p-[2px]">
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  className="h-full w-full rounded-full bg-[#070C1E] object-cover"
                />
              </div>
              <span
                className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-[#0B1126] bg-emerald-400"
                title="Open to Opportunities"
              />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">{PROFILE.name}</p>
              <p className="font-mono text-[11px] text-cyan-300">
                @gunarathnayenuka-coder
              </p>
            </div>
          </div>

          <a
            href="https://app.intigriti.com/profile/yenuka_2006"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20"
          >
            <Briefcase className="h-3 w-3 text-emerald-300" aria-hidden="true" />
            <span>Open to Hiring</span>
            <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
          </a>
        </div>

        {/* Colorful 2x2 Verified Proof Bento Grid */}
        <div className="grid grid-cols-2 gap-3 p-4 sm:p-5">
          {HIGHLIGHT_METRICS.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + idx * 0.06 }}
                className={`rounded-xl border ${metric.border} bg-gradient-to-br ${metric.gradient} p-3.5 transition-transform hover:-translate-y-0.5`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-display text-2xl font-extrabold ${metric.text}`}>
                    {metric.value}
                  </span>
                  <Icon className={`h-4 w-4 ${metric.text} opacity-85`} aria-hidden="true" />
                </div>
                <p className="mt-1 text-xs font-semibold text-white">{metric.label}</p>
                <p className="font-mono text-[10px] text-slate-300/80">{metric.sub}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Compact Interactive Security Console */}
        <div className="border-t border-white/10 bg-[#050816]/90 p-4 sm:px-5 sm:pb-5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-300">
              <TerminalIcon className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>interactive.profile:~$</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-cyan-200"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={logContainerRef}
            className="h-28 overflow-y-auto rounded-xl border border-white/10 bg-[#03050F] p-3 font-mono text-[11.5px] leading-relaxed"
            aria-live="polite"
          >
            {history.length === 0 ? (
              <p className="text-slate-400">
                Cleared. Click a pill above or type &quot;help&quot;.
              </p>
            ) : (
              history.map((entry, idx) => (
                <div key={`${entry.command}-${idx}`} className="mb-2 last:mb-0">
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <span className="text-indigo-400">$</span>
                    <span>{entry.command}</span>
                  </div>
                  <div className="mt-1 space-y-0.5 pl-3 text-[11px] text-slate-200/90">
                    {entry.output.map((line, lineIdx) => (
                      <div key={lineIdx}>{line}</div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleSubmit} className="mt-2.5 flex items-center gap-2">
            <label htmlFor="hero-terminal-input" className="sr-only">
              Run terminal profile command
            </label>
            <div className="flex flex-1 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 focus-within:border-cyan-400/60">
              <span className="font-mono text-xs text-cyan-400">$</span>
              <input
                id="hero-terminal-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Try: domains, labs, tools..."
                autoComplete="off"
                className="w-full bg-transparent font-mono text-xs text-slate-100 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 px-3.5 py-1.5 font-mono text-[11px] font-bold text-slate-950 transition-opacity hover:opacity-90"
            >
              Run
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
