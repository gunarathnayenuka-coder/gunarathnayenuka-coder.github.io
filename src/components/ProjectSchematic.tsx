import type { ProjectSchematicType } from '../data/projects';

interface ProjectSchematicProps {
  type: ProjectSchematicType;
  title: string;
}

export function ProjectSchematic({ type, title }: ProjectSchematicProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#060B14]">
      <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <svg
        viewBox="0 0 480 260"
        className="relative h-full w-full"
        role="img"
        aria-label={`${title} architectural preview placeholder`}
      >
        {/* Subtle window chrome */}
        <rect x="20" y="18" width="440" height="224" rx="8" fill="#09101E" stroke="#1E293B" strokeWidth="1.2" />
        <line x1="20" y1="44" x2="460" y2="44" stroke="#1E293B" strokeWidth="1" />
        <circle cx="36" cy="31" r="3" fill="#334155" />
        <circle cx="48" cy="31" r="3" fill="#334155" />
        <circle cx="60" cy="31" r="3" fill="#10B981" fillOpacity="0.8" />

        {type === 'seo-audit' && (
          <>
            <text x="78" y="34" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono, monospace">
              crawler.pipeline :: technical-audit-report
            </text>
            <rect x="38" y="60" width="128" height="162" rx="6" fill="#060B15" stroke="#1E293B" />
            <rect x="50" y="74" width="84" height="8" rx="2" fill="#10B981" fillOpacity="0.45" />
            <rect x="50" y="92" width="102" height="6" rx="2" fill="#1E293B" />
            <rect x="50" y="106" width="90" height="6" rx="2" fill="#1E293B" />
            <rect x="50" y="128" width="102" height="32" rx="4" fill="#0C1728" stroke="#10B981" strokeOpacity="0.35" />
            <text x="60" y="147" fill="#6EE7B7" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              CRAWL EVIDENCE
            </text>
            <rect x="50" y="172" width="102" height="32" rx="4" fill="#0C1728" stroke="#22D3EE" strokeOpacity="0.3" />
            <text x="60" y="191" fill="#67E8F9" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              CLIENT REPORT
            </text>

            <rect x="182" y="60" width="260" height="74" rx="6" fill="#060B15" stroke="#1E293B" />
            <path d="M 198 116 L 238 98 L 280 105 L 326 80 L 372 88 L 424 72" stroke="#10B981" strokeWidth="2" fill="none" />
            <circle cx="326" cy="80" r="3.5" fill="#34D399" />
            <circle cx="424" cy="72" r="3.5" fill="#22D3EE" />

            <rect x="182" y="148" width="124" height="74" rx="6" fill="#060B15" stroke="#1E293B" />
            <text x="196" y="172" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              FASTAPI ENGINE
            </text>
            <rect x="196" y="184" width="92" height="6" rx="2" fill="#10B981" fillOpacity="0.35" />
            <rect x="196" y="198" width="68" height="6" rx="2" fill="#334155" />

            <rect x="318" y="148" width="124" height="74" rx="6" fill="#060B15" stroke="#1E293B" />
            <text x="332" y="172" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              MYSQL STORAGE
            </text>
            <rect x="332" y="184" width="88" height="6" rx="2" fill="#22D3EE" fillOpacity="0.35" />
            <rect x="332" y="198" width="72" height="6" rx="2" fill="#334155" />
          </>
        )}

        {type === 'lms-platform' && (
          <>
            <text x="78" y="34" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono, monospace">
              multi-vendor-lms :: fullstack-cicd-topology
            </text>
            {[
              { x: 42, label: 'REACT CLIENT', sub: 'Multi-Vendor UI', accent: '#22D3EE' },
              { x: 180, label: 'NODE + EXPRESS', sub: 'REST & AuthZ', accent: '#10B981' },
              { x: 318, label: 'PRISMA + MYSQL', sub: 'Relational Core', accent: '#34D399' },
            ].map((node) => (
              <g key={node.label}>
                <rect x={node.x} y="74" width="120" height="72" rx="6" fill="#060B15" stroke={node.accent} strokeOpacity="0.45" />
                <text x={node.x + 60} y="104" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                  {node.label}
                </text>
                <text x={node.x + 60} y="122" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  {node.sub}
                </text>
              </g>
            ))}
            <line x1="162" y1="110" x2="180" y2="110" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="300" y1="110" x2="318" y2="110" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />

            <rect x="42" y="168" width="396" height="50" rx="6" fill="#060B15" stroke="#1E293B" />
            <text x="58" y="190" fill="#6EE7B7" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              CI/CD DEPLOYMENT PIPELINE
            </text>
            <text x="58" y="206" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Build Verification  -&gt;  Schema Migration Prep  -&gt;  Controlled Rollout
            </text>
          </>
        )}

        {type === 'security-assessment' && (
          <>
            <text x="78" y="34" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono, monospace">
              appsec.workflow :: assess-remediate-verify
            </text>
            <path
              d="M 110 74 L 154 90 V 126 C 154 152 135 171 110 180 C 85 171 66 152 66 126 V 90 L 110 74 Z"
              fill="#0A1424"
              stroke="#10B981"
              strokeWidth="1.6"
            />
            <text x="110" y="124" textAnchor="middle" fill="#ECFDF5" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              OWASP
            </text>
            <text x="110" y="140" textAnchor="middle" fill="#6EE7B7" fontSize="8" fontFamily="JetBrains Mono, monospace">
              AUDIT
            </text>

            {[
              { y: 68, step: '01', text: 'Authorized Risk Identification & PoC' },
              { y: 108, step: '02', text: 'Developer Code Remediation Guidance' },
              { y: 148, step: '03', text: 'Configuration Hardening & Controls' },
              { y: 188, step: '04', text: 'Verification Retest & Closure Notes' },
            ].map((row) => (
              <g key={row.step}>
                <rect x="184" y={row.y} width="254" height="30" rx="5" fill="#060B15" stroke="#1E293B" />
                <text x="198" y={row.y + 18} fill="#10B981" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {row.step}
                </text>
                <text x="220" y={row.y + 18} fill="#CBD5E1" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  {row.text}
                </text>
              </g>
            ))}
          </>
        )}

        {type === 'prod-infra' && (
          <>
            <text x="78" y="34" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono, monospace">
              infra.ops :: dns-cloudflare-linux-cicd
            </text>
            <rect x="40" y="68" width="182" height="64" rx="6" fill="#060B15" stroke="#22D3EE" strokeOpacity="0.4" />
            <text x="56" y="94" fill="#67E8F9" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              CLOUDFLARE &amp; DNS
            </text>
            <text x="56" y="112" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Records / TLS / Edge Rules
            </text>

            <rect x="258" y="68" width="182" height="64" rx="6" fill="#060B15" stroke="#10B981" strokeOpacity="0.4" />
            <text x="274" y="94" fill="#6EE7B7" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              GITHUB ACTIONS CI/CD
            </text>
            <text x="274" y="112" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Automated Build &amp; Deploy
            </text>

            <line x1="222" y1="100" x2="258" y2="100" stroke="#10B981" strokeDasharray="3 3" strokeWidth="1.5" />

            <rect x="40" y="152" width="400" height="68" rx="6" fill="#060B15" stroke="#1E293B" />
            <text x="56" y="178" fill="#E2E8F0" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              LINUX HOSTING &amp; CPANEL / WHM OPERATIONS
            </text>
            <text x="56" y="198" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Production Rollouts  //  Server Config  //  Deployment Troubleshooting
            </text>
          </>
        )}

        {type === 'security-automation' && (
          <>
            <text x="78" y="34" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono, monospace">
              sec.automation :: monitoring-roadmap
            </text>
            <rect x="40" y="66" width="400" height="154" rx="6" fill="#060B15" stroke="#1E293B" />
            <text x="58" y="92" fill="#10B981" fontSize="9" fontFamily="JetBrains Mono, monospace">
              $ init security-engineering-workspace
            </text>
            <text x="58" y="114" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              [+] Module 01: Repeatable Security Verification Scripts
            </text>
            <text x="58" y="134" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              [+] Module 02: Host &amp; Service Visibility Concepts (Wazuh)
            </text>
            <text x="58" y="154" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              [+] Module 03: Structured Alert Triage &amp; Reporting Templates
            </text>
            <rect x="58" y="176" width="210" height="24" rx="4" fill="#0B1829" stroke="#10B981" strokeOpacity="0.4" />
            <text x="70" y="191" fill="#6EE7B7" fontSize="8" fontFamily="JetBrains Mono, monospace">
              SHOWCASE SLOT // CONFIGURABLE
            </text>
          </>
        )}
      </svg>

      {/* Transparent configurable placeholder badge */}
      <div className="pointer-events-none absolute right-3 bottom-3 rounded border border-slate-700/80 bg-[#05080F]/90 px-2.5 py-1 font-mono text-[10px] text-slate-400">
        Architecture Preview · Image Configurable
      </div>
    </div>
  );
}
