import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import Socials from './Socials';
import { site } from '../config/site';

type PlatformTab = 'dashboard' | 'projects' | 'assets' | 'scenarios' | 'revisions';

interface FooterLink {
  label: string;
  to: string;
  icon: string;
  platformTab?: PlatformTab;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

const footerColumns: FooterColumn[] = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', to: '/', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
      { label: 'About', to: '/about', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
      { label: 'Features', to: '/#features', icon: 'M4 6h16M4 10h16M4 14h16M4 18h16' },
      { label: 'Solutions', to: '/#solutions', icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z' },
      { label: 'Pricing', to: '/#pricing', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
      { label: 'FAQs', to: '/#faq', icon: 'M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
      { label: 'Contact', to: '/contact', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Terms & Conditions', to: '/terms', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
      { label: 'Privacy Policy', to: '/privacy', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
      { label: 'Cookies Policy', to: '/cookies', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
    ],
  },
];

export default function Footer() {
  const { pathname } = useLocation();

  const handleLinkClick = (to: string, platformTab?: PlatformTab) => {
    if (platformTab) {
      const delay = pathname === '/' ? 0 : 100;
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('avenquo:platform-tab', { detail: platformTab }));
      }, delay);
    }

    if (to === '/') {
      if (pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (to.startsWith('/#') && pathname === '/') {
      const id = to.slice(2);
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else if (!to.startsWith('/#') && pathname === to) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#08142C] pt-10 pb-12 sm:pb-16 overflow-hidden text-slate-300">
      <div className="container-x">
        {/* Floating Master Card Container matching reference layout with Cosmic Twilight UI system palette */}
        <div className="relative rounded-[28px] sm:rounded-[44px] border border-cyan-400/20 bg-[#0A1838]/90 backdrop-blur-2xl p-5 sm:p-10 lg:p-14 shadow-[0_30px_100px_rgba(2,8,23,0.85)] overflow-hidden">
          
          {/* Ambient Celestial Cyan & Twilight Violet Glow radiating from the bottom */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[65%] opacity-90 transition-all duration-700"
            style={{
              background: 'radial-gradient(ellipse 95% 75% at 50% 100%, rgba(56, 189, 248, 0.38) 0%, rgba(139, 92, 246, 0.20) 45%, rgba(10, 24, 56, 0) 100%)',
            }}
          />
          <div className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[88%] h-72 rounded-full bg-gradient-to-r from-cyan-400/25 via-sky-500/20 to-violet-500/25 blur-[120px] animate-cloud-pulse" />

          {/* Top Section: Navigation Columns on Left, Socials & Contact Info on Right */}
          <div className="relative z-10 grid gap-10 lg:grid-cols-12 pb-8 sm:pb-12">
            
            {/* Left Column: Brand Identity, Overview & Nav Columns */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {/* Brand Identity / Summary */}
                <div className="space-y-4 sm:pr-4">
                  <Link
                    to="/"
                    aria-label="Avenquo Home"
                    onClick={() => handleLinkClick('/')}
                    className="inline-block transition-opacity hover:opacity-90"
                  >
                    <Logo />
                  </Link>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300/90 font-normal">
                    Organizing engineering projects, design records, simulation configurations, and technical information in one structured workspace.
                  </p>
                </div>

                {/* 3 Categorized Nav Columns */}
                {footerColumns.map((col) => (
                  <nav key={col.title} aria-label={col.title}>
                    <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-white font-mono">
                      {col.title}
                    </h3>
                    <ul className="space-y-2.5 text-xs">
                      {col.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            to={link.to}
                            onClick={() => handleLinkClick(link.to, link.platformTab)}
                            className="group flex items-center gap-2 text-slate-300 hover:text-cyan-300 transition-colors"
                          >
                            <svg
                              className="h-3.5 w-3.5 text-slate-400 group-hover:text-cyan-400 shrink-0 transition-colors"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d={link.icon} />
                            </svg>
                            <span className="leading-snug">{link.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ))}
              </div>
            </div>

            {/* Right Column: Social Channels & Contact Details matching reference image layout */}
            <div className="lg:col-span-5 flex flex-col justify-start lg:items-end text-left lg:text-right space-y-6">
              {/* Social Channels */}
              <div className="w-full flex justify-start lg:justify-end">
                <Socials singleLine className="justify-start lg:justify-end" />
              </div>

              {/* Direct Contact Info */}
              <div className="space-y-2.5 text-xs sm:text-sm text-slate-300 font-mono">
                <p>
                  <span className="text-slate-400">E-mail: </span>
                  <a
                    href={`mailto:${site.email || 'contact@avenquo.net'}`}
                    className="text-white hover:text-cyan-300 transition-colors"
                  >
                    {site.email || 'contact@avenquo.net'}
                  </a>
                </p>
                <p>
                  <span className="text-slate-400">US: </span>
                  <a href="tel:+12121870168" className="text-white hover:text-cyan-300 transition-colors">
                    +1 212 187 0168
                  </a>
                  <span className="text-white/20 mx-1.5">|</span>
                  <span className="text-slate-400">LK: </span>
                  <a href="tel:+94330820168" className="text-white hover:text-cyan-300 transition-colors">
                    +94 33 082 0168
                  </a>
                </p>
                <p className="text-slate-400">
                  <Link
                    to="/#locations"
                    onClick={() => handleLinkClick('/#locations')}
                    className="hover:text-cyan-300 transition-colors"
                  >
                    Gampaha, Sri Lanka
                  </Link>
                  <span className="text-white/20 mx-1.5">·</span>
                  <Link
                    to="/#locations"
                    onClick={() => handleLinkClick('/#locations')}
                    className="hover:text-cyan-300 transition-colors"
                  >
                    New York, NY
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Center-Bottom: Giant Stylized Wordmark "Avenquo" in UI System Celestial Glow */}
          <div className="relative z-10 -mx-5 -mb-5 sm:-mx-10 sm:-mb-10 lg:-mx-14 lg:-mb-14 pt-8 sm:pt-14 select-none pointer-events-none overflow-hidden">
            <h2 className="text-center font-extrabold tracking-tight leading-[0.85] text-[17vw] sm:text-[19vw] lg:text-[230px] text-transparent bg-clip-text bg-gradient-to-b from-cyan-300/65 via-sky-400/40 to-violet-500/20 filter drop-shadow-[0_10px_40px_rgba(56,189,248,0.35)]">
              Avenquo
            </h2>
          </div>
        </div>

        {/* Sub-footer Legal Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] sm:text-xs text-slate-400 px-4">
          <p>
            © {new Date().getFullYear()} {site.legalNames.lk} · {site.legalNames.us}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link to="/privacy" onClick={() => handleLinkClick('/privacy')} className="hover:text-cyan-300 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/20">·</span>
            <Link to="/terms" onClick={() => handleLinkClick('/terms')} className="hover:text-cyan-300 transition-colors">
              Terms of Service
            </Link>
            <span className="text-white/20">·</span>
            <Link to="/cookies" onClick={() => handleLinkClick('/cookies')} className="hover:text-cyan-300 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
