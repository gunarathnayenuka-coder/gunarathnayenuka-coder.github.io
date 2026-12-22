import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, Search, Shield, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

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
          ? 'border-b border-white/10 bg-[#060B17]/88 backdrop-blur-2xl shadow-[0_14px_38px_-16px_rgba(2,6,23,0.9)]'
          : 'border-b border-white/[0.06] bg-[#060B17]/60 backdrop-blur-md'
      }`}
    >
      {/* Top Scroll Progress Laser Line */}
      <motion.div
        style={{ scaleX, originX: 0 }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-teal-400 via-sky-400 to-indigo-500"
        aria-hidden="true"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-sky-400 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Left Brand Identity */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex shrink-0 items-center gap-3 focus-visible:rounded-lg"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 via-sky-400 to-indigo-500 p-[1.5px] shadow-[0_0_22px_-4px_rgba(56,189,248,0.55)]">
            <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#070E1E] font-display text-sm font-extrabold tracking-wider text-sky-200">
              {PROFILE.monogram}
            </span>
            <Shield
              className="pointer-events-none absolute -right-1 -bottom-1 h-3.5 w-3.5 fill-[#070E1E] text-teal-400"
              aria-hidden="true"
            />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-wide text-white transition-colors group-hover:text-sky-300">
              YENUKA<span className="font-light text-sky-300">.SEC</span>
            </span>
            <span className="hidden font-mono text-[9.5px] tracking-[0.16em] text-slate-400 xl:block">
              CYBER SECURITY ENGINEER
            </span>
          </div>
        </a>

        {/* Center Floating Pill Navigation Links */}
        <div className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur-md lg:flex">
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
                className={`relative rounded-full px-3.5 py-1.5 font-display text-xs font-semibold tracking-wide transition-colors ${
                  isActive ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeDarkNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-teal-300 via-sky-300 to-indigo-300"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right Quick Search + CV + Hire Me + Socials */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick search and command palette"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-slate-300 transition-all hover:border-sky-400/45 hover:bg-sky-400/10 hover:text-white"
          >
            <Search className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-sky-200">
              Ctrl K
            </kbd>
          </button>

          {PROFILE.cvUrl && (
            <a
              href={PROFILE.cvUrl}
              download="Yenuka_Gunarathna_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-display text-xs font-bold tracking-wider uppercase text-sky-200 transition-all hover:border-sky-400/50 hover:bg-sky-400/12 hover:text-white"
            >
              <Download className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              CV
            </a>
          )}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="btn-aurora inline-flex items-center rounded-full px-4.5 py-1.5 font-display text-xs font-extrabold tracking-widest uppercase text-slate-950"
          >
            Hire Me
          </a>

          <div className="ml-0.5 flex items-center gap-1.5">
            <a
              href="https://www.linkedin.com/in/yenuka-gunarathna-a97998360/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-400/30 bg-sky-400/12 text-sky-200 transition-all hover:border-sky-300 hover:bg-sky-400/25 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/gunarathnayenuka-coder"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-400/30 bg-sky-400/12 text-sky-200 transition-all hover:border-sky-300 hover:bg-sky-400/25 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick search"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sky-200"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sky-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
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
              className="fixed inset-x-0 top-[4.5rem] z-50 border-b border-white/10 bg-[#080F20]/98 px-4 pt-4 pb-6 shadow-2xl backdrop-blur-xl lg:hidden"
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
                          ? 'border-sky-400/45 bg-sky-400/15 text-sky-200'
                          : 'border-transparent text-slate-200 hover:border-white/10 hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] text-slate-400">0{idx + 1}</span>
                    </a>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
                {PROFILE.cvUrl && (
                  <a
                    href={PROFILE.cvUrl}
                    download="Yenuka_Gunarathna_CV.pdf"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/12 px-4 py-3 font-display text-xs font-bold tracking-wider uppercase text-sky-200"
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
                  className="btn-aurora flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 font-display text-xs font-extrabold tracking-widest uppercase text-slate-950"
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
