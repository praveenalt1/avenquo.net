import { motion, useReducedMotion } from 'framer-motion';
import { SectionHead } from '../components/Reveal';

const topics = [
  {
    title: 'Engineering Data Intelligence',
    desc: 'Structured project records, component hierarchies, and verified simulation histories form the foundational corpus for emerging engineering AI models.',
    tag: 'Data Architecture',
  },
  {
    title: 'Intelligent Workflow Organization',
    desc: 'Automated parameter cross-referencing and metadata tags ensure engineers find the exact load case and geometry version without forensic hunting.',
    tag: 'Workflow Automation',
  },
  {
    title: 'Physics-Informed Surrogate Systems',
    desc: 'Exploring how physics-informed neural networks (PINNs) and fast surrogate solvers can quickly predict approximate design envelopes.',
    tag: 'Active Research',
  },
  {
    title: 'Computational Engineering Interop',
    desc: 'Unified pipelines that bridge native CAD authoring tools with external simulation solvers via open schemas like OpenUSD.',
    tag: 'Interoperability',
  },
  {
    title: 'Automated Compliance & Audit Reports',
    desc: 'Machine-assisted synthesis of design variance, margin-of-safety checks, and technical documentation for aerospace and defense standards.',
    tag: 'Governance AI',
  },
];

export default function AIConcepts() {
  const reduce = useReducedMotion();

  return (
    <section className="section relative overflow-hidden bg-[#0A1A3B]" aria-labelledby="ai">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute top-1/4 right-1/4 h-[500px] w-[600px] rounded-full bg-cyan-400/10 blur-[150px] animate-cloud-pulse" />

      <div className="container-x relative z-10">
        <SectionHead id="ai" title="Future Directions in Engineering Management">
          Explore potential future enhancements in engineering data organization, workflow management, technical analysis, and project reporting.
        </SectionHead>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topics.map((t, i) => (
            <motion.div
              key={t.title}
              initial={reduce ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? {} : { y: -8, scale: 1.02 }}
              className="group h-full rounded-3xl border border-white/20 bg-white/[0.06] p-7 shadow-xl backdrop-blur-2xl transition-all duration-300 hover:border-cyan-300/60 hover:bg-white/[0.1] hover:shadow-[0_0_30px_rgba(56,189,248,0.25)] flex flex-col justify-between"
            >
              <div>
                <span className="rounded-full bg-cyan-400/15 border border-cyan-400/30 px-3 py-1 text-[11px] font-semibold text-cyan-200">
                  {t.tag}
                </span>
                <h3 className="mt-5 text-xl font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
                  {t.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {t.desc}
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-3 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                <span>Concept // Future Roadmap</span>
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/60 group-hover:bg-cyan-400 group-hover:animate-ping" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
