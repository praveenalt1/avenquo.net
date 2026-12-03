import Reveal, { SectionHead } from '../components/Reveal';

const props = [
  {
    title: 'Centralized Engineering Workspace',
    desc: 'Unify multidisciplinary project data, CAD references, and engineering team assignments in one organized workspace instead of disparate network folders.',
    icon: '01',
  },
  {
    title: 'Simulation Parameter Traceability',
    desc: 'Every boundary condition, mesh parameter, material property, and documented outcome stays permanently linked to its authorized revision.',
    icon: '02',
  },
  {
    title: 'Collaborative Technical Reviews',
    desc: 'Streamline peer reviews, engineering sign-offs, and verification reports with automated audit histories and consolidated project documentation.',
    icon: '03',
  },
];

export default function Intro() {
  return (
    <section className="section relative overflow-hidden bg-[#0A1A3C]" aria-labelledby="intro">
      <div className="container-x relative z-10">
        <SectionHead
          id="intro"
          title="Bringing Engineering Intelligence Into One Connected Workspace."
        >
          Engineering designs, technical specifications, simulation setups, and test results are typically scattered across isolated systems. Avenquo consolidates your engineering history into an organized, traceable environment.
        </SectionHead>

        <div className="grid gap-6 md:grid-cols-3">
          {props.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="group h-full rounded-3xl border border-white/20 bg-white/[0.06] p-8 shadow-xl backdrop-blur-2xl transition-all hover:border-cyan-300/50 hover:bg-white/[0.1] hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-cyan-300 tracking-wider">
                    MODULE // {p.icon}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {p.desc}
                  </p>
                </div>
                <div className="mt-6 border-t border-white/10 pt-4 flex items-center justify-between text-xs text-slate-300 font-mono">
                  <span>Status: Verified Active</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
