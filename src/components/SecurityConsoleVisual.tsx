import { motion } from 'framer-motion';
import { Lock, Server, ShieldCheck, Terminal as TerminalIcon } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';

interface TerminalEntry {
  command: string;
  output: string[];
}

const COMMAND_RESPONSES: Record<string, string[]> = {
  whoami: [
    'Yenuka Gunarathna — Sri Lanka',
    'Role: Cybersecurity Engineer | Full-Stack Developer | DevOps Engineer',
    'Focus: Web & API Security, Resilient Full-Stack Systems, Hardened Infrastructure',
  ],
  domains: [
    '[01] Application Security  -> OWASP Top 10, AuthN/AuthZ, API Security',
    '[02] Security Assessment   -> Authorized Reviews, Risk Analysis, Retesting',
    '[03] Infrastructure Sec    -> Linux Hardening, Networking, Monitoring',
    '[04] Full-Stack & DevOps   -> React/TS, Node/FastAPI, Docker, CI/CD, DNS',
  ],
  methodology: [
    '01 DISCOVER   :: Map architecture, assets, roles & trust boundaries',
    '02 ASSESS     :: Conduct authorized reviews & isolate root causes',
    '03 REMEDIATE  :: Prioritize risk & implement practical code/config fixes',
    '04 VERIFY     :: Retest fixes, validate posture & document evidence',
  ],
  labs: [
    'Hack The Box :: @Yenuka111 — Script Kiddie (Lvl 34 · 27 Verified Badges)',
    'TryHackMe    :: @gunarathnayenuka — 17 Verified Badges (4 Epic <1%)',
    'Intigriti    :: Authorized Bug Bounty & Responsible Disclosure',
    'PortSwigger  :: Deep Web AppSec, OWASP & Cisco Network Defense',
  ],
  tools: [
    'Security : Burp Suite, OWASP ZAP, Nmap, Nikto, Wireshark, Wazuh',
    'Stack    : TypeScript, React, Next.js, Node.js, Python, FastAPI, SQL',
    'DevOps   : Docker, GitHub Actions, Linux, Cloudflare, cPanel/WHM',
  ],
  help: [
    'Available commands: whoami | domains | labs | methodology | tools | clear',
  ],
};

const QUICK_COMMANDS = ['whoami', 'domains', 'labs', 'tools'] as const;

