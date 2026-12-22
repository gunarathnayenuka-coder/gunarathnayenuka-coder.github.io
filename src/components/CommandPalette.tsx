import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Layers,
  Mail,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { PROFILE } from '../data/profile';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface ActionItem {
  id: string;
  label: string;
  subtitle: string;
  category: string;
  icon: typeof Search;
  onSelect: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const jumpTo = useCallback(
    (id: string) => {
      onClose();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
    [onClose]
  );

  const actions: ActionItem[] = useMemo(
    () => [
      {
        id: 'download-cv',
        label: 'Download Full CV (PDF)',
        subtitle: 'Get Yenuka Gunarathna’s latest curriculum vitae',
        category: 'Action',
        icon: Download,
        onSelect: () => {
          if (PROFILE.cvUrl) {
            const a = document.createElement('a');
            a.href = PROFILE.cvUrl;
            a.download = 'Yenuka_Gunarathna_CV.pdf';
            a.click();
          }
          onClose();
        },
      },
      {
        id: 'copy-email',
        label: copied ? 'Email Copied!' : 'Copy Direct Email (gunarathnayenuka@gmail.com)',
        subtitle: 'Copy email to clipboard for instant outreach',
        category: 'Action',
        icon: Copy,
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText('gunarathnayenuka@gmail.com');
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              onClose();
            }, 700);
          } catch {
            onClose();
          }
        },
      },
      {
        id: 'badge-vault',
        label: 'Inspect Earned Security Badge Vault',
        subtitle: 'Official Hack The Box & TryHackMe verified icons',
        category: 'Section',
        icon: Award,
        onSelect: () => jumpTo('certifications'),
      },
      {
        id: 'featured-projects',
        label: 'Explore Featured Security & Full-Stack Projects',
        subtitle: 'AI Web Security Scanner, Multi-Vendor LMS, SEO Engine & RBAC',
        category: 'Section',
        icon: Layers,
        onSelect: () => jumpTo('projects'),
      },
      {
        id: 'cyber-expertise',
        label: 'View Cybersecurity & AppSec Expertise',
        subtitle: 'OWASP Top 10, API Security, Linux Hardening & Security Tools',
        category: 'Section',
        icon: ShieldCheck,
        onSelect: () => jumpTo('expertise'),
      },
      {
        id: 'tech-skills',
        label: 'View Full-Stack & DevSecOps Stack',
        subtitle: 'Python, FastAPI, TypeScript, React, Docker, Cloudflare, CI/CD',
        category: 'Section',
        icon: Code2,
        onSelect: () => jumpTo('skills'),
      },
      {
        id: 'experience',
        label: 'View Career Timeline & Experience',
        subtitle: 'Production Engineering, Intigriti Research & Operations',
        category: 'Section',
        icon: Briefcase,
        onSelect: () => jumpTo('experience'),
      },
      {
        id: 'contact',
        label: 'Hire / Contact Yenuka',
        subtitle: 'On-site · Remote · Hybrid opportunities',
        category: 'Section',
        icon: Mail,
        onSelect: () => jumpTo('contact'),
      },
      {
        id: 'ext-credly',
        label: 'Open Credly Verified Profile (Cisco Certifications)',
        subtitle: 'Ethical Hacker & Introduction to Cybersecurity badges',
        category: 'External',
        icon: ExternalLink,
        onSelect: () => {
          window.open(
            'https://www.credly.com/users/yenuka-gunarathna',
            '_blank',
            'noopener,noreferrer'
          );
          onClose();
        },
      },
      {
        id: 'ext-htb',
        label: 'Open Live Hack The Box Profile (@Yenuka111)',
        subtitle: 'Verify HTB Labs & Academy achievements',
        category: 'External',
        icon: ExternalLink,
        onSelect: () => {
          window.open(
            'https://profile.hackthebox.com/profile/01a0cc21-2268-739f-9a96-1f65345930ca',
            '_blank',
            'noopener,noreferrer'
          );
          onClose();
        },
      },
      {
        id: 'ext-thm',
        label: 'Open Live TryHackMe Profile (@gunarathnayenuka)',
        subtitle: 'Verify offensive & defensive TryHackMe badges',
        category: 'External',
        icon: ExternalLink,
        onSelect: () => {
          window.open('https://tryhackme.com/p/gunarathnayenuka', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-intigriti',
        label: 'Open Intigriti Researcher Profile (@yenuka_2006)',
        subtitle: 'Verify freelance bug bounty security researcher profile',
        category: 'External',
        icon: ExternalLink,
        onSelect: () => {
          window.open(
            'https://app.intigriti.com/profile/yenuka_2006',
            '_blank',
            'noopener,noreferrer'
          );
          onClose();
        },
      },
    ],
    [copied, jumpTo, onClose]
  );

  const filtered = query.trim()
    ? actions.filter(
        (a) =>
          a.label.toLowerCase().includes(query.toLowerCase()) ||
          a.subtitle.toLowerCase().includes(query.toLowerCase())
      )
    : actions;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-20 sm:pt-24">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick Command & Search Palette"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="surface-panel relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-sky-400/35 shadow-[0_28px_80px_-16px_rgba(2,8,23,0.95)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to CV, earned badges, projects, skills, HTB, LinkedIn..."
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg border border-white/10 bg-white/5 p-1 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[370px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-slate-400">
                  No matching commands for &quot;{query}&quot;
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.onSelect}
                      className="group flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-sky-400/12"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-300 transition-colors group-hover:border-sky-300 group-hover:text-white">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-white group-hover:text-sky-200 sm:text-sm">
                            {item.label}
                          </p>
                          <p className="truncate font-mono text-[10.5px] text-slate-400">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="hidden shrink-0 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[9.5px] text-slate-300 sm:inline">
                        {item.category}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
