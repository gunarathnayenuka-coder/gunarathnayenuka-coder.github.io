export type ProjectCategory = 'All' | 'Full-Stack' | 'Cybersecurity' | 'Infrastructure';

export type ProjectSchematicType =
  | 'seo-audit'
  | 'lms-platform'
  | 'security-assessment'
  | 'prod-infra'
  | 'security-automation';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  categoryLabel: string;
  status: string;
  description: string;
  contribution: string;
  technologies: string[];
  schematic: ProjectSchematicType;
  imageUrl: string | null;
  githubUrl: string | null;
  liveUrl: string | null;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Cybersecurity',
  'Full-Stack',
  'Infrastructure',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-web-security-scanner',
    number: 'PROJECT 01',
    title: 'AI-Based Web Application Security Scanner',
    category: 'Cybersecurity',
    categoryLabel: 'AI-Powered Application Security',
    status: 'Completed Build',
    description:
      'An AI-powered web application security scanner that automates security testing and risk analysis, generates structured reports with actionable remediation recommendations, and visualizes scan results through an interactive dashboard.',
    contribution:
      'Engineered the Python/Flask scanning pipeline, AI risk-analysis and remediation report generator, and MySQL-backed interactive dashboard.',
    technologies: ['Python', 'Flask', 'MySQL', 'HTML5', 'CSS3', 'AppSec Automation'],
    schematic: 'security-automation',
    imageUrl: './images/cyber-core.jpg',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'technical-seo-audit',
    number: 'PROJECT 02',
    title: 'Automated Technical SEO Audit Platform',
    category: 'Full-Stack',
    categoryLabel: 'Full-Stack & Technical Analysis',
    status: 'Production System',
    description:
      'A website audit and reporting platform focused on real crawl evidence, measurable technical SEO diagnostics, issue prioritization, and structured client reports.',
    contribution:
      'Architected crawl data collection, FastAPI backend endpoints, MySQL storage, technical diagnostics, and client-ready report generation.',
    technologies: ['Python', 'FastAPI', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    schematic: 'seo-audit',
    imageUrl: './images/fullstack-arch.jpg',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'multi-vendor-lms',
    number: 'PROJECT 03',
    title: 'Multi-Vendor LMS Platform',
    category: 'Full-Stack',
    categoryLabel: 'Full-Stack Architecture & CI/CD',
    status: 'Production System',
    description:
      'A multi-vendor learning management platform involving modular full-stack development, relational database modeling with Prisma, role-based access workflows, and CI/CD deployment preparation.',
    contribution:
      'Built React frontend modules and Express/Prisma API integrations while implementing automated release and deployment workflows.',
    technologies: ['React', 'Node.js', 'Express', 'Prisma', 'MySQL', 'CI/CD'],
    schematic: 'lms-platform',
    imageUrl: './images/fullstack-arch.jpg',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'inventory-billing-rbac',
    number: 'PROJECT 04',
    title: 'Inventory & Billing Management System',
    category: 'Full-Stack',
    categoryLabel: 'Enterprise RBAC & Operations',
    status: 'Completed Build',
    description:
      'A complete inventory and billing management system delivering automated invoice generation, stock tracking, and strict role-based access control (RBAC) restricting sensitive operations by user type.',
    contribution:
      'Designed the MySQL relational schema, PHP backend business logic, invoice and stock workflows, and role-based authorization boundaries.',
    technologies: ['PHP', 'JavaScript', 'MySQL', 'RBAC', 'HTML5', 'CSS3'],
    schematic: 'lms-platform',
    imageUrl: './images/fullstack-arch.jpg',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'codealpha-social-platform',
    number: 'PROJECT 05',
    title: 'Social Media Platform (CodeAlpha)',
    category: 'Full-Stack',
    categoryLabel: 'Full-Stack Internship Build',
    status: 'Public Repository',
    description:
      'Full-stack social media web application developed during the CodeAlpha Full Stack Development Internship featuring user authentication, profile management, posts, likes, comments, search, and notifications.',
    contribution:
      'Implemented end-to-end authentication flows, relational SQLite models, interactive feed/profile UI, and backend API routes.',
    technologies: ['Python', 'Flask', 'SQLite', 'HTML5', 'CSS3', 'JavaScript'],
    schematic: 'seo-audit',
    imageUrl: null,
    githubUrl: 'https://github.com/gunarathnayenuka-coder/CodeAlpha_SocialMediaPlatform',
    liveUrl: null,
  },
  {
    id: 'commerce-store',
    number: 'PROJECT 06',
    title: 'E-Commerce Platform & Admin Portal',
    category: 'Full-Stack',
    categoryLabel: 'Secure E-Commerce & Admin',
    status: 'Public Repository',
    description:
      'Responsive e-commerce web application built with secure authentication, user management, catalog checkout workflows, and an administrative dashboard for product and inventory operations.',
    contribution:
      'Built responsive storefront flows, secure authentication/user management, and the admin product & inventory control dashboard.',
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'AppSec'],
    schematic: 'security-assessment',
    imageUrl: null,
    githubUrl: 'https://github.com/gunarathnayenuka-coder/commerce-store',
    liveUrl: null,
  },
  {
    id: 'production-deployment-infra',
    number: 'PROJECT 07',
    title: '25+ Production Deployments & Security Operations',
    category: 'Infrastructure',
    categoryLabel: 'DevOps, Hardening & Bug Bounty',
    status: 'Ongoing · Production & Intigriti',
    description:
      'Hands-on production deployment, Linux hardening, DNS/Cloudflare configuration, GitHub Actions CI/CD, and application security reviews across 25+ commercial web projects (tourism, retail, education, corporate) alongside Intigriti freelance security research.',
    contribution:
      'Managed end-to-end hosting operations, origin hardening, deployment troubleshooting, authorized security reviews, and developer remediation retesting.',
    technologies: ['Linux', 'Cloudflare', 'GitHub Actions', 'Docker', 'cPanel / WHM', 'OWASP'],
    schematic: 'prod-infra',
    imageUrl: './images/cloud-devsecops.jpg',
    githubUrl: 'https://app.intigriti.com/profile/yenuka_2006',
    liveUrl: null,
  },
];
