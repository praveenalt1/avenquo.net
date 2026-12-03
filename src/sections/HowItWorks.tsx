import { motion, useReducedMotion } from 'framer-motion';
import { SectionHead } from '../components/Reveal';

const steps = [
  {
    title: 'Create Engineering Project',
    desc: 'Establish a project workspace, define project objectives, assign team members, and maintain project information.',
    phase: 'Phase 01',
  },
  {
    title: 'Organize Design Assets',
    desc: 'Maintain CAD references, component details, technical specifications, supporting files, and design revisions.',
    phase: 'Phase 02',
  },
  {
    title: 'Document Simulation Scenarios',
    desc: 'Record simulation objectives, engineering parameters, boundary conditions, material properties, and test configurations.',
    phase: 'Phase 03',
  },
  {
    title: 'Review Results & Generate Reports',
    desc: 'Organize available simulation outputs, compare documented scenarios, review design histories, and generate technical reports.',
    phase: 'Phase 04',
  },
];

export default function HowItWorks() {
  const reduce = useReducedMotion();
  return (
    <section id="how" className="section relative overflow-hidden bg-[#08152E]" aria-labelledby="how">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[400px] w-[900px] rounded-full bg-cyan-500/10 blur-[150px] animate-cloud-pulse" />

      <div className="container-x relative z-10">
        <SectionHead
          id="how"
          title="From Engineering Project Setup to Technical Reporting."
        >
          A structured workflow for organizing engineering projects, maintaining design records, documenting simulation configurations, and reviewing available technical results.
        </SectionHead>

        <div className="relative mt-12 grid gap-6 md:grid-cols-4">
          {/* Connector Line with gradient matching Dreamly */}
          <motion.div
            aria-hidden
            className="absolute left-6 top-7 hidden h-0.5 origin-left bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400/40 md:block md:w-[calc(100%-3rem)]"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />

          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? {} : { y: -8, scale: 1.02 }}
              className="group relative rounded-3xl border border-white/20 bg-white/[0.06] p-7 shadow-xl backdrop-blur-2xl transition-all duration-300 hover:border-cyan-300/60 hover:bg-white/[0.1] hover:shadow-[0_0_30px_rgba(56,189,248,0.25)] flex flex-col justify-between"
            >
              <div>
                <div className="relative z-10 flex items-center justify-between">
                  <motion.span
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="grid h-12 w-12 place-items-center rounded-2xl border border-white/25 bg-gradient-to-br from-violet-600 via-indigo-500 to-cyan-500 font-display text-base font-black text-white shadow-lg transition-transform"
                  >
                    {i + 1}
                  </motion.span>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-300 group-hover:text-cyan-300 transition-colors">
                    {s.phase}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                  {s.desc}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1.5 text-[11px] font-mono text-cyan-400/70 group-hover:text-cyan-300">
                <span className="h-1 w-1 rounded-full bg-cyan-400 group-hover:animate-ping" />
                <span>Verified Step {i + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
