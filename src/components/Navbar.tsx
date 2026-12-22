import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/profile';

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
      setScrolled(window.scrollY > 16);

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

  const leftItems = [
    { id: 'expertise', label: 'Expertise' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Badges' },
  ];

  const rightItems = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#111111]/[0.07] bg-white/75 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-xl backdrop-saturate-150'
          : 'border-b border-[#111111]/[0.06] bg-white'
      }`}
    >
      {/* Top 3px 5-Hue Spectrum Scroll Progress Bar */}
      <motion.div
        style={{ scaleX, originX: 0 }}
        className="spectrum-bar pointer-events-none absolute inset-x-0 top-0 h-[3px]"
        aria-hidden="true"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-[#111111] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary Navigation"
        className="mx-auto grid h-[5rem] max-w-7xl grid-cols-2 items-center px-5 sm:px-8 lg:grid-cols-3 lg:px-12"
      >
        {/* Zone 1 (Left Desktop Links) */}
        <div className="hidden items-center gap-7 lg:flex">
          {leftItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 text-[11px] font-semibold tracking-[0.22em] uppercase transition-colors ${
                  active ? 'text-[#ff6b35]' : 'text-[#111111]/75 hover:text-[#111111]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#ff6b35]" />
                )}
              </a>
            );
          })}
        </div>

        {/* Zone 2 (Center Colorful Multi-Ribbon YG Emblem) */}
        <div className="flex items-center lg:justify-center">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group inline-flex items-center gap-3"
          >
            {/* Colorful 5-Spectrum Geometric Shield Emblem */}
            <svg
              width="36"
              height="36"
              viewBox="0 0 40 40"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:scale-105"
            >
              <defs>
                <linearGradient id="ygSpec" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff6b35" />
                  <stop offset="28%" stopColor="#e63946" />
                  <stop offset="56%" stopColor="#f59e0b" />
                  <stop offset="80%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
              </defs>
              <path
                d="M20 3L35 9.5V20.5C35 29.6 28.6 35.8 20 38C11.4 35.8 5 29.6 5 20.5V9.5L20 3Z"
                fill="url(#ygSpec)"
              />
              <path
                d="M20 6.2L31.8 11.4V20.4C31.8 27.6 26.8 32.6 20 34.5C13.2 32.6 8.2 27.6 8.2 20.4V11.4L20 6.2Z"
                fill="#ffffff"
              />
              <text
                x="20"
                y="24"
                textAnchor="middle"
                fill="#111111"
                fontSize="12"
                fontWeight="900"
                fontFamily="Inter, system-ui, sans-serif"
                letterSpacing="-0.5"
              >
                YG
              </text>
            </svg>
            <span className="text-xs font-extrabold tracking-[0.22em] uppercase text-[#111111] sm:inline">
              YENUKA<span className="text-[#ff6b35]">.</span>DEV
            </span>
          </a>
        </div>

        {/* Zone 3 (Right Desktop Links + Quick Search + CV + Sharp Orange CONTACT CTA) */}
        <div className="hidden items-center justify-end gap-5 lg:flex">
          {rightItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 text-[11px] font-semibold tracking-[0.22em] uppercase transition-colors ${
                  active ? 'text-[#ff6b35]' : 'text-[#111111]/75 hover:text-[#111111]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#ff6b35]" />
                )}
              </a>
            );
          })}

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Quick search and jump (Ctrl+K)"
            title="Quick search (Ctrl+K)"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#111111]/12 bg-[#fafaf8] text-[#111111]/70 transition-colors hover:border-[#111111]/30 hover:text-[#111111]"
          >
            <Search className="h-3.5 w-3.5" />
          </button>

          {PROFILE.cvUrl && (
            <a
              href={PROFILE.cvUrl}
              download="Yenuka_Gunarathna_CV.pdf"
              title="Download CV (PDF)"
              className="inline-flex items-center gap-1.5 border border-[#111111]/15 px-3 py-2 text-[10px] font-bold tracking-[0.25em] uppercase text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
            >
              <Download className="h-3 w-3" aria-hidden="true" />
              CV
            </a>
          )}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="bg-[#ff6b35] px-5 py-2.5 text-[10px] font-bold tracking-[0.32em] uppercase text-white transition-opacity hover:opacity-85"
          >
            Contact
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center justify-end gap-2 lg:hidden">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick search"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#111111]/12 bg-[#fafaf8] text-[#111111]"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#111111]/12 bg-[#fafaf8] text-[#111111]"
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
              className="fixed inset-0 top-[5rem] z-40 bg-black/35 backdrop-blur-xs lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 top-[5rem] z-50 border-b border-[#111111]/10 bg-white px-5 pt-4 pb-6 shadow-xl lg:hidden"
            >
              <div className="flex flex-col divide-y divide-[#111111]/8">
                {[...NAV_ITEMS, { id: 'certifications', label: 'Badges' }].map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between py-3.5 text-xs font-bold tracking-[0.25em] uppercase ${
                        isActive ? 'text-[#ff6b35]' : 'text-[#111111]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] text-[#111111]/40">0{idx + 1}</span>
                    </a>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {PROFILE.cvUrl && (
                  <a
                    href={PROFILE.cvUrl}
                    download="Yenuka_Gunarathna_CV.pdf"
                    className="flex items-center justify-center gap-2 border border-[#111111]/20 py-3 text-[11px] font-bold tracking-[0.22em] uppercase text-[#111111]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download CV
                  </a>
                )}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact');
                  }}
                  className="flex items-center justify-center bg-[#ff6b35] py-3 text-[11px] font-bold tracking-[0.25em] uppercase text-white"
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
