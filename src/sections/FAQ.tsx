import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { SectionHead } from '../components/Reveal';
import { faqs } from '../config/site';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <section id="faq" className="section relative overflow-hidden bg-[#08152E]">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(ld)}</script>
      </Helmet>

      {/* Ambient background glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[700px] rounded-full bg-cyan-500/10 blur-[140px] animate-cloud-pulse" />

      <div className="container-x max-w-4xl relative z-10">
        <SectionHead title="Frequently Asked Questions.">
          Clear answers about the Avenquo workspace, supported engineering workflows, simulation parameter documentation, and enterprise subscription options.
        </SectionHead>

        <div className="mt-8 space-y-3">
          {faqs.map(([q, a], i) => (
            <motion.div
              key={q}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={reduce ? {} : { x: 3 }}
              className={`rounded-2xl border transition-all duration-300 ${
                open === i
                  ? 'border-cyan-300/60 bg-white/[0.09] shadow-[0_0_30px_rgba(56,189,248,0.2)]'
                  : 'border-white/15 bg-white/[0.04] hover:border-cyan-400/40 hover:bg-white/[0.06]'
              }`}
            >
              <h3>
                <button
                  id={`faq-b-${i}`}
                  aria-expanded={open === i}
                  aria-controls={`faq-p-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex min-h-[58px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-bold text-white text-base"
                >
                  <span className="leading-snug">{q}</span>
                  <motion.span
                    aria-hidden
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all ${
                      open === i
                        ? 'border-cyan-400 bg-cyan-400 text-slate-900 font-black shadow-[0_0_15px_rgba(56,189,248,0.5)]'
                        : 'border-white/20 bg-white/10 text-slate-300'
                    }`}
                  >
                    +
                  </motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    id={`faq-p-${i}`}
                    role="region"
                    aria-labelledby={`faq-b-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-sm leading-relaxed text-slate-200 border-t border-white/10 pt-3">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