export function SecurityConsoleVisual() {
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      command: 'whoami',
      output: COMMAND_RESPONSES.whoami,
    },
  ]);
  const [input, setInput] = useState('');
  const [activeNode, setActiveNode] = useState<'edge' | 'appsec' | 'runtime'>('appsec');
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
      `Command not recognized: "${cmd}". Type "help" for available commands.`,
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
      {/* Subtle architectural corner frame */}
      <div
        className="pointer-events-none absolute -inset-3 rounded-xl border border-emerald-500/15 bg-gradient-to-br from-emerald-500/[0.04] via-transparent to-cyan-500/[0.04]"
        aria-hidden="true"
      />

      <div className="surface-panel relative overflow-hidden rounded-xl shadow-[0_28px_70px_-24px_rgba(0,0,0,0.9)]">
        {/* Top Console Bar */}
        <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#070C16]/90 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
            <span className="ml-2 font-mono text-[11px] tracking-wider text-slate-400">
              architecture.model // interactive-console
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] tracking-widest uppercase text-emerald-300">
            <Lock className="h-3 w-3" aria-hidden="true" />
            Defense-in-Depth
          </span>
        </div>

        {/* Defense-in-Depth Architecture Visualization */}
        <div className="relative border-b border-slate-800/80 bg-[#060B14] px-4 py-5 sm:px-6">
          <div className="bg-cyber-dots pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

          <div className="relative">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-slate-400">
                Security Engineering Topology
              </span>
              <span className="font-mono text-[10px] text-cyan-300/80">
                REFERENCE ARCHITECTURE
              </span>
            </div>

            {/* Interactive SVG Network & Shield Schematic */}
            <svg
              viewBox="0 0 520 185"
              className="h-auto w-full"
              role="img"
              aria-label="Defense-in-depth security engineering topology connecting Edge DNS, Application Security Boundary, and Hardened Linux Runtime"
            >
              <defs>
                <linearGradient id="lineGradEmerald" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#10B981" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#34D399" stopOpacity="0.3" />
                </linearGradient>
                <radialGradient id="shieldCoreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Connecting lines */}
              <path
                d="M 102 92 L 210 92"
                stroke="url(#lineGradEmerald)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                fill="none"
              />
              <path
                d="M 310 92 L 418 92"
                stroke="url(#lineGradEmerald)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                fill="none"
              />
              <path
                d="M 102 92 C 155 34, 365 34, 418 92"
                stroke="#334155"
                strokeWidth="1"
                fill="none"
              />
              <path
                d="M 102 92 C 155 152, 365 152, 418 92"
                stroke="#334155"
                strokeWidth="1"
                fill="none"
              />

              {/* Subtle moving data points */}
              <motion.circle
                r="3"
                fill="#34D399"
                initial={{ cx: 106, cy: 92, opacity: 0.2 }}
                animate={{ cx: [106, 206], opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                r="3"
                fill="#22D3EE"
                initial={{ cx: 314, cy: 92, opacity: 0.2 }}
                animate={{ cx: [314, 414], opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 2.6, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Central Shield Core */}
              <circle cx="260" cy="92" r="56" fill="url(#shieldCoreGlow)" />
              <motion.circle
                cx="260"
                cy="92"
                r="44"
                fill="none"
                stroke="#10B981"
                strokeOpacity="0.26"
                strokeWidth="1"
                strokeDasharray="6 6"
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '260px', originY: '92px' }}
              />
              <path
                d="M260 54 L292 67 V93 C292 112 278 126 260 132 C242 126 228 112 228 93 V67 L260 54 Z"
                fill="#0A1424"
                stroke={activeNode === 'appsec' ? '#34D399' : '#10B981'}
                strokeWidth={activeNode === 'appsec' ? '2' : '1.4'}
              />
              <text
                x="260"
                y="88"
                textAnchor="middle"
                fill="#ECFDF5"
                fontSize="10"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                APPSEC
              </text>
              <text
                x="260"
                y="104"
                textAnchor="middle"
                fill="#6EE7B7"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                OWASP / API
              </text>

              {/* Left Node: Edge / DNS */}
              <g
                onClick={() => setActiveNode('edge')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActiveNode('edge')}
              >
                <rect
                  x="16"
                  y="62"
                  width="88"
                  height="60"
                  rx="8"
                  fill="#0A111F"
                  stroke={activeNode === 'edge' ? '#22D3EE' : '#1E293B'}
                  strokeWidth="1.5"
                />
                <text
                  x="60"
                  y="87"
                  textAnchor="middle"
                  fill="#E2E8F0"
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  EDGE &amp; DNS
                </text>
                <text
                  x="60"
                  y="104"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Cloudflare / TLS
                </text>
              </g>

              {/* Right Node: Hardened Runtime */}
              <g
                onClick={() => setActiveNode('runtime')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActiveNode('runtime')}
              >
                <rect
                  x="416"
                  y="62"
                  width="88"
                  height="60"
                  rx="8"
                  fill="#0A111F"
                  stroke={activeNode === 'runtime' ? '#34D399' : '#1E293B'}
                  strokeWidth="1.5"
                />
                <text
                  x="460"
                  y="87"
                  textAnchor="middle"
                  fill="#E2E8F0"
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  INFRA OPS
                </text>
                <text
                  x="460"
                  y="104"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Linux / CI-CD
                </text>
              </g>

              {/* Top & Bottom architectural labels */}
              <text
                x="260"
                y="24"
                textAnchor="middle"
                fill="#64748B"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                AUTHORIZED ASSESSMENT &amp; THREAT MODELING
              </text>
              <text
                x="260"
                y="170"
                textAnchor="middle"
                fill="#64748B"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                REMEDIATION &amp; POST-PATCH VERIFICATION
              </text>
            </svg>

            {/* Interactive Layer Selector Strip */}
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                { id: 'edge' as const, label: 'Edge & DNS', icon: Server, detail: 'DNS, TLS, Cloudflare' },
                { id: 'appsec' as const, label: 'AppSec Core', icon: ShieldCheck, detail: 'AuthZ, APIs, OWASP' },
                { id: 'runtime' as const, label: 'Hardened Host', icon: Lock, detail: 'Linux, Docker, CI/CD' },
              ].map((item) => {
                const Icon = item.icon;
                const selected = activeNode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveNode(item.id)}
                    className={`rounded-md border px-2.5 py-2 text-left transition-colors ${
                      selected
                        ? 'border-emerald-500/45 bg-emerald-500/10'
                        : 'border-slate-800/80 bg-slate-900/40 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Icon
                        className={`h-3.5 w-3.5 ${selected ? 'text-emerald-400' : 'text-slate-500'}`}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[10px] font-semibold text-slate-200">
                        {item.label}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate font-mono text-[9.5px] text-slate-400">
                      {item.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Engineer Terminal */}
        <div className="bg-[#050911] p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
              <TerminalIcon className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>yenuka@sec-eng:~</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="rounded border border-slate-800 bg-slate-900/80 px-2 py-0.5 font-mono text-[10px] text-slate-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={logContainerRef}
            className="h-40 overflow-y-auto rounded-md border border-slate-800/80 bg-[#03060C] p-3 font-mono text-xs leading-relaxed"
            aria-live="polite"
          >
            {history.length === 0 ? (
              <p className="text-slate-500">
                Console cleared. Click a command above or type &quot;help&quot;.
              </p>
            ) : (
              history.map((entry, idx) => (
                <div key={`${entry.command}-${idx}`} className="mb-2.5 last:mb-0">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <span className="text-slate-600">$</span>
                    <span>{entry.command}</span>
                  </div>
                  <div className="mt-1 space-y-0.5 pl-4 text-[11px] text-slate-300">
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
            <div className="flex flex-1 items-center gap-2 rounded-md border border-slate-800 bg-[#080E1B] px-3 py-1.5 focus-within:border-emerald-500/50">
              <span className="font-mono text-xs text-emerald-400">$</span>
              <input
                id="hero-terminal-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Run: domains, tools, help..."
                autoComplete="off"
                className="w-full bg-transparent font-mono text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20"
            >
              Run
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
