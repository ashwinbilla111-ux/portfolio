import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, isDark, onToggleTheme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileOpen]);

  const handleNavClick = () => {
    setIsMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav border-b border-black/[0.08] dark:border-white/[0.08] shadow-sm dark:shadow-none'
          : 'bg-white/60 dark:bg-[#070707]/60 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Logo */}
        <a
          href="#top"
          className="group inline-flex items-center gap-3 rounded-lg focus-visible:ring-2"
          aria-label="Ashwin Kumar — Back to top"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
          </span>
          <span className="font-display text-sm sm:text-[15px] font-bold tracking-[0.12em] text-[#0A0A0A] dark:text-white transition-colors group-hover:text-[#16A34A] dark:group-hover:text-[#22C55E]">
            ASHWIN KUMAR
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {PORTFOLIO_DATA.navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#0A0A0A] dark:text-white'
                    : 'text-[#525252] dark:text-[#A5A5A5] hover:text-[#0A0A0A] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-black/[0.06] dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.08]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#111111] text-[#0A0A0A] dark:text-white transition-all duration-200 hover:border-[#22C55E]/60 hover:text-[#16A34A] dark:hover:text-[#22C55E]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Sun className="h-[18px] w-[18px]" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Moon className="h-[18px] w-[18px]" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-full bg-[#22C55E] px-5 text-sm font-semibold text-[#050505] transition-all duration-200 hover:bg-[#16A34A] hover:shadow-[0_8px_24px_-6px_rgba(34,197,94,0.5)] active:scale-[0.98]"
          >
            Contact
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#111111] text-[#0A0A0A] dark:text-white transition-colors hover:border-[#22C55E]/60"
          >
            {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#0B0B0B]/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
              <ul className="flex flex-col gap-1">
                {PORTFOLIO_DATA.navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={handleNavClick}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#22C55E]/10 text-[#16A34A] dark:text-[#22C55E]'
                            : 'text-[#0A0A0A] dark:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                        }`}
                      >
                        {item.label}
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 border-t border-black/10 dark:border-white/10 pt-4">
                <a
                  href="#contact"
                  onClick={handleNavClick}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22C55E] px-5 py-3 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#16A34A]"
                >
                  Contact Ashwin
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
