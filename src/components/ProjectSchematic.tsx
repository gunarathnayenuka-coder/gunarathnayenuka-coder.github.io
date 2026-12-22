import type { ProjectSchematicType } from '../data/projects';

interface ProjectSchematicProps {
  type: ProjectSchematicType;
  title: string;
}

const PALETTES: Record<
  ProjectSchematicType,
  { bgFrom: string; bgTo: string; accent1: string; accent2: string; accent3: string; label: string }
> = {
  'security-automation': {
    bgFrom: '#130D2E',
    bgTo: '#071B26',
    accent1: '#A855F7',
    accent2: '#22D3EE',
    accent3: '#10B981',
    label: 'AI SECURITY SCANNER ENGINE',
  },
  'seo-audit': {
    bgFrom: '#081B2C',
    bgTo: '#0D1230',
    accent1: '#06B6D4',
    accent2: '#6366F1',
    accent3: '#34D399',
    label: 'CRAWL & DIAGNOSTICS ENGINE',
  },
  'lms-platform': {
    bgFrom: '#0A1C2A',
    bgTo: '#161133',
    accent1: '#3B82F6',
    accent2: '#8B5CF6',
    accent3: '#10B981',
    label: 'MULTI-VENDOR PLATFORM CORE',
  },
  'security-assessment': {
    bgFrom: '#071F20',
    bgTo: '#11132E',
    accent1: '#10B981',
    accent2: '#22D3EE',
    accent3: '#F59E0B',
    label: 'APPSEC & E-COMMERCE ARCHITECTURE',
  },
  'prod-infra': {
    bgFrom: '#1B1028',
    bgTo: '#071928',
    accent1: '#F43F5E',
    accent2: '#F59E0B',
    accent3: '#22D3EE',
    label: 'CLOUDFLARE · LINUX · CI/CD OPS',
  },
};

export function ProjectSchematic({ type, title }: ProjectSchematicProps) {
  const palette = PALETTES[type];
  const gradId = `grad-${type}`;

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${palette.bgFrom} 0%, ${palette.bgTo} 100%)`,
      }}
    >
      <div className="bg-cyber-dots pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

      <svg
        viewBox="0 0 480 280"
        className="relative h-full w-full"
        role="img"
        aria-label={`${title} modern interface schematic`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.accent1} />
            <stop offset="55%" stopColor={palette.accent2} />
            <stop offset="100%" stopColor={palette.accent3} />
          </linearGradient>
        </defs>

        {/* Ambient Glow Orbs */}
        <circle cx="95" cy="70" r="78" fill={palette.accent1} fillOpacity="0.18" />
        <circle cx="390" cy="210" r="85" fill={palette.accent2} fillOpacity="0.16" />

        {/* Modern Glass Browser Frame */}
        <rect
          x="22"
          y="20"
          width="436"
          height="240"
          rx="12"
          fill="#070C1C"
          fillOpacity="0.92"
          stroke={palette.accent2}
          strokeOpacity="0.38"
          strokeWidth="1.4"
        />
        <rect x="22" y="20" width="436" height="4" rx="2" fill={`url(#${gradId})`} />

        {/* Window Dots + Header */}
        <circle cx="40" cy="40" r="4" fill="#F43F5E" />
        <circle cx="54" cy="40" r="4" fill="#F59E0B" />
        <circle cx="68" cy="40" r="4" fill="#10B981" />
        <text
          x="88"
          y="44"
          fill="#CBD5E1"
          fontSize="9.5"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          {palette.label}
        </text>
        <line x1="22" y1="56" x2="458" y2="56" stroke="#1E293B" strokeWidth="1" />

        {/* Dashboard Visual Body */}
        {/* Left Metric Column */}
        <rect
          x="38"
          y="72"
          width="136"
          height="78"
          rx="8"
          fill={palette.accent1}
          fillOpacity="0.14"
          stroke={palette.accent1}
          strokeOpacity="0.45"
        />
        <rect x="52" y="88" width="66" height="7" rx="3.5" fill={palette.accent1} />
        <rect x="52" y="106" width="102" height="10" rx="4" fill="#F8FAFC" fillOpacity="0.85" />
        <rect x="52" y="126" width="84" height="6" rx="3" fill="#94A3B8" fillOpacity="0.55" />

        <rect
          x="38"
          y="162"
          width="136"
          height="80"
          rx="8"
          fill={palette.accent3}
          fillOpacity="0.12"
          stroke={palette.accent3}
          strokeOpacity="0.42"
        />
        <rect x="52" y="178" width="76" height="7" rx="3.5" fill={palette.accent3} />
        <rect x="52" y="196" width="96" height="10" rx="4" fill="#F8FAFC" fillOpacity="0.8" />
        <rect x="52" y="216" width="72" height="6" rx="3" fill="#94A3B8" fillOpacity="0.55" />

        {/* Right Analytics / Architecture Panel */}
        <rect
          x="188"
          y="72"
          width="254"
          height="104"
          rx="8"
          fill="#0B132B"
          stroke="#334155"
          strokeOpacity="0.7"
        />
        <path
          d="M 206 150 Q 246 112 284 128 T 356 96 T 426 88"
          stroke={`url(#${gradId})`}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="284" cy="128" r="4.5" fill={palette.accent1} />
        <circle cx="356" cy="96" r="4.5" fill={palette.accent2} />
        <circle cx="426" cy="88" r="5" fill={palette.accent3} />

        {/* Bottom Interactive Status Row */}
        <rect
          x="188"
          y="188"
          width="120"
          height="54"
          rx="8"
          fill={palette.accent2}
          fillOpacity="0.14"
          stroke={palette.accent2}
          strokeOpacity="0.4"
        />
        <rect x="202" y="204" width="68" height="7" rx="3.5" fill={palette.accent2} />
        <rect x="202" y="220" width="90" height="6" rx="3" fill="#E2E8F0" fillOpacity="0.7" />

        <rect
          x="322"
          y="188"
          width="120"
          height="54"
          rx="8"
          fill="#0F172A"
          stroke={palette.accent1}
          strokeOpacity="0.35"
        />
        <rect x="336" y="204" width="74" height="7" rx="3.5" fill={palette.accent1} />
        <rect x="336" y="220" width="84" height="6" rx="3" fill="#E2E8F0" fillOpacity="0.7" />
      </svg>
    </div>
  );
}
