import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { applyConsent, dismissForSession, getConsent, saveConsent, wasDismissed } from '../lib/consent';

type Prefs = { analytics: boolean; marketing: boolean; functional: boolean };

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const c = getConsent();
    applyConsent(c);
    if (!c && !wasDismissed()) setShow(true);
    const open = () => setShow(true);
    window.addEventListener('avenquo:open-cookie-prefs', open);
    return () => window.removeEventListener('avenquo:open-cookie-prefs', open);
  }, []);

  const commit = (status: 'accepted' | 'denied', p: Prefs) => {
    applyConsent(saveConsent({ ...p, status }));
    setShow(false);
  };
  const close = () => {
    dismissForSession();
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-label="Cookie consent"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          className="fixed inset-x-3 bottom-4 z-[60] mx-auto max-w-3xl rounded-2xl border border-cyan-400/25 bg-[#0A1838]/95 px-5 py-4 shadow-[0_20px_60px_rgba(2,8,23,0.85)] backdrop-blur-2xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="pr-6 sm:pr-0 text-xs sm:text-sm leading-relaxed text-slate-200">
              We use essential cookies to run this site and optional cookies to improve your experience. Read our{' '}
              <Link to="/cookies" className="text-cyan-300 underline hover:text-cyan-200 transition-colors" onClick={close}>
                Cookie Policy
              </Link>
              .
            </p>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={() => commit('denied', { analytics: false, marketing: false, functional: false })}
                className="rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/15 hover:text-white transition-all whitespace-nowrap"
              >
                Deny
              </button>
              <button
                onClick={() => commit('accepted', { analytics: true, marketing: true, functional: true })}
                className="rounded-full bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400 px-5 py-2 text-xs font-bold text-white shadow-[0_0_18px_rgba(139,92,246,0.4)] hover:shadow-[0_0_26px_rgba(6,182,212,0.6)] transition-all whitespace-nowrap"
              >
                Accept All
              </button>
              <button
                onClick={close}
                aria-label="Close cookie banner"
                className="grid h-8 w-8 place-items-center rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                ✕
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
