import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '../components/Reveal';

export default function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="section relative overflow-hidden bg-[#08152E]" aria-labelledby="about-head">
      {/* Background radial glow with ambient breathing animation */}
      <div className="pointer-events-none absolute top-1/2 left-1/4 h-[450px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/15 blur-[130px] animate-cloud-pulse" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-[350px] w-[500px] rounded-full bg-violet-500/15 blur-[120px] animate-float" />

      <div className="container-x relative z-10">
        <Reveal className="mb-12 max-w-4xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/15 border border-cyan-400/30 px-3.5 py-1 text-xs font-semibold text-cyan-200 uppercase tracking-wider font-mono shadow-[0_0_15px_rgba(56,189,248,0.2)]">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
            Company Overview
          </span>
          <h2 id="about-head" className="mt-4 text-3xl font-extrabold sm:text-5xl text-white">
            About Avenquo
          </h2>
          <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-slate-300">
            <p>
              Avenquo provides a centralized workspace for managing engineering projects, design records, simulation configurations, and technical documentation. It helps engineering teams maintain organized workflows, track design revisions, and improve project visibility.
            </p>
          </div>
        </Reveal>

        {/* Mission & Vision Cards with interactive hover lift & glow */}
        <div className="grid gap-6 md:grid-cols-2 mt-8">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? {} : { y: -8, scale: 1.01 }}
            className="group h-full rounded-3xl border border-white/20 bg-white/[0.06] p-8 shadow-xl backdrop-blur-2xl transition-all duration-300 hover:border-cyan-300/60 hover:bg-white/[0.1] hover:shadow-[0_0_35px_rgba(56,189,248,0.25)] flex flex-col justify-between"
          >
            <div>
              <span className="rounded-full bg-cyan-400/15 border border-cyan-400/30 px-3 py-1 text-xs font-semibold text-cyan-200">
                Our Mission
              </span>
              <h3 className="text-2xl font-black text-white mt-4 tracking-tight group-hover:text-cyan-200 transition-colors">
                Make Complex Engineering Traceable &amp; Collaborative
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                To simplify engineering project management by providing structured tools for organizing design records, managing simulation configurations, and improving technical collaboration.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs font-mono text-cyan-300/80 group-hover:text-cyan-200">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>Traceable Systems · Unified Hierarchy</span>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? {} : { y: -8, scale: 1.01 }}
            className="group h-full rounded-3xl border border-white/20 bg-white/[0.06] p-8 shadow-xl backdrop-blur-2xl transition-all duration-300 hover:border-violet-300/60 hover:bg-white/[0.1] hover:shadow-[0_0_35px_rgba(139,92,246,0.25)] flex flex-col justify-between"
          >
            <div>
              <span className="rounded-full bg-violet-400/15 border border-violet-400/30 px-3 py-1 text-xs font-semibold text-violet-200">
                Our Vision
              </span>
              <h3 className="text-2xl font-black text-white mt-4 tracking-tight group-hover:text-violet-200 transition-colors">
                Pioneering the Next Era of Computational Design
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                To create a more connected engineering environment where design knowledge, technical information, and simulation workflows are organized and accessible.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs font-mono text-violet-300/80 group-hover:text-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              <span>Next-Gen Simulation · Multi-physics Ready</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
