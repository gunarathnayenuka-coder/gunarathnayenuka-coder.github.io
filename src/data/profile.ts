export interface ContactChannel {
  id: 'email' | 'github' | 'linkedin' | 'whatsapp';
  label: string;
  value: string;
  href: string | null;
  configured: boolean;
  placeholderNote?: string;
}

export interface ExperienceActivity {
  id: string;
  index: string;
  domain: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface VerifiedEmployment {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  linkUrl?: string;
  linkLabel?: string;
}

export interface VerifiedCredential {
  id: string;
  category: 'Certification' | 'Security Training' | 'Technical Course' | 'Education' | 'Workshop';
  title: string;
  issuer: string;
  date?: string;
  detail?: string;
  credentialId?: string;
  credentialUrl?: string;
  certificatePdfUrl?: string;
  badgeImageUrl?: string;
}

export interface ApproachStep {
  number: string;
  phase: string;
  summary: string;
  focusPoints: string[];
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export const PROFILE = {
  monogram: 'YG',
  brandMark: 'YENUKA.DEV',
  name: 'Yenuka Gunarathna',
  degreeBadge: 'BSc (Hons) Cyber Security & Digital Forensics',
  role: 'Cybersecurity Engineer | DevOps & Full-Stack Developer',
  location: 'On-site · Remote · Hybrid',
  avatarUrl: 'https://github.com/gunarathnayenuka-coder.png',
  heroHeadlineLine1: 'SECURING DIGITAL SYSTEMS.',
  heroHeadlineLine2: "ENGINEERING WHAT'S NEXT.",
  heroDescription:
    'Cyber Security, DevOps, and Full-Stack professional with a BSc (Hons) in Cyber Security & Digital Forensics. Experienced across 25+ production web systems and freelance vulnerability research on Intigriti — combining an adversarial mindset with a builder’s discipline.',
  cvUrl: './Yenuka_Gunarathna_CV.pdf' as string | null,
  cvLabel: 'Download CV',

  aboutHeading: 'Beyond Code. Beyond Security.',
  aboutLead:
    'Modern systems fail at the seams — between application logic, API authorization boundaries, and the infrastructure carrying production traffic. With a BSc (Hons) in Cyber Security & Digital Forensics, I close those gaps through disciplined security engineering and hands-on full-stack delivery.',
  aboutSecondary:
    'From developing and deploying 25+ production web applications to conducting authorized web and API vulnerability research on Intigriti (@yenuka_2006), I approach engineering with both an adversarial eye and operational reliability — fixing root causes rather than surface symptoms.',

  aboutPillars: [
    {
      index: '01',
      title: 'Web & API Application Security',
      description:
        'Auditing OWASP Top 10 risk classes, authentication and authorization boundaries (IDOR/BOLA), session integrity, source code security, and configuration hardening.',
    },
    {
      index: '02',
      title: 'Certified Ethical & AppSec Practice',
      description:
        'Cisco Ethical Hacker & Introduction to Cybersecurity Credly credentials alongside Intigriti research (@yenuka_2006) and verified Hack The Box & TryHackMe badges.',
    },
    {
      index: '03',
      title: 'Full-Stack & AI-Assisted Engineering',
      description:
        'Building responsive React/Next.js frontends, Python (FastAPI/Flask), Node.js/Express, and PHP backends backed by MySQL, PostgreSQL, MongoDB, and AI agent workflows.',
    },
    {
      index: '04',
      title: 'DevOps, Linux & Production Hardening',
      description:
        'Managing Linux administration and hardening, Docker, GitHub Actions CI/CD pipelines, Cloudflare and DNS security, and cPanel/WHM production rollouts.',
    },
  ],

  contacts: [
    {
      id: 'email',
      label: 'Email',
      value: 'gunarathnayenuka@gmail.com',
      href: 'mailto:gunarathnayenuka@gmail.com',
      configured: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/yenuka-gunarathna-a97998360',
      href: 'https://www.linkedin.com/in/yenuka-gunarathna-a97998360/',
      configured: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/gunarathnayenuka-coder',
      href: 'https://github.com/gunarathnayenuka-coder',
      configured: true,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp / Phone',
      value: '+94 70 101 3834',
      href: 'https://wa.me/94701013834',
      configured: true,
    },
  ] as ContactChannel[],

  verifiedEmployment: [
    {
      id: 'enterprise-web-sec',
      role: 'Cyber Security, DevOps & Full-Stack Developer',
      organization: 'Production Web & Security Engineering',
      period: 'September 2026 – Present',
      location: 'Sri Lanka',
      summary:
        'Developing, securing, and deploying full-stack web applications across 25+ client and internal platforms spanning education, tourism, retail, healthcare, and corporate operations.',
      highlights: [
        'Build and maintain 25+ full-stack web applications including a Multi-Vendor LMS, Inventory Management Admin Portal, SEO Audit Tool, and commercial client portals.',
        'Manage DevOps workflows supporting production deployments, Cloudflare/DNS configuration, Linux/cPanel hosting, and runtime troubleshooting.',
        'Embed application security practices and hardening checks directly into systems being developed and shipped.',
      ],
    },
    {
      id: 'intigriti-researcher',
      role: 'Security Researcher (Freelance)',
      organization: 'Intigriti',
      period: 'September 2026 – Present',
      location: 'Remote',
      summary:
        'Conducting authorized web application security, API security, source code review, and network/infrastructure security research under responsible vulnerability disclosure programs.',
      highlights: [
        'Focus on OWASP Top 10 risk classes, access control testing (IDOR/BOLA), authentication/session analysis, and business-logic flaws.',
        'Practice strictly authorized testing with minimal, non-destructive proof-of-concept reporting and actionable remediation notes.',
      ],
      linkUrl: 'https://app.intigriti.com/profile/yenuka_2006',
      linkLabel: 'View Intigriti Profile (@yenuka_2006)',
    },
    {
      id: 'modern-mark',
      role: 'Operations Officer (Executive Grade 4)',
      organization: 'Modern Mark Development (Pvt) Ltd',
      period: 'Executive Operations',
      location: 'Sri Lanka',
      summary:
        'Coordinated daily operational execution, accurate reporting, structured records management, and cross-functional workflow improvements.',
      highlights: [
        'Maintained accurate operational reports, structured records, and compliance documentation.',
        'Collaborated across teams to streamline workflow efficiency and execution reliability.',
      ],
    },
  ] as VerifiedEmployment[],

  engineeringActivities: [
    {
      id: 'software-dev',
      index: '01',
      domain: 'Full-Stack',
      title: 'Full-Stack Web & API Architecture',
      summary:
        'Delivering production web apps across 25+ projects using React, Next.js, TypeScript, Python (FastAPI/Flask), Node.js/Express, PHP, and SQL/NoSQL databases.',
      deliverables: ['Multi-Vendor LMS', 'Inventory & Billing RBAC', 'SEO Audit Engine'],
    },
    {
      id: 'security-remediation',
      index: '02',
      domain: 'AppSec',
      title: 'Security Assessment, Source Review & Remediation',
      summary:
        'Executing authorized web and API reviews, developing AI-assisted scanning workflows, documenting reproducible findings, and verifying root-cause fixes.',
      deliverables: ['OWASP & API Reviews', 'Source Code Audits', 'Retest Verification'],
    },
    {
      id: 'deployment-cicd',
      index: '03',
      domain: 'DevOps',
      title: 'CI/CD Pipelines & Production Hardening',
      summary:
        'Automating builds with GitHub Actions and Docker, hardening Linux/cPanel/WHM environments, and configuring Cloudflare/DNS protections.',
      deliverables: ['GitHub Actions CI/CD', 'Cloudflare & DNS Security', 'Linux Server Hardening'],
    },
  ] as ExperienceActivity[],

  securityApproachHeading: 'Security Is a Continuous Engineering Process.',
  securityApproachSteps: [
    {
      number: '01',
      phase: 'DISCOVER',
      summary: 'Understand the application, architecture, assets, and requirements.',
      focusPoints: ['Attack surface & route mapping', 'Roles & trust boundaries', 'Tech stack & hosting context'],
    },
    {
      number: '02',
      phase: 'ASSESS',
      summary: 'Conduct authorized security reviews and identify potential weaknesses.',
      focusPoints: ['AuthN / AuthZ & API testing', 'OWASP Top 10 & source code review', 'Reproducible proof of impact'],
    },
    {
      number: '03',
      phase: 'REMEDIATE',
      summary: 'Prioritize risks and implement practical security improvements.',
      focusPoints: ['Root-cause code hardening', 'Server & header configuration', 'Developer-ready fix guidance'],
    },
    {
      number: '04',
      phase: 'VERIFY',
      summary: 'Retest fixes, validate results, and document findings.',
      focusPoints: ['Regression-safe validation', 'Closure evidence & reporting', 'Continuous security posture'],
    },
  ] as ApproachStep[],

  credentialCategories: [
    'Certification',
    'Education',
    'Security Training',
    'Workshops & Leadership',
  ] as const,

  verifiedCredentials: [
    {
      id: 'cisco-ethical-hacker',
      category: 'Certification',
      title: 'Ethical Hacker — Cisco Networking Academy',
      issuer: 'Cisco · Verified via Credly',
      date: 'Issued Dec 22, 2026',
      detail:
        'Methodological penetration testing, information gathering, vulnerability scanning, wired/wireless/web/cloud/IoT exploitation, post-exploitation, and pentest reporting.',
      credentialId: '577b93d4-75cc-4bd9-99e1-b581123b52fc',
      credentialUrl: 'https://www.credly.com/badges/577b93d4-75cc-4bd9-99e1-b581123b52fc/public_url',
      certificatePdfUrl: './certificates/Cisco_Ethical_Hacker_Certificate.pdf',
      badgeImageUrl: 'https://images.credly.com/size/680x680/images/242902b5-f527-42ad-865e-977c9e1b5b58/image.png',
    },
    {
      id: 'cisco-intro-cybersecurity',
      category: 'Certification',
      title: 'Introduction to Cybersecurity — Cisco Networking Academy',
      issuer: 'Cisco · Verified via Credly',
      date: 'Issued Dec 22, 2026',
      detail:
        'Cybersecurity fundamentals, threat actors, attack concepts, organizational data defense, network safeguards, and security engineering practices.',
      credentialId: '9cee3ed2-a91a-414e-ab26-c7f223da858f',
      credentialUrl: 'https://www.credly.com/badges/9cee3ed2-a91a-414e-ab26-c7f223da858f/public_url',
      certificatePdfUrl: './certificates/Cisco_Introduction_to_Cybersecurity_Certificate.pdf',
      badgeImageUrl: 'https://images.credly.com/size/680x680/images/af8c6b4e-fc31-47c4-8dcb-eb7a2065dc5b/I2CS__1_.png',
    },
    {
      id: 'bsc-kingston',
      category: 'Education',
      title: 'BSc (Hons) Cyber Security & Digital Forensics',
      issuer: 'Kingston University',
      date: '2026',
      detail: 'Honours undergraduate degree specializing in cybersecurity engineering, offensive/defensive security, and digital forensics.',
    },
    {
      id: 'hnd-esoft',
      category: 'Education',
      title: 'Pearson BTEC Level 5 HND in Computing',
      issuer: 'Esoft Metro College',
      date: 'Completed',
      detail: 'Higher National Diploma covering software engineering, networking, database systems, and computing security fundamentals.',
    },
    {
      id: 'ditec-esoft',
      category: 'Education',
      title: 'Diploma in Information Technology (DITEC)',
      issuer: 'Esoft Metro College',
      date: 'Completed',
      detail: 'Foundational IT diploma alongside Diploma in English and Level 3 Diploma in Management at Esoft Metro College.',
    },
    {
      id: 'htb-training',
      category: 'Security Training',
      title: 'Hack The Box — Script Kiddie (Lvl 34 Skilled · 27 Badges)',
      issuer: 'Hack The Box Labs & Academy (@Yenuka111)',
      date: 'Active · Verified',
      detail: '25 Active Labs challenges, 5 DFIR Sherlocks, and 20 Academy badges (MITRE ATT&CK, Kill Chain, Bug Bounty, Android Forensics, Bash).',
      credentialUrl: 'https://profile.hackthebox.com/profile/01a0cc21-2268-739f-9a96-1f65345930ca',
    },
    {
      id: 'thm-training',
      category: 'Security Training',
      title: 'TryHackMe — 17 Verified Badges (4 Epic <1% · 12 Rare)',
      issuer: 'TryHackMe (@gunarathnayenuka)',
      date: 'Active · Verified',
      detail: 'Hands-on red & blue team labs covering SOC Level-Up, Adversarial Defence, IaC Security, Log Analysis, Snort IDS, OSINT, and HTTP.',
      credentialUrl: 'https://tryhackme.com/p/gunarathnayenuka',
    },
    {
      id: 'future-itis',
      category: 'Workshop',
      title: 'Future ITIS Project — IT Awareness & Student Mentorship',
      issuer: 'Esoft Metro College',
      date: 'Community Leadership',
      detail: 'Led IT awareness sessions and guided Advanced Level students in practical technology learning.',
    },
  ] as VerifiedCredential[],
};
