import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SectionHead } from '../components/Reveal';
import { Plan, plans, site } from '../config/site';

type Interval = 'monthly' | 'yearly';
type Provider = 'stripe' | 'paypal';

async function startCheckout(plan: Plan, interval: Interval, provider: Provider) {
  if (!site.apiBase) throw new Error('Payments are not enabled yet. The checkout API has not been configured.');
  const res = await fetch(`${site.apiBase}/api/checkout/${provider}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ plan: plan.id, interval }),
  });
  if (!res.ok) throw new Error('Could not start checkout. Please try again or contact us.');
  const { url } = await res.json();
  if (typeof url !== 'string' || !/^https:\/\//.test(url)) throw new Error('Invalid checkout response.');
  window.location.assign(url);
}

export default function Pricing() {
  const [interval, setInterval] = useState<Interval>('monthly');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState('');
  const yearly = interval === 'yearly';
  const reduce = useReducedMotion();

  const go = async (p: Plan, provider: Provider) => {
    setErr('');
    setBusy(`${p.id}-${provider}`);
    try {
      await startCheckout(p, interval, provider);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy('');
    }
  };

  return (
    <section id="pricing" className="section relative overflow-hidden bg-[#08152E]">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[900px] rounded-full bg-cyan-500/10 blur-[150px] animate-cloud-pulse" />

      <div className="container-x relative z-10">
        <SectionHead title="Transparent Plans Tailored for Engineering Teams.">
          Choose a subscription tier structured around your engineering project volume, user seats, and technical data management capacity.
        </SectionHead>

        {/* Billing Switcher Pill */}
        <div className="flex justify-center mb-10 sm:mb-12">
          <div role="group" aria-label="Billing interval" className="inline-flex rounded-full border border-white/20 bg-white/10 p-1 sm:p-1.5 backdrop-blur-2xl shadow-lg max-w-full">
            {(['monthly', 'yearly'] as const).map((i) => (
              <button
                key={i}
                aria-pressed={interval === i}
                onClick={() => setInterval(i)}
                className={`relative min-h-[38px] sm:min-h-[42px] rounded-full px-4 sm:px-8 text-[11px] sm:text-xs font-bold capitalize transition-all ${
                  interval === i ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {interval === i && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 shadow-[0_0_20px_rgba(139,92,246,0.5)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
                <span className="relative z-10">
                  {i === 'yearly' ? 'Annual (Save 20%)' : 'Monthly'}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p, idx) => {
            const monthlyEq = p.yearlyTotal / 12;
            const savings = p.monthly * 12 - p.yearlyTotal;
            return (
              <motion.article
                key={p.id}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reduce ? {} : { y: -8, scale: 1.015 }}
                className={`relative flex flex-col rounded-3xl border bg-white/[0.06] p-8 shadow-xl backdrop-blur-2xl transition-all duration-300 ${
                  p.recommended
                    ? 'border-cyan-400/60 shadow-[0_0_40px_rgba(56,189,248,0.25)] bg-white/[0.09]'
                    : 'border-white/15 hover:border-cyan-400/30'
                }`}
              >
                {p.recommended && (
                  <span className="absolute -top-3.5 left-8 rounded-full bg-gradient-to-r from-violet-600 to-cyan-400 px-4 py-1 text-xs font-bold text-white shadow-[0_0_15px_rgba(139,92,246,0.5)] uppercase tracking-wider animate-pulse">
                    Most Popular
                  </span>
                )}

                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black text-white">{p.name}</h3>
                  <span className="rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[11px] font-mono text-cyan-200">
                    SaaS Tier
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-300">{p.blurb}</p>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={interval}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="my-6 min-h-[80px]"
                  >
                    {yearly ? (
                      <>
                        <p className="font-display text-4xl sm:text-5xl font-black text-white">
                          ${p.yearlyTotal.toLocaleString()}
                          <span className="text-sm font-semibold text-slate-300">/yr</span>
                        </p>
                        <p className="mt-1 text-xs text-cyan-300 font-medium">
                          Approx. ${monthlyEq.toFixed(2)}/mo · Save ${savings.toLocaleString()} annually
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="font-display text-4xl sm:text-5xl font-black text-white">
                          ${p.monthly}
                          <span className="text-sm font-semibold text-slate-300">/mo</span>
                        </p>
                        <p className="mt-1 text-xs text-slate-300">Billed monthly with no lock-in</p>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="border-t border-white/10 pt-6 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-4">
                    Included Capabilities:
                  </p>
                  <ul className="space-y-3 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-slate-200">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/20 text-cyan-300 text-xs font-black">
                          ✓
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    whileHover={{ scale: 1.02 }}
                    className={`w-full py-3.5 rounded-full text-xs font-bold transition-all ${
                      p.recommended
                        ? 'bg-gradient-to-r from-violet-600 to-cyan-400 text-white shadow-[0_0_20px_rgba(139,92,246,0.45)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]'
                        : 'border border-white/20 bg-white/10 text-white hover:bg-white/20 hover:border-cyan-300/40'
                    }`}
                    disabled={!!busy}
                    onClick={() => go(p, 'stripe')}
                  >
                    {busy === `${p.id}-stripe` ? 'Connecting Checkout…' : 'Subscribe via Card'}
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {err && (
          <p role="alert" className="mt-6 rounded-2xl border border-red-400/40 bg-red-400/10 p-4 text-sm text-red-200 text-center">
            {err}
          </p>
        )}
      </div>
    </section>
  );
}
