import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Shield, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/profile';

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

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
          ? 'border-b border-white/10 bg-[#060918]/82 backdrop-blur-xl shadow-[0_14px_36px_-18px_rgba(6,182,212,0.28)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-cyan-400 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Identity */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 focus-visible:rounded-lg"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-indigo-500 p-[1.5px] shadow-[0_0_24px_-6px_rgba(34,211,238,0.65)]">
            <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#070C1E] font-mono text-xs font-extrabold tracking-wider text-white">
              {PROFILE.monogram}
            </span>
            <Shield
              className="pointer-events-none absolute -right-1 -bottom-1 h-3.5 w-3.5 fill-[#070C1E] text-emerald-400"
              aria-hidden="true"
            />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-extrabold tracking-wide text-white transition-colors group-hover:text-cyan-300">
              {PROFILE.brandMark}
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.14em] text-cyan-300/75 sm:block">
              CYBER · DEVOPS · FULL-STACK
            </span>
          </div>
        </a>

        {/* Desktop Pill Nav */}
        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-slate-900/65 p-1.5 backdrop-blur-md lg:flex">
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
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-emerald-500/80 via-cyan-500/80 to-indigo-500/80 shadow-[0_0_18px_-4px_rgba(34,211,238,0.75)]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Desktop Right CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {PROFILE.cvUrl && (
            <a
              href={PROFILE.cvUrl}
              download="Yenuka_Gunarathna_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-100 transition-all hover:border-cyan-400/50 hover:bg-white/10 hover:text-cyan-200"
            >
              <Download className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              CV PDF
            </a>
          )}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="btn-aurora inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-slate-950"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 lg:hidden"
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
              className="fixed inset-x-0 top-[4.5rem] z-50 border-b border-white/10 bg-[#080D22]/96 px-4 pt-4 pb-6 shadow-2xl backdrop-blur-xl lg:hidden"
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
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-xs font-semibold tracking-wider uppercase transition-colors ${
                        isActive
                          ? 'border-cyan-400/45 bg-gradient-to-r from-emerald-500/15 via-cyan-500/15 to-indigo-500/15 text-cyan-200'
                          : 'border-transparent text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-white'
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
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-3 text-xs font-bold tracking-wider uppercase text-cyan-200 transition-colors hover:bg-cyan-500/20"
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
                  className="btn-aurora flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold tracking-wider uppercase text-slate-950"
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
