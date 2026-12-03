import { motion, useReducedMotion } from 'framer-motion';
import { SectionHead } from '../components/Reveal';
import { offices, site } from '../config/site';
import { useFormspree, FormStatus } from '../lib/useFormspree';

export function FormStatusMsg({ status, message, ok }: { status: FormStatus; message: string; ok: string }) {
  if (status === 'success') return <p role="status" className="rounded-2xl border border-cyan-400/40 bg-cyan-400/10 p-3 text-sm text-cyan-200">{ok}</p>;
  if (status === 'error') return <p role="alert" className="rounded-2xl border border-red-400/40 bg-red-400/10 p-3 text-sm text-red-200">{message}</p>;
  return null;
}

const inquiry = ['General Inquiry', 'Product Information', 'Request a Demo', 'Pricing Inquiry', 'Enterprise Solutions', 'Partnership', 'Technical Support'];

export function ContactSection({ heading = true }: { heading?: boolean }) {
  const { status, message, submit } = useFormspree(site.formspree.contact);
  const busy = status === 'loading';

  return (
    <section id="contact" className="section relative overflow-hidden bg-[#0A1A3B]" aria-labelledby="contact-head">
      <div className="container-x relative z-10">
        {heading && (
          <SectionHead
            id="contact-head"
            title="Global Offices & Direct Contact."
          >
            Connect directly with our engineering advisory, computational design specialists, and enterprise support divisions in Sri Lanka and the United States.
          </SectionHead>
        )}
        <div className="mt-8 grid gap-6 lg:gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-5">
            {offices.map((o, idx) => (
              <motion.address
                key={o.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="not-italic flex-1 flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-5 sm:p-6 shadow-xl backdrop-blur-2xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/[0.09] hover:shadow-[0_0_30px_rgba(56,189,248,0.18)]"
              >
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">{o.country} Office</h3>
                  <p className="mt-1 text-xs text-slate-300 font-medium">{o.company}</p>
                  <div className="mt-3 text-xs sm:text-sm text-slate-200 leading-relaxed space-y-0.5">
                    {o.lines.map((l) => <span key={l} className="block">{l}</span>)}
                  </div>
                </div>
                <p className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs sm:text-sm">
                  <span className="text-xs text-slate-400">Direct Phone</span>
                  <a className="font-mono font-bold text-cyan-300 hover:underline" href={`tel:${o.phone.replace(/\s/g, '')}`}>{o.phone}</a>
                </p>
              </motion.address>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 sm:p-6 shadow-xl backdrop-blur-2xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/[0.09] hover:shadow-[0_0_30px_rgba(56,189,248,0.18)]"
            >
              <h3 className="text-base sm:text-lg font-bold text-white">Direct Email &amp; Web Inquiries</h3>
              <p className="mt-1 text-xs text-slate-300">Official Communications Channel</p>
              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-xs sm:text-sm">
                <span className="text-xs text-slate-400">E-mail</span>
                <a className="font-mono font-bold text-cyan-300 hover:underline" href={`mailto:${site.email || 'contact@avenquo.net'}`}>
                  {site.email || 'contact@avenquo.net'}
                </a>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.08] p-6 sm:p-8 shadow-2xl backdrop-blur-2xl hover:border-white/25 transition-all duration-300"
            aria-label="Contact form"
          >
            <div className="space-y-4">
              <div className="pb-4 border-b border-white/10">
                <h3 className="text-xl font-bold text-white">Send an Inquiry</h3>
                <p className="mt-1 text-xs text-slate-300">Direct message to our technical consulting and client advisory team.</p>
              </div>

              <input type="hidden" name="_subject" value="Avenquo website inquiry" />
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="c-name">Full Name</label>
                  <input id="c-name" name="name" required autoComplete="name" className="field" placeholder="John Doe" />
                </div>
                <div>
                  <label className="label" htmlFor="c-email">Email Address</label>
                  <input id="c-email" name="email" type="email" required autoComplete="email" className="field" placeholder="john@company.com" />
                </div>
                <div>
                  <label className="label" htmlFor="c-co">Company / Organization</label>
                  <input id="c-co" name="company" autoComplete="organization" className="field" placeholder="Engineering Ltd" />
                </div>
                <div>
                  <label className="label" htmlFor="c-ph">Phone Number</label>
                  <input id="c-ph" name="phone" type="tel" autoComplete="tel" className="field" placeholder="+1 212 187 0168" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="c-sub">Subject</label>
                  <input id="c-sub" name="subject" required className="field" placeholder="Simulation scenario management query" />
                </div>

                <div>
                  <label className="label" htmlFor="c-type">Inquiry Classification</label>
                  <select id="c-type" name="inquiry_type" required defaultValue="" className="field">
                    <option value="" disabled>Select inquiry type</option>
                    {inquiry.map((i) => <option key={i} value={i} className="bg-[#0B1E44] text-white">{i}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="label" htmlFor="c-msg">Message</label>
                <textarea id="c-msg" name="message" rows={5} required minLength={10} className="field" placeholder="Describe your technical requirements or evaluation goals..." />
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400 text-white font-bold text-sm shadow-[0_0_25px_rgba(139,92,246,0.45)] hover:shadow-[0_0_35px_rgba(6,182,212,0.65)] transition-all disabled:opacity-50"
                disabled={busy}
              >
                {busy ? 'Sending Message…' : 'Transmit Message'}
              </motion.button>

              <FormStatusMsg status={status} message={message} ok="Your inquiry has been received. Our engineering support desk will reply promptly." />
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export function Maps() {
  const usOffice = offices.find((o) => o.id === 'us') || {
    id: 'us',
    company: 'Avenquo Associates LLC',
    country: 'United States',
    badge: 'Primary Global HQ',
    lines: ['350 Fifth Avenue,', 'New York, NY 10118, USA.'],
    phone: '+1 212 187 0168',
    query: '350 Fifth Avenue, New York, NY 10118, USA',
  };

  const lkOffice = offices.find((o) => o.id === 'lk') || {
    id: 'lk',
    company: 'Avenquo Associates (Pvt) Ltd',
    country: 'Sri Lanka',
    badge: 'APAC Regional & R&D Hub',
    lines: ['No. 18, Bauddhaloka Road,', 'Gampaha, Sri Lanka, 11000.'],
    phone: '+94 33 082 0168',
    query: 'No. 18, Bauddhaloka Road, Gampaha, Sri Lanka 11000',
  };

  const usQuery = encodeURIComponent(usOffice.query);
  const lkQuery = encodeURIComponent(lkOffice.query);

  return (
    <section id="locations" className="section pt-0 pb-16 sm:pb-24 bg-[#0A1A3B] relative overflow-hidden" aria-label="Global office locations">
      <div className="container-x relative z-10">
        {/* Single Unified Card containing Both Maps with USA Priority */}
        <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-b from-white/[0.08] to-white/[0.03] p-6 sm:p-10 shadow-2xl backdrop-blur-2xl">
          {/* Decorative ambient background glows */}
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-600/15 blur-3xl pointer-events-none" />

          {/* Master Card Header */}
          <div className="relative z-10 mb-8 border-b border-white/10 pb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-200 mb-3 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span>Global Facilities &amp; Navigation Network</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Physical Office &amp; Engineering Hubs
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Direct satellite routing to our primary corporate headquarters in New York and Asia-Pacific advanced engineering center in Sri Lanka.
            </p>
          </div>

          {/* Dual Map Grid inside the Single Card */}
          <div className="grid gap-6 sm:gap-8 relative z-10 grid-cols-1 lg:grid-cols-2">
            {/* 1. USA MAP (Priority Headquarters) */}
            <div className="relative rounded-2xl sm:rounded-3xl border-2 border-cyan-400/50 bg-[#061229]/95 overflow-hidden shadow-[0_0_35px_rgba(6,182,212,0.18)] flex flex-col justify-between">
              {/* Priority Ribbon Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 bg-gradient-to-r from-cyan-950/80 via-[#071936] to-[#0A1A3B] border-b border-cyan-400/30">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">🇺🇸</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm sm:text-base">USA Office</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-cyan-400/25 to-blue-500/25 border border-cyan-400/50 px-2.5 py-0.5 text-[10px] font-mono font-bold text-cyan-200 uppercase tracking-wide">
                        ★ Primary Global HQ
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 font-medium">{usOffice.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-cyan-300 bg-cyan-400/10 px-2.5 py-1 rounded-full border border-cyan-400/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                  <span>Corporate HQ</span>
                </div>
              </div>

              {/* Google Map iframe */}
              <div className="relative w-full overflow-hidden bg-slate-900">
                <iframe
                  title="Google Map of USA Headquarters (350 Fifth Avenue, New York)"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 sm:h-80 w-full border-0 opacity-95 hover:opacity-100 transition-opacity"
                  src={`https://www.google.com/maps?q=${usQuery}&output=embed`}
                />
              </div>

              {/* USA Info & Actions */}
              <div className="p-5 sm:p-6 bg-[#08152E]/95 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <p className="text-xs text-slate-300 font-semibold uppercase tracking-wider text-cyan-300 font-mono">
                    Corporate Address:
                  </p>
                  <p className="text-sm font-medium text-white mt-0.5">
                    {usOffice.lines.join(' ')}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Phone: <a href={`tel:${usOffice.phone.replace(/\s/g, '')}`} className="text-cyan-300 font-mono font-bold hover:underline">{usOffice.phone}</a>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-bold text-white shadow-lg hover:shadow-cyan-500/30 hover:scale-[1.02] transition-all"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={`https://www.google.com/maps/dir/?api=1&destination=${usQuery}`}
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Get Directions ↗</span>
                  </a>
                </div>
              </div>
            </div>

            {/* 2. SRI LANKA MAP (APAC Engineering & R&D Hub) */}
            <div className="relative rounded-2xl sm:rounded-3xl border border-white/20 bg-[#061229]/80 overflow-hidden shadow-xl flex flex-col justify-between hover:border-white/30 transition-all">
              {/* Hub Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 bg-[#071936] border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">🇱🇰</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm sm:text-base">Sri Lanka Office</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 border border-white/20 px-2.5 py-0.5 text-[10px] font-mono font-medium text-slate-200 uppercase tracking-wide">
                        APAC Regional &amp; R&amp;D
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 font-medium">{lkOffice.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-300 bg-white/[0.06] px-2.5 py-1 rounded-full border border-white/15">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                  <span>Engineering Hub</span>
                </div>
              </div>

              {/* Google Map iframe */}
              <div className="relative w-full overflow-hidden bg-slate-900">
                <iframe
                  title="Google Map of Sri Lanka Office (Bauddhaloka Road, Gampaha)"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 sm:h-80 w-full border-0 opacity-95 hover:opacity-100 transition-opacity"
                  src={`https://www.google.com/maps?q=${lkQuery}&output=embed`}
                />
              </div>

              {/* SL Info & Actions */}
              <div className="p-5 sm:p-6 bg-[#08152E]/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <p className="text-xs text-slate-300 font-semibold uppercase tracking-wider text-slate-400 font-mono">
                    Facility Address:
                  </p>
                  <p className="text-sm font-medium text-white mt-0.5">
                    {lkOffice.lines.join(' ')}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Phone: <a href={`tel:${lkOffice.phone.replace(/\s/g, '')}`} className="text-cyan-300 font-mono font-bold hover:underline">{lkOffice.phone}</a>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 hover:border-cyan-300/40 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={`https://www.google.com/maps/dir/?api=1&destination=${lkQuery}`}
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Get Directions ↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
