import Reveal, { SectionHead } from '../components/Reveal';

const techs = [
  {
    name: 'NVIDIA Omniverse™',
    category: '3D Simulation & Digital Twins',
    desc: 'An extensible platform for developing 3D workflows and virtual worlds, unifying multi-CAD assemblies and simulation environments.',
    relevance: 'Connects heterogeneous 3D engineering geometries and simulation pipelines across engineering organizations.',
    tag: 'Platform Ecosystem',
  },
  {
    name: 'OpenUSD (Universal Scene Description)',
    category: 'Extensible 3D Interchange',
    desc: 'An open-source standard for describing, composing, and interchanging complex 3D scenes and engineering datasets.',
    relevance: 'Serves as the common language for sharing complex multi-component assemblies between CAD and simulation tools.',
    tag: 'Open Standard',
  },
  {
    name: 'NVIDIA Isaac Sim™',
    category: 'Robotics Simulation & Synthetic Data',
    desc: 'A physically based robotics simulation framework built on Omniverse for design verification and autonomous system testing.',
    relevance: 'Accelerates testing of autonomous robotics mechanisms within photorealistic, physics-grounded environments.',
    tag: 'Robotics AI',
  },
  {
    name: 'NVIDIA PhysicsNeMo',
    category: 'Physics-Informed Neural Networks',
    desc: 'A state-of-the-art framework for developing physics-informed machine learning and AI surrogate simulation models.',
    relevance: 'Couples foundational physical laws with deep learning to deliver real-time surrogate engineering simulations.',
    tag: 'Surrogate Modeling',
  },
  {
    name: 'NVIDIA CUDA-X™',
    category: 'GPU-Accelerated Computing',
    desc: 'A comprehensive collection of GPU-accelerated libraries, solvers, and tools engineered for computational workloads.',
    relevance: 'Dramatically accelerates numerical matrix decomposition and FEA/CFD mathematical processing.',
    tag: 'High Performance',
  },
  {
    name: 'NVIDIA RTX™ Technologies',
    category: 'Ray Tracing & Neural Rendering',
    desc: 'Pioneering GPU architecture enabling real-time ray tracing, path tracing, and AI-accelerated visual fidelity.',
    relevance: 'Powers hyper-realistic visualization of complex engineering structures, thermal maps, and fluid dynamics.',
    tag: 'Neural Graphics',
  },
];

export default function Nvidia() {
  return (
    <section id="nvidia" className="section relative overflow-hidden bg-[#0A1A3B]" aria-labelledby="nv">
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="container-x relative z-10">
        <SectionHead
          id="nv"
          title="Technologies Shaping Computational Engineering."
        >
          A dedicated technological awareness showcase. The following NVIDIA technologies illustrate the frontiers of 3D collaboration, physics-informed modeling, and computational design ecosystems.
        </SectionHead>

        {/* Disclaimer Banner required by BA Report */}
        <div className="mb-10 rounded-3xl border border-white/20 bg-white/[0.08] p-5 text-xs leading-relaxed text-slate-200 backdrop-blur-2xl shadow-lg">
          <span className="font-bold text-cyan-300 uppercase tracking-wider mr-2 font-mono">
            [Technical Positioning Note]
          </span>
          These NVIDIA technologies are showcased exclusively for ecosystem alignment and technical awareness. They represent the modern computational engineering landscape and are not active software dependencies or implemented solver integrations within Avenquo’s core web application.
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {techs.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.05}>
              <article className="group h-full rounded-3xl border border-white/20 bg-white/[0.06] p-8 shadow-xl backdrop-blur-2xl transition-all hover:border-cyan-300/50 hover:bg-white/[0.1] hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
                      {t.category}
                    </span>
                    <span className="rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-slate-200">
                      {t.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
                    {t.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {t.desc}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 text-xs">
                  <span className="font-semibold text-white/95">Ecosystem Relevance: </span>
                  <span className="text-slate-300">{t.relevance}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
