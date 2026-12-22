import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Shield, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/profile';

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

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
          ? 'border-b border-slate-800/80 bg-[#05080F]/88 backdrop-blur-xl shadow-[0_12px_32px_-16px_rgba(0,0,0,0.85)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded focus:bg-emerald-500 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Identity */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 focus-visible:rounded-md"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-md border border-emerald-500/40 bg-emerald-500/10 font-mono text-xs font-bold tracking-wider text-emerald-300 transition-colors group-hover:border-emerald-400 group-hover:bg-emerald-500/15">
            {PROFILE.monogram}
            <Shield
              className="pointer-events-none absolute -right-1 -bottom-1 h-3.5 w-3.5 fill-[#05080F] text-emerald-400"
              aria-hidden="true"
            />
          </span>
          <div className="flex flex-col">
            <span className="font-mono text-sm font-semibold tracking-[0.14em] text-slate-100 transition-colors group-hover:text-emerald-300">
              {PROFILE.brandMark}
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.16em] text-slate-500 sm:block">
              SEC // ENG // OPS
            </span>
          </div>
        </a>

        {/* Desktop Links */}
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
                className={`relative px-3.5 py-2 font-mono text-xs tracking-[0.08em] uppercase transition-colors ${
                  isActive
                    ? 'text-emerald-300'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-3.5 -bottom-[1px] h-[2px] bg-gradient-to-r from-emerald-400 to-cyan-400"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop Right CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {PROFILE.cvUrl && (
            <a
              href={PROFILE.cvUrl}
              download="Yenuka_Gunarathna_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/90 bg-slate-900/75 px-3.5 py-2 font-mono text-xs font-medium tracking-wider uppercase text-slate-200 transition-all hover:border-emerald-500/45 hover:text-emerald-300"
            >
              <Download className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              CV
            </a>
          )}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="inline-flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 font-mono text-xs font-medium tracking-wider uppercase text-emerald-300 transition-all hover:border-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-200"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            Engage
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-800 bg-slate-900/70 text-slate-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300 lg:hidden"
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
              className="fixed inset-0 top-18 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 top-18 z-50 border-b border-slate-800 bg-[#070C16]/98 px-4 pt-4 pb-6 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col space-y-1">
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
                      className={`flex items-center justify-between rounded-md border px-4 py-3 font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                        isActive
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                          : 'border-transparent text-slate-300 hover:border-slate-800 hover:bg-slate-900/70 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] text-slate-500">0{idx + 1}</span>
                    </a>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-800/80 pt-4">
                {PROFILE.cvUrl && (
                  <a
                    href={PROFILE.cvUrl}
                    download="Yenuka_Gunarathna_CV.pdf"
                    className="flex w-full items-center justify-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase text-emerald-300 transition-colors hover:bg-emerald-500/20"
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
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase text-slate-950 transition-colors hover:bg-emerald-400"
                >
                  Let&apos;s Connect
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
