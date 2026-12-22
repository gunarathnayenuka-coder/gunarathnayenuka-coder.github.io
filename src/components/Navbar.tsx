import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Shield, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      const scrollPosition = window.scrollY + 140;
      let current = 'home';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-[#070D1A]/90 backdrop-blur-xl shadow-[0_12px_32px_-16px_rgba(2,6,23,0.9)]'
          : 'border-b border-white/5 bg-[#070D1A]/65 backdrop-blur-md'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#00E5FF] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-[#021428]"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Left Brand Identity */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 focus-visible:rounded-lg"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00E5FF] via-[#0095FF] to-[#0051FF] p-[1.5px] shadow-[0_0_24px_-4px_rgba(0,229,255,0.75)]">
            <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#02182F] font-display text-sm font-black tracking-wider text-[#00E5FF]">
              {PROFILE.monogram}
            </span>
            <Shield
              className="pointer-events-none absolute -right-1 -bottom-1 h-3.5 w-3.5 fill-[#02182F] text-[#00F5D4]"
              aria-hidden="true"
            />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-wider text-white transition-colors group-hover:text-[#00E5FF]">
              YENUKA<span className="font-light text-[#00E5FF]">.SEC</span>
            </span>
            <span className="hidden font-mono text-[9.5px] tracking-[0.18em] text-sky-300/75 sm:block">
              CYBER SECURITY ENGINEER
            </span>
          </div>
        </a>

        {/* Center Navigation Links (Clean Futuristic Uppercase Track) */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-2 font-display text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                  isActive
                    ? 'text-[#00E5FF]'
                    : 'text-sky-100/80 hover:text-[#00E5FF]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeCyberUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-[#00F5D4] via-[#00E5FF] to-[#0084FF] shadow-[0_0_12px_#00E5FF]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Action Pill + Circular Cyan Social Icons (Inspired by reference top-right bar) */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {PROFILE.cvUrl && (
            <a
              href={PROFILE.cvUrl}
              download="Yenuka_Gunarathna_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#00E5FF]/40 bg-[#042442]/80 px-4 py-2 font-display text-xs font-bold tracking-wider uppercase text-[#7DF9FF] transition-all hover:border-[#00E5FF] hover:bg-[#00E5FF]/15 hover:text-white"
            >
              <Download className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
              CV
            </a>
          )}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="btn-aurora inline-flex items-center rounded-full px-5 py-2 font-display text-xs font-extrabold tracking-widest uppercase text-[#021428]"
          >
            Hire Me
          </a>

          <div className="ml-1 flex items-center gap-1.5">
            <a
              href="https://www.linkedin.com/in/yenuka-gunarathna-a97998360/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-400/35 bg-sky-400/15 text-sky-200 transition-all hover:border-sky-300 hover:bg-sky-400/25 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/gunarathnayenuka-coder"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-400/35 bg-sky-400/15 text-sky-200 transition-all hover:border-sky-300 hover:bg-sky-400/25 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E5FF]/35 bg-[#042442]/80 text-[#00E5FF] transition-colors hover:border-[#00E5FF] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-[4.5rem] z-40 bg-black/75 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 top-[4.5rem] z-50 border-b border-[#00E5FF]/25 bg-[#02182F]/98 px-4 pt-4 pb-6 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col space-y-1.5">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 font-display text-xs font-bold tracking-[0.14em] uppercase transition-colors ${
                        isActive
                          ? 'border-[#00E5FF]/50 bg-[#00E5FF]/15 text-[#00E5FF]'
                          : 'border-transparent text-sky-100 hover:border-[#00E5FF]/20 hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] text-sky-300/60">0{idx + 1}</span>
                    </a>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-col gap-2.5 border-t border-[#00E5FF]/20 pt-4">
                {PROFILE.cvUrl && (
                  <a
                    href={PROFILE.cvUrl}
                    download="Yenuka_Gunarathna_CV.pdf"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#00E5FF]/45 bg-[#00E5FF]/12 px-4 py-3 font-display text-xs font-bold tracking-wider uppercase text-[#7DF9FF]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download CV (PDF)
                  </a>
                )}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact');
                  }}
                  className="btn-aurora flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 font-display text-xs font-extrabold tracking-widest uppercase text-[#021428]"
                >
                  Hire / Let&apos;s Connect
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
