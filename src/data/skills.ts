export interface ExpertiseDomain {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface TechGroup {
  id: string;
  label: string;
  code: string;
  description: string;
  technologies: string[];
}

export interface DevOpsLayer {
  id: string;
  stage: string;
  title: string;
  summary: string;
  components: string[];
}

export const CYBERSECURITY_EXPERTISE: ExpertiseDomain[] = [
  {
    id: 'appsec',
    code: 'SEC-01',
    title: 'Application Security',
    subtitle: 'Defending web applications and APIs against structural and logic flaws.',
    items: [
      'OWASP Top 10',
      'Web Application Security',
      'API Security',
      'Authentication and Authorization',
      'Security Configuration Reviews',
    ],
  },
  {
    id: 'assessment',
    code: 'SEC-02',
    title: 'Security Assessment',
    subtitle: 'Authorized, evidence-first evaluation from discovery to retest sign-off.',
    items: [
      'Vulnerability Assessment',
      'Security Testing',
      'Risk Identification',
      'Security Documentation',
      'Remediation Verification',
    ],
  },
  {
    id: 'infrastructure',
    code: 'SEC-03',
    title: 'Infrastructure Security',
    subtitle: 'Hardening host environments, network surfaces, and operational visibility.',
    items: [
      'Linux Security',
      'Server Configuration',
      'Network Fundamentals',
      'Server Hardening',
      'Security Monitoring',
    ],
  },
  {
    id: 'tools',
    code: 'SEC-04',
    title: 'Security Tools',
    subtitle: 'Hands-on security tooling applied in authorized testing and defense workflows.',
    items: ['Burp Suite', 'OWASP ZAP', 'Nmap', 'Nikto', 'Wazuh'],
  },
];

export const FULLSTACK_GROUPS: TechGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    code: 'LAYER // 01',
    description: 'Accessible, responsive interfaces engineered with strict typing and clean state.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js'],
  },
  {
    id: 'backend',
    label: 'Backend',
    code: 'LAYER // 02',
    description: 'Structured server architectures, input validation, and resilient REST endpoints.',
    technologies: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'Flask', 'PHP', 'REST APIs'],
  },
  {
    id: 'databases',
    label: 'Databases',
    code: 'LAYER // 03',
    description: 'Relational and document storage designed for data integrity and predictable queries.',
    technologies: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    id: 'devtools',
    label: 'Development Tools',
    code: 'LAYER // 04',
    description: 'Version control, containerization, and reproducible developer workflows.',
    technologies: ['Git', 'GitHub', 'VS Code', 'Docker', 'AI Agents & Automation'],
  },
];

export const DEVOPS_ARCHITECTURE: DevOpsLayer[] = [
  {
    id: 'automation',
    stage: 'NODE 01 // PIPELINE',
    title: 'Source & CI/CD Automation',
    summary: 'Automated build, check, and release workflows engineered for repeatable delivery.',
    components: ['CI/CD Pipelines', 'GitHub Actions', 'Production Deployment'],
  },
  {
    id: 'runtime',
    stage: 'NODE 02 // RUNTIME',
    title: 'Linux & Container Infrastructure',
    summary: 'Consistent runtime packaging, server administration, and diagnostic troubleshooting.',
    components: ['Docker', 'Linux', 'Deployment Troubleshooting'],
  },
  {
    id: 'edge',
    stage: 'NODE 03 // EDGE & HOSTING',
    title: 'Edge Protection, DNS & Hosting',
    summary: 'Domain routing, edge security policies, and managed production hosting layers.',
    components: ['Cloudflare', 'Domain and DNS Configuration', 'cPanel', 'WHM', 'Hosting Infrastructure'],
  },
];
