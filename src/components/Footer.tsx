import { ArrowUp, Mail, MessageSquare, Shield } from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';
import { NAV_ITEMS, PROFILE, type ContactChannel } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const SOCIAL_ICONS: Record<ContactChannel['id'], ComponentType<SVGProps<SVGSVGElement>>> = {
  email: Mail,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  whatsapp: MessageSquare,
};

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const configuredChannels = PROFILE.contacts.filter((c) => c.configured && c.href);

  return (
    <footer className="border-t border-slate-800/80 bg-[#050A14]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand & Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-indigo-500 p-[1.5px]">
                <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#040714] font-mono text-xs font-extrabold text-white">
                  {PROFILE.monogram}
                </span>
                <Shield
                  className="pointer-events-none absolute -right-1 -bottom-1 h-3.5 w-3.5 fill-[#040714] text-emerald-400"
                  aria-hidden="true"
                />
              </span>
              <div>
                <p className="font-display text-sm font-extrabold tracking-wide text-white">
                  YENUKA<span className="font-light text-[#00E5FF]">.SEC</span>
                </p>
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-cyan-300/80">
                  {PROFILE.name} · {PROFILE.location}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300/85">
              {PROFILE.role} · {PROFILE.degreeBadge}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-slate-400">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-xs font-medium text-slate-300 transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Back to Top */}
          <div className="flex flex-col items-start justify-between gap-6 md:col-span-3 md:items-end">
            <div>
              <p className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-slate-400 md:text-right">
                Connect
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                <a
                  href="https://www.credly.com/users/yenuka-gunarathna"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Credly Certifications"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 font-mono text-[10px] font-bold text-slate-300 transition-all hover:border-sky-400/50 hover:bg-sky-500/15 hover:text-sky-200"
                >
                  CR
                </a>
                {configuredChannels.map((channel) => {
                  const Icon = SOCIAL_ICONS[channel.id];
                  const isExternal = channel.href && !channel.href.startsWith('mailto:');
                  return (
                    <a
                      key={channel.id}
                      href={channel.href ?? undefined}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer' : undefined}
                      aria-label={channel.label}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition-all hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-cyan-200"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
            >
              Back to Top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} {PROFILE.name}. All rights reserved.
          </p>
          <p className="text-cyan-300/70">
            Securing digital systems. Engineering what&apos;s next.
          </p>
        </div>
      </div>
    </footer>
  );
}
