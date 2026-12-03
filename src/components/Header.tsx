import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

interface NavItem {
  label: string;
  hash: string;
  to: string;
}

const navItems: NavItem[] = [
  { label: 'Home', hash: '', to: '/' },
  { label: 'About', hash: 'about', to: '/#about' },
  { label: 'Platform', hash: 'platform', to: '/#platform' },
  { label: 'Features', hash: 'features', to: '/#features' },
  { label: 'Solutions', hash: 'solutions', to: '/#solutions' },
  { label: 'Pricing', hash: 'pricing', to: '/#pricing' },
  { label: 'Contact', hash: 'contact', to: '/#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [spy, setSpy] = useState('');
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Robust, real-time scroll-spy for sections on Home
  useEffect(() => {
    if (pathname !== '/') {
      setSpy('');
      return;
    }

    const onScroll = () => {
      // Offset accounting for fixed header height
      const scrollPos = window.scrollY + 180;
      const sectionIds = ['contact', 'pricing', 'solutions', 'features', 'platform', 'about', 'home'];
      
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setSpy(id === 'home' ? '' : id);
            return;
          }
        }
      }
      setSpy('');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const isActive = (hash: string, to: string) => {
    if (pathname !== '/') {
      return pathname === to;
    }
    return spy === hash;
  };

  const handleNavClick = (hash: string) => {
    setOpen(false);
    if (pathname === '/') {
      setSpy(hash);
      if (!hash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 py-2.5 sm:py-3 transition-all duration-300">
      <div className="container-x">
        {/* Floating Active Glassmorphic Navbar Bar */}
        <div
          className={`relative mx-auto flex w-full max-w-4xl items-center justify-between gap-3 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 ${
            scrolled || open
              ? 'border border-cyan-400/35 bg-[#0A1938]/95 backdrop-blur-2xl shadow-[0_12px_40px_rgba(2,8,23,0.85)]'
              : 'border border-white/20 bg-[#0A1938]/85 backdrop-blur-xl shadow-lg'
          }`}
        >
          {/* Logo on Left */}
          <Link to="/" aria-label="Avenquo Home" className="shrink-0 scale-90 sm:scale-100 origin-left" onClick={() => handleNavClick('')}>
            <Logo className="!h-7 sm:!h-8" />
          </Link>

          {/* Centered Navigation Pill with Active Indicator */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {navItems.map((item) => {
                const active = isActive(item.hash, item.to);
                return (
                  <li key={item.label} className="relative">
                    <Link
                      to={item.to}
                      onClick={() => handleNavClick(item.hash)}
                      className={`relative z-10 block rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        active
                          ? 'text-white font-bold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                    {active && (
                      <motion.span
                        layoutId="active-nav-indicator"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/25 via-sky-500/20 to-violet-500/25 border border-cyan-400/60 shadow-[0_0_18px_rgba(56,189,248,0.4)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Action: Gradient CTA Pill */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              to="/#contact"
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400 px-3 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold text-white shadow-[0_0_22px_rgba(139,92,246,0.45)] transition-all hover:shadow-[0_0_32px_rgba(6,182,212,0.65)] hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Avenquo Forge X.1</span>
            </Link>

            {/* Mobile Hamburger */}
            <button
              className="grid h-7 w-7 sm:h-8 sm:w-8 place-items-center rounded-full border border-white/20 bg-white/10 text-white lg:hidden shrink-0"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <svg width="16" height="16" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M4 4l12 12M16 4 4 16" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/20 bg-[#0A1938]/95 p-6 backdrop-blur-2xl lg:hidden mt-2 shadow-2xl"
            >
              <ul className="flex flex-col space-y-2">
                {navItems.map((n) => {
                  const active = isActive(n.hash, n.to);
                  return (
                    <li key={n.label}>
                      <Link
                        to={n.to}
                        onClick={() => handleNavClick(n.hash)}
                        className={`block text-base font-medium py-2 px-3 rounded-xl transition-colors ${
                          active
                            ? 'bg-cyan-400/20 text-cyan-200 font-bold border border-cyan-400/40'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {n.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-5 border-t border-white/15 pt-4">
                <Link
                  to="/#contact"
                  onClick={() => handleNavClick('contact')}
                  className="btn-gradient w-full text-center block py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400"
                >
                  Avenquo Forge X.1
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
