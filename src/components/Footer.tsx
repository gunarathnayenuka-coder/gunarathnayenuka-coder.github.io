import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#111111]/10 bg-[#fafaf8] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <p className="font-display text-lg font-black tracking-[0.18em] uppercase text-[#111111]">
              YENUKA<span className="text-[#ff6b35]">.</span>DEV
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#111111]/65">
              {PROFILE.role} · {PROFILE.degreeBadge} (Kingston University).
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.2em] uppercase text-[#111111]/45">
              {PROFILE.location} · SRI LANKA
            </p>
          </div>

          {/* Column 1 — Orange Header */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] font-bold tracking-[0.3em] uppercase text-[#ff6b35]">
              NAVIGATION
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm text-[#111111]/70">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="transition-colors hover:text-[#111111]">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#certifications" className="transition-colors hover:text-[#111111]">
                  Badges
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2 — Emerald Header */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] font-bold tracking-[0.3em] uppercase text-[#10b981]">
              VERIFIED PLATFORMS
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#111111]/70">
              <li>
                <a
                  href="https://profile.hackthebox.com/profile/01a0cc21-2268-739f-9a96-1f65345930ca"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#111111]"
                >
                  Hack The Box (@Yenuka111)
                </a>
              </li>
              <li>
                <a
                  href="https://tryhackme.com/p/gunarathnayenuka"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#111111]"
                >
                  TryHackMe (@gunarathnayenuka)
                </a>
              </li>
              <li>
                <a
                  href="https://app.intigriti.com/profile/yenuka_2006"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#111111]"
                >
                  Intigriti (@yenuka_2006)
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/yenuka-gunarathna-a97998360/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#111111]"
                >
                  LinkedIn Profile
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 — Sky Blue Header */}
          <div className="flex flex-col items-start justify-between gap-6 lg:col-span-2 lg:items-end">
            <div className="lg:text-right">
              <p className="font-mono text-[11px] font-bold tracking-[0.3em] uppercase text-[#0ea5e9]">
                RESUME
              </p>
              {PROFILE.cvUrl && (
                <a
                  href={PROFILE.cvUrl}
                  download="Yenuka_Gunarathna_CV.pdf"
                  className="mt-4 inline-block text-sm font-bold text-[#111111] underline decoration-[#ff6b35] underline-offset-4 hover:text-[#ff6b35]"
                >
                  Download CV (PDF)
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-lg border border-[#111111]/15 bg-white px-3.5 py-2 font-mono text-[10.5px] font-bold tracking-[0.2em] uppercase text-[#111111] transition-colors hover:border-[#111111]"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Giant Editorial Watermark Wordmark */}
        <div
          aria-hidden="true"
          className="mt-12 overflow-hidden border-t border-[#111111]/10 pt-6 text-center"
        >
          <p className="font-display text-[3.8rem] leading-none font-black tracking-[-0.05em] uppercase text-[#111111]/[0.06] select-none sm:text-[6.8rem] lg:text-[9.5rem]">
            YENUKA.DEV
          </p>
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-2 font-mono text-[11px] text-[#111111]/50 sm:flex-row">
          <p>
            © {CURRENT_YEAR} {PROFILE.name}. All rights reserved.
          </p>
          <p>Securing digital systems. Engineering what&apos;s next.</p>
        </div>
      </div>
    </footer>
  );
}
