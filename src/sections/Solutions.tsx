import { motion, useReducedMotion } from 'framer-motion';
import { SectionHead } from '../components/Reveal';

const items = [
  {
    title: 'Mechanical & Structural Design Teams',
    desc: 'Organize design references, component records, technical specifications, and revision histories across engineering projects.',
    tag: 'Mechanical / CAD',
    accent: 'cyan',
  },
  {
    title: 'Computational & Simulation Specialists',
    desc: 'Document simulation parameters, boundary conditions, material properties, test configurations, and recorded results.',
    tag: 'FEA / CFD Analysts',
    accent: 'violet',
  },
  {
    title: 'Engineering Managers & Technical Leads',
    desc: 'Maintain visibility into project progress, design revisions, technical reviews, and engineering documentation.',
    tag: 'Leadership & PMs',
    accent: 'cyan',
  },
  {
    title: 'Enterprise Engineering Organizations',
    desc: 'Manage organizational access, project permissions, technical records, and engineering documentation across teams.',
    tag: 'Enterprise Scalability',
    accent: 'violet',
  },
];

export default function Solutions() {
  const reduce = useReducedMotion();

  return (
    <section id="solutions" className="section relative overflow-hidden bg-[#0A1A3B]">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute top-1/2 -left-20 h-[500px] w-[600px] rounded-full bg-cyan-500/10 blur-[140px] animate-cloud-pulse" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[450px] w-[550px] rounded-full bg-violet-600/10 blur-[130px] animate-float" />

      <div className="container-x relative z-10">
        <SectionHead title="Engineered for Teams that Demand Technical Rigor.">
          Avenquo provides structured governance and traceable workspaces across mechanical, aerospace, structural, and industrial engineering organizations.
        </SectionHead>

        <div className="grid gap-6 sm:grid-cols-2">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? {} : { y: -8, scale: 1.015 }}
              className={`group h-full rounded-3xl border border-white/20 bg-white/[0.06] p-8 shadow-xl backdrop-blur-2xl transition-all duration-300 ${
                item.accent === 'cyan'
                  ? 'hover:border-cyan-300/60 hover:shadow-[0_0_35px_rgba(56,189,248,0.25)]'
                  : 'hover:border-violet-300/60 hover:shadow-[0_0_35px_rgba(139,92,246,0.25)]'
              } hover:bg-white/[0.1] flex flex-col justify-between`}
            >
              <div>
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                    item.accent === 'cyan'
                      ? 'bg-cyan-400/15 border-cyan-400/30 text-cyan-200'
                      : 'bg-violet-400/15 border-violet-400/30 text-violet-200'
                  }`}
                >
                  {item.tag}
                </span>
                <h3 className="mt-5 text-xl font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400 group-hover:text-slate-200">
                <span>Enterprise Grade</span>
                <span className="text-cyan-300 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
